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
 * The room a box takes against the boxes of another comb's block, in graph
 * units: wide enough that no branch of one tree reaches in between the
 * branches of the next, and the trees read as apart. A line between two
 * blocks keeps out of the same room.
 */
export const BLOCK_SEPARATION_BOX = {
  height: NODE_SIZE.height + 200,
  width: NODE_SIZE.width + 200,
};

/** Half of `SEPARATION_BOX` each way, the room a box keeps round its centre. */
export const SEPARATION_HALF = {
  height: SEPARATION_BOX.height / 2,
  width: SEPARATION_BOX.width / 2,
};

/**
 * The rings the tiers past the hub sit on at the least, in graph units: the
 * first ring's distance from the hub, and how far each ring lies beyond the
 * one inside it.
 */
export const RINGS = { first: 270, step: 230 };

/**
 * The angle, in radians, left empty between one category's tracks and the
 * next one's, which keeps the categories' sectors apart.
 */
export const CATEGORY_GAP = (8 * Math.PI) / 180;

/**
 * Where a category's sector starts from the hub, and how far past the ring of
 * its outermost node it ends, in graph units.
 */
export const SECTOR_RADII = { beyondOutermost: 120, inner: 160 };

/**
 * A category's name. It is drawn as large as the roomiest clear spot inside
 * each sector allows, from `smallest` to `largest` graph units, every name at
 * the size of the tightest of those spots, and never larger on screen than
 * `screenSize` CSS pixels, which holds it inside its spot once the view is
 * zoomed in. Both ends of that range are raised, where it is larger, to the
 * size that draws the name `readableSize` CSS pixels tall when the sectors
 * fill `SMALLEST_SCREEN`. The name is set at `largest` and scaled to its
 * size. `letterSpacing` is the space added after each character as a share
 * of the size. `clearance` is the room, in graph units, kept between the
 * name and a box, a line, the hub's ring and the edge of its sector. The
 * name is tried on `rings` rings `ringStep` graph units apart out from the
 * hub, at `sides` spots on each, `sideShare` of its sector's angle apart, and
 * where a line or the sector's edge limits its room at a spot, the room is
 * found by halving the range of sizes `sizeHalvings` times. Where no spot
 * holds the least size of that range, it sits `offset` graph units beyond
 * the sector's outer edge.
 */
export const CATEGORY_LABEL = {
  clearance: 32,
  largest: 480,
  letterSpacing: 0.04,
  offset: 28,
  readableSize: 8,
  ringStep: 40,
  rings: 120,
  screenSize: 24,
  sideShare: 0.025,
  sides: 41,
  sizeHalvings: 7,
  smallest: 160,
};

/** The smallest screen, in CSS pixels, the whole map is meant to be read on. */
export const SMALLEST_SCREEN = { height: 844, width: 390 };

/** How many steps along a sector's outer arc the map's bounds are measured at. */
export const ARC_SAMPLES = 24;

/** One degree, in radians. */
const DEGREE = Math.PI / 180;

/**
 * How the layout looks for a nearer spot for each comb's block: how many
 * times every block is tried, how many distances out from its least one, the
 * angles it may turn around the hub, its own first, and how many halvings
 * refine the first clear distance. `stepsBeyond` is how many more distances
 * are tried from where the block stands on out, which lets one standing across
 * another's line get out of its way.
 */
export const PACKING_SEARCH = {
  passes: 2,
  refinements: 4,
  steps: 12,
  stepsBeyond: 12,
  turns: [0, 6, -6, 12, -12].map((degrees) => degrees * DEGREE),
};

/** How many rounds of nudging the layout spends pulling overlapping boxes apart. */
export const SEPARATION_ROUNDS = 80;

/** The room left around the outermost boxes when the whole map is shown. */
export const BOUNDS_PADDING = 40;

export const MIN_SCALE = 0.6;
export const MAX_SCALE = 24;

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

/**
 * How long the view takes to move in from the whole map when the page opens,
 * in milliseconds. It zooms in about 6 times on a 2560-pixel-wide screen and 24
 * times on a phone, which `GLIDE_DURATION` is too short for the eye to follow.
 */
export const OPENING_GLIDE_DURATION = 900;

/** The most a glide moves on in one frame, in milliseconds, however long the page took to draw it. */
export const LONGEST_GLIDE_FRAME = 34;

