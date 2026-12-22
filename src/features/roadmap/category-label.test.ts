import { describe, expect, it } from "vite-plus/test";
import type { PlacedLabels, SectorToLabel } from "./category-label.ts";
import {
  categoryLabelSizeAt,
  categoryLabelSizeOn,
  labelHalfSize,
  placeCategoryLabels,
} from "./category-label.ts";
import type { SectorStep } from "./graph.ts";
import { CATEGORY_LABEL } from "./map.tuning.ts";
import { FIT_VIEW, measuredScreenOf, UNMEASURED_SCREEN } from "./viewport.ts";

/** A sector from `from` to `to` around the hub whose tracks all end `outer` out. */
const sectorOf = (
  from: number,
  to: number,
  outer = 3000,
  label = "能力形成"
): SectorToLabel => ({
  category: "ability",
  from,
  inner: 160,
  label,
  outer,
  steps: [{ from, outer, to }],
  to,
});

/** A sector made of `steps`, tracks clockwise from the first to the last. */
const steppedSectorOf = (
  first: SectorStep,
  ...rest: readonly SectorStep[]
): SectorToLabel => ({
  category: "ability",
  from: first.from,
  inner: 160,
  label: "能力形成",
  outer: Math.max(first.outer, ...rest.map((step) => step.outer)),
  steps: [first, ...rest],
  to: rest.at(-1)?.to ?? first.to,
});

/**
 * A quarter of the ring centred on the right of the hub, whose middle spots
 * lie on the horizontal through the hub.
 */
const rightward = sectorOf(-Math.PI / 4, Math.PI / 4);

/** A quarter of the ring centred straight up from the hub. */
const upward = sectorOf((-3 * Math.PI) / 4, -Math.PI / 4);

/** A quarter of the ring centred on the left of the hub. */
const leftward = (outer: number): SectorToLabel => ({
  ...sectorOf((3 * Math.PI) / 4, (5 * Math.PI) / 4, outer, "社会接続"),
  category: "society",
});

const nothing = { boxes: [], lines: [] };

/** Where each name sits, rounded, and the size the names share. */
const placed = ({ sectors, size }: PlacedLabels) => ({
  at: sectors.map(({ labelAt }) => ({
    x: Math.round(labelAt.x) + 0,
    y: Math.round(labelAt.y) + 0,
  })),
  size: Math.round(size * 1000) / 1000,
});

/** A column of boxes 60 graph units apart at `x`, reaching `reach` above and below the hub. */
const columnAt = (x: number, reach: number) =>
  Array.from({ length: Math.floor((2 * reach) / 60) + 1 }, (_, row) => ({
    x,
    y: -reach + 60 * row,
  }));

/**
 * Rows of boxes 60 graph units apart across the map, `gap` apart from each
 * other and one of them `offset` below the hub, so a name centred between two
 * rows has room to be `gap` - 124 tall: the gap less a box's height and the
 * clearance on either side.
 */
const rowsOf = (gap: number, offset: number) =>
  Array.from({ length: 25 }, (_, row) => offset + (row - 12) * gap).flatMap(
    (y) =>
      Array.from({ length: 54 }, (_, column) => ({ x: -100 + 60 * column, y }))
  );

/** A line from `from` to `to`. */
const lineOf = (
  from: { x: number; y: number },
  to: { x: number; y: number }
) => ({
  from,
  to,
});

/** Places the names with no least size of their own beyond `smallest`. */
const placeAnySize = (
  sectors: readonly SectorToLabel[],
  obstacles: Parameters<typeof placeCategoryLabels>[1]
): PlacedLabels => placeCategoryLabels(sectors, obstacles, 0);

