import { Number } from "effect";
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
 * Nudges overlapping boxes apart, `rounds` times. Each round moves every box
 * by the sum of the pushes all the others give it, so `box` is the size a box
 * takes including the gap to keep around it.
 */
export const separateBoxes = <T extends Point>(
  points: readonly T[],
  box: BoxSize,
  rounds: number
): readonly T[] => {
  if (rounds < 1) {
    return points;
  }
  const moved = points.map((point, index) => {
    const pushes = points.map((other, otherIndex) =>
      pushAway(point, other, box, Math.sign(index - otherIndex))
    );
    return {
      ...point,
      x: point.x + Number.sumAll(pushes.map((push) => push.x)),
      y: point.y + Number.sumAll(pushes.map((push) => push.y)),
    };
  });
  return separateBoxes(moved, box, rounds - 1);
};
