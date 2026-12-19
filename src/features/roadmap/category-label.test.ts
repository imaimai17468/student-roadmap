import { describe, expect, it } from "vite-plus/test";
import {
  categoryLabelSizeAt,
  categoryLabelSizeOn,
  placeCategoryLabels,
} from "./category-label.ts";
import type { CategorySector, Point } from "./graph.ts";
import { CATEGORY_LABEL } from "./map.tuning.ts";
import { FIT_VIEW, measuredScreenOf, UNMEASURED_SCREEN } from "./viewport.ts";

/** Where every sector below leaves its name until a clear spot is found. */
const OUTSIDE = { x: 0, y: -5000 };

/** A sector from `from` to `to` around the hub, its name left outside it. */
const sectorOf = (
  from: number,
  to: number,
  label = "能力形成"
): CategorySector => ({
  category: "ability",
  from,
  inner: 160,
  label,
  labelAt: OUTSIDE,
  outer: 3000,
  steps: [{ from, outer: 3000, to }],
  to,
});

/** A quarter of the ring centred straight up from the hub. */
const upward = sectorOf((-3 * Math.PI) / 4, -Math.PI / 4);

/**
 * A quarter of the ring centred on the right of the hub, whose middle spots
 * lie on the horizontal through the hub, so a box's distance from them is
 * exact.
 */
const rightward = sectorOf(-Math.PI / 4, Math.PI / 4);

/**
 * `rightward` with a five-character name, whose clear box is 896 graph units
 * wide, so a box's distance from its edge is exact too.
 */
const rightwardFive = sectorOf(-Math.PI / 4, Math.PI / 4, "あいうえお");

const rounded = (sectors: readonly CategorySector[]) =>
  sectors.map(({ labelAt }) => ({
    x: Math.round(labelAt.x) + 0,
    y: Math.round(labelAt.y) + 0,
  }));

const nothing = { boxes: [], lines: [] };

/** A line no longer than a point, which blocks every spot whose clear box holds it. */
const pointLine = (at: Point) => ({ from: at, to: at });

