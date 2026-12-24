import type { Point } from "./graph.ts";
import { LONGEST_GLIDE_FRAME } from "./map.tuning.ts";
import type { View } from "./viewport.ts";
import { centerOn, viewBoxToGraph } from "./viewport.ts";

/**
 * A move of the view from `from` to `to` that began at `startedAt` and takes
 * `duration`, both in milliseconds on the clock the frames report. The graph
 * point under `anchor`, in viewBox units, travels in a straight line while the
 * scale changes by the same ratio each step, so the move reads as one camera
 * moving rather than a pan and a zoom fighting.
 */
export interface Glide {
  readonly anchor: Point;
  readonly duration: number;
  readonly from: View;
  readonly startedAt: number;
  readonly to: View;
}

/** A quartic ease-in-out: slow, fast, slow, through 0.5 at the midpoint. */
export const easeInOut = (progress: number): number => {
  const offset = 2 * progress - 1;
  return 0.5 + 0.5 * Math.sign(offset) * (1 - (1 - Math.abs(offset)) ** 4);
};

/** The view `eased` of the way from `from` to `to`, where 0 is `from` and 1 is `to`. */
export const viewBetween = (
  from: View,
  to: View,
  anchor: Point,
  eased: number
): View => {
  const start = viewBoxToGraph(from, anchor);
  const end = viewBoxToGraph(to, anchor);
  return centerOn(
    from.scale * (to.scale / from.scale) ** eased,
    {
      x: start.x + (end.x - start.x) * eased,
      y: start.y + (end.y - start.y) * eased,
    },
    anchor
  );
};

/** The view a glide shows on a frame, and whether it has reached its end. */
type GlideFrame =
  | { readonly kind: "moving"; readonly view: View }
  | { readonly kind: "arrived"; readonly view: View };

/**
 * The frame of `glide` at `now`. A time before the start shows `from`, and
 * from its `duration` on the glide has arrived at `to` exactly.
 */
export const glideFrame = (glide: Glide, now: number): GlideFrame => {
  const elapsed = now - glide.startedAt;
  if (elapsed >= glide.duration) {
    return { kind: "arrived", view: glide.to };
  }
  const progress = Math.max(0, elapsed / glide.duration);
  return {
    kind: "moving",
    view: viewBetween(glide.from, glide.to, glide.anchor, easeInOut(progress)),
  };
};

/**
 * `glide` as it goes on at `now`, where its frame before was drawn at
 * `drawnAt`. The time past `LONGEST_GLIDE_FRAME` between the two is left out,
 * so a page too busy to draw, as it is while it starts, holds the view where
 * it was rather than skipping the way it would have moved.
 */
export const heldGlide = (
  glide: Glide,
  drawnAt: number,
  now: number
): Glide => ({
  ...glide,
  startedAt: glide.startedAt + Math.max(0, now - drawnAt - LONGEST_GLIDE_FRAME),
});
