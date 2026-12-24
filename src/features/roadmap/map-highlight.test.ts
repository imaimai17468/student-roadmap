import { describe, expect, it } from "vite-plus/test";
import {
  highlightedIdsOf,
  highlightFrameOf,
  highlightHoleOf,
  highlightVeilOf,
  NO_HIGHLIGHT,
} from "./map-highlight.ts";
import { HIGHLIGHT_GEOMETRY, NODE_SIZE, SHORT_SCREEN } from "./map.tuning.ts";

const { controls, holePadding, margin, top } = HIGHLIGHT_GEOMETRY;

const GOAL = {
  id: "goal",
  itemIds: { around: ["c"], core: ["a", "b"], try: ["d"], work: ["e"] },
  label: "目標",
};

describe(highlightedIdsOf, () => {
  it("should name every item that leads to the goal when a goal is highlighted", () => {
    expect(
      new Set(highlightedIdsOf({ goal: GOAL, kind: "goal", motion: "move" }))
    ).toStrictEqual(new Set(["a", "b", "c", "d", "e"]));
  });

  it("should name none when nothing is highlighted", () => {
    expect(highlightedIdsOf(NO_HIGHLIGHT)).toStrictEqual([]);
  });
});

describe(highlightHoleOf, () => {
  it("should leave the same room on every side of the box when it is centred on a point", () => {
    expect(highlightHoleOf({ x: 300, y: -200 })).toStrictEqual({
      height: NODE_SIZE.height + holePadding * 2,
      width: NODE_SIZE.width + holePadding * 2,
      x: 300 - NODE_SIZE.width / 2 - holePadding,
      y: -200 - NODE_SIZE.height / 2 - holePadding,
    });
  });
});

describe(highlightVeilOf, () => {
  const area = { height: 2000, width: 3000, x: -1000, y: -900 };

  it("should cover the whole area when no box is left out", () => {
    expect(highlightVeilOf(area, [])).toBe(
      "M -1000 -900 h 3000 v 2000 h -3000 Z"
    );
  });

  it("should trace a rounded hole around each box when boxes are left out", () => {
    expect(
      highlightVeilOf(area, [
        { x: 0, y: 0 },
        { x: 500, y: 100 },
      ])
    ).toBe(
      [
        "M -1000 -900 h 3000 v 2000 h -3000 Z",
        "M -86 -38 h 172 a 20 20 0 0 1 20 20 v 36 a 20 20 0 0 1 -20 20 h -172 a 20 20 0 0 1 -20 -20 v -36 a 20 20 0 0 1 20 -20 Z",
        "M 414 62 h 172 a 20 20 0 0 1 20 20 v 36 a 20 20 0 0 1 -20 20 h -172 a 20 20 0 0 1 -20 -20 v -36 a 20 20 0 0 1 20 -20 Z",
      ].join(" ")
    );
  });
});

const frameOn = (height: number) => {
  const { anchor, room } = highlightFrameOf({
    height,
    left: 10,
    top: 5,
    width: 1000,
  });
  return {
    bottom: anchor.y + room.height / 2,
    left: anchor.x - room.width / 2,
    right: anchor.x + room.width / 2,
    top: anchor.y - room.height / 2,
  };
};

describe(highlightFrameOf, () => {
  it("should keep clear of the bar and the controls in their column when the screen is tall", () => {
    expect(frameOn(SHORT_SCREEN + 1)).toStrictEqual({
      bottom: 5 + SHORT_SCREEN + 1 - margin,
      left: 10 + controls,
      right: 1010 - margin,
      top: 5 + top,
    });
  });

  it.each([SHORT_SCREEN, SHORT_SCREEN - 1])(
    "should keep clear of the bar and the controls in their row when the screen is %i pixels tall",
    (height) => {
      expect(frameOn(height)).toStrictEqual({
        bottom: 5 + height - controls,
        left: 10 + margin,
        right: 1010 - margin,
        top: 5 + top,
      });
    }
  );
});
