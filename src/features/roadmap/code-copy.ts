import { Option } from "effect";

/** Where copying a piece of code stands: not copied yet, or taken by the clipboard. */
export type CopyState = "copied" | "ready";

/** The part of the browser a copy reaches: its clipboard, which a page outside a secure context lacks. */
export interface ClipboardHost {
  readonly clipboard?: Pick<Clipboard, "writeText">;
}

/**
 * Put `text` on the clipboard `host` holds, then hand `settle` the state it
 * leaves: copied where the clipboard took it, and ready again where the
 * browser refused, as it does without permission, or where `host` holds no
 * clipboard at all.
 */
export const copyToClipboard = (
  host: ClipboardHost,
  text: string,
  settle: (state: CopyState) => void
): void => {
  Option.match(Option.fromNullishOr(host.clipboard), {
    onNone: () => {
      settle("ready");
    },
    onSome: (clipboard) => {
      void clipboard
        .writeText(text)
        .then(() => {
          settle("copied");
        })
        .catch(() => {
          settle("ready");
        });
    },
  });
};
