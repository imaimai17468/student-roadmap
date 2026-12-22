import { describe, expect, it } from "vite-plus/test";
import {
  branchToggleAt,
  branchToggleLabel,
  branchToggleText,
  branchToggleWidth,
} from "./branch-toggle-shape.ts";
import { BRANCH_TOGGLE, NODE_SIZE } from "./map.tuning.ts";

describe(branchToggleAt, () => {
  it.each([
    [
      "below the hub",
      { x: 0, y: 500 },
      { x: 0, y: 500 + NODE_SIZE.height / 2 },
    ],
    [
      "just below the hub's level",
      { x: 500, y: 0.5 },
      {
        x: 500 + NODE_SIZE.width / 2 - BRANCH_TOGGLE.cornerClearance,
        y: 0.5 + NODE_SIZE.height / 2,
      },
    ],
    [
      "above the hub",
      { x: 0, y: -500 },
      { x: 0, y: -500 - NODE_SIZE.height / 2 },
    ],
    [
      "straight right of the hub",
      { x: 500, y: 0 },
      {
        x: 500 + NODE_SIZE.width / 2 - BRANCH_TOGGLE.cornerClearance,
        y: -NODE_SIZE.height / 2,
      },
    ],
    [
      "straight left of the hub",
      { x: -500, y: 0 },
      {
        x: -500 - NODE_SIZE.width / 2 + BRANCH_TOGGLE.cornerClearance,
        y: -NODE_SIZE.height / 2,
      },
    ],
  ])(
    "should sit on the box's edge towards the side facing away from the hub when the box lies %s",
    (_, box, at) => {
      const found = branchToggleAt(box);

      expect({ x: Math.round(found.x) + 0, y: found.y }).toStrictEqual(at);
    }
  );
});

describe(branchToggleText, () => {
  it("should show the count of the boxes hidden when the branch is closed", () => {
    expect(branchToggleText({ hidden: 42, kind: "closed" })).toBe("+42項目");
  });

  it("should show the count of the boxes hidden when the zoom simplifies the open branch", () => {
    expect(branchToggleText({ depth: 2, hidden: 7, kind: "simplified" })).toBe(
      "+7項目"
    );
  });

  it("should show no text when the branch is open", () => {
    expect(branchToggleText({ kind: "open" })).toBe("");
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
  it("should leave a circle when the text is empty", () => {
    expect(branchToggleWidth("")).toBe(BRANCH_TOGGLE.height);
  });

  it("should hold the count with each character at its own advance inside the padding when the count is drawn", () => {
    const { fullWidthAdvance, halfWidthAdvance, padding } = BRANCH_TOGGLE;

    expect(branchToggleWidth("+42項目")).toBe(
      padding + 3 * halfWidthAdvance + 2 * fullWidthAdvance
    );
  });
});
