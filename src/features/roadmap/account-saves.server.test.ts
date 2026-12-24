import { describe, expect, it } from "@effect/vitest";
import { Effect, Exit, Layer, Option } from "effect";
import { UserPersistenceError } from "@/data/user/persistence";
import { CurrentSession } from "@/shared/infrastructure/auth/session/current-session";
import { defectsToLog } from "@/shared/infrastructure/runtime";
import { DriverFailed } from "@/shared/testing/defect";
import { validateStandard } from "@/shared/testing/standard-schema";
import {
  AccountSaves,
  changeSavesResponse,
  readSavesResponse,
  ReaderSaves,
  SavesChangeBody,
  serveSaves,
  serveSavesChange,
} from "./account-saves.server.ts";
import type { AccountChange, SavesText } from "./account-saves.ts";

const CALLER = Option.some({ email: "reader@example.com", id: "reader" });

const SAVED: SavesText = { progress: '{"start":"done"}', readLater: "{}" };

const CHANGE: AccountChange = {
  account: "reader",
  progress: {
    "ai-gemini-cli": Option.none(),
    "no-such-item": Option.some("done"),
    start: Option.none(),
  },
  readLater: { "no-such-item": Option.some(1), start: Option.some(2) },
};

/** The gateway for `caller`, over a row that answers `row`, recording what it is asked. */
const makeGateway = (
  caller: typeof CALLER | Option.Option<never>,
  row: Effect.Effect<Option.Option<SavesText>, UserPersistenceError>
) => {
  const asked: unknown[] = [];
  const layer = AccountSaves.layerNoDeps.pipe(
    Layer.provide(
      Layer.merge(
        Layer.succeed(
          CurrentSession,
          CurrentSession.of({ read: Effect.succeed(caller) })
        ),
        Layer.succeed(
          ReaderSaves,
          ReaderSaves.of({
            find: (userId) => {
              asked.push(userId);
              return row;
            },
            patch: (userId, patch) => {
              asked.push([userId, patch]);
              return row;
            },
          })
        )
      )
    )
  );
  return {
    asked,
    /** Runs `operation` against the gateway. */
    through: <A>(operation: Effect.Effect<A, never, AccountSaves>) =>
      operation.pipe(Effect.provide(layer)),
  };
};

const answered = (response: Response) =>
  Effect.promise(() => response.text()).pipe(
    Effect.map((body) => [
      response.status,
      response.headers.get("Cache-Control"),
      body,
    ])
  );

const UNAUTHORIZED = [401, "private, no-store", '{"error":"Unauthorized"}'];

describe("the account's saves", () => {
  it.effect("should answer the caller's own row when they are signed in", () =>
    Effect.gen(function* () {
      const { asked, through } = makeGateway(
        CALLER,
        Effect.succeed(Option.some(SAVED))
      );

      const response = yield* through(readSavesResponse);

      expect([asked, yield* answered(response)]).toStrictEqual([
        ["reader"],
        [
          200,
          "private, no-store",
          String.raw`{"account":"reader","progress":"{\"start\":\"done\"}","readLater":"{}"}`,
        ],
      ]);
    })
  );

  it.effect("should answer empty saves when the caller has no row yet", () =>
    Effect.gen(function* () {
      const { through } = makeGateway(CALLER, Effect.succeedNone);

      const response = yield* through(readSavesResponse);

      expect(yield* answered(response)).toStrictEqual([
        200,
        "private, no-store",
        '{"account":"reader","progress":"{}","readLater":"{}"}',
      ]);
    })
  );

  it.effect(
    "should patch the caller's own row with the entries that name an item, folded ones included, when they change",
    () =>
      Effect.gen(function* () {
        const { asked, through } = makeGateway(
          CALLER,
          Effect.succeed(Option.some(SAVED))
        );

        const response = yield* through(changeSavesResponse(CHANGE));

        expect([asked, response.status]).toStrictEqual([
          [
            [
              "reader",
              {
                progress: '{"ai-gemini-cli":null,"start":null}',
                readLater: '{"start":2}',
              },
            ],
          ],
          200,
        ]);
      })
  );

  it.effect("should reach no row when nobody is signed in", () =>
    Effect.gen(function* () {
      const { asked, through } = makeGateway(Option.none(), Effect.succeedNone);

      const responses = yield* through(
        Effect.all([readSavesResponse, changeSavesResponse(CHANGE)])
      );

      expect([asked, yield* Effect.all(responses.map(answered))]).toStrictEqual(
        [[], [UNAUTHORIZED, UNAUTHORIZED]]
      );
    })
  );

  it.effect(
    "should refuse the change without reaching a row when it is meant for another account",
    () =>
      Effect.gen(function* () {
        const { asked, through } = makeGateway(CALLER, Effect.succeedNone);

        const response = yield* through(
          changeSavesResponse({ ...CHANGE, account: "another" })
        );

        expect([asked, yield* answered(response)]).toStrictEqual([
          [],
          [
            409,
            "private, no-store",
            '{"error":"Another account is signed in"}',
          ],
        ]);
      })
  );

  it.effect.each([
    [
      "it names a status the map does not have",
      { account: "reader", progress: { start: "nope" }, readLater: {} },
    ],
    [
      "it names a time that is no whole number",
      { account: "reader", progress: {}, readLater: { start: 1.5 } },
    ],
  ])("should refuse the body when %s", ([, body]) =>
    Effect.gen(function* () {
      const result = yield* validateStandard(SavesChangeBody, body);

      expect(result).toHaveProperty("issues");
    })
  );

  it.effect("should die with the cause when the row cannot be reached", () =>
    Effect.gen(function* () {
      const cause = DriverFailed.make({ message: "D1 is down" });
      const { through } = makeGateway(
        CALLER,
        Effect.fail(UserPersistenceError.make({ cause }))
      );

      const exit = yield* through(readSavesResponse).pipe(Effect.exit);

      expect(exit).toStrictEqual(Exit.die(cause));
    })
  );

  it.effect(
    "should name the change it was in when the row cannot be written",
    () =>
      Effect.gen(function* () {
        const { through } = makeGateway(
          CALLER,
          Effect.fail(
            UserPersistenceError.make({
              cause: DriverFailed.make({ message: "D1 is down" }),
            })
          )
        );

        const operations = yield* through(
          changeSavesResponse(CHANGE).pipe(
            Effect.as<readonly string[]>([]),
            Effect.catchCause((cause) =>
              Effect.succeed(
                defectsToLog(cause).flatMap((defect) => defect.operations)
              )
            )
          )
        );

        expect(operations).toStrictEqual(["changeSavesResponse"]);
      })
  );

  // Outside a request Void's auth middleware has stored no session, which is
  // what a signed-out request reads.
  it.effect("should refuse both requests when they carry no session", () =>
    Effect.gen(function* () {
      const responses = yield* Effect.all([
        Effect.promise(() => serveSaves()),
        Effect.promise(() => serveSavesChange(CHANGE)),
      ]);

      expect(yield* Effect.all(responses.map(answered))).toStrictEqual([
        UNAUTHORIZED,
        UNAUTHORIZED,
      ]);
    })
  );
});
