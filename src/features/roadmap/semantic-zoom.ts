import { Array, Option, Order, pipe } from "effect";
import type { BoxCompletion, BranchBase, BranchView } from "./branches.ts";
import { toggledBranch } from "./branches.ts";
import type { Bounds, PlacedNode, Point } from "./graph.ts";
import { SEMANTIC_ZOOM } from "./map.tuning.ts";
import type { BranchMark, MapReach } from "./shown-map.ts";
import { WHOLE_REACH } from "./shown-map.ts";
import type { Size, View } from "./viewport.ts";
import { pixelsPerUnit, zoomAt } from "./viewport.ts";

/**
 * How much the map draws at the zoom it is at. `overview` draws the boxes the
 * drawing starts from and the regions laid out from them, `region` the
 * branches one level further, and `detail` every branch the reader opened.
 */
export type ZoomGrain = "overview" | "region" | "detail";

/** The grains past the overview, which each begin at a label size. */
export type NearerGrain = Exclude<ZoomGrain, "overview">;

const NEARER_GRAINS: readonly NearerGrain[] = ["region", "detail"];

/** The label size, in CSS pixels, each grain past the overview begins at. */
const GRAIN_START = {
  detail: SEMANTIC_ZOOM.detailLabel,
  region: SEMANTIC_ZOOM.regionLabel,
} satisfies Record<NearerGrain, number>;

/**
 * How many levels below a start box each grain opens branches to, or none
 * where it opens every branch the reader opened.
 */
const GRAIN_DEPTH = {
  detail: Option.none(),
  overview: Option.some(1),
  region: Option.some(2),
} satisfies Record<ZoomGrain, Option.Option<number>>;

/**
 * Whether the zoom limits how deep the branches open under each base: the
 * branches progress opens and what the reader opened from them are limited,
 * and 「すべて展開」 shows every branch at every zoom.
 */
const LIMITS_BASE = {
  expanded: false,
  progress: true,
} satisfies Record<BranchBase, boolean>;

/**
 * The grains ordered from the farthest zoom out to the nearest, by their
 * place in `NEARER_GRAINS`, which the overview ranks below at -1.
 */
const BY_NEARNESS = Order.mapInput(Order.Number, (grain: ZoomGrain) => {
  const ladder: readonly ZoomGrain[] = NEARER_GRAINS;
  return ladder.indexOf(grain);
});

/** How many CSS pixels tall a box's label stands on `screen` under `view`. */
export const labelPixelsOn = (
  view: View,
  viewBox: Bounds,
  screen: Size
): number => SEMANTIC_ZOOM.label * pixelsPerUnit(viewBox, screen) * view.scale;

/** The nearest grain whose start, multiplied by `factor`, `labelPixels` reaches. */
const grainReached = (labelPixels: number, factor: number): ZoomGrain =>
  pipe(
    NEARER_GRAINS,
    Array.findLast((grain) => labelPixels >= GRAIN_START[grain] * factor),
    Option.getOrElse((): ZoomGrain => "overview")
  );

/**
 * The grain after the label has come to `labelPixels` pixels tall from
 * `current`. A nearer grain is entered once the label passes its start by
 * `SEMANTIC_ZOOM.hysteresis`, and a grain is kept until the label falls below
 * its start by as much.
 */
export const grainAfter = (
  current: ZoomGrain,
  labelPixels: number
): ZoomGrain => {
  const { hysteresis } = SEMANTIC_ZOOM;
  const held = Order.min(BY_NEARNESS)(
    current,
    grainReached(labelPixels, 1 / hysteresis)
  );
  return Order.max(BY_NEARNESS)(held, grainReached(labelPixels, hysteresis));
};

/**
 * The farthest grain past the overview that opens a box `depth` levels below
 * a start box, the grain a zoom in reaches to show the branch below a box the
 * zoom simplified.
 */
export const grainOpening = (depth: number): NearerGrain =>
  pipe(
    NEARER_GRAINS,
    Array.findFirst((grain) =>
      Option.exists(GRAIN_DEPTH[grain], (limit) => depth < limit)
    ),
    Option.getOrElse((): NearerGrain => "detail")
  );

