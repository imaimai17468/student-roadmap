import type { NodeMode } from "./graph.ts";
import { LOCKED_HINT_ENDINGS } from "./roadmap-ui.content.ts";

/**
 * Names the steps left before an item of the kind `kind` can be started or
 * marked, while any is left, each already in brackets and led by its joining
 * word.
 */
export const LockHint = ({
  blockers,
  kind,
}: {
  readonly blockers: readonly string[];
  readonly kind: NodeMode["kind"];
}) =>
  blockers.length > 0 && (
    <p className="text-sm text-muted-foreground">
      {blockers.join("")}
      {LOCKED_HINT_ENDINGS[kind]}
    </p>
  );
