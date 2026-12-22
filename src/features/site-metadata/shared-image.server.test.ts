// @vitest-environment node

import { describe, expect, it } from "@effect/vitest";
import { Effect, Option } from "effect";
import { vi } from "vite-plus/test";
import { settle } from "@/shared/lib/settled";
import { cacheVersionOf } from "./cache-version.ts";
import { PREVIEW_IMAGE_RENDER_OPTIONS } from "./preview-image-card.ts";
import { settledMarkup } from "./settled-markup.ts";
import type { SharedCard } from "./shared-card.ts";
import { serveSharedImage } from "./shared-image.server.ts";

const CARD: SharedCard = {
  category: "self",
  kind: "item",
  placeLabel: "place",
  summary: "summary",
  title: "title",
};

const IMAGE_PATH = "/og/items/a-b";

/** What the Cache API answers a read or a write with. */
const answerWith = (response?: Response) =>
  vi.fn<() => ReturnType<Cache["match"]>>().mockResolvedValue(response)();

/** The data center's cache, empty until a picture is stored in it. */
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

const NOT_FOUND = "not found";

/** Asks for the picture `image` at `path`, telling how it was answered and what was drawn. */
const ask = (
  path: string,
  image: Option.Option<{ card: SharedCard; imagePath: string }>,
  method = "GET"
) =>
  Effect.gen(function* () {
    const markups: Parameters<typeof settledMarkup>[0][] = [];
    const pending: Promise<void>[] = [];
    const answer = yield* settle(
      serveSharedImage(
        new Request(`https://example.com${path}`, { method }),
        image,
        {
          draw: (markup) => {
            markups.push(markup);
            return new Response("picture");
          },
          lifetime: {
            waitUntil: (write) => {
              pending.push(write);
            },
          },
          notFound: () => new Response(NOT_FOUND, { status: 404 }),
        }
      )
    );
    yield* Effect.all(pending.map((write) => Effect.promise(() => write)));
    const drawn = yield* Effect.all(markups.map(settledMarkup));
    return {
      body: yield* Effect.promise(() => answer.text()),
      drawn,
      writes: pending.length,
    };
  });

const shared = (title = "title") =>
  Option.some({ card: { ...CARD, title }, imagePath: IMAGE_PATH });

describe(serveSharedImage, () => {
  it.effect(
    "should keep the picture under its markup and its render options when it is stored",
    () =>
      Effect.gen(function* () {
        const held = yield* openCaches;
        const { drawn } = yield* ask(IMAGE_PATH, shared());

        expect([...held.keys()]).toStrictEqual([
          `https://example.com${IMAGE_PATH}?edge-cache-version=${cacheVersionOf([...drawn, PREVIEW_IMAGE_RENDER_OPTIONS])}`,
        ]);
      })
  );

  it.effect(
    "should draw nothing and reach no cache when there is no such picture",
    () =>
      Effect.gen(function* () {
        const held = yield* openCaches;
        const { body, drawn } = yield* ask("/og/items/made-up", Option.none());

        expect({ body, drawn, held: held.size }).toStrictEqual({
          body: NOT_FOUND,
          drawn: [],
          held: 0,
        });
      })
  );

  it.effect(
    "should draw a picture once when its path is written in other ways",
    () =>
      Effect.gen(function* () {
        const held = yield* openCaches;
        const asked = [
          yield* ask(IMAGE_PATH, shared()),
          yield* ask("/og/items/a%2Db", shared()),
          yield* ask("/og/items/%61-b?fresh=1", shared()),
        ];

        expect({
          bodies: asked.map(({ body }) => body),
          draws: asked.map(({ drawn }) => drawn.length),
          paths: [...held.keys()].map((url) => new URL(url).pathname),
          writes: asked.map(({ writes }) => writes),
        }).toStrictEqual({
          bodies: ["picture", "picture", "picture"],
          draws: [1, 0, 0],
          paths: [IMAGE_PATH],
          writes: [1, 0, 0],
        });
      })
  );

  it.effect(
    "should draw the card with the app's styles, and again when its words change",
    () =>
      Effect.gen(function* () {
        yield* openCaches;
        const [before] = (yield* ask(IMAGE_PATH, shared())).drawn;
        const [after] = (yield* ask(IMAGE_PATH, shared("changed"))).drawn;

        expect([before, after]).toStrictEqual([
          expect.stringMatching(/<style>[\s\S]*<\/style>[\s\S]*title/u),
          expect.stringContaining("changed"),
        ]);
      })
  );

  it.effect("should store nothing when only the headers are asked for", () =>
    Effect.gen(function* () {
      const held = yield* openCaches;
      yield* ask(IMAGE_PATH, shared(), "HEAD");

      expect(held.size).toBe(0);
    })
  );
});