describe(placeCategoryLabels, () => {
  it.each([
    { at: { x: 1320, y: 0 }, sector: rightward, where: "on the right" },
    { at: { x: 0, y: -1320 }, sector: upward, where: "above" },
  ])(
    "should draw the name at its largest at the first ring out from the hub with room for it when only the hub's ring and the sector's angle hold it back $where",
    ({ at, sector }) => {
      // The clear box of a four-character name at 480 is 2061 wide and 544
      // tall, so it keeps out of the sector's quarter angle from 1303 out.
      expect(placed(placeAnySize([sector], nothing))).toStrictEqual({
        at: [at],
        size: CATEGORY_LABEL.largest,
      });
    }
  );

  it("should draw the name as large as the room between the hub's ring and a column of boxes beyond it when nothing past the column holds the name", () => {
    // On the ring 680 out, the clear box reaches the square round the hub's
    // ring at (680 - 160 - 32) * 2 / 4.16, before the column 1300 out.
    expect(
      placed(
        placeAnySize([sectorOf(-Math.PI / 4, Math.PI / 4, 1400)], {
          boxes: columnAt(1300, 1410),
          lines: [],
        })
      )
    ).toStrictEqual({ at: [{ x: 680, y: 0 }], size: 234.615 });
  });

  it("should keep the first of two spots with the same room when a box on the middle angle sends the name to either side", () => {
    expect(
      placed(
        placeAnySize([rightward], {
          boxes: [{ x: 1320, y: 0 }],
          lines: [],
        })
      )
    ).toStrictEqual({
      at: [{ x: 1648, y: -328 }],
      size: CATEGORY_LABEL.largest,
    });
  });

  it("should draw the name as large as the rows of boxes above and below it leave room for when they hold it back", () => {
    expect(
      placed(placeAnySize([rightward], { boxes: rowsOf(324, 162), lines: [] }))
    ).toStrictEqual({ at: [{ x: 640, y: 0 }], size: 200 });
  });

  it("should take a spot whose room is just the smallest size when no spot has more", () => {
    expect(
      placed(placeAnySize([rightward], { boxes: rowsOf(284, 142), lines: [] }))
    ).toStrictEqual({
      at: [{ x: 560, y: 0 }],
      size: CATEGORY_LABEL.smallest,
    });
  });

  it("should set the name outside its sector when boxes leave no spot room for even the smallest size", () => {
    expect(
      placed(placeAnySize([rightward], { boxes: rowsOf(200, 100), lines: [] }))
    ).toStrictEqual({
      at: [
        {
          x: 3000 + CATEGORY_LABEL.offset + 998 + CATEGORY_LABEL.clearance,
          y: 0,
        },
      ],
      size: CATEGORY_LABEL.largest,
    });
  });

  it("should keep a spot when the far corners of its clear box just reach the outer edge of its track", () => {
    const half = labelHalfSize("能力形成", 200);
    const outer = Math.hypot(
      640 + (half.width + CATEGORY_LABEL.clearance),
      half.height + CATEGORY_LABEL.clearance
    );

    expect(
      placed(
        placeAnySize([sectorOf(-Math.PI / 4, Math.PI / 4, outer)], {
          boxes: rowsOf(324, 162),
          lines: [],
        })
      )
    ).toStrictEqual({ at: [{ x: 640, y: 0 }], size: 200 });
  });

  it("should set the name in a track reaching further out than the next, at its largest, when the shorter track ends too close for it", () => {
    // Above the horizontal the track ends 3000 out, and below it 1000 out,
    // which holds a name only up to 176.923 near the hub.
    expect(
      placed(
        placeAnySize(
          [
            steppedSectorOf(
              { from: -Math.PI / 4, outer: 3000, to: 0 },
              { from: 0, outer: 1000, to: Math.PI / 4 }
            ),
          ],
          nothing
        )
      )
    ).toStrictEqual({
      at: [{ x: 1648, y: -328 }],
      size: CATEGORY_LABEL.largest,
    });
  });

  it("should keep the name off the corners of the shorter tracks on either side when its clear box would cover them with every corner of its own inside the tracks", () => {
    // At its largest on the horizontal 1320 out, the clear box's corners lie
    // inside the tracks, but it covers the shorter tracks' corners 1000 out,
    // 15 degrees above and below the horizontal.
    expect(
      placed(
        placeAnySize(
          [
            steppedSectorOf(
              { from: -Math.PI / 4, outer: 1000, to: -Math.PI / 12 },
              { from: -Math.PI / 12, outer: 3000, to: Math.PI / 12 },
              { from: Math.PI / 12, outer: 1000, to: Math.PI / 4 }
            ),
          ],
          nothing
        )
      )
    ).toStrictEqual({ at: [{ x: 2000, y: 0 }], size: 459.749 });
  });

  it("should set the name further out when the sector's angle is too narrow for it near the hub", () => {
    expect(
      placed(placeAnySize([sectorOf(-Math.PI / 18, Math.PI / 18)], nothing))
    ).toStrictEqual({ at: [{ x: 2120, y: 0 }], size: 387.428 });
  });

  // Where a line or the sector's edge limits the room, the size below is where
  // `sizeHalvings` halvings of the range above the best room so far stop.
  it("should draw the name as large as a line beyond it leaves room for when the line holds it back", () => {
    expect(
      placed(
        placeAnySize([sectorOf(-Math.PI / 4, Math.PI / 4, 1400)], {
          boxes: [],
          lines: [lineOf({ x: 1100, y: -1400 }, { x: 1100, y: 1400 })],
        })
      )
    ).toStrictEqual({ at: [{ x: 640, y: -25 }], size: 205.991 });
  });

  it("should set the name far round to the side when a line up the sector's middle holds it away from the middle", () => {
    expect(
      placed(
        placeAnySize([sectorOf(-Math.PI, 0, 1500)], {
          boxes: [],
          lines: [lineOf({ x: 0, y: 0 }, { x: 0, y: -5000 })],
        })
      )
    ).toStrictEqual({ at: [{ x: -713, y: -363 }], size: 312.484 });
  });

  it("should keep the name out of the gap of a sector wider than half a turn when the most room lies across that gap", () => {
    const gap = (8 * Math.PI) / 180;
    // Boxes everywhere but a band above the hub, 1800 wide and centred on
    // the gap straight up.
    const boxes = Array.from({ length: 54 * 54 }, (_, index) => ({
      x: -1600 + 60 * (index % 54),
      y: -1600 + 60 * Math.floor(index / 54),
    })).filter(({ x, y }) => y > -300 || Math.abs(x) > 900);

    expect(
      placed(
        placeAnySize(
          [sectorOf(-Math.PI / 2 + gap / 2, (3 * Math.PI) / 2 - gap / 2, 1500)],
          { boxes, lines: [] }
        )
      )
    ).toStrictEqual({ at: [{ x: -455, y: -558 }], size: 170.644 });
  });

  it("should keep the name out of the gap of a sector wider than half a turn when the tracks on either side of the gap reach further out than one away from it", () => {
    const gap = (8 * Math.PI) / 180;
    // Boxes everywhere but a band above the hub, 1800 wide and centred on
    // the gap straight up, where the name would cross the edge at the
    // sector's start further out than the track below the hub ends.
    const boxes = Array.from({ length: 54 * 54 }, (_, index) => ({
      x: -1600 + 60 * (index % 54),
      y: -1600 + 60 * Math.floor(index / 54),
    })).filter(({ x, y }) => y > -300 || Math.abs(x) > 900);

    expect(
      placed(
        placeAnySize(
          [
            steppedSectorOf(
              { from: -Math.PI / 2 + gap / 2, outer: 1500, to: 0 },
              { from: 0, outer: 1000, to: Math.PI },
              { from: Math.PI, outer: 1500, to: (3 * Math.PI) / 2 - gap / 2 }
            ),
          ],
          { boxes, lines: [] }
        )
      )
    ).toStrictEqual({ at: [{ x: -455, y: -558 }], size: 170.644 });
  });

  it("should set the name outside its sector when a line cuts off every spot with room for it", () => {
    expect(
      placed(
        placeAnySize([sectorOf(-Math.PI / 4, Math.PI / 4, 1000)], {
          boxes: [],
          lines: [lineOf({ x: 500, y: -1000 }, { x: 500, y: 1000 })],
        })
      )
    ).toStrictEqual({
      at: [
        {
          x: 1000 + CATEGORY_LABEL.offset + 998 + CATEGORY_LABEL.clearance,
          y: 0,
        },
      ],
      size: CATEGORY_LABEL.largest,
    });
  });

  it("should set the name near the hub, at the room the hub's ring leaves there, when its track ends too close for the name further out", () => {
    expect(
      placed(placeAnySize([sectorOf(-Math.PI / 4, Math.PI / 4, 1000)], nothing))
    ).toStrictEqual({ at: [{ x: 560, y: 0 }], size: 176.923 });
  });

  it("should draw every name at the room of the tightest spot and set each at its own spot when the sectors have different room", () => {
    expect(
      placed(placeAnySize([rightward, leftward(1000)], nothing))
    ).toStrictEqual({
      at: [
        { x: 1320, y: 0 },
        { x: -560, y: 0 },
      ],
      size: 176.923,
    });
  });

  it("should set a name outside its sector and draw every name at the room of the others when the whole map's view needs the names larger than that sector holds", () => {
    // The sector on the left holds the name up to 176.923, short of the 200
    // the whole map's view needs, so its name is set beyond its outer edge
    // by the offset, the name's half width at 480 and the clearance.
    expect(
      placed(placeCategoryLabels([rightward, leftward(1000)], nothing, 200))
    ).toStrictEqual({
      at: [
        { x: 1320, y: 0 },
        {
          x: -(1000 + CATEGORY_LABEL.offset + 998 + CATEGORY_LABEL.clearance),
          y: 0,
        },
      ],
      size: CATEGORY_LABEL.largest,
    });
  });

  it("should draw the name larger than `CATEGORY_LABEL.largest` when the whole map's view needs it larger and its sector has room for that", () => {
    expect(
      placed(placeCategoryLabels([rightward], nothing, 600))
    ).toStrictEqual({ at: [{ x: 1640, y: 0 }], size: 600 });
  });

  it("should set the name outside its sector, at its largest, when no spot inside holds even the smallest size", () => {
    // The name's half width at 480 is 998, set beyond the outer edge by the
    // offset and the clearance.
    expect(
      placed(placeAnySize([sectorOf(-Math.PI / 4, Math.PI / 4, 600)], nothing))
    ).toStrictEqual({
      at: [
        {
          x: 600 + CATEGORY_LABEL.offset + 998 + CATEGORY_LABEL.clearance,
          y: 0,
        },
      ],
      size: CATEGORY_LABEL.largest,
    });
  });

  it("should set the name outside its sector at the size the other names share when only its sector has no spot", () => {
    expect(
      placed(
        placeAnySize(
          [sectorOf(-Math.PI / 4, Math.PI / 4, 600), leftward(1000)],
          nothing
        )
      )
    ).toStrictEqual({
      at: [
        { x: 1028, y: 0 },
        { x: -560, y: 0 },
      ],
      size: 176.923,
    });
  });
});

describe(categoryLabelSizeAt, () => {
  it("should keep the name at its screen size when the view is zoomed in", () => {
    expect(categoryLabelSizeAt(0.5, 300)).toBe(CATEGORY_LABEL.screenSize * 0.5);
  });

  it("should hold the name at the size the layout keeps room for when the view is zoomed far out", () => {
    expect(categoryLabelSizeAt(100, 300)).toBe(300);
  });
});

describe(categoryLabelSizeOn, () => {
  const viewBox = { height: 1000, width: 2000, x: -1000, y: -500 };

  it("should draw the name at the size the layout keeps room for when the screen is not measured yet", () => {
    expect(categoryLabelSizeOn(UNMEASURED_SCREEN, FIT_VIEW, viewBox, 300)).toBe(
      300
    );
  });

  it("should draw the name at its screen size when the measured screen shows the graph large", () => {
    expect(
      categoryLabelSizeOn(
        measuredScreenOf({ height: 500, width: 1000 }),
        { scale: 4, x: 0, y: 0 },
        viewBox,
        300
      )
    ).toBe(CATEGORY_LABEL.screenSize / 2);
  });
});
