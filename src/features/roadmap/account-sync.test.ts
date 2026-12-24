import { describe, expect, it, vi } from "@effect/vitest";
import { Array, Effect, Function, Option } from "effect";
import { DriverFailed } from "@/shared/testing/defect";
import type { Saves } from "./account-saves.ts";
import {
  ACCOUNT_SAVES_STORAGE_KEY,
  createAccountSync,
  createLastSeenStore,
  savesRequest,
} from "./account-sync.ts";
import type { NodeMode } from "./graph.ts";

/** A map holding the lessons `ids`. */
const mapOf = (ids: readonly string[]) => ({
  kinds: new Map(ids.map((id): [string, NodeMode["kind"]] => [id, "dialog"])),
  lessonIds: new Set(ids),
  mergedInto: new Map<string, string>(),
});

const savesWith = (
  progress: Readonly<Record<string, "doing" | "done">>,
  readLater: readonly string[] = []
): Saves => ({ progress: new Map(Object.entries(progress)), readLater });

const ME = "me";

const answer = (progress: string, readLater = "{}", account = ME) =>
  Response.json({ account, progress, readLater });

const change = (progress: string, readLater = "{}") =>
  Option.some(
    `{"account":"me","progress":${progress},"readLater":${readLater}}`
  );

const READ = Option.none<string>();

/** A server that answers `first`, and `second` to the request after it. */
const answersInTurn = (first: Response, second = first) =>
  vi
    .fn<() => Promise<Response>>()
    .mockResolvedValueOnce(first)
    .mockResolvedValueOnce(second);

/** The storage of a device that last saw `account` with item `a` done, or that has met no account. */
const storageThatSaw = (account: Option.Option<string>) =>
  new Map(
    Option.toArray(account).map((id) => [
      ACCOUNT_SAVES_STORAGE_KEY,
      `{"account":"${id}","progress":"{\\"a\\":\\"done\\"}","readLater":"[]"}`,
    ])
  );

const SAW_ME = Option.some(ME);

interface DeviceOptions {
  /** Whether storage takes what the device saves. */
  readonly takesSaves?: boolean;
  readonly onMap?: ReturnType<typeof mapOf>;
  /** What the reader changes while the first request is away. */
  readonly whileAway?: (current: Saves) => Saves;
}

/** A device holding `held` over `stored`, whose requests `respond` answers. */
const openDevice = (
  held: Saves,
  stored: Map<string, string>,
  respond: () => Promise<Response>,
  {
    onMap = mapOf(["a", "b"]),
    takesSaves = true,
    whileAway = Function.identity,
  }: DeviceOptions = {}
) => {
  const state = { held, saveCount: 0 };
  const asked: Option.Option<string>[] = [];
  const sync = createAccountSync(
    {
      device: {
        read: () => state.held,
        save: (next) => {
          state.held = next;
          state.saveCount += 1;
          return takesSaves;
        },
      },
      now: () => 1000,
      request: (body) => {
        if (Array.isArrayEmpty(asked)) {
          state.held = whileAway(state.held);
        }
        asked.push(body);
        return respond();
      },
      seen: createLastSeenStore(
        {
          getItem: (key) =>
            Option.getOrNull(Option.fromNullishOr(stored.get(key))),
          setItem: (key, text) => {
            stored.set(key, text);
          },
        },
        onMap
      ),
    },
    onMap
  );
  return {
    asked,
    held: () => state.held,
    pull: Effect.promise(() => sync.pull(ME)),
    push: Effect.promise(() => sync.push(ME)),
    saveCount: () => state.saveCount,
  };
};

