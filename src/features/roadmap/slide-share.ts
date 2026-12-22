import type { ShareImage, ShareImageHost } from "./share-image.ts";
import {
  canSendImage,
  loadShareImage,
  releaseShareImage,
} from "./share-image.ts";
import { imagePathOf, slidePath, slideTitle } from "./share-path.ts";

/** The slide being shared, if any: the address that opens it, its name, and its picture. */
export type SlideShare =
  | { readonly kind: "closed" }
  | {
      /** Whether this device hands a picture to another app. */
      readonly canSend: boolean;
      readonly image: Promise<ShareImage>;
      readonly kind: "open";
      readonly path: string;
      readonly title: string;
    };

export const NO_SLIDE_SHARE: SlideShare = { kind: "closed" };

/** A slide as the reader asks to share it: its lesson, and its place among the lesson's `total` slides. */
interface SlideToShare {
  readonly id: string;
  readonly place: number;
  readonly title: string;
  readonly total: number;
}

/** Starts sharing `slide`, fetching its picture through `host` at once. */
export const startSlideShare = (
  { id, place, title, total }: SlideToShare,
  host: ShareImageHost
): SlideShare => {
  const path = slidePath(id, place);
  return {
    canSend: canSendImage(host.sendsTo(), host.sample()),
    image: loadShareImage(host, imagePathOf(path), `${id}-${place}.png`),
    kind: "open",
    path,
    title: slideTitle(title, place, total),
  };
};

/** Ends `share`, letting go of its picture through `release`. */
export const endSlideShare = (
  share: SlideShare,
  release: (url: string) => void
): SlideShare => {
  if (share.kind === "open") {
    releaseShareImage(share.image, release);
  }
  return NO_SLIDE_SHARE;
};
