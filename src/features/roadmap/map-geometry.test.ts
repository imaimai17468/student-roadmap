import { describe, expect, it } from "vite-plus/test";
import {
  cornersOf,
  crossesBox,
  isWithin,
  filterLinesCrossing,
} from "./map-geometry.ts";

const box = { height: 8, width: 8 };

describe(isWithin, () => {
  const quarter = { from: 0, to: Math.PI / 2 };

  it.each([
    ["it lies between the span's ends", { x: 1, y: 1 }, true],
    ["it lies on the span's end", { x: 0, y: 1 }, true],
    ["it lies on the span's start", { x: 1, y: 0 }, true],
    ["it lies just before the span's start", { x: 1, y: -0.001 }, false],
    ["it lies past the span's end", { x: -1, y: 1 }, false],
  ])(
    "should tell whether a point lies inside a span when %s",
    (_, point, expected) => {
      expect(isWithin(quarter, point)).toBe(expected);
    }
  );

  it("should hold a point just before a half turn back when the span takes most of the turn", () => {
    expect(
      isWithin({ from: 1, to: 6 }, { x: Math.cos(-0.5), y: Math.sin(-0.5) })
    ).toBeTruthy();
  });

  it("should hold a point a turn round from where the span starts when the span starts below a half turn back", () => {
    expect(isWithin({ from: -3, to: -2 }, { x: -1, y: -1 })).toBeTruthy();
  });
});

describe(cornersOf, () => {
  it("should list the four corners of the box when it is centred off the origin", () => {
    expect(cornersOf({ x: 10, y: 20 }, { height: 6, width: 4 })).toStrictEqual([
      { x: 8, y: 17 },
      { x: 8, y: 23 },
      { x: 12, y: 17 },
      { x: 12, y: 23 },
    ]);
  });
});

describe(crossesBox, () => {
  it.each([
    [
      "a slanted line runs through it",
      { x: -10, y: -10 },
      { x: 10, y: 10 },
      true,
    ],
    [
      "a slanted line passes beside it",
      { x: -10, y: 0 },
      { x: 0, y: 10 },
      false,
    ],
    [
      "a slanted line ends before it",
      { x: -20, y: -1 },
      { x: -10, y: 1 },
      false,
    ],
    [
      "an upright line runs along its left edge",
      { x: -4, y: -10 },
      { x: -4, y: 10 },
      true,
    ],
    [
      "an upright line runs along its right edge",
      { x: 4, y: -10 },
      { x: 4, y: 10 },
      true,
    ],
    [
      "an upright line beside it ends level with it",
      { x: 5, y: -10 },
      { x: 5, y: 0 },
      false,
    ],
    [
      "a level line runs just above it",
      { x: -10, y: -5 },
      { x: 10, y: -5 },
      false,
    ],
    [
      "a level line runs just inside its lower edge",
      { x: -10, y: 3.5 },
      { x: 10, y: 3.5 },
      true,
    ],
    [
      "a level line runs just below it",
      { x: -10, y: 5 },
      { x: 10, y: 5 },
      false,
    ],
    ["a level line ends on its edge", { x: -10, y: 0 }, { x: -4, y: 0 }, true],
    [
      "a level line ends just short of it",
      { x: -10, y: 0 },
      { x: -5, y: 0 },
      false,
    ],
  ])(
    "should tell whether a line meets the box when %s",
    (_, from, to, expected) => {
      expect(crossesBox(from, to, { x: 0, y: 0 }, box)).toBe(expected);
    }
  );
});

describe(filterLinesCrossing, () => {
  it("should give the lines that pass through the box or run along its edge when others pass beside it", () => {
    const through = {
      from: { x: -10, y: 0 },
      id: "through",
      to: { x: 10, y: 0 },
    };
    const along = { from: { x: 4, y: -10 }, id: "along", to: { x: 4, y: 10 } };
    const beside = {
      from: { x: 5, y: -10 },
      id: "beside",
      to: { x: 5, y: 10 },
    };

    expect(
      filterLinesCrossing([through, beside, along], { x: 0, y: 0 }, box).map(
        (line) => line.id
      )
    ).toStrictEqual(["through", "along"]);
  });
});
