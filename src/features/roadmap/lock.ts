import { Array, Option } from "effect";
import { connectionsOf } from "./graph.ts";
import type { RoadmapEdge } from "./graph.ts";
import type { Progress, Status } from "./progress.ts";
import { statusOf } from "./progress.ts";

/**
 * Whether an item can be started. `blockers` are the steps leading to it that
 * are not done yet, in the order the edges list them.
 */
export type Lock =
  | { readonly kind: "open" }
  | { readonly blockers: readonly string[]; readonly kind: "locked" };

const OPEN: Lock = { kind: "open" };

/**
 * An item stays locked until every step leading to it is done. An item already
 * started stays open even when a step before it goes back, so a status saved
 * earlier is never taken away.
 */
export const lockOf = (
  id: string,
  edges: readonly RoadmapEdge[],
  progress: Progress
): Lock => {
  if (statusOf(progress, id) !== "todo") {
    return OPEN;
  }
  const blockers = connectionsOf(id, edges).previous.filter(
    (previous) => statusOf(progress, previous) !== "done"
  );
  if (Array.isReadonlyArrayEmpty(blockers)) {
    return OPEN;
  }
  return { blockers, kind: "locked" };
};

/** The ids among `ids` that `lockOf` locks. */
export const lockedIds = (
  ids: readonly string[],
  edges: readonly RoadmapEdge[],
  progress: Progress
): ReadonlySet<string> =>
  new Set(ids.filter((id) => lockOf(id, edges, progress).kind === "locked"));

/** The titles of a lock's blockers, skipping an id `nodes` does not hold. */
export const blockerTitles = (
  lock: Lock,
  nodes: ReadonlyMap<string, { readonly title: string }>
): readonly string[] => {
  if (lock.kind === "open") {
    return [];
  }
  return lock.blockers.flatMap((id) =>
    Option.toArray(
      Option.map(Option.fromNullishOr(nodes.get(id)), (node) => node.title)
    )
  );
};

/** What the map says an item is at: its status, or locked in its place. */
export type NodeState = Status | "locked";

export const nodeStateOf = (status: Status, isLocked: boolean): NodeState => {
  if (isLocked) {
    return "locked";
  }
  return status;
};
