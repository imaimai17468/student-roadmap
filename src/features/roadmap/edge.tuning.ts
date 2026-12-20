import type { LineRoughness, LineWave } from "./hand-line.shape.ts";

/**
 * How the map's lines bend, in graph units: the largest sideways offset, and
 * the share of a line's length that caps it on a short line.
 */
export const EDGE_WAVE = {
  /** The largest sideways offset as a share of the edge's length. */
  lengthShare: 1 / 30,
  /** The largest sideways offset on a long edge. */
  maxOffset: 8,
  /** The fewest straight steps an edge is drawn in, so a short edge still bends smoothly. */
  segments: 12,
  /**
   * The two sine waves summed for the offset, each as a weight and the range
   * of half-wavelengths across the edge, the start plus up to `spread` more,
   * picked per edge.
   */
  waves: [
    { spread: 0.8, start: 1, weight: 0.7 },
    { spread: 1.2, start: 2.2, weight: 0.3 },
  ],
} satisfies LineWave;

/**
 * How the map's inked strokes are roughened, in graph units, so the edge
 * wavers the way ink on paper does. The waves are short beside a line's bend,
 * and their weights add up to one.
 */
export const EDGE_ROUGHNESS = {
  /** The largest sideways shift of the stroke. */
  amplitude: 0.9,
  /** The most distance between two points the stroke is drawn through. */
  step: 2.5,
  waves: [
    { wavelength: 19, weight: 0.6 },
    { wavelength: 8, weight: 0.4 },
  ],
} satisfies LineRoughness;

/**
 * The faint halo the ink spreads under each line, in graph units: how far it
 * reaches past each side of the stroke, and its opacity.
 */
export const EDGE_HALO = {
  opacity: 0.07,
  spread: 1.6,
};

/**
 * How a line to an item that cannot be started yet is drawn: dashed, in graph
 * units, and faded.
 */
export const EDGE_LOCKED = {
  /** The length of a dash. */
  dash: 9,
  /** The gap between dashes. */
  gap: 7,
  /** The line's opacity. */
  opacity: 0.55,
};

/** How wide a line is drawn, in graph units, and the line touching the selected item. */
export const EDGE_WIDTH = {
  active: 3,
  line: 2,
};

/**
 * The CSS pixels a line's width and a locked line's dashes keep at least when
 * the view is zoomed out so far that their graph units would draw them
 * thinner or shorter, so a line and its dashes stay visible at any zoom.
 */
export const EDGE_MIN_PIXELS = {
  active: 1.5,
  dash: 4,
  gap: 3,
  line: 1,
};
