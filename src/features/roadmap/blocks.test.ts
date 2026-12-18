import { Array } from "effect";
import * as fc from "fast-check";
import { describe, expect, it } from "vite-plus/test";
import type { Block } from "./blocks.ts";
import { partBlocks } from "./blocks.ts";
import { BLOCK_SIDEWAYS, SEPARATION_ROUNDS } from "./map.tuning.ts";

const block = (
  left: number,
  top: number,
  width = 100,
  height = 100,
  order = left
): Block => ({
  bottom: top + height,
  left,
  order,
  right: left + width,
  top,
});

describe(partBlocks, () => {
  it("should leave blocks where they are when none overlaps another", () => {
    expect(partBlocks([block(0, 0), block(200, 0)], 3)).toStrictEqual([
      { x: 0, y: 0 },
      { x: 0, y: 0 },
    ]);
  });

  it("should part two blocks sideways by half their overlap each when they stand side by side", () => {
    expect(partBlocks([block(0, 0), block(80, 0)], 1)).toStrictEqual([
      { x: -10, y: 0 },
      { x: 10, y: 0 },
    ]);
  });

  it("should part two blocks sideways even when they overlap across a little deeper than up and down", () => {
    const deeper = 10 * BLOCK_SIDEWAYS - 1;
    expect(
      partBlocks([block(0, 0), block(100 - deeper, 90)], 1).map(({ x }) =>
        Math.sign(x)
      )
    ).toStrictEqual([-1, 1]);
  });

  it("should part two blocks up and down when they overlap across far deeper than up and down", () => {
    expect(partBlocks([block(0, 0), block(0, 90)], 1)).toStrictEqual([
      { x: 0, y: -5 },
      { x: 0, y: 5 },
    ]);
  });

  it("should part two blocks on the same spot in opposite ways when nothing tells them apart", () => {
    expect(partBlocks([block(0, 0), block(0, 0)], 1)).toStrictEqual([
      { x: -50, y: 0 },
      { x: 50, y: 0 },
    ]);
  });

  it("should part two blocks on the same row in opposite ways when they overlap more up and down", () => {
    expect(
      partBlocks([block(0, 0, 100, 10), block(0, 5, 100, 10)], 1)
    ).toStrictEqual([
      { x: 0, y: -2.5 },
      { x: 0, y: 2.5 },
    ]);
  });

  it("should part two flat blocks on the same spot up and down in opposite ways when nothing tells them apart", () => {
    expect(
      partBlocks([block(0, 0, 100, 10), block(0, 0, 100, 10)], 1)
    ).toStrictEqual([
      { x: 0, y: -5 },
      { x: 0, y: 5 },
    ]);
  });

  it("should part two blocks that overlap by a sliver sideways when they just overlap across", () => {
    expect(partBlocks([block(0, 0), block(99, 0)], 1)).toStrictEqual([
      { x: -0.5, y: 0 },
      { x: 0.5, y: 0 },
    ]);
  });

  it("should part two blocks that overlap by a sliver up and down when they just overlap one above the other", () => {
    expect(partBlocks([block(0, 0), block(0, 99)], 1)).toStrictEqual([
      { x: 0, y: -0.5 },
      { x: 0, y: 0.5 },
    ]);
  });

  it("should part two blocks up and down when they overlap across exactly the sideways share deeper", () => {
    expect(
      partBlocks([block(0, 0), block(100 - 10 * BLOCK_SIDEWAYS, 90)], 1)
    ).toStrictEqual([
      { x: 0, y: -5 },
      { x: 0, y: 5 },
    ]);
  });

  it("should part two blocks side by side in their order rather than where they stand when the two disagree", () => {
    expect(
      partBlocks([block(0, 0, 100, 100, 1), block(80, 0, 100, 100, 0)], 1)
    ).toStrictEqual([
      { x: 10, y: 0 },
      { x: -10, y: 0 },
    ]);
  });

  it("should move the lower of two blocks down when they overlap one above the other away from the top", () => {
    expect(partBlocks([block(0, 190), block(0, 100)], 1)).toStrictEqual([
      { x: 0, y: 5 },
      { x: 0, y: -5 },
    ]);
  });

  it("should stop pushing two blocks once they are apart when it runs more rounds", () => {
    expect(partBlocks([block(0, 0), block(0, 90)], 3)).toStrictEqual([
      { x: 0, y: -5 },
      { x: 0, y: 5 },
    ]);
  });

  it("should leave no two blocks overlapping after the map's rounds when blocks of any size start anywhere", () => {
    const blockArbitrary = fc
      .record({
        height: fc.integer({ max: 400, min: 40 }),
        left: fc.integer({ max: 600, min: -600 }),
        order: fc.integer({ max: 10, min: -10 }),
        top: fc.integer({ max: 600, min: -600 }),
        width: fc.integer({ max: 400, min: 40 }),
      })
      .map(({ height, left, order, top, width }) =>
        block(left, top, width, height, order)
      );
    fc.assert(
      fc.property(
        fc.array(blockArbitrary, { maxLength: 6, minLength: 2 }),
        (blocks) => {
          const moved = Array.zipWith(
            blocks,
            partBlocks(blocks, SEPARATION_ROUNDS),
            (from, by) => ({
              bottom: from.bottom + by.y,
              left: from.left + by.x,
              right: from.right + by.x,
              top: from.top + by.y,
            })
          );
          const overlapping = moved.flatMap((one, index) =>
            moved
              .slice(index + 1)
              .filter(
                (other) =>
                  Math.min(one.right, other.right) -
                    Math.max(one.left, other.left) >
                    1 &&
                  Math.min(one.bottom, other.bottom) -
                    Math.max(one.top, other.top) >
                    1
              )
          );
          expect(overlapping).toStrictEqual([]);
        }
      )
    );
  });
});
