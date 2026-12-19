import type { Point, Span } from "./graph.ts";
import type { BoxSize } from "./separation.ts";

const TURN = 2 * Math.PI;

/** The point `radius` from the hub at `angle`, clockwise from the right in radians. */
export const pointAt = (radius: number, angle: number): Point => ({
  x: radius * Math.cos(angle),
  y: radius * Math.sin(angle),
});

export const shift = (point: Point, by: Point): Point => ({
  x: point.x + by.x,
  y: point.y + by.y,
});

/**
 * Whether `point` lies inside `span` seen from the hub: its angle, counted
 * clockwise from where the span starts, comes no later than where it ends.
 */
export const isWithin = (span: Span, point: Point): boolean =>
  span.from +
    ((((Math.atan2(point.y, point.x) - span.from) % TURN) + TURN) % TURN) <=
  span.to;

/** The four corners of a box of `size` centred on `centre`. */
export const cornersOf = (centre: Point, size: BoxSize): readonly Point[] =>
  [centre.x - size.width / 2, centre.x + size.width / 2].flatMap((x) =>
    [centre.y - size.height / 2, centre.y + size.height / 2].map((y) => ({
      x,
      y,
    }))
  );

/**
 * The part of a line, as fractions of its length, whose position along one
 * axis lies between `min` and `max`, edges included, which is empty where it
 * never does.
 */
const axisRange = (
  start: number,
  delta: number,
  min: number,
  max: number
): readonly [number, number] => {
  if (delta === 0) {
    const isOutside = start < min || start > max;
    return [Number(isOutside), Number(!isOutside)];
  }
  const first = (min - start) / delta;
  const second = (max - start) / delta;
  return [Math.min(first, second), Math.max(first, second)];
};

/** Whether the line from `from` to `to` passes through a box of `size` centred on `centre`, its edge included. */
export const crossesBox = (
  from: Point,
  to: Point,
  centre: Point,
  size: BoxSize
): boolean => {
  const [xLow, xHigh] = axisRange(
    from.x,
    to.x - from.x,
    centre.x - size.width / 2,
    centre.x + size.width / 2
  );
  const [yLow, yHigh] = axisRange(
    from.y,
    to.y - from.y,
    centre.y - size.height / 2,
    centre.y + size.height / 2
  );
  return Math.max(0, xLow, yLow) <= Math.min(1, xHigh, yHigh);
};
