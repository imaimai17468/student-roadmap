import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { Comb, CombItem, CombStyle } from "./comb.ts";
import { combOf } from "./comb.ts";
import type { Point } from "./graph.ts";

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
const arched: CombStyle = {
  ...oneASide,
  rows: { branchesFrom: "arch", rise: 0.8, spread: 1.25 },
};
const leaf: CombItem = { boxesUnder: () => [], ownReach: Option.none() };
const up = -Math.PI / 2;

/** An item holding `boxes` under its own. */
const holding = (boxes: readonly Point[]): CombItem => ({
  boxesUnder: () => boxes,
  ownReach: Option.none(),
});

/** How far past where the bus alone puts it each of two items stands on `arched`. */
const liftOf = (items: readonly CombItem[]): readonly number[] =>
  combOf({ x: 0, y: 0 }, up, items, arched).places.map(({ at }) =>
    Math.round(-at.y - (126 - 44))
  );

const hungAt = (x: number, y: number, bendX: number, bendY: number) => ({
  at: { x, y },
  bend: { x: bendX, y: bendY },
});

/** How far right each of two items holding one of `boxes` stands on an arch that runs right. */
const standingAt = (boxes: readonly [Point, Point]) =>
  combOf(
    { x: 0, y: 0 },
    0,
    boxes.map((box) => holding([box])),
    arched
  ).places.map(({ at }) => Math.round(at.x));

const roundedPoint = ({ x, y }: Point): Point => ({
  x: Math.round(x) + 0,
  y: Math.round(y) + 0,
});

/** A comb with every point to the nearest graph unit. */
const roundedComb = ({ buses, places, reach, trunkEnd }: Comb): Comb => ({
  buses: buses.map(({ from, items, to }) => ({
    from: roundedPoint(from),
    items,
    to: roundedPoint(to),
  })),
  places: places.map(({ at, bend }) => ({
    at: roundedPoint(at),
    bend: roundedPoint(bend),
  })),
  reach: {
    ahead: Math.round(reach.ahead),
    left: Math.round(reach.left),
    right: Math.round(reach.right),
  },
  trunkEnd: roundedPoint(trunkEnd),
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
            boxesUnder: () => [],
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

  it("should stand its items on one row whose bus bends back along an ellipse, each lifted just past the bus where it climbs under the item's box, when the comb is an arch", () => {
    // Two items at 110 a side put the ellipse 137.5 wide and 110 high, 44
    // down at each item. The bus climbs those 44 by the box's inner edge,
    // which the 21 kept under a straight row's box leave 23 short.
    expect(
      roundedComb(combOf({ x: 0, y: 0 }, up, [leaf, leaf], arched))
    ).toStrictEqual({
      buses: [
        { from: { x: 0, y: -63 }, items: [0], to: { x: -110, y: -19 } },
        { from: { x: 0, y: -63 }, items: [1], to: { x: 110, y: -19 } },
      ],
      places: [hungAt(-110, -105, -110, -19), hungAt(110, -105, 110, -19)],
      reach: { ahead: 147, left: 220, right: 220 },
      trunkEnd: { x: 0, y: -63 },
    });
  });

  it("should run an arch's bus from each item's branch to the next one's out from the trunk, leading to the items it reaches from there, when more than one stands on a side", () => {
    const { buses, places } = roundedComb(
      combOf({ x: 0, y: 0 }, up, [leaf, leaf, leaf, leaf], arched)
    );

    // The stretch to the outer items climbs 120 over 220, so an outer item,
    // 132 down the ellipse, is lifted 39.
    expect({
      heights: places.map(({ at }) => at.y),
      items: buses.map((bus) => bus.items),
      joined: buses.map((bus) => bus.from),
      reached: buses.map((bus) => bus.to),
    }).toStrictEqual({
      heights: [-33, -114, -114, -33],
      items: [[1, 0], [0], [2, 3], [3]],
      joined: [
        { x: 0, y: -63 },
        places[1]?.bend,
        { x: 0, y: -63 },
        places[2]?.bend,
      ],
      reached: [1, 0, 2, 3].map((index) => places[index]?.bend),
    });
  });

  it("should lift an item on an arch until the box under it nearest the bus clears it, when the item holds boxes of its own", () => {
    // The bus climbs 0.4 a unit. A box 300 towards the trunk and a row up
    // reaches 410 across, where the bus stands 164 high, 59 past the 105 the
    // box starts at. One as far away from the trunk, or higher up, clears the
    // bus once the item's own box does.

    expect({
      away: liftOf([
        holding([{ x: -300, y: -84 }]),
        holding([{ x: 300, y: -84 }]),
      ]),
      high: liftOf([
        holding([{ x: 300, y: -840 }]),
        holding([{ x: -300, y: -840 }]),
      ]),
      toward: liftOf([
        holding([{ x: 300, y: -84 }]),
        holding([{ x: -300, y: -84 }]),
      ]),
    }).toStrictEqual({ away: [23, 23], high: [23, 23], toward: [59, 59] });
  });

  it("should lift only the items whose boxes reach towards the trunk when an arch runs across", () => {
    // Facing right, the first item stands above the trunk and the second
    // below it, so boxes further down reach the trunk from the first alone.
    const down: Point = { x: 220, y: 1000 };
    const upwards: Point = { x: 220, y: -1000 };

    expect({
      away: standingAt([upwards, down]),
      toward: standingAt([down, upwards]),
    }).toStrictEqual({ away: [313, 313], toward: [455, 455] });
  });

  it("should reach as far as the combs its items hang, with the group gap, when the comb is an arch", () => {
    const own: CombItem = {
      boxesUnder: () => [],
      ownReach: Option.some({ ahead: 500, left: 300, right: 200 }),
    };
    const { places, reach } = combOf({ x: 0, y: 0 }, up, [own, own], {
      ...arched,
      groupGap: 10,
    });

    expect({ ...reach, ahead: Math.round(reach.ahead) }).toStrictEqual({
      ahead: Math.round(510 - Math.min(...places.map((place) => place.at.y))),
      left: 520,
      right: 520,
    });
  });

  it("should keep an item no nearer the bus than on a straight row, when the bus hardly bends", () => {
    const { places } = roundedComb(
      combOf({ x: 0, y: 0 }, up, [leaf, leaf], {
        ...arched,
        rows: { branchesFrom: "arch", rise: 0, spread: 1.25 },
      })
    );

    expect(places.map(({ at }) => at.y)).toStrictEqual([-126, -126]);
  });

  it("should reach only its own box when nothing hangs on an arch", () => {
    expect(combOf({ x: 0, y: 0 }, up, [], arched)).toStrictEqual({
      buses: [],
      places: [],
      reach: { ahead: 42, left: 110, right: 110 },
      trunkEnd: { x: 0, y: -63 },
    });
  });
});
