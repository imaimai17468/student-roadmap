import { Array } from "effect";
import { EDGE_ROUGHNESS, EDGE_WAVE } from "./edge.tuning.ts";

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

/** One sine wave of a stroke's roughness: its length in graph units and its weight. */
export interface RoughWave {
  readonly wavelength: number;
  readonly weight: number;
}

/**
 * How a stroke's edge is roughened, in graph units: the largest sideways
 * shift, the distance between the points the stroke is drawn through, and
 * the waves summed for the shift, their weights adding up to one.
 */
export interface LineRoughness {
  readonly amplitude: number;
  readonly step: number;
  readonly waves: readonly RoughWave[];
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

/**
 * Samples the bent line from `from` to `to` that `sampleHandLine` draws, at
 * points `rough.step` apart or closer, each shifted sideways a little more by
 * the roughness waves, whose phases `key` picks. The shift fades in over the
 * first step and out over the last, so the line still starts and ends
 * exactly on `from` and `to`, and a line of no length keeps every point on
 * `from`.
 */
export const sampleRoughLine = (
  from: LinePoint,
  to: LinePoint,
  key: string,
  wave: LineWave,
  rough: LineRoughness
): Array.NonEmptyReadonlyArray<LinePoint> => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  const across = Math.max(length, Number.EPSILON);
  const segments = Math.max(wave.segments, Math.ceil(length / rough.step));
  const phases = Array.zip(
    rough.waves,
    Array.drop(Array.scan(rough.waves, hashKey(`${key}:rough`), stirState), 1)
  );
  return Array.map(
    sampleHandLine(from, to, key, { ...wave, segments }),
    (point, index) => {
      const along = (index / segments) * length;
      const fade = Math.min(
        1,
        along / rough.step,
        (length - along) / rough.step
      );
      const shift =
        rough.amplitude *
        fade *
        Array.reduce(
          phases,
          0,
          (sum, [{ wavelength, weight }, state]) =>
            sum +
            weight *
              Math.sin(
                (2 * Math.PI * along) / wavelength + toUnit(state) * 2 * Math.PI
              )
        );
      return {
        x: point.x - (dy / across) * shift,
        y: point.y + (dx / across) * shift,
      };
    }
  );
};

/** A length in tenths of a graph unit, written as short as SVG reads it. */
const formatTenths = (tenths: number): string =>
  `${tenths / 10}`.replace(/^(?<sign>-?)0\./u, "$<sign>.");

/** A point in whole tenths of a graph unit, the nearest to `point`. */
const inTenths = ({ x, y }: LinePoint): LinePoint => ({
  x: Math.round(x * 10),
  y: Math.round(y * 10),
});

/**
 * Draws an SVG path of straight steps through `points`, each step relative to
 * the one before. Every point is rounded to a tenth of a graph unit before the
 * steps are taken between them, so the rounding never adds up along the path
 * and the path ends on its last point.
 */
export const drawPolyline = (
  points: Array.NonEmptyReadonlyArray<LinePoint>
): string => {
  const tenths = points.map(inTenths);
  const first = inTenths(Array.headNonEmpty(points));
  const steps = Array.zipWith(
    tenths,
    tenths.slice(1),
    (before, point) =>
      `${formatTenths(point.x - before.x)} ${formatTenths(point.y - before.y)}`
  );
  const move = `M${formatTenths(first.x)} ${formatTenths(first.y)}`;
  return Array.match(steps, {
    onEmpty: () => move,
    onNonEmpty: (taken) => `${move}l${taken.join(" ")}`,
  });
};

/**
 * Draws a line as if by hand from `from` to `to`: it bends gently between
 * them, its edge wavers as ink does, and it is drawn the same way every time
 * for the same `key`.
 */
export const drawHandLine = (
  from: LinePoint,
  to: LinePoint,
  key: string
): string =>
  drawPolyline(sampleRoughLine(from, to, key, EDGE_WAVE, EDGE_ROUGHNESS));
