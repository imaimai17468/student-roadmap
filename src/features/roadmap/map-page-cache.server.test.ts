// @vitest-environment node

import { describe, expect, it } from "@effect/vitest";
import { Effect, Option } from "effect";
import { vi } from "vite-plus/test";
import { currentUserOrNull } from "@/data/user/read";
import type { CurrentUser } from "@/data/user/read";
import { settle } from "@/shared/lib/settled";
import { serveMapPage } from "./map-page-cache.server.ts";

const NOBODY = currentUserOrNull(Option.none());

const SIGNED_IN: CurrentUser = {
  avatarUrl: "https://example.com/avatar.png",
  createdAt: "2026-01-01T00:00:00.000Z",
  email: "someone@example.com",
  id: "user-1",
  name: "Someone",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

/** What the Cache API answers a read or a write with. */
const answerWith = (response?: Response) =>
  vi.fn<() => ReturnType<Cache["match"]>>().mockResolvedValue(response)();

/** The data center's cache, empty until a page is stored in it. */
const openCaches = Effect.acquireRelease(
  Effect.sync(() => {
    const held = new Map<string, Response>();
    const cache = {
      match: (key: Request) => answerWith(held.get(key.url)?.clone()),
      put: (key: Request, response: Response) => {
        held.set(key.url, response);
        return answerWith();
      },
    };
    vi.stubGlobal("caches", {
      open: vi.fn<() => Promise<typeof cache>>().mockResolvedValue(cache),
    });
    return held;
  }),
  () => Effect.sync(() => vi.unstubAllGlobals())
);

interface Visit {
  readonly build?: { readonly VITE_BUILD_ID?: string };
  readonly currentUser?: CurrentUser;
  readonly headers?: Record<string, string>;
  readonly path?: string;
  readonly rendered?: ResponseInit;
}

const BUILD = { VITE_BUILD_ID: "build-1" };

const PAGE = { headers: { "Content-Type": "text/html; charset=utf-8" } };

/** Visits the map as `visit` says, telling whether the page was drawn for it. */
const isDrawnFor = ({
  build = BUILD,
  currentUser = NOBODY,
  headers = {},
  path = "/",
  rendered = PAGE,
}: Visit) =>
  Effect.gen(function* () {
    const pending: Promise<void>[] = [];
    const render = vi
      .fn<() => Promise<Response>>()
      .mockResolvedValue(new Response("page", rendered));
    const response = yield* settle(
      serveMapPage(new Request(`https://example.com${path}`, { headers }), {
        build,
        currentUser: () => currentUser,
        lifetime: () => ({
          waitUntil: (write) => {
            pending.push(write);
          },
        }),
        render,
      })
    );
    yield* Effect.all(pending.map((write) => settle(write)));
    return (
      (yield* settle(response.text())) === "page" &&
      render.mock.calls.length === 1
    );
  });

/** Whether each of two visits, one after the other, was drawn for. */
const isDrawnForEach = (first: Visit, second: Visit = first) =>
  Effect.gen(function* () {
    yield* openCaches;
    return [yield* isDrawnFor(first), yield* isDrawnFor(second)];
  });

const FROM_CACHE = [true, false];
const DRAWN_ANEW = [true, true];

const settledResponse = vi
  .fn<() => Promise<Response>>()
  .mockResolvedValue(new Response("answer"));

describe(serveMapPage, () => {
  it.effect.each<readonly [string, Visit]>([
    ["the map", {}],
    ["an item", { path: "/items/start" }],
    ["a slide", { path: "/items/start/2" }],
  ])(
    "should answer from the cache when nobody is signed in and %s was drawn before",
    ([, visit]) =>
      Effect.gen(function* () {
        expect(yield* isDrawnForEach(visit)).toStrictEqual(FROM_CACHE);
      })
  );

  it.effect.each<readonly [string, Visit]>([
    ["is signed in", { currentUser: SIGNED_IN }],
    ["sends a query", { path: "/?from=mail" }],
    ["asks for another page", { path: "/login" }],
    ["asks for the page's data", { headers: { "X-VoidPages": "true" } }],
    ["runs the app unbuilt", { build: {} }],
  ])("should draw the page and store nothing when the caller %s", ([, visit]) =>
    Effect.gen(function* () {
      const held = yield* openCaches;

      expect([
        yield* isDrawnFor(visit),
        yield* isDrawnFor(visit),
        held.size,
      ]).toStrictEqual([...DRAWN_ANEW, 0]);
    })
  );

  it.effect(
    "should draw the page for a signed-in caller when the cache holds it for the others",
    () =>
      Effect.gen(function* () {
        expect(
          yield* isDrawnForEach({}, { currentUser: SIGNED_IN })
        ).toStrictEqual(DRAWN_ANEW);
      })
  );

  it.effect(
    "should keep the request alive until the copy is stored when a page is drawn",
    () =>
      Effect.gen(function* () {
        const held = yield* openCaches;
        const pending: Promise<void>[] = [];
        yield* settle(
          serveMapPage(new Request("https://example.com/"), {
            build: BUILD,
            currentUser: () => NOBODY,
            lifetime: () => ({
              waitUntil: (write) => {
                pending.push(write);
              },
            }),
            render: vi
              .fn<() => Promise<Response>>()
              .mockResolvedValue(new Response("page", PAGE)),
          })
        );
        yield* Effect.all(pending.map((write) => settle(write)));

        expect([pending.length, held.size]).toStrictEqual([1, 1]);
      })
  );

  it.effect(
    "should answer without reading who is signed in when the request is for an API route",
    () =>
      Effect.gen(function* () {
        const currentUser = vi.fn<() => CurrentUser>();
        const response = yield* settle(
          serveMapPage(new Request("https://example.com/api/avatars"), {
            build: BUILD,
            currentUser,
            lifetime: () => ({ waitUntil: vi.fn<() => void>() }),
            render: settledResponse,
          })
        );

        expect([
          yield* settle(response.text()),
          currentUser.mock.calls.length,
        ]).toStrictEqual(["answer", 0]);
      })
  );

  it.effect("should draw the page again when a new build is deployed", () =>
    Effect.gen(function* () {
      expect(
        yield* isDrawnForEach({}, { build: { VITE_BUILD_ID: "build-2" } })
      ).toStrictEqual(DRAWN_ANEW);
    })
  );

  it.effect.each<readonly [string, ResponseInit]>([
    ["is not found", { ...PAGE, status: 404 }],
    ["sets a cookie", { headers: { ...PAGE.headers, "Set-Cookie": "a=b" } }],
    ["is not HTML", { headers: { "Content-Type": "application/json" } }],
  ])("should store nothing when the answer %s", ([, rendered]) =>
    Effect.gen(function* () {
      expect(yield* isDrawnForEach({ rendered })).toStrictEqual(DRAWN_ANEW);
    })
  );

  it.effect(
    "should let a data center keep the copy, and leave the answer's own headers alone, when a page is stored",
    () =>
      Effect.gen(function* () {
        const held = yield* openCaches;
        yield* isDrawnFor({
          rendered: {
            headers: { ...PAGE.headers, "Cache-Control": "private, no-store" },
          },
        });

        expect(
          [...held].map(([key, copy]) => [
            key,
            copy.headers.get("Cache-Control"),
            copy.headers.get("Content-Type"),
          ])
        ).toStrictEqual([
          [
            "https://example.com/?edge-cache-version=build-1",
            "public, max-age=604800",
            "text/html; charset=utf-8",
          ],
        ]);
      })
  );
});
