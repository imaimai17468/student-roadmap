import { Function, Option } from "effect";

/** The picture of a slide once asked for: ready to show, save and send, or not to be had. */
export type ShareImage =
  | { readonly file: File; readonly kind: "ready"; readonly url: string }
  | { readonly kind: "failed" };

const FAILED: ShareImage = { kind: "failed" };

const PNG = "image/png";

/** The part of the browser that hands files to another app, which not every browser has. */
interface SendHost {
  readonly canShare?: (data: ShareData) => boolean;
}

/** How the browser fetches a picture and gives it an address of its own. */
export interface ShareImageHost {
  readonly addressOf: (file: File) => string;
  readonly request: (path: string) => Promise<Response>;
  /** A picture of the kind shared, which holds nothing. */
  readonly sample: () => File;
  /** What hands a picture to another app. */
  readonly sendsTo: () => SendHost;
}

/**
 * The picture served at `path`, as a file named `fileName`. It is fetched
 * once, so showing, saving and sending it draw it no more than once. An answer
 * that is no picture, as an error is, counts as none to be had.
 */
export const loadShareImage = (
  host: Pick<ShareImageHost, "addressOf" | "request">,
  path: string,
  fileName: string
): Promise<ShareImage> =>
  host
    .request(path)
    .then((response) => response.blob())
    .then((blob): ShareImage => {
      if (blob.type !== PNG) {
        return FAILED;
      }
      const file = new File([blob], fileName, { type: PNG });
      return { file, kind: "ready", url: host.addressOf(file) };
    })
    .catch(() => FAILED);

/** Lets go of the address of `image` through `release`, once it has loaded. */
export const releaseShareImage = (
  image: Promise<ShareImage>,
  release: (url: string) => void
): void => {
  void image.then((loaded) => {
    if (loaded.kind === "ready") {
      release(loaded.url);
    }
  });
};

/** Whether `host` can hand a picture such as `sample` to another app. */
export const canSendImage = (host: SendHost, sample: File): boolean =>
  Option.contains(
    Option.fromNullishOr(host.canShare?.({ files: [sample] })),
    true
  );

/** Hands `data` to the app the reader picks. Closing the picker without one leaves things as they were. */
export const sendImage = (
  host: Pick<Navigator, "share">,
  data: ShareData
): void => {
  host.share(data).catch(Function.constVoid);
};
