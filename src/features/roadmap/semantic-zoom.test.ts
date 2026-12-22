import { describe, expect, it } from "vite-plus/test";
import type { BoxCompletion } from "./branches.ts";
import { isBranchOpen, PROGRESS_BRANCHES } from "./branches.ts";
import { SEMANTIC_ZOOM } from "./map.tuning.ts";
import {
  boxKeysOf,
  grainAfter,
  grainHides,
  grainsToReveal,
  grainOpening,
  keptPathOf,
  labelPixelsOn,
  pressedBranches,
  reachOf,
  revealingView,
} from "./semantic-zoom.ts";
import type { BranchMark } from "./shown-map.ts";
import { WHOLE_REACH } from "./shown-map.ts";

const { detailLabel, hysteresis, regionLabel } = SEMANTIC_ZOOM;

/** A viewBox and a screen on which one graph unit takes one CSS pixel at scale 1. */
const VIEW_BOX = { height: 100, width: 100, x: 0, y: 0 };
const SCREEN = { height: 100, width: 100 };

describe(labelPixelsOn, () => {
  it("should scale the label's size in graph units by the pixels a unit takes and by the scale when the view is zoomed", () => {
    expect(
      labelPixelsOn({ scale: 0.5, x: 0, y: 0 }, VIEW_BOX, {
        height: 200,
        width: 200,
      })
    ).toBe(SEMANTIC_ZOOM.label);
  });
});

describe(grainAfter, () => {
  it("should enter a nearer grain when the label passes its start by the hysteresis", () => {
    expect([
      grainAfter("overview", regionLabel * hysteresis),
      grainAfter("overview", detailLabel * hysteresis),
    ]).toStrictEqual(["region", "detail"]);
  });

  it("should stay on the grain when the label passes a nearer grain's start by less than the hysteresis", () => {
    expect(grainAfter("overview", regionLabel * 1.05)).toBe("overview");
  });

  it("should keep the grain when the label falls below its start by less than the hysteresis", () => {
    expect([
      grainAfter("detail", detailLabel * 0.95),
      grainAfter("region", detailLabel * 0.95),
      grainAfter("region", regionLabel / hysteresis),
    ]).toStrictEqual(["detail", "region", "region"]);
  });

  it("should fall to the nearest grain the label still holds when it falls below the grain's start by the hysteresis", () => {
    expect([
      grainAfter("detail", (detailLabel / hysteresis) * 0.99),
      grainAfter("detail", (regionLabel / hysteresis) * 0.99),
      grainAfter("region", (regionLabel / hysteresis) * 0.99),
    ]).toStrictEqual(["region", "overview", "overview"]);
  });
});

describe(grainOpening, () => {
  it("should name the farthest grain that opens a box when the box sits at each depth", () => {
    expect([grainOpening(1), grainOpening(2), grainOpening(3)]).toStrictEqual([
      "region",
      "detail",
      "detail",
    ]);
  });
});

const isKept = () => true;

describe(reachOf, () => {
  it("should limit the overview to one level and the regions to two when the branches follow progress", () => {
    expect([
      reachOf("overview", "progress", isKept),
      reachOf("region", "progress", isKept),
    ]).toStrictEqual([
      { depth: 1, isKept, kind: "limited" },
      { depth: 2, isKept, kind: "limited" },
    ]);
  });

  it("should open every branch when the grain is the detail or every branch was expanded", () => {
    expect([
      reachOf("detail", "progress", isKept),
      reachOf("overview", "expanded", isKept),
    ]).toStrictEqual([WHOLE_REACH, WHOLE_REACH]);
  });
});

