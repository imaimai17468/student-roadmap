import type { CopyState } from "./code-copy.ts";
import { copyToClipboard } from "./code-copy.ts";

/** The part of the window a link is copied in: its address and its clipboard. */
interface LinkHost {
  readonly location: Pick<Location, "origin">;
  readonly navigator: Parameters<typeof copyToClipboard>[0];
}

/** Copy the full link to `path`, a path on the site `host` shows, and hand `settle` how it went. */
export const copyLink = (
  host: LinkHost,
  path: string,
  settle: (state: CopyState) => void
): void => {
  copyToClipboard(
    host.navigator,
    new URL(path, host.location.origin).href,
    settle
  );
};
