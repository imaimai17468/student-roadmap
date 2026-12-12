import type { Tier } from "./graph.ts";

/** The size of a node's box in graph units, which the drawing and the layout share. */
export const NODE_SIZE = { height: 60, width: 196 };

/** A node's box as an SVG rect centred on the node, with its rounded corners. */
export const BOX_RECT = {
  height: NODE_SIZE.height,
  rx: 14,
  width: NODE_SIZE.width,
  x: -NODE_SIZE.width / 2,
  y: -NODE_SIZE.height / 2,
};

/**
 * The room a box takes when the layout pulls overlapping boxes apart: its own
 * size and the gap kept clear around it, in graph units.
 */
export const SEPARATION_BOX = {
  height: NODE_SIZE.height + 24,
  width: NODE_SIZE.width + 24,
};

/**
 * How far each tier sits from the hub, in graph units. The hub is tier 0, so
 * it sits on the centre, a hair off zero so the sideways step along a ring
 * still divides by its radius.
 */
export const RING_RADII = {
  0: Number.EPSILON,
  1: 300,
  2: 550,
  3: 800,
  4: 1050,
} satisfies Record<Tier, number>;

/** How far apart siblings on one ring start, measured along the ring. */
export const SIBLING_GAP = 230;

/** How many rounds of nudging the layout spends pulling overlapping boxes apart. */
export const SEPARATION_ROUNDS = 80;

/** The room left around the outermost boxes when the whole map is shown. */
export const BOUNDS_PADDING = 40;

export const MIN_SCALE = 0.6;
export const MAX_SCALE = 6;

/**
 * How many CSS pixels a graph unit should take at least for a node's label to
 * stay readable, which the first view on a small screen zooms in to reach.
 */
export const READABLE_PIXELS_PER_UNIT = 0.62;

/** How far an arrow key moves the view, in viewBox units. */
export const PAN_STEP = 80;

/** How much one press of + or - zooms. */
export const KEY_ZOOM_STEP = 1.25;

/** How far the wheel has to turn, in `deltaY`, to zoom by a factor of e. */
export const WHEEL_ZOOM_DISTANCE = 400;

/** The CSS width at which the detail panel moves from the bottom to the side. */
export const WIDE_SCREEN = 768;

/** The width of the side panel, `md:w-104` in the page, in CSS pixels. */
export const DETAIL_PANEL_WIDTH = 416;

/** The share of the screen's height the bottom sheet may cover. */
export const DETAIL_SHEET_SHARE = 0.55;

/** Client pixels a pointer may move and still count as a tap. */
export const TAP_SLOP = 6;

/** How long the view takes to move to an item picked with a pointer, in milliseconds. */
export const GLIDE_DURATION = 400;