/**
 * The map tour's geometry. `holePadding` is the room left around the items a
 * step lights up, in graph units, and `holeRadius` the hole's corner radius.
 * The lit items are brought to `anchorShare` of the screen's height, inside a
 * box `roomShare` of its height tall, which leaves the space below them for
 * the explanation. `cardGap` and `screenMargin`, in CSS pixels, keep the
 * explanation off the hole and off the screen's edges.
 */
export const TOUR_GEOMETRY = {
  anchorShare: 0.32,
  cardGap: 16,
  holePadding: 18,
  holeRadius: 22,
  roomShare: 0.4,
  screenMargin: 12,
};

/** The height, in CSS pixels, up to which the map's controls stand in a row along the bottom, as the page's stylesheet sets them. */
export const SHORT_SCREEN = 488;

/**
 * The map while it highlights items. `holePadding` is the room left undimmed
 * around each box, in graph units, short of the next box, and `holeRadius`
 * its corner radius. The items are fitted into what `margin` CSS pixels leave
 * of the screen, below `top`, the bar naming what is highlighted, and clear of
 * `controls`, how far the map's controls reach in from the edge they stand on.
 */
export const HIGHLIGHT_GEOMETRY = {
  controls: 76,
  holePadding: 8,
  holeRadius: 20,
  margin: 20,
  top: 80,
};

/**
 * How far a comb must face off the horizontal, as a sine, to hang straight
 * up or down rather than across.
 */
export const COMB_UPRIGHT = 0.4;

/**
 * The arch 手段駆動 hangs its fields on. Its bus follows the top of an ellipse
 * reaching `spread` times as far to each side as the outermost field stands,
 * and `rise` times that far up, so the fields stand along the outside of the
 * fan and leave its middle to the other branches.
 */
export const COMB_ARCH = { rise: 0.9, spread: 1.15 };

/**
 * How much further out than its angle needs an arch's block starts, in graph
 * units, which leaves it outside the branches beside it. The packing then
 * brings it in, looking for a clear spot no further out than this start.
 */
export const ARCH_APPROACH = 6000;

/** How much of a Japanese character's width a Latin letter, a digit or a space takes in a node's label. */
export const LABEL_HALF_WIDTH = 0.55;

/**
 * The room, in graph units, an item with a comb of its own keeps clear past
 * each side and past its far end, so the items of two neighbouring groups
 * read as two groups.
 */
export const COMB_GROUP_GAP = 56;

/**
 * How long, in milliseconds, the view must stay the same before the map is
 * drawn again at it. Until then a pan or a zoom moves and scales the map
 * already drawn.
 */
export const VIEW_SETTLE_MS = 150;

/**
 * How many times the map's width and height the SVG is drawn over, centred on
 * the map. The part past the map's edges is off screen until a pan or a zoom
 * out moves the drawing, so a zoom out around the map's centre by up to this
 * factor, or a pan by up to three quarters of a screen, still fills the map
 * before it is drawn again. Each of the map's GPU layers holds this many
 * squared screens of pixels, which a phone's GPU memory bounds.
 */
export const MAP_OVERSCAN = 2.5;

/**
 * How many times the map's width and height the middle of the drawing spans,
 * past which a pan or a zoom out starts drawing the map's layers again, one
 * on each frame, before the screen reaches the drawing's edge.
 */
export const MAP_REDRAW_AHEAD = 1.6;

/**
 * How many layers the map's boxes are split into. Drawing the map again at a
 * new view lays out every box's label, which takes several frames' time on a
 * phone; after a pan or a zoom the layers are drawn again one per frame, so
 * each frame lays out one layer's share.
 */
export const MAP_LAYER_COUNTS = { nodes: 6 };

/**
 * How much further out than the view the SVG is drawn when a zoom out leaves
 * the drawing. Until the zoom out catches up, the drawing is scaled up by up
 * to this factor and looks a little soft.
 */
export const ZOOM_OUT_LEAD = 2;

/**
 * How many times a glide has to zoom a drawing in before the map is drawn at
 * the glide's end while it still moves. A drawing scaled up less looks only a
 * little soft and waits until the view settles.
 */
export const SHARPEN_AHEAD_ZOOM = 2;
