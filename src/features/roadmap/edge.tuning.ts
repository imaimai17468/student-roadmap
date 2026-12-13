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
