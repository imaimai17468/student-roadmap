import type { Bounds, Point } from "./graph.ts";
import { HIGHLIGHT_GEOMETRY, NODE_SIZE, SHORT_SCREEN } from "./map.tuning.ts";
import type { Motion } from "./motion.ts";
import type { Goal } from "./start-guide.ts";
import { itemIdsOf } from "./start-guide.ts";
import type { Rect, Size } from "./viewport.ts";

/** What the map highlights: nothing, or the items that lead to a goal, and how the highlight comes in. */
export type MapHighlight =
  | { readonly kind: "none" }
  | { readonly goal: Goal; readonly kind: "goal"; readonly motion: Motion };

export const NO_HIGHLIGHT: MapHighlight = { kind: "none" };

/** The items `highlight` makes stand out, none where nothing is highlighted. */
export const highlightedIdsOf = (
  highlight: MapHighlight
): readonly string[] => {
  if (highlight.kind === "none") {
    return [];
  }
  return itemIdsOf(highlight.goal);
};

/** The room left undimmed around a box centred on `centre`, in graph units. */
export const highlightHoleOf = (centre: Point): Bounds => {
  const width = NODE_SIZE.width + HIGHLIGHT_GEOMETRY.holePadding * 2;
  const height = NODE_SIZE.height + HIGHLIGHT_GEOMETRY.holePadding * 2;
  return {
    height,
    width,
    x: centre.x - width / 2,
    y: centre.y - height / 2,
  };
};

const traceHole = ({ height, width, x, y }: Bounds): string => {
  const radius = HIGHLIGHT_GEOMETRY.holeRadius;
  const across = width - radius * 2;
  const down = height - radius * 2;
  const corner = (dx: number, dy: number) =>
    `a ${radius} ${radius} 0 0 1 ${dx} ${dy}`;
  return [
    `M ${x + radius} ${y} h ${across} ${corner(radius, radius)}`,
    `v ${down} ${corner(-radius, radius)}`,
    `h ${-across} ${corner(-radius, -radius)}`,
    `v ${-down} ${corner(radius, -radius)} Z`,
  ].join(" ");
};

/**
 * The outline of `area` followed by those of the holes around the boxes
 * centred on `centres`, which the even-odd rule leaves out of its fill. One
 * path dims the map, so what it dims is not drawn again.
 */
export const highlightVeilOf = (
  area: Bounds,
  centres: readonly Point[]
): string =>
  [
    `M ${area.x} ${area.y} h ${area.width} v ${area.height} h ${-area.width} Z`,
    ...centres.map((centre) => traceHole(highlightHoleOf(centre))),
  ].join(" ");

/** Where on screen the highlighted items are brought, and the room they are fitted into. */
interface HighlightFrame {
  readonly anchor: Point;
  readonly room: Size;
}

/** What is kept clear at the left and the bottom of a screen of that size, on one of which the map's controls stand. */
const clearedOn = ({ height }: Size) => {
  const { controls, margin } = HIGHLIGHT_GEOMETRY;
  if (height <= SHORT_SCREEN) {
    return { bottom: controls, left: margin };
  }
  return { bottom: margin, left: controls };
};

/** The part of `rect`, the map's box on screen, that neither the bar nor the map's controls cover. */
export const highlightFrameOf = (rect: Rect): HighlightFrame => {
  const { margin, top } = HIGHLIGHT_GEOMETRY;
  const { bottom, left } = clearedOn(rect);
  const room = {
    height: rect.height - top - bottom,
    width: rect.width - left - margin,
  };
  return {
    anchor: {
      x: rect.left + left + room.width / 2,
      y: rect.top + top + room.height / 2,
    },
    room,
  };
};
