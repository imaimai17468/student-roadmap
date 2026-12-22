import { Array, Option, Schema } from "effect";
import type { PlacedNode } from "./graph.ts";

/**
 * Which branches a box opens when the reader has not opened or closed it
 * themselves. `open` opens every box as far as the zoom draws it,
 * `collapsed` closes every box, and `expanded` opens every box at every zoom.
 */
export type BranchBase = "open" | "collapsed" | "expanded";

/** Whether a box shows the boxes laid out from it. */
type BranchState = "open" | "closed";

/** Which boxes on the map show the boxes laid out from them, keyed by box key. */
export interface BranchView {
  readonly base: BranchBase;
  /** The boxes the reader opened or closed themselves, which win over `base`. */
  readonly overrides: ReadonlyMap<string, BranchState>;
}

/** The map as a first visit and 「表示をリセット」 show it. */
export const OPEN_BRANCHES: BranchView = {
  base: "open",
  overrides: new Map(),
};

/** The map as 「すべて折り畳む」 leaves it on the whole map. */
export const COLLAPSED_BRANCHES: BranchView = {
  base: "collapsed",
  overrides: new Map(),
};

export const EXPANDED_BRANCHES: BranchView = {
  base: "expanded",
  overrides: new Map(),
};

/** The part of a box that decides whether it opens. */
type BranchBox = Pick<PlacedNode, "key">;

const BASE_STATES = {
  collapsed: "closed",
  expanded: "open",
  open: "open",
} satisfies Record<BranchBase, BranchState>;

const FLIPPED = {
  closed: "open",
  open: "closed",
} satisfies Record<BranchState, BranchState>;

const branchStateOf = (branches: BranchView, box: BranchBox): BranchState =>
  Option.getOrElse(
    Option.fromNullishOr(branches.overrides.get(box.key)),
    () => BASE_STATES[branches.base]
  );

/** Whether `box` shows the boxes laid out from it under `branches`. */
export const isBranchOpen = (branches: BranchView, box: BranchBox): boolean =>
  branchStateOf(branches, box) === "open";

/**
 * `branches` with `box` in `state`, or `branches` itself where it is in
 * `state` already. A box its base leaves in `state` keeps no override, so
 * the saved overrides hold only what differs from the base.
 */
const withBranch = (
  branches: BranchView,
  box: BranchBox,
  state: BranchState
): BranchView => {
  if (branchStateOf(branches, box) === state) {
    return branches;
  }
  const overrides = new Map(branches.overrides);
  if (BASE_STATES[branches.base] === state) {
    overrides.delete(box.key);
  } else {
    overrides.set(box.key, state);
  }
  return { base: branches.base, overrides };
};

/** `branches` with `box` closed where it is open, and open where it is closed. */
export const toggledBranch = (
  branches: BranchView,
  box: BranchBox
): BranchView =>
  withBranch(branches, box, FLIPPED[branchStateOf(branches, box)]);

/** `branches` with each of `boxes` open, or `branches` itself where they are open already. */
export const openedBranches = (
  branches: BranchView,
  boxes: readonly BranchBox[]
): BranchView =>
  Array.reduce(boxes, branches, (opened, box) =>
    withBranch(opened, box, "open")
  );

/**
 * `branches` with every box above each of `keys` open, so the boxes of
 * `keys` show while every other branch stays as it was, or `branches` itself
 * where they are open already. A key `boxes` does not hold opens nothing.
 */
export const revealedBranches = (
  branches: BranchView,
  keys: readonly string[],
  boxes: ReadonlyMap<string, Pick<PlacedNode, "key" | "parentKeys">>
): BranchView => {
  const above = (key: string): readonly BranchBox[] =>
    Option.match(Option.fromNullishOr(boxes.get(key)), {
      onNone: () => [],
      onSome: (box) =>
        box.parentKeys.flatMap((parentKey) => [
          ...Option.toArray(Option.fromNullishOr(boxes.get(parentKey))),
          ...above(parentKey),
        ]),
    });
  return openedBranches(branches, keys.flatMap(above));
};

/**
 * The bases a save may hold. `outline`, which opened only the boxes laid out
 * from no other, and `progress`, which opened the boxes whose items were
 * complete, are held by saves from before every branch opened by default.
 */
const StoredBaseSchema = Schema.Literals([
  "outline",
  "progress",
  "open",
  "collapsed",
  "expanded",
]);

/**
 * The base each saved base reads as. A save under `outline` or `progress`
 * reads as `open`, keeping the boxes its reader opened and closed.
 */
const READ_BASE = {
  collapsed: "collapsed",
  expanded: "expanded",
  open: "open",
  outline: "open",
  progress: "open",
} satisfies Record<typeof StoredBaseSchema.Type, BranchBase>;

const StoredBranchesSchema = Schema.fromJsonString(
  Schema.Struct({
    base: StoredBaseSchema,
    closed: Schema.Array(Schema.String),
    open: Schema.Array(Schema.String),
  })
);

const decodeStoredBranches = Schema.decodeOption(StoredBranchesSchema);

const encodeStoredBranches = Schema.encodeOption(StoredBranchesSchema);

/**
 * Reads branches saved by `encodeBranches`. Text that is not such a record
 * reads as `OPEN_BRANCHES`, and a key no box on the map holds any more
 * stays in the record and opens or closes nothing.
 */
export const decodeBranches = (text: string): BranchView =>
  Option.match(decodeStoredBranches(text), {
    onNone: () => OPEN_BRANCHES,
    onSome: ({ base, closed, open }) => ({
      base: READ_BASE[base],
      overrides: new Map([
        ...open.map((key): readonly [string, BranchState] => [key, "open"]),
        ...closed.map((key): readonly [string, BranchState] => [key, "closed"]),
      ]),
    }),
  });

const keysWith = (branches: BranchView, state: BranchState) =>
  [...branches.overrides].flatMap(([key, own]) => {
    if (own !== state) {
      return [];
    }
    return [key];
  });

/** Writes branches as the JSON record `decodeBranches` reads. */
export const encodeBranches = (branches: BranchView): string =>
  Option.getOrThrow(
    encodeStoredBranches({
      base: branches.base,
      closed: keysWith(branches, "closed"),
      open: keysWith(branches, "open"),
    })
  );
