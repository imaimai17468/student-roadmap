import type { LineWave } from "./hand-line.shape.ts";

/**
 * How the map's lines bend, in graph units: the largest sideways offset, and
 * the share of a line's length that caps it on a short line.
 */
export const EDGE_WAVE = {
  /** The largest sideways offset as a share of the edge's length. */
  lengthShare: 1 / 30,
  /** The largest sideways offset on a long edge. */
  maxOffset: 8,
  /** How many straight-line steps the edge is sampled at before smoothing. */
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
 * The ink bleed on the map's lines, in graph units: a noise that roughens the
 * stroke's edge, and a blurred copy of the roughened stroke laid under it.
 */
export const EDGE_BLEED = {
  /** How fine the roughening noise is, in cycles per graph unit. */
  baseFrequency: 0.09,
  /** How far a little of the blur spreads past the stroke. */
  blurDeviation: 1.8,
  /** How strong the blurred copy is, as its alpha. */
  blurOpacity: 0.45,
  /** How far the noise pushes the stroke's edge. */
  displacement: 3.5,
  /** The noise's detail layers. */
  octaves: 2,
  /** The noise's seed, fixed so the edges look the same on every load. */
  seed: 3,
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

/**
 * The most device pixels the lines' ink filter may cover. WebKit draws
 * nothing for a filter over more than 4096 × 4096 of them, measured in
 * headless WebKit at pixel ratios 1, 2 and 3; the filter stays a tenth under
 * that.
 */
export const EDGE_FILTER_MAX_DEVICE_PIXELS = 4096 * 4096 * 0.9;
