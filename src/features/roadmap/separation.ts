import { Array, Number } from "effect";
import type { Point } from "./graph.ts";

export interface BoxSize {
  readonly height: number;
  readonly width: number;
}

/**
 * How far the box at `point` has to move to stop overlapping the one at
 * `other`, gap included: half the overlap, since the other box moves the
 * other half, along whichever axis the overlap is shallower. Boxes that do not
 * overlap are pushed by nothing. Two boxes on the very same spot go opposite
 * ways by `tieBreak`, 1 or -1, and a box compared with itself gets 0.
 */
const pushAway = (
  point: Point,
  other: Point,
  box: BoxSize,
  tieBreak: number
): Point => {
  const dx = point.x - other.x;
  const dy = point.y - other.y;
  const overlapX = box.width - Math.abs(dx);
  const overlapY = box.height - Math.abs(dy);
  const depth = Math.max(0, Math.min(overlapX, overlapY)) / 2;
  if (overlapX < overlapY) {
    return { x: Math.sign(dx) * depth, y: 0 };
  }
  return { x: 0, y: (Math.sign(dy) || tieBreak) * depth };
};

/**
 * How far, in graph units, a push may move a box and still count as none,
 * a sixty-fourth of a unit, so rounding left over from adding up positions
 * stops the nudging.
 */
const SETTLED = 1 / 64;

/**
 * Nudges overlapping boxes apart, `rounds` times or until no box overlaps
 * another. Each round moves every box by the sum of the pushes all the
 * others give it, so `box` is the size a box takes including the gap to keep
 * around it.
 */
export const separateBoxes = <T extends Point>(
  points: readonly T[],
  box: BoxSize,
  rounds: number
): readonly T[] => {
  if (rounds < 1) {
    return points;
  }
  const pushes = points.map((point, index) =>
    points.map((other, otherIndex) =>
      pushAway(point, other, box, Math.sign(index - otherIndex))
    )
  );
  if (
    pushes.flat().every((push) => Math.abs(push.x) + Math.abs(push.y) < SETTLED)
  ) {
    return points;
  }
  const moved = Array.zipWith(points, pushes, (point, own) => ({
    ...point,
    x: point.x + Number.sumAll(own.map((push) => push.x)),
    y: point.y + Number.sumAll(own.map((push) => push.y)),
  }));
  return separateBoxes(moved, box, rounds - 1);
};
