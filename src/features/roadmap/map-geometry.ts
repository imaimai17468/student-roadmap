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
 * Whether a line starting at `start` and moving `delta` along one axis lies
 * outside `min` to `max` on that axis for its whole length, which only a
 * line that does not move along the axis can.
 */
const staysOutside = (start: number, delta: number, min: number, max: number) =>
  delta === 0 && (start < min || start > max);

/**
 * Where, as a fraction of its length, a line starting at `start` and moving
 * `delta` along one axis meets the part of that axis from `min` to `max`:
 * `pick` of the fractions at which it reaches `min` and `max`, or `still`
 * for a line that does not move along the axis and does not stay outside it.
 */
const makeAxisMeeting =
  (pick: (first: number, second: number) => number, still: number) =>
  (start: number, delta: number, min: number, max: number): number => {
    if (delta === 0) {
      return still;
    }
    return pick((min - start) / delta, (max - start) / delta);
  };

/** Where a line enters the part of an axis, which a line that does not move along it is inside from before its start. */
const findEntry = makeAxisMeeting(Math.min, -Infinity);

/** Where a line leaves the part of an axis, which a line that does not move along it is inside to past its end. */
const findExit = makeAxisMeeting(Math.max, Infinity);

/** Whether the line from `from` to `to` passes through a box of `size` centred on `centre`, its edge included. */
export const crossesBox = (
  from: Point,
  to: Point,
  centre: Point,
  size: BoxSize
): boolean => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const left = centre.x - size.width / 2;
  const right = centre.x + size.width / 2;
  const top = centre.y - size.height / 2;
  const bottom = centre.y + size.height / 2;
  return (
    !staysOutside(from.x, dx, left, right) &&
    !staysOutside(from.y, dy, top, bottom) &&
    Math.max(
      0,
      findEntry(from.x, dx, left, right),
      findEntry(from.y, dy, top, bottom)
    ) <=
      Math.min(
        1,
        findExit(from.x, dx, left, right),
        findExit(from.y, dy, top, bottom)
      )
  );
};

/** The lines among `lines` that pass through a box of `size` centred on `centre`, its edge included. */
export const filterLinesCrossing = <
  Line extends { readonly from: Point; readonly to: Point },
>(
  lines: readonly Line[],
  centre: Point,
  size: BoxSize
): readonly Line[] =>
  lines.filter((line) => crossesBox(line.from, line.to, centre, size));
