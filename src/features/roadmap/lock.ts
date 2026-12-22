import { Array } from "effect";
import type { RoadmapEdge } from "./graph.ts";
import type { Progress, Status } from "./progress.ts";
import { statusOf } from "./progress.ts";

/**
 * How many of a locked item's blockers have to be done before it opens:
 * every one of them, or any one.
 */
export type Needs = "every" | "one";

/**
 * Whether an item can be started. `blockers` are the steps leading to it that
 * hold it back, in the order the edges list them, and `needs` says how many
 * of them have to be done.
 */
export type Lock =
  | { readonly kind: "open" }
  | {
      readonly blockers: Array.NonEmptyReadonlyArray<string>;
      readonly kind: "locked";
      readonly needs: Needs;
    };

const OPEN: Lock = { kind: "open" };

const sourcesOf = (
  id: string,
  edges: readonly RoadmapEdge[],
  kind: RoadmapEdge["kind"]
): readonly string[] =>
  edges.flatMap((edge) => {
    if (edge.to !== id || edge.kind !== kind) {
      return [];
    }
    return [edge.from];
  });

/**
 * An item `either` edges lead to stays locked until any one of their steps
 * is done; any other item stays locked until every step leading to it is
 * done. An item already started stays open even when a step before it goes
 * back, so a status saved earlier is never taken away.
 */
export const lockOf = (
  id: string,
  edges: readonly RoadmapEdge[],
  progress: Progress
): Lock => {
  if (statusOf(progress, id) !== "todo") {
    return OPEN;
  }
  const isDone = (previous: string) => statusOf(progress, previous) === "done";
  const either = sourcesOf(id, edges, "either");
  if (Array.isReadonlyArrayNonEmpty(either)) {
    if (either.some(isDone)) {
      return OPEN;
    }
    return { blockers: either, kind: "locked", needs: "one" };
  }
  const next = sourcesOf(id, edges, "next").filter(
    (previous) => !isDone(previous)
  );
  if (Array.isReadonlyArrayNonEmpty(next)) {
    return { blockers: next, kind: "locked", needs: "every" };
  }
  return OPEN;
};

/** The ids among `ids` that `lockOf` locks. */
export const lockedIds = (
  ids: readonly string[],
  edges: readonly RoadmapEdge[],
  progress: Progress
): ReadonlySet<string> =>
  new Set(ids.filter((id) => lockOf(id, edges, progress).kind === "locked"));

/** What the map says an item is at: its status, or locked in its place. */
export type NodeState = Status | "locked";

export const nodeStateOf = (status: Status, isLocked: boolean): NodeState => {
  if (isLocked) {
    return "locked";
  }
  return status;
};
