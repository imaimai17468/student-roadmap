import type { NodeMode } from "./graph.ts";
import type { Status } from "./progress.ts";

/**
 * The mark at a box's left edge, named by its shape and how far it is filled.
 * The shape tells the kind of item: a speech bubble for a lesson the guide
 * speaks, a checkbox for a step the student marks, and a ring for a
 * reflection item. The fill tells the status.
 */
export type StatusMark =
  | "bubble-empty"
  | "bubble-half"
  | "bubble-full"
  | "box-empty"
  | "box-half"
  | "box-full"
  | "ring-empty"
  | "ring-dot";

/**
 * The mark each kind of item takes in each status, including the statuses that
 * kind never shows, which take the mark of the status they are read as.
 */
const MARK_OF = {
  dialog: {
    doing: "bubble-half",
    done: "bubble-full",
    todo: "bubble-empty",
    touched: "bubble-empty",
  },
  progress: {
    doing: "box-half",
    done: "box-full",
    todo: "box-empty",
    touched: "box-empty",
  },
  reflection: {
    doing: "ring-dot",
    done: "ring-dot",
    todo: "ring-empty",
    touched: "ring-dot",
  },
} satisfies Record<NodeMode["kind"], Record<Status, StatusMark>>;

/** The mark a box of an item of `kind` is drawn with while it shows `status`. */
export const statusMarkOf = (
  kind: NodeMode["kind"],
  status: Status
): StatusMark => MARK_OF[kind][status];
