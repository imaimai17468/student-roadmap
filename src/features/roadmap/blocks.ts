import { Array } from "effect";
import type { Point } from "./graph.ts";
import { BLOCK_SIDEWAYS } from "./map.tuning.ts";

/**
 * A rectangle that moves as one, given by its edges, and where it stands in
 * the order blocks keep from left to right, which decides which way two
 * that overlap side by side part.
 */
export interface Block {
  readonly bottom: number;
  readonly left: number;
  readonly order: number;
  readonly right: number;
  readonly top: number;
}

const STILL: Point = { x: 0, y: 0 };

/**
 * How far `block` moves to stop overlapping `other`: half the overlap, since
 * `other` moves the other half, sideways in their `order` unless the
 * overlap across is `BLOCK_SIDEWAYS` times deeper than the overlap up and
 * down, so blocks standing up side by side part sideways and keep their
 * order. Up and down, the lower of the two moves down. Blocks that do not overlap push
 * nothing, and two on the same centre go opposite ways by `tieBreak`, 1 or
 * -1; a block compared with itself gets 0 and so pushes nothing.
 */
const pushAway = (block: Block, other: Block, tieBreak: number): Point => {
  const overlapX =
    Math.min(block.right, other.right) - Math.max(block.left, other.left);
  const overlapY =
    Math.min(block.bottom, other.bottom) - Math.max(block.top, other.top);
  if (overlapX < overlapY * BLOCK_SIDEWAYS) {
    return {
      x:
        (Math.sign(block.order - other.order) || tieBreak) *
        (Math.max(0, overlapX) / 2),
      y: 0,
    };
  }
  const apart = block.top + block.bottom - other.top - other.bottom;
  return {
    x: 0,
    y: (Math.sign(apart) || tieBreak) * (Math.max(0, overlapY) / 2),
  };
};

const movedBy = (block: Block, by: Point): Block => ({
  ...block,
  bottom: block.bottom + by.y,
  left: block.left + by.x,
  right: block.right + by.x,
  top: block.top + by.y,
});

const sum = (points: readonly Point[]): Point =>
  Array.reduce(points, STILL, (total, point) => ({
    x: total.x + point.x,
    y: total.y + point.y,
  }));

/**
 * How far each of `blocks` moves so none overlaps another, found by pushing
 * every overlapping pair half its overlap apart, `rounds` times.
 */
export const partBlocks = (
  blocks: readonly Block[],
  rounds: number
): readonly Point[] =>
  Array.reduce(
    Array.replicate(STILL, rounds),
    blocks.map(() => STILL),
    (offsets) => {
      const now = Array.zipWith(blocks, offsets, movedBy);
      return Array.zip(now, offsets).map(([block, offset], index) =>
        sum([
          offset,
          ...now.map((other, otherIndex) =>
            pushAway(block, other, Math.sign(index - otherIndex))
          ),
        ])
      );
    }
  );
