import { PAGE_COPY } from "./roadmap-ui.content.ts";

/** Names the steps left before an item can be started, while any is left, each already in brackets and led by its joining word. */
export const LockHint = ({
  blockers,
}: {
  readonly blockers: readonly string[];
}) =>
  blockers.length > 0 && (
    <p className="text-sm text-muted-foreground">
      {blockers.join("")}
      {PAGE_COPY.lockedHintEnding}
    </p>
  );
