import type { Point } from "./graph.ts";
import { GLIDE_DURATION } from "./map.tuning.ts";
import type { View } from "./viewport.ts";
import { centerOn, viewBoxToGraph } from "./viewport.ts";

/**
 * A move of the view from `from` to `to` that began at `startedAt`, in
 * milliseconds on the clock the frames report. The graph point under
 * `anchor`, in viewBox units, travels in a straight line while the scale
 * changes by the same ratio each step, so the move reads as one camera
 * moving rather than a pan and a zoom fighting.
 */
export interface Glide {
  readonly anchor: Point;
  readonly from: View;
  readonly startedAt: number;
  readonly to: View;
}

/**
 * The quartic ease-in-out that `cubic-bezier(0.77, 0, 0.175, 1)` in the
 * stylesheet approximates: slow, fast, slow, through 0.5 at the midpoint.
 */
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
export type GlideFrame =
  | { readonly kind: "moving"; readonly view: View }
  | { readonly kind: "arrived"; readonly view: View };

/**
 * The frame of `glide` at `now`. A time before the start shows `from`, and
 * from `GLIDE_DURATION` on the glide has arrived at `to` exactly.
 */
export const glideFrame = (glide: Glide, now: number): GlideFrame => {
  const elapsed = now - glide.startedAt;
  if (elapsed >= GLIDE_DURATION) {
    return { kind: "arrived", view: glide.to };
  }
  const progress = Math.max(0, elapsed / GLIDE_DURATION);
  return {
    kind: "moving",
    view: viewBetween(glide.from, glide.to, glide.anchor, easeInOut(progress)),
  };
};