describe(placeCategoryLabels, () => {
  it("should set the name on the sector's middle angle at the first ring where its clear box lies within the sector's angle when the angle is what holds it back", () => {
    expect(rounded(placeCategoryLabels([upward], nothing))).toStrictEqual([
      { x: 0, y: -480 },
    ]);
  });

  it("should set the name at the first ring whose clear box keeps out of the square round the hub's ring when that square holds it back above the hub", () => {
    expect(
      rounded(placeCategoryLabels([sectorOf(-Math.PI, 0)], nothing))
    ).toStrictEqual([{ x: 0, y: -280 }]);
  });

  it("should set the name at the first ring whose clear box keeps out of the square round the hub's ring when that square holds it back beside the hub", () => {
    expect(
      [rightward, rightwardFive].flatMap((sector) =>
        rounded(placeCategoryLabels([sector], nothing))
      )
    ).toStrictEqual([
      { x: 560, y: 0 },
      { x: 640, y: 0 },
    ]);
  });

  it("should set the name at the ring where its clear box just meets the square round the hub's ring when a ring falls there", () => {
    // Fifteen characters take a clear box 2560 graph units wide, so its near
    // edge meets the square on the ring 1280 out from the inner arc.
    expect(
      rounded(
        placeCategoryLabels(
          [
            sectorOf(
              -Math.PI / 4,
              Math.PI / 4,
              "あいうえおかきくけこさしすせそ"
            ),
          ],
          nothing
        )
      )
    ).toStrictEqual([{ x: 1440, y: 0 }]);
  });

  it.each([
    { box: { x: 640, y: 142 }, where: "just below it" },
    { box: { x: 640, y: 150 }, where: "below it" },
    { box: { x: 1186, y: 0 }, where: "just beyond it" },
    { box: { x: 1240, y: 0 }, where: "beyond it" },
  ])(
    "should keep the name at its first spot when a box stands $where, outside its clear box",
    ({ box }) => {
      expect(
        rounded(
          placeCategoryLabels([rightwardFive], { boxes: [box], lines: [] })
        )
      ).toStrictEqual([{ x: 640, y: 0 }]);
    }
  );

  it.each([
    { box: { x: 640, y: 130 }, to: { x: 639, y: -30 }, where: "below" },
    { box: { x: 640, y: -130 }, to: { x: 639, y: 30 }, where: "above" },
    { box: { x: 1140, y: 0 }, to: { x: 747, y: -142 }, where: "beyond" },
  ])(
    "should move the name off its first spot when a box stands $where it, inside its clear box",
    ({ box, to }) => {
      expect(
        rounded(
          placeCategoryLabels([rightwardFive], { boxes: [box], lines: [] })
        )
      ).toStrictEqual([to]);
    }
  );

  it("should move the name two steps round to the side tried first when a line blocks the middle and one step either side", () => {
    expect(
      rounded(
        placeCategoryLabels([rightward], {
          boxes: [],
          lines: [pointLine({ x: 923, y: 0 })],
        })
      )
    ).toStrictEqual([{ x: 558, y: -53 }]);
  });

  it("should move the name one step round to the side tried second when a line blocks the middle and one step to the side tried first", () => {
    expect(
      rounded(
        placeCategoryLabels([rightward], {
          boxes: [],
          lines: [pointLine({ x: 923, y: -100 })],
        })
      )
    ).toStrictEqual([{ x: 559, y: 26 }]);
  });

  it("should keep the name at its first spot when its farthest corners just reach the outer edge of the sector's shortest track", () => {
    const sector = {
      ...rightwardFive,
      steps: [
        { from: -Math.PI / 4, outer: Math.hypot(640 + 448, 112), to: 0 },
        { from: 0, outer: 3000, to: Math.PI / 4 },
      ],
    } satisfies CategorySector;
    expect(rounded(placeCategoryLabels([sector], nothing))).toStrictEqual([
      { x: 640, y: 0 },
    ]);
  });

  it("should leave the name where it was when its clear box would reach past the outer edge of the sector's shortest track at every spot", () => {
    const sector = {
      ...rightwardFive,
      steps: [
        { from: -Math.PI / 4, outer: 1000, to: 0 },
        { from: 0, outer: 3000, to: Math.PI / 4 },
      ],
    } satisfies CategorySector;
    expect(rounded(placeCategoryLabels([sector], nothing))).toStrictEqual([
      OUTSIDE,
    ]);
  });

  it("should set each name clear of every name placed before it when three sectors offer the same spot", () => {
    expect(
      rounded(
        placeCategoryLabels(
          [
            upward,
            { ...upward, category: "society", label: "社会接続" },
            { ...upward, category: "self", label: "自己形成" },
          ],
          nothing
        )
      )
    ).toStrictEqual([
      { x: 0, y: -480 },
      { x: 0, y: -720 },
      { x: 0, y: -960 },
    ]);
  });
});

describe(categoryLabelSizeAt, () => {
  it("should keep the name at its screen size when the view is zoomed in", () => {
    expect(categoryLabelSizeAt(0.5)).toBe(CATEGORY_LABEL.screenSize * 0.5);
  });

  it("should hold the name at the size the layout keeps room for when the view is zoomed far out", () => {
    expect(categoryLabelSizeAt(100)).toBe(CATEGORY_LABEL.fontSize);
  });
});

describe(categoryLabelSizeOn, () => {
  const viewBox = { height: 1000, width: 2000, x: -1000, y: -500 };

  it("should draw the name at its largest when the screen is not measured yet", () => {
    expect(categoryLabelSizeOn(UNMEASURED_SCREEN, FIT_VIEW, viewBox)).toBe(
      CATEGORY_LABEL.fontSize
    );
  });

  it("should draw the name at its screen size when the measured screen shows the graph large", () => {
    expect(
      categoryLabelSizeOn(
        measuredScreenOf({ height: 500, width: 1000 }),
        { scale: 4, x: 0, y: 0 },
        viewBox
      )
    ).toBe(CATEGORY_LABEL.screenSize / 2);
  });
});
