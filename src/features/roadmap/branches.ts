import { Array, Option, Schema } from "effect";
import type { PlacedNode } from "./graph.ts";
import type { Progress } from "./progress.ts";
import { isItemComplete } from "./progress.ts";

/**
 * Which branches a box opens when the reader has not opened or closed it
 * themselves. `progress` opens the boxes whose item is complete, and
 * `expanded` opens every box.
 */
export type BranchBase = "progress" | "expanded";

/** Whether a box shows the boxes laid out from it. */
type BranchState = "open" | "closed";

/** Which boxes on the map show the boxes laid out from them, keyed by box key. */
export interface BranchView {
  readonly base: BranchBase;
  /** The boxes the reader opened or closed themselves, which win over `base`. */
  readonly overrides: ReadonlyMap<string, BranchState>;
}

/** The map as a first visit and 「表示をリセット」 show it. */
export const PROGRESS_BRANCHES: BranchView = {
  base: "progress",
  overrides: new Map(),
};

export const EXPANDED_BRANCHES: BranchView = {
  base: "expanded",
  overrides: new Map(),
};

/** The part of a box that decides whether it opens by default. */
type BranchBox = Pick<PlacedNode, "key">;

/** Whether the item of a box is complete, which opens it under `progress`. */
export type BoxCompletion = (box: BranchBox) => boolean;

/**
 * Whether the item of the box keyed as `box` is complete in `progress`,
 * where `boxes` holds that box. A key `boxes` does not hold is not complete.
 */
export const completionOf =
  (
    progress: Progress,
    boxes: ReadonlyMap<
      string,
      { readonly node: Pick<PlacedNode["node"], "id" | "mode"> }
    >
  ): BoxCompletion =>
  (box) =>
    Option.exists(Option.fromNullishOr(boxes.get(box.key)), ({ node }) =>
      isItemComplete(progress, node)
    );

const BASE_STATES = {
  expanded: () => "open",
  progress: (box, isComplete) => {
    if (isComplete(box)) {
      return "open";
    }
    return "closed";
  },
} satisfies Record<
  BranchBase,
  (box: BranchBox, isComplete: BoxCompletion) => BranchState
>;

const FLIPPED = {
  closed: "open",
  open: "closed",
} satisfies Record<BranchState, BranchState>;

/** What a function reads off `box` under `branches`, given which items are complete. */
type BranchRead<A> = (
  branches: BranchView,
  box: BranchBox,
  isComplete: BoxCompletion
) => A;

const branchStateOf: BranchRead<BranchState> = (branches, box, isComplete) =>
  Option.getOrElse(Option.fromNullishOr(branches.overrides.get(box.key)), () =>
    BASE_STATES[branches.base](box, isComplete)
  );

/**
 * Whether `box` shows the boxes laid out from it under `branches`, where
 * `isComplete` tells which items are complete.
 */
export const isBranchOpen: BranchRead<boolean> = (branches, box, isComplete) =>
  branchStateOf(branches, box, isComplete) === "open";

/**
 * `branches` with `box` in `state`, or `branches` itself where it is in
 * `state` already. A box its base leaves in `state` keeps no override, so a
 * box opened or closed on the reader's behalf follows its item's progress
 * again once the base agrees with it.
 */
const withBranch = (
  branches: BranchView,
  box: BranchBox,
  state: BranchState,
  isComplete: BoxCompletion
): BranchView => {
  if (branchStateOf(branches, box, isComplete) === state) {
    return branches;
  }
  const overrides = new Map(branches.overrides);
  if (BASE_STATES[branches.base](box, isComplete) === state) {
    overrides.delete(box.key);
  } else {
    overrides.set(box.key, state);
  }
  return { base: branches.base, overrides };
};

/**
 * `branches` with `box` closed where it is open, and open where it is
 * closed, kept as the reader's choice even where the base agrees with it, so
 * a box the reader closed stays closed once its item is complete and a box
 * they opened stays open once it is not.
 */
export const toggledBranch: BranchRead<BranchView> = (
  branches,
  box,
  isComplete
) => ({
  base: branches.base,
  overrides: new Map(branches.overrides).set(
    box.key,
    FLIPPED[branchStateOf(branches, box, isComplete)]
  ),
});

/**
 * Sets each of the boxes it is given to `state` in the branches it is
 * given, handing those branches back where every box is in `state` already.
 */
const settlingTo =
  (state: BranchState) =>
  (
    branches: BranchView,
    boxes: readonly BranchBox[],
    isComplete: BoxCompletion
  ): BranchView =>
    Array.reduce(boxes, branches, (settled, box) =>
      withBranch(settled, box, state, isComplete)
    );

/** `branches` with each of `boxes` open, or `branches` itself where they are open already. */
export const openedBranches = settlingTo("open");

/**
 * `branches` with each of `boxes` closed, or `branches` itself where they
 * are closed already. A box whose item is not complete is closed by its base
 * and keeps no override, so it opens once its item is complete.
 */
export const closedBranches = settlingTo("closed");

/**
 * `branches` with each of `boxes` held open as a choice of the reader's,
 * whatever its item's progress, or `branches` itself where each is held open
 * already.
 */
export const heldOpenBranches = (
  branches: BranchView,
  boxes: readonly BranchBox[]
): BranchView =>
  Array.match(
    boxes.filter((box) => branches.overrides.get(box.key) !== "open"),
    {
      onEmpty: () => branches,
      onNonEmpty: (held) => ({
        base: branches.base,
        overrides: new Map([
          ...branches.overrides,
          ...held.map((box): readonly [string, BranchState] => [
            box.key,
            "open",
          ]),
        ]),
      }),
    }
  );

/**
 * `branches` with every box above each of `keys` open, so the boxes of
 * `keys` show while every other branch stays as it was, or `branches` itself
 * where they are open already. A key `boxes` does not hold opens nothing.
 */
export const revealedBranches = (
  branches: BranchView,
  keys: readonly string[],
  boxes: ReadonlyMap<string, Pick<PlacedNode, "key" | "parentKeys">>,
  isComplete: BoxCompletion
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
  return openedBranches(branches, keys.flatMap(above), isComplete);
};

/**
 * The bases a save may hold. `outline`, which a save from before the
 * branches followed progress holds, opened only the boxes laid out from no
 * other.
 */
const StoredBaseSchema = Schema.Literals(["outline", "progress", "expanded"]);

/**
 * The base each saved base reads as. A save under `outline` reads as
 * `progress`, keeping the boxes its reader opened and closed.
 */
const READ_BASE = {
  expanded: "expanded",
  outline: "progress",
  progress: "progress",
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
 * reads as `PROGRESS_BRANCHES`, and a key no box on the map holds any more
 * stays in the record and opens or closes nothing.
 */
export const decodeBranches = (text: string): BranchView =>
  Option.match(decodeStoredBranches(text), {
    onNone: () => PROGRESS_BRANCHES,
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
