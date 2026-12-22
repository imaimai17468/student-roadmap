import { describe, expect, it } from "vite-plus/test";
import { SEMANTIC_ZOOM } from "./map.tuning.ts";
import {
  grainAfter,
  grainHides,
  keptPathOf,
  labelPixelsOn,
  reachOf,
} from "./semantic-zoom.ts";
import { WHOLE_REACH } from "./shown-map.ts";

const { detailLabel, hysteresis, regionLabel } = SEMANTIC_ZOOM;

describe(labelPixelsOn, () => {
  it("should scale the label's size in graph units by the pixels a unit takes and by the scale when the view is zoomed", () => {
    expect(
      labelPixelsOn(
        { scale: 0.5, x: 0, y: 0 },
        { height: 100, width: 100, x: 0, y: 0 },
        { height: 200, width: 200 }
      )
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

describe(reachOf, () => {
  it("should limit the overview to one level and the regions to two, and draw every box at the detail, when boxes are kept", () => {
    const keptKeys = new Set(["a"]);

    expect([
      reachOf("overview", keptKeys),
      reachOf("region", keptKeys),
      reachOf("detail", keptKeys),
    ]).toStrictEqual([
      { depth: 1, keptKeys, kind: "limited" },
      { depth: 2, keptKeys, kind: "limited" },
      WHOLE_REACH,
    ]);
  });
});

describe(keptPathOf, () => {
  const boxes = new Map([
    ["top", { parentKeys: [] }],
    ["left", { parentKeys: ["top"] }],
    ["right", { parentKeys: ["top"] }],
    ["low", { parentKeys: ["left", "right"] }],
  ]);

  it("should list the boxes and every box above them once, sorted, when the grain leaves boxes out", () => {
    expect(keptPathOf("region", ["low", "left"], boxes)).toStrictEqual([
      "left",
      "low",
      "right",
      "top",
    ]);
  });

  it("should add nothing for a key when no box holds it", () => {
    expect(keptPathOf("overview", ["gone", ""], boxes)).toStrictEqual([]);
  });

  it("should keep nothing when the grain leaves no box out", () => {
    expect(keptPathOf("detail", ["low"], boxes)).toStrictEqual([]);
  });
});

describe(grainHides, () => {
  it("should tell whether any box is left out when the map is drawn at each grain", () => {
    expect([
      grainHides("overview"),
      grainHides("region"),
      grainHides("detail"),
    ]).toStrictEqual([true, true, false]);
  });
});