describe(revealingView, () => {
  it("should zoom in round the target, which stays in place, until the label passes the grain's start by the hysteresis squared squared when the view is too far out", () => {
    const wide = { height: 1000, width: 1000, x: 0, y: 0 };
    const view = { scale: 0.75, x: 10, y: 20 };
    const target = { x: 300, y: -100 };
    const revealed = revealingView(view, "detail", target, wide, SCREEN);

    expect([
      labelPixelsOn(revealed, wide, SCREEN),
      target.x * revealed.scale + revealed.x,
      target.y * revealed.scale + revealed.y,
    ]).toStrictEqual([
      expect.closeTo(detailLabel * hysteresis ** 2),
      expect.closeTo(target.x * view.scale + view.x),
      expect.closeTo(target.y * view.scale + view.y),
    ]);
  });

  it("should leave the view where it is when it is already that near", () => {
    const view = { scale: 1, x: 3, y: 4 };

    expect(
      revealingView(view, "detail", { x: 10, y: 20 }, VIEW_BOX, SCREEN)
    ).toStrictEqual(view);
  });
});

describe(keptPathOf, () => {
  const boxes = new Map([
    ["top", { parentKeys: [] }],
    ["left", { parentKeys: ["top"] }],
    ["right", { parentKeys: ["top"] }],
    ["low", { parentKeys: ["left", "right"] }],
  ]);

  it("should list the boxes and every box above them once, sorted, when the grain limits the branches", () => {
    expect(
      keptPathOf("region", "progress", ["low", "left"], boxes)
    ).toStrictEqual(["left", "low", "right", "top"]);
  });

  it("should add nothing for a key when no box holds it", () => {
    expect(
      keptPathOf("overview", "progress", ["gone", ""], boxes)
    ).toStrictEqual([]);
  });

  it("should keep nothing when the grain limits no branch", () => {
    expect([
      keptPathOf("detail", "progress", ["low"], boxes),
      keptPathOf("overview", "expanded", ["low"], boxes),
    ]).toStrictEqual([[], []]);
  });
});

const NONE_COMPLETE: BoxCompletion = () => false;

describe(pressedBranches, () => {
  const area = { key: "area", parentKeys: ["track"] };

  it("should leave the branches as they are when the zoom simplifies the branch", () => {
    expect(
      pressedBranches(
        PROGRESS_BRANCHES,
        area,
        {
          depth: 1,
          hidden: 3,
          kind: "simplified",
        },
        NONE_COMPLETE
      )
    ).toBe(PROGRESS_BRANCHES);
  });

  it("should open the branch when it is closed", () => {
    expect(
      isBranchOpen(
        pressedBranches(
          PROGRESS_BRANCHES,
          area,
          { hidden: 3, kind: "closed" },
          NONE_COMPLETE
        ),
        area,
        NONE_COMPLETE
      )
    ).toBeTruthy();
  });
});

describe(grainHides, () => {
  it("should tell whether the grain hides any branch when the reader opened it", () => {
    expect([
      grainHides("overview"),
      grainHides("region"),
      grainHides("detail"),
    ]).toStrictEqual([true, true, false]);
  });
});

describe(grainsToReveal, () => {
  it("should list the grain that opens the box when the zoom simplifies its branch", () => {
    expect(
      grainsToReveal(
        new Map([["a", { depth: 1, hidden: 4, kind: "simplified" }]]),
        "a"
      )
    ).toStrictEqual(["region"]);
  });

  it("should list nothing when the branch is open or closed, or the box has no branch", () => {
    const branches = new Map<string, BranchMark>([
      ["open", { kind: "open" }],
      ["closed", { hidden: 4, kind: "closed" }],
    ]);

    expect([
      grainsToReveal(branches, "open"),
      grainsToReveal(branches, "closed"),
      grainsToReveal(branches, "leaf"),
    ]).toStrictEqual([[], [], []]);
  });
});

describe(boxKeysOf, () => {
  it("should read the box key and the toggle key when an element carries them", () => {
    expect([
      boxKeysOf({ boxKey: "a" }),
      boxKeysOf({ toggleKey: "b" }),
      boxKeysOf({}),
    ]).toStrictEqual([["a"], ["b"], []]);
  });
});
