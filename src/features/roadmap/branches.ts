import { Array, Option, Schema } from "effect";
import type { PlacedNode } from "./graph.ts";

/**
 * Which branches a box opens when the reader has not opened or closed it
 * themselves. `outline` opens only the boxes laid out from no other, which
 * shows each track's first item and the areas laid out from it, and
 * `expanded` opens every box.
 */
const BranchBaseSchema = Schema.Literals(["outline", "expanded"]);

export type BranchBase = typeof BranchBaseSchema.Type;

/** Whether a box shows the boxes laid out from it. */
type BranchState = "open" | "closed";

/** Which boxes on the map show the boxes laid out from them, keyed by box key. */
export interface BranchView {
  readonly base: BranchBase;
  /** The boxes the reader opened or closed themselves, which win over `base`. */
  readonly overrides: ReadonlyMap<string, BranchState>;
}

/** The map as a first visit and 「表示をリセット」 show it. */
export const OUTLINE_BRANCHES: BranchView = {
  base: "outline",
  overrides: new Map(),
};

export const EXPANDED_BRANCHES: BranchView = {
  base: "expanded",
  overrides: new Map(),
};

/** The part of a box that decides whether it opens by default. */
type BranchBox = Pick<PlacedNode, "key" | "parentKeys">;

const BASE_STATES = {
  expanded: () => "open",
  outline: (box) =>
    Array.match(box.parentKeys, {
      onEmpty: () => "open",
      onNonEmpty: () => "closed",
    }),
} satisfies Record<BranchBase, (box: BranchBox) => BranchState>;

const FLIPPED = {
  closed: "open",
  open: "closed",
} satisfies Record<BranchState, BranchState>;

const branchStateOf = (branches: BranchView, box: BranchBox): BranchState =>
  Option.getOrElse(Option.fromNullishOr(branches.overrides.get(box.key)), () =>
    BASE_STATES[branches.base](box)
  );

/** Whether `box` shows the boxes laid out from it under `branches`. */
export const isBranchOpen = (branches: BranchView, box: BranchBox): boolean =>
  branchStateOf(branches, box) === "open";

/**
 * `branches` with `box` in `state`, or `branches` itself where it is in
 * `state` already. A box left as its base would leave it keeps no override,
 * so the saved overrides hold only what the reader changed.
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
  if (BASE_STATES[branches.base](box) === state) {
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

/**
 * `branches` with each of `boxes` open, or `branches` itself where they are
 * open already.
 */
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
  boxes: ReadonlyMap<string, BranchBox>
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

const StoredBranchesSchema = Schema.fromJsonString(
  Schema.Struct({
    base: BranchBaseSchema,
    closed: Schema.Array(Schema.String),
    open: Schema.Array(Schema.String),
  })
);

const decodeStoredBranches = Schema.decodeOption(StoredBranchesSchema);

const encodeStoredBranches = Schema.encodeOption(StoredBranchesSchema);

/**
 * Reads branches saved by `encodeBranches`. Text that is not such a record
 * reads as `OUTLINE_BRANCHES`, and a key no box on the map holds any more
 * stays in the record and opens or closes nothing.
 */
export const decodeBranches = (text: string): BranchView =>
  Option.match(decodeStoredBranches(text), {
    onNone: () => OUTLINE_BRANCHES,
    onSome: ({ base, closed, open }) => ({
      base,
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
