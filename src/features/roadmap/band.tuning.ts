import type { Halftone } from "./band-halftone.ts";

/**
 * How the lesson card's band fades into the card, in CSS pixels: a solid top,
 * then rows of circles drawn from square pixels on a grid, full and touching
 * in the first row and shrinking row by row until they are gone.
 */
export const BAND_HALFTONE = {
  /** The grid the circles sit on, one circle to a cell. */
  cell: 12,
  /** How far down the circles take to shrink away, at the shallowest and deepest columns. */
  depth: { min: 18, range: 28 },
  /** The band's height, which is also the notch's. */
  height: 116,
  /** The radius below which a circle draws nothing, in pixels. */
  minRadius: 0.4,
  /** The side of one square pixel a circle is drawn from. */
  pixel: 2,
  /**
   * A circle's radius in pixels where the circles start, as a share of half a
   * cell. Above 1 the circles fill their cells' corners, so the first row
   * joins the solid part without a gap.
   */
  radiusScale: 1.45,
  /** How far down the band stays solid before the circles start. */
  solidHeight: 70,
  /**
   * The waves summed to vary that depth across the band, each as a weight, a
   * wavelength in pixels, and a phase. They add to 0.5 at rest.
   */
  waves: [
    { phase: 0, wavelength: 90, weight: 0.28 },
    { phase: 1.3, wavelength: 37, weight: 0.14 },
    { phase: 0.4, wavelength: 15, weight: 0.08 },
  ],
  /** The widest card the band is drawn for; a wider card shows the last column's edge. */
  width: 3840,
} satisfies Halftone;
