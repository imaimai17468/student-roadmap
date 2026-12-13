import { Array } from "effect";
import { EDGE_WAVE } from "./edge.tuning.ts";

export interface LinePoint {
  readonly x: number;
  readonly y: number;
}

/**
 * One sine wave of a line's bend: its weight, and the range of half
 * wavelengths it fits across the line, from `start` to `start + spread`.
 */
export interface Wave {
  readonly spread: number;
  readonly start: number;
  readonly weight: number;
}

/**
 * How a line bends: the largest sideways offset, the share of the line's
 * length that caps it on a short line, how many steps the line is sampled
 * at, and the waves summed for the offset.
 */
export interface LineWave {
  readonly lengthShare: number;
  readonly maxOffset: number;
  readonly segments: number;
  readonly waves: readonly Wave[];
}

/** The modulus of the Park-Miller generator, the prime 2^31 - 1. */
const SEED_MODULUS = 2_147_483_647;

const UTF8 = new TextEncoder();

/** Hashes `key`'s UTF-8 bytes into a state in [1, SEED_MODULUS). */
const hashKey = (key: string): number =>
  Array.reduce(
    UTF8.encode(key),
    0,
    (hash, byte) => (hash * 31 + byte) % (SEED_MODULUS - 1)
  ) + 1;

/** Steps the Park-Miller generator from `state` to the next state. */
const stirState = (state: number): number => (state * 48_271) % SEED_MODULUS;

/** Turns a state into a number in (0, 1). */
const toUnit = (state: number): number => state / SEED_MODULUS;

/**
 * Pairs each wave with the state its phase is drawn from; the state after it
 * gives the wave's length, so each wave steps the generator twice.
 */
const seedWaves = (
  waves: readonly Wave[],
  key: string
): readonly (readonly [Wave, number])[] =>
  Array.zip(
    waves,
    Array.drop(
      Array.scan(waves, hashKey(key), (state) => stirState(stirState(state))),
      1
    )
  );

/**
 * Samples a line from `from` to `to` at `wave.segments` even steps. Each
 * point is pushed sideways by the waves, with phases and lengths that `key`
 * picks, under a half sine that is zero at both ends, so the line starts and
 * ends exactly on `from` and `to`. A line of no length keeps every point on
 * `from`.
 */
export const sampleHandLine = (
  from: LinePoint,
  to: LinePoint,
  key: string,
  wave: LineWave
): Array.NonEmptyReadonlyArray<LinePoint> => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.max(Math.hypot(dx, dy), Number.EPSILON);
  const amplitude = Math.min(wave.maxOffset, length * wave.lengthShare);
  const seeded = seedWaves(wave.waves, key);
  return Array.makeBy(wave.segments + 1, (index) => {
    const along = index / wave.segments;
    const offset =
      amplitude *
      Math.sin(Math.PI * along) *
      Array.reduce(
        seeded.map(
          ([{ spread, start, weight }, state]) =>
            weight *
            Math.sin(
              (start + toUnit(stirState(state)) * spread) * Math.PI * along +
                toUnit(state) * 2 * Math.PI
            )
        ),
        0,
        (sum, term) => sum + term
      );
    return {
      x: from.x + dx * along - (dy / length) * offset,
      y: from.y + dy * along + (dx / length) * offset,
    };
  });
};

const formatPoint = (point: LinePoint): string =>
  `${point.x.toFixed(1)} ${point.y.toFixed(1)}`;

/**
 * Draws an SVG path through `points` as a Catmull-Rom spline turned into cubic
 * curves, one curve between each pair of neighbours; at either end the end
 * point stands in for the missing neighbour beyond it. The pairs before each
 * curve run one longer than the pairs after it, and `zipWith` stops at the
 * shorter, the one curve per pair of neighbours.
 */
export const drawSmoothPath = (
  points: Array.NonEmptyReadonlyArray<LinePoint>
): string => {
  const first = Array.headNonEmpty(points);
  const last = Array.lastNonEmpty(points);
  const ends = points.slice(1);
  const curves = Array.zipWith(
    Array.zip([first, ...points], points),
    Array.zip(ends, [...ends.slice(1), last]),
    (
      [before, start]: readonly [LinePoint, LinePoint],
      [end, after]: readonly [LinePoint, LinePoint]
    ) => {
      const control = {
        x: start.x + (end.x - before.x) / 6,
        y: start.y + (end.y - before.y) / 6,
      };
      const returning = {
        x: end.x - (after.x - start.x) / 6,
        y: end.y - (after.y - start.y) / 6,
      };
      return `C ${formatPoint(control)} ${formatPoint(returning)} ${formatPoint(end)}`;
    }
  );
  return [`M ${formatPoint(first)}`, ...curves].join(" ");
};

/**
 * Draws a line as if by hand from `from` to `to`: it bends gently between
 * them and the same way every time for the same `key`.
 */
export const drawHandLine = (
  from: LinePoint,
  to: LinePoint,
  key: string
): string => drawSmoothPath(sampleHandLine(from, to, key, EDGE_WAVE));
