import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { CombItem, CombStyle } from "./comb.ts";
import { combOf } from "./comb.ts";

const oneASide: CombStyle = {
  box: { height: 84, width: 220 },
  groupGap: 0,
  rows: { branchesFrom: "trunk", perSide: 1 },
  upright: 0.4,
};
const twoASide: CombStyle = {
  ...oneASide,
  rows: { branchesFrom: "bus", perSide: 2 },
};
const leaf: CombItem = { ownReach: Option.none() };
const up = -Math.PI / 2;

const hungAt = (x: number, y: number, bendX: number, bendY: number) => ({
  at: { x, y },
  bend: { x: bendX, y: bendY },
});

describe(combOf, () => {
  it("should hang items one a side of a trunk running up, row by row in reading order, when the comb faces up", () => {
    expect(
      combOf({ x: 0, y: 0 }, up, [leaf, leaf, leaf], oneASide)
    ).toStrictEqual({
      buses: [],
      places: [
        hungAt(-110, -84, 0, -84),
        hungAt(110, -84, 0, -84),
        hungAt(-110, -168, 0, -168),
      ],
      reach: { ahead: 210, left: 220, right: 220 },
      trunkEnd: { x: 0, y: -168 },
    });
  });

  it("should stand two a side behind a bus across the row, read from left to right, when the comb hangs two a side", () => {
    expect(
      combOf({ x: 0, y: 0 }, up, [leaf, leaf, leaf], twoASide)
    ).toStrictEqual({
      buses: [
        { from: { x: 0, y: -63 }, items: [0, 1], to: { x: -330, y: -63 } },
        { from: { x: 0, y: -63 }, items: [2], to: { x: 110, y: -63 } },
      ],
      places: [
        hungAt(-330, -126, -330, -63),
        hungAt(-110, -126, -110, -63),
        hungAt(110, -126, 110, -63),
      ],
      reach: { ahead: 168, left: 440, right: 220 },
      trunkEnd: { x: 0, y: -63 },
    });
  });

  it("should hang an item with a comb of its own after the leaves, beside the trunk and clear of it by its reach and the group gap, when some have one", () => {
    expect(
      combOf(
        { x: 0, y: 0 },
        up,
        [
          {
            ownReach: Option.some({
              ahead: 100,

              left: 110,
              right: 110,
            }),
          },
          leaf,
        ],
        { ...oneASide, groupGap: 10 }
      )
    ).toStrictEqual({
      buses: [],
      places: [hungAt(120, -84, 0, -84), hungAt(-110, -84, 0, -84)],
      reach: { ahead: 194, left: 220, right: 240 },
      trunkEnd: { x: 0, y: -84 },
    });
  });

  it("should end the trunk on its own box and reach only that box when nothing hangs on the comb", () => {
    expect(combOf({ x: 5, y: 7 }, up, [], oneASide)).toStrictEqual({
      buses: [],
      places: [],
      reach: { ahead: 42, left: 110, right: 110 },
      trunkEnd: { x: 5, y: 7 },
    });
  });

  it("should hang the comb down when it faces down by at least the upright share", () => {
    expect(
      combOf({ x: 0, y: 0 }, Math.asin(0.4), [leaf], oneASide).places
    ).toStrictEqual([hungAt(110, 84, 0, 84)]);
  });

  it("should run the trunk across to the right when the comb faces nearer the horizontal", () => {
    expect(
      combOf({ x: 10, y: 0 }, 0.3, [leaf, leaf], oneASide).places
    ).toStrictEqual([hungAt(230, -42, 230, 0), hungAt(230, 42, 230, 0)]);
  });

  it("should run the trunk across to the left when the comb faces left", () => {
    expect(
      combOf({ x: 0, y: 0 }, Math.PI, [leaf], oneASide).places
    ).toStrictEqual([hungAt(-220, 42, -220, 0)]);
  });
});
