import { describe, expect, it } from "vite-plus/test";
import type { Panel, Pick } from "./panel.ts";
import {
  closedPanel,
  INITIAL_PANEL,
  pickedPanel,
  selectedIdOf,
} from "./panel.ts";

const pick: Pick = {
  blockers: ["はじめに"],
  focusesHeading: true,
  motion: "move",
  nodeId: "p-try",
};

const openPanel: Panel = {
  blockers: [],
  focusesHeading: false,
  lessonStage: "open",
  motion: "fade",
  nodeId: "start",
  pickCount: 3,
  state: "open",
};

describe("the panel a page opens with", () => {
  it("should be put away on no item, with no lesson, no blockers, no pick counted and nothing to animate when the page loads", () => {
    expect(INITIAL_PANEL).toStrictEqual({
      blockers: [],
      focusesHeading: false,
      lessonStage: "closed",
      motion: "instant",
      nodeId: "",
      pickCount: 0,
      state: "closed",
    });
  });
});

describe(pickedPanel, () => {
  it("should open on the picked item with the lesson put away and the pick counted when an item is picked", () => {
    expect(pickedPanel(openPanel, pick)).toStrictEqual({
      ...pick,
      lessonStage: "closed",
      pickCount: 4,
      state: "open",
    });
  });
});

describe(closedPanel, () => {
  it("should keep the item and put the panel and its lesson away when the panel closes", () => {
    expect(closedPanel(openPanel, "instant")).toStrictEqual({
      ...openPanel,
      lessonStage: "closed",
      motion: "instant",
      state: "closed",
    });
  });
});

describe(selectedIdOf, () => {
  it.each<readonly [string, Panel]>([
    ["start", openPanel],
    ["", { ...openPanel, state: "closed" }],
    ["", INITIAL_PANEL],
  ])(
    "should select %j when the panel is in the given state",
    (selectedId, panel) => {
      expect(selectedIdOf(panel)).toBe(selectedId);
    }
  );
});
