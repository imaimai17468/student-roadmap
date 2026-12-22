import { describe, expect, it } from "vite-plus/test";
import type { Point } from "./graph.ts";
import { separateBoxes } from "./separation.ts";

const box = { height: 40, width: 100 };

const separated = (points: readonly Point[], rounds: number) =>
  separateBoxes(points, box, rounds).map(({ x, y }) => ({
    x: Math.round(x * 100) / 100 + 0,
    y: Math.round(y * 100) / 100 + 0,
  }));

describe(separateBoxes, () => {
  it.each([
    [
      "boxes overlapping more across than down move vertically",
      [
        { x: 10, y: 5 },
        { x: 30, y: 25 },
      ],
      [
        { x: 10, y: -5 },
        { x: 30, y: 35 },
      ],
    ],
    [
      "a lower box listed first moves down",
      [
        { x: 30, y: 25 },
        { x: 10, y: 5 },
      ],
      [
        { x: 30, y: 35 },
        { x: 10, y: -5 },
      ],
    ],
    [
      "boxes overlapping more down than across move sideways",
      [
        { x: 0, y: 3 },
        { x: 90, y: 0 },
      ],
      [
        { x: -5, y: 3 },
        { x: 95, y: 0 },
      ],
    ],
    [
      "boxes on the very same spot move opposite ways",
      [
        { x: 7, y: 7 },
        { x: 7, y: 7 },
      ],
      [
        { x: 7, y: -13 },
        { x: 7, y: 27 },
      ],
    ],
    [
      "boxes clear of each other stay put",
      [
        { x: 0, y: 0 },
        { x: 150, y: 10 },
        { x: 0, y: 60 },
      ],
      [
        { x: 0, y: 0 },
        { x: 150, y: 10 },
        { x: 0, y: 60 },
      ],
    ],
    [
      "boxes overlapping equally both ways move vertically",
      [
        { x: 0, y: 0 },
        { x: 70, y: 10 },
      ],
      [
        { x: 0, y: -15 },
        { x: 70, y: 25 },
      ],
    ],
  ])("%s", (_label, points, expected) => {
    expect(separated(points, 1)).toStrictEqual(expected);
  });

  it("should leave the boxes where they are when no round is asked for", () => {
    const points = [
      { x: 0, y: 0 },
      { x: 0, y: 0 },
    ];

    expect(separateBoxes(points, box, 0)).toBe(points);
  });

  it("should keep nudging when a round pushes one box into a third", () => {
    expect(
      separated(
        [
          { x: 0, y: 0 },
          { x: 0, y: 30 },
          { x: 0, y: 70 },
        ],
        2
      )
    ).toStrictEqual([
      { x: 0, y: -5 },
      { x: 0, y: 32.5 },
      { x: 0, y: 72.5 },
    ]);
  });

  it("should carry the rest of each item through when it moves a box", () => {
    expect(
      separateBoxes([{ id: "a", x: 0, y: 0 }], box, 1).map((item) => item.id)
    ).toStrictEqual(["a"]);
  });

  it("should hand back the very boxes it was given when each would move by just under a sixty-fourth of a unit", () => {
    const points = [
      { x: 0, y: 0 },
      { x: 100 - 127 / 4096, y: 0 },
    ];

    expect(separateBoxes(points, box, 3)).toBe(points);
  });

  it("should keep nudging when two boxes overlap by exactly two sixty-fourths, which pushes each a sixty-fourth", () => {
    const points = [
      { x: 0, y: 0 },
      { x: 100 - 2 / 64, y: 0 },
    ];

    expect(separateBoxes(points, box, 1)).not.toBe(points);
  });
});
