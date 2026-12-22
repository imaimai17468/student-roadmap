import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import {
  branchToggleGrowthOn,
  branchToggleIconPath,
  branchToggleLabel,
  branchToggleText,
  branchToggleBottomOf,
  branchToggleTopOf,
  branchToggleWidth,
  shownBranchToggleOf,
} from "./branch-toggle-shape.ts";
import type { PlacedNode } from "./graph.ts";
import { BRANCH_TOGGLE, NODE_SIZE } from "./map.tuning.ts";
import type { BranchMark } from "./shown-map.ts";
import { measuredScreenOf, UNMEASURED_SCREEN } from "./viewport.ts";

const placed = (key: string): PlacedNode => ({
  key,
  node: {
    category: "ability",
    id: key,
    mode: { kind: "progress" },
    summary: "",
    tier: 2,
    timing: "いつでも",
    title: key,
    track: "expertise",
  },
  parentId: Option.none(),
  parentKeys: [],
  track: "expertise",
  x: 0,
  y: 0,
});

describe(shownBranchToggleOf, () => {
  const boxes = new Map([
    ["a", placed("a")],
    ["b", placed("b")],
  ]);
  const branches = new Map<string, BranchMark>([["a", { kind: "open" }]]);

  it("should show the toggle of the open item's box when boxes are laid out from it", () => {
    expect(shownBranchToggleOf("a", branches, boxes)).toStrictEqual({
      box: boxes.get("a"),
      kind: "shown",
      mark: { kind: "open" },
    });
  });

  it("should show no toggle when no boxes are laid out from the open item's box", () => {
    expect(shownBranchToggleOf("b", branches, boxes)).toStrictEqual({
      kind: "none",
    });
  });

  it("should show no toggle when no item is open", () => {
    expect(shownBranchToggleOf("", branches, boxes)).toStrictEqual({
      kind: "none",
    });
  });
});

describe(branchToggleText, () => {
  it("should show the count of the boxes hidden when the branch is closed", () => {
    expect(branchToggleText({ hidden: 42, kind: "closed" })).toBe("+42");
  });

  it("should show the count of the boxes hidden when the zoom simplifies the open branch", () => {
    expect(branchToggleText({ depth: 2, hidden: 7, kind: "simplified" })).toBe(
      "+7"
    );
  });

  it("should show the word for closing it when the branch is open", () => {
    expect(branchToggleText({ kind: "open" })).toBe("閉じる");
  });
});

describe(branchToggleLabel, () => {
  it("should name the box and count the boxes hidden below it when the branch is closed", () => {
    expect(
      branchToggleLabel("フロントエンド", { hidden: 22, kind: "closed" })
    ).toBe("フロントエンドの下の22項目");
  });

  it("should name the box and count the boxes hidden below it when the zoom simplifies the branch", () => {
    expect(
      branchToggleLabel("フロントエンド", {
        depth: 2,
        hidden: 22,
        kind: "simplified",
      })
    ).toBe("フロントエンドの下の22項目");
  });

  it("should name the box and the boxes below it without a count when the branch is open", () => {
    expect(branchToggleLabel("フロントエンド", { kind: "open" })).toBe(
      "フロントエンドの下の項目"
    );
  });
});

describe(branchToggleWidth, () => {
  const { fullWidthAdvance, halfWidthAdvance, iconGap, iconSize, padding } =
    BRANCH_TOGGLE;
  const around = padding * 2 + iconSize + iconGap;

  it("should hold the icon and each half-width character at its own advance when the count is shown", () => {
    expect(branchToggleWidth("+42")).toBe(around + 3 * halfWidthAdvance);
  });

  it("should hold the icon and each full-width character at its own advance when the word is shown", () => {
    expect(branchToggleWidth("閉じる")).toBe(around + 3 * fullWidthAdvance);
  });
});

describe(branchToggleTopOf, () => {
  it("should hang just below the middle of the box's lower edge when it is drawn at its own size", () => {
    expect(branchToggleTopOf({ x: 500, y: -300 }, 1)).toStrictEqual({
      x: 500,
      y: -300 + NODE_SIZE.height / 2 + BRANCH_TOGGLE.gap,
    });
  });

  it("should keep a gap below the box that grows with the pill when it is drawn larger", () => {
    expect(branchToggleTopOf({ x: 500, y: -300 }, 2).y).toBe(
      -300 + NODE_SIZE.height / 2 + BRANCH_TOGGLE.gap * 2
    );
  });
});

describe(branchToggleGrowthOn, () => {
  const viewBox = { height: 1000, width: 1000, x: 0, y: 0 };
  const screen = measuredScreenOf({ height: 1000, width: 1000 });
  const pressHeight = BRANCH_TOGGLE.height + BRANCH_TOGGLE.pressReach;

  it("should stay at its own size when the zoom draws the area a press reaches taller than the least height", () => {
    expect(
      branchToggleGrowthOn(screen, { scale: 2, x: 0, y: 0 }, viewBox)
    ).toBe(1);
  });

  it("should grow until the area a press reaches takes the least height when the zoom draws it shorter", () => {
    expect(
      branchToggleGrowthOn(screen, { scale: 0.5, x: 0, y: 0 }, viewBox)
    ).toBe((BRANCH_TOGGLE.screenPressHeight * 2) / pressHeight);
  });

  it("should stay at its own size when the map's box is not measured yet", () => {
    expect(
      branchToggleGrowthOn(
        UNMEASURED_SCREEN,
        { scale: 0.01, x: 0, y: 0 },
        viewBox
      )
    ).toBe(1);
  });
});

describe(branchToggleIconPath, () => {
  it("should point the chevrons apart, scaled from the 24-unit grid, when the branch is closed", () => {
    expect(
      branchToggleIconPath({ hidden: 3, kind: "closed" }, { x: 10, y: 20 }, 12)
    ).toBe("M 13.5 27.5 L 16 30 L 18.5 27.5 M 13.5 24.5 L 16 22 L 18.5 24.5");
  });

  it("should point the chevrons apart when the zoom simplifies the branch", () => {
    expect(
      branchToggleIconPath(
        { depth: 2, hidden: 3, kind: "simplified" },
        { x: 0, y: 0 },
        24
      )
    ).toBe("M 7 15 L 12 20 L 17 15 M 7 9 L 12 4 L 17 9");
  });

  it("should point the chevrons together when the branch is open", () => {
    expect(branchToggleIconPath({ kind: "open" }, { x: 0, y: 0 }, 24)).toBe(
      "M 7 20 L 12 15 L 17 20 M 7 4 L 12 9 L 17 4"
    );
  });
});

describe(branchToggleBottomOf, () => {
  it("should end the pill its own height below its top when it is drawn grown", () => {
    expect(branchToggleBottomOf({ x: 0, y: 100 }, 2)).toBe(
      100 +
        NODE_SIZE.height / 2 +
        (BRANCH_TOGGLE.gap + BRANCH_TOGGLE.height) * 2
    );
  });
});