/** Whether `grain` hides any branch the reader opened, under some base. */
export const grainHides = (grain: ZoomGrain): boolean =>
  Option.isSome(GRAIN_DEPTH[grain]);

/**
 * How many levels below a start box the branches open at `grain` where they
 * start from `base`, or none where the zoom limits none of them.
 */
const limitAt = (grain: ZoomGrain, base: BranchBase): Option.Option<number> =>
  pipe(
    GRAIN_DEPTH[grain],
    Option.filter(() => LIMITS_BASE[base])
  );

/**
 * How deep the branches open at `grain` where the branches start from
 * `base`, keeping open the branches above a box `isKept` names.
 */
export const reachOf = (
  grain: ZoomGrain,
  base: BranchBase,
  isKept: (box: { readonly key: string }) => boolean
): MapReach =>
  Option.match(limitAt(grain, base), {
    onNone: () => WHOLE_REACH,
    onSome: (depth): MapReach => ({ depth, isKept, kind: "limited" }),
  });

/**
 * `view` zoomed in around the graph point `target`, which stays where it is
 * on screen, until the label stands past the start of `grain` by the square
 * of the hysteresis, so the map reaches `grain` and stays there. A view already that
 * near stays where it is.
 */
export const revealingView = (
  view: View,
  grain: NearerGrain,
  target: Point,
  viewBox: Bounds,
  screen: Size
): View => {
  const wanted = GRAIN_START[grain] * SEMANTIC_ZOOM.hysteresis ** 2;
  const factor = wanted / labelPixelsOn(view, viewBox, screen);
  return zoomAt(view, Math.max(1, factor), {
    x: target.x * view.scale + view.x,
    y: target.y * view.scale + view.y,
  });
};

/**
 * The keys of the boxes keyed `keys` and of every box above them, sorted, so
 * the branches leading to those boxes stay open at `grain`, or none where
 * `grain` limits no branch from `base`. A key `boxes` does not hold adds
 * nothing.
 */
export const keptPathOf = (
  grain: ZoomGrain,
  base: BranchBase,
  keys: readonly string[],
  boxes: ReadonlyMap<string, { readonly parentKeys: readonly string[] }>
): readonly string[] => {
  if (Option.isNone(limitAt(grain, base))) {
    return [];
  }
  const pathTo = (key: string): readonly string[] =>
    Option.match(Option.fromNullishOr(boxes.get(key)), {
      onNone: () => [],
      onSome: (box) => [key, ...box.parentKeys.flatMap(pathTo)],
    });
  return [...new Set(keys.flatMap(pathTo))].toSorted();
};

/**
 * The branches a press on the toggle below `box` leaves, where `mark` is how
 * the toggle shows the branch now: a branch the zoom simplifies is open
 * already and stays as it is, and any other is closed or opened.
 */
export const pressedBranches = (
  branches: BranchView,
  box: Pick<PlacedNode, "key">,
  mark: BranchMark,
  isComplete: BoxCompletion
): BranchView => {
  if (mark.kind === "simplified") {
    return branches;
  }
  return toggledBranch(branches, box, isComplete);
};

/**
 * The grain a zoom in must reach to show the branch below the box keyed
 * `key`, as `branches` marks it, listed alone, or nothing where the zoom does
 * not hide that branch.
 */
export const grainsToReveal = (
  branches: ReadonlyMap<string, BranchMark>,
  key: string
): readonly NearerGrain[] =>
  pipe(
    Option.fromNullishOr(branches.get(key)),
    Option.filter(
      (shown): shown is Extract<BranchMark, { kind: "simplified" }> =>
        shown.kind === "simplified"
    ),
    Option.map((simplified) => grainOpening(simplified.depth)),
    Option.toArray
  );

/**
 * The keys of the box an element on the map belongs to, read from its data
 * attributes: a box's own element carries `boxKey` and its branch toggle
 * `toggleKey`.
 */
export const boxKeysOf = (dataset: {
  readonly boxKey?: string;
  readonly toggleKey?: string;
}): readonly string[] =>
  [dataset.boxKey, dataset.toggleKey].flatMap((key) =>
    Option.toArray(Option.fromNullishOr(key))
  );
