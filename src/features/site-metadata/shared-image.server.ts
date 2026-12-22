import { Effect, Option } from "effect";
import type { HtmlEscapedString } from "void/html";
import { html, raw } from "void/html";
import { serveEdgeCached } from "@/shared/infrastructure/edge-cache";
import { cacheVersionOf } from "./cache-version.ts";
import { PREVIEW_IMAGE_RENDER_OPTIONS } from "./preview-image-card.ts";
import { settledMarkup } from "./settled-markup.ts";
import type { SharedCard } from "./shared-card.ts";
import { drawSharedCard } from "./shared-card.ts";
import appStyles from "@/styles.css?inline";

/** A shared address's picture: what it draws, and the one path it is served at. */
interface SharedImage {
  readonly card: SharedCard;
  readonly imagePath: string;
}

type CardMarkup = HtmlEscapedString | Promise<HtmlEscapedString>;

/** What the route brings to answering a request for a picture. */
interface SharedImageRoute<NotFound> {
  /** Draws `markup` as `PREVIEW_IMAGE_RENDER_OPTIONS` says. */
  readonly draw: (markup: CardMarkup) => Response;
  /** Keeps the request alive until the write to the cache settles. */
  readonly lifetime: {
    readonly waitUntil: (pending: Promise<void>) => void;
  };
  /** Answers where there is no such picture. */
  readonly notFound: () => NotFound;
}

const cardMarkup = (card: SharedCard): CardMarkup =>
  html`<style>
      ${raw(appStyles)}
    </style>
    ${drawSharedCard(card)}`;

/**
 * Answers `request` with the picture `image`, from the data center's cache
 * where it holds one, or with what `notFound` makes where there is no such
 * picture, which draws nothing.
 *
 * The cache is asked by the picture's own path rather than by the request's,
 * because a path can be written many ways (`%2D` for `-`), and each would
 * otherwise draw the same picture again.
 */
export const serveSharedImage = <NotFound>(
  request: Request,
  image: Option.Option<SharedImage>,
  { draw, lifetime, notFound }: SharedImageRoute<NotFound>
): NotFound | Promise<Response> =>
  Option.match(image, {
    onNone: notFound,
    onSome: ({ card, imagePath }) => {
      const markup = cardMarkup(card);
      return serveEdgeCached(
        new Request(new URL(imagePath, request.url), {
          method: request.method,
        }),
        {
          render: () => draw(markup),
          version: settledMarkup(markup).pipe(
            Effect.map((settled) =>
              cacheVersionOf([settled, PREVIEW_IMAGE_RENDER_OPTIONS])
            )
          ),
          waitUntil: (pending) => {
            lifetime.waitUntil(pending);
          },
        }
      );
    },
  });
