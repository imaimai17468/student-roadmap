import { Array, Option, Order, pipe } from "effect";
import type { Bounds } from "./graph.ts";
import { SEMANTIC_ZOOM } from "./map.tuning.ts";
import type { MapReach } from "./shown-map.ts";
import { WHOLE_REACH } from "./shown-map.ts";
import type { Size, View } from "./viewport.ts";
import { pixelsPerUnit } from "./viewport.ts";

/**
 * How much the map draws at the zoom it is at. `overview` draws the boxes the
 * drawing starts from and the regions laid out from them, `region` the
 * branches one level further, and `detail` every box.
 */
export type ZoomGrain = "overview" | "region" | "detail";

/** The grains past the overview, which each begin at a label size. */
type NearerGrain = Exclude<ZoomGrain, "overview">;

const NEARER_GRAINS: readonly NearerGrain[] = ["region", "detail"];

/** The label size, in CSS pixels, each grain past the overview begins at. */
const GRAIN_START = {
  detail: SEMANTIC_ZOOM.detailLabel,
  region: SEMANTIC_ZOOM.regionLabel,
} satisfies Record<NearerGrain, number>;

/**
 * How many levels below a start box each grain draws, or none where it draws
 * them all.
 */
const GRAIN_DEPTH = {
  detail: Option.none(),
  overview: Option.some(1),
  region: Option.some(2),
} satisfies Record<ZoomGrain, Option.Option<number>>;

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

/** Whether `grain` leaves any box out. */
export const grainHides = (grain: ZoomGrain): boolean =>
  Option.isSome(GRAIN_DEPTH[grain]);

/**
 * How deep the map is drawn at `grain`, with the boxes laid out from each box
 * of `keptKeys` drawn at any depth.
 */
export const reachOf = (
  grain: ZoomGrain,
  keptKeys: ReadonlySet<string>
): MapReach =>
  Option.match(GRAIN_DEPTH[grain], {
    onNone: () => WHOLE_REACH,
    onSome: (depth): MapReach => ({ depth, keptKeys, kind: "limited" }),
  });

/**
 * The keys of the boxes keyed `keys` and of every box above them, sorted, so
 * those boxes stay drawn at `grain`, or none where `grain` leaves no box out.
 * A key `boxes` does not hold adds nothing.
 */
export const keptPathOf = (
  grain: ZoomGrain,
  keys: readonly string[],
  boxes: ReadonlyMap<string, { readonly parentKeys: readonly string[] }>
): readonly string[] => {
  if (!grainHides(grain)) {
    return [];
  }
  const pathTo = (key: string): readonly string[] =>
    Option.match(Option.fromNullishOr(boxes.get(key)), {
      onNone: () => [],
      onSome: (box) => [key, ...box.parentKeys.flatMap(pathTo)],
    });
  return [...new Set(keys.flatMap(pathTo))].toSorted();
};