describe("createAccountSync pull", () => {
  it.effect(
    "should ask first, then send what only the device had, when the device meets an account",
    () =>
      Effect.gen(function* () {
        const device = openDevice(
          savesWith({ a: "doing", b: "done" }),
          storageThatSaw(Option.none()),
          answersInTurn(
            answer('{"a":"done"}'),
            answer('{"a":"done","b":"done"}')
          )
        );

        yield* device.pull;

        expect([device.asked, device.held()]).toStrictEqual([
          [READ, change('{"b":"done"}')],
          savesWith({ a: "done", b: "done" }),
        ]);
      })
  );

  it.effect(
    "should send what changed since the device last saw the account, and take in the rest, when they have met",
    () =>
      Effect.gen(function* () {
        const device = openDevice(
          savesWith({}, ["b"]),
          storageThatSaw(SAW_ME),
          answersInTurn(answer('{"b":"doing"}', '{"b":1001}'))
        );

        yield* device.pull;

        expect([device.asked, device.held()]).toStrictEqual([
          [change('{"a":null}', '{"b":1001}')],
          savesWith({ b: "doing" }, ["b"]),
        ]);
      })
  );

  it.effect(
    "should send nothing and show the account's own saves when the device last saw another account",
    () =>
      Effect.gen(function* () {
        const device = openDevice(
          savesWith({ b: "done" }, ["a"]),
          storageThatSaw(Option.some("another")),
          answersInTurn(answer('{"a":"doing"}'))
        );

        yield* device.pull;

        expect([device.asked, device.held()]).toStrictEqual([
          [READ],
          savesWith({ a: "doing" }),
        ]);
      })
  );

  it.effect(
    "should keep an item done when a page whose map lacked it saw the account first",
    () =>
      Effect.gen(function* () {
        const stored = storageThatSaw(Option.none());
        const older = openDevice(
          savesWith({}),
          stored,
          answersInTurn(answer('{"a":"done","b":"done"}')),
          {
            onMap: mapOf(["a"]),
          }
        );
        yield* older.pull;
        const newer = openDevice(
          older.held(),
          stored,
          answersInTurn(answer('{"a":"done","b":"done"}'))
        );

        yield* newer.pull;

        expect([newer.asked, newer.held()]).toStrictEqual([
          [READ],
          savesWith({ a: "done", b: "done" }),
        ]);
      })
  );

  it.effect(
    "should leave what the device shows alone when the account holds the same",
    () =>
      Effect.gen(function* () {
        const device = openDevice(
          savesWith({ a: "done" }),
          storageThatSaw(SAW_ME),
          answersInTurn(answer('{"a":"done"}'))
        );

        yield* device.pull;

        expect([device.asked, device.saveCount()]).toStrictEqual([[READ], 0]);
      })
  );

  it.effect.each([
    [
      "the server refuses it",
      () =>
        vi
          .fn<() => Promise<Response>>()
          .mockResolvedValue(new Response("", { status: 401 })),
    ],
    [
      "the answer is not saves",
      () =>
        vi.fn<() => Promise<Response>>().mockResolvedValue(new Response("<p>")),
    ],
    [
      "another account has signed in since",
      () => answersInTurn(answer("{}", "{}", "another")),
    ],
    [
      "it never reaches the server",
      () =>
        vi
          .fn<() => Promise<Response>>()
          .mockRejectedValue(DriverFailed.make({ message: "Failed to fetch" })),
    ],
  ] satisfies [string, () => () => Promise<Response>][])(
    "should leave the device and what it has seen as they were when %s",
    ([, respond]) =>
      Effect.gen(function* () {
        const stored = storageThatSaw(SAW_ME);
        const device = openDevice(savesWith({ b: "done" }), stored, respond());

        yield* device.pull;

        expect([device.asked.length, device.held(), stored]).toStrictEqual([
          1,
          savesWith({ b: "done" }),
          storageThatSaw(SAW_ME),
        ]);
      })
  );

  it.effect(
    "should not count the account as seen when storage refuses the device's saves",
    () =>
      Effect.gen(function* () {
        const stored = storageThatSaw(SAW_ME);
        const device = openDevice(
          savesWith({ a: "done" }),
          stored,
          answersInTurn(answer('{"b":"done"}')),
          { takesSaves: false }
        );

        yield* device.pull;

        expect([device.asked.length, stored]).toStrictEqual([
          1,
          storageThatSaw(SAW_ME),
        ]);
      })
  );
});

describe("createAccountSync push", () => {
  it.effect("should ask for nothing when the account has it all", () =>
    Effect.gen(function* () {
      const device = openDevice(
        savesWith({ a: "done" }),
        storageThatSaw(SAW_ME),
        answersInTurn(answer("{}"))
      );

      yield* device.push;

      expect(device.asked).toStrictEqual([]);
    })
  );

  it.effect(
    "should meet the account first, then send, when the device has met none",
    () =>
      Effect.gen(function* () {
        const device = openDevice(
          savesWith({ a: "done" }),
          storageThatSaw(Option.none()),
          answersInTurn(answer("{}"), answer('{"a":"done"}'))
        );

        yield* device.push;

        expect(device.asked).toStrictEqual([READ, change('{"a":"done"}')]);
      })
  );

  it.effect(
    "should send what the reader changed while a request was away when it is answered",
    () =>
      Effect.gen(function* () {
        const device = openDevice(
          savesWith({ a: "doing" }),
          storageThatSaw(SAW_ME),
          answersInTurn(
            answer('{"a":"doing"}'),
            answer('{"a":"doing","b":"done"}')
          ),
          { whileAway: () => savesWith({ a: "doing", b: "done" }) }
        );

        yield* device.push;

        expect([device.asked, device.held()]).toStrictEqual([
          [change('{"a":"doing"}'), change('{"b":"done"}')],
          savesWith({ a: "doing", b: "done" }),
        ]);
      })
  );

  it.effect(
    "should wait for the request before it when two are asked for at once",
    () =>
      Effect.gen(function* () {
        const device = openDevice(
          savesWith({ a: "doing" }),
          storageThatSaw(SAW_ME),
          answersInTurn(answer('{"a":"doing"}'))
        );

        yield* Effect.all([device.push, device.push], {
          concurrency: "unbounded",
        });

        expect(device.asked).toHaveLength(1);
      })
  );
});

describe(savesRequest, () => {
  it("should only read when there is no change, and send JSON when there is one", () => {
    expect([savesRequest(READ), savesRequest(Option.some("{}"))]).toStrictEqual(
      [
        { method: "GET" },
        {
          body: "{}",
          headers: { "Content-Type": "application/json" },
          method: "PATCH",
        },
      ]
    );
  });
});
