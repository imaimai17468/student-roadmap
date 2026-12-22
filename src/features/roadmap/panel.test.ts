import { describe, expect, it } from "vite-plus/test";
import type { Panel, Pick } from "./panel.ts";
import {
  closedPanel,
  INITIAL_PANEL,
  lessonOpenedPanel,
  pickedPanel,
  placeShownPanel,
  selectedIdOf,
  selectedKeyOf,
} from "./panel.ts";

const pick: Pick = {
  blockers: ["はじめに"],
  boxKey: "ex-dig",
  focusesHeading: true,
  motion: "move",
  nodeId: "ex-dig",
};

const openPanel: Panel = {
  blockers: [],
  boxKey: "start",
  focusesHeading: false,
  lessonAccess: "recorded",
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
      boxKey: "",
      focusesHeading: false,
      lessonAccess: "preview",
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
      lessonAccess: "recorded",
      lessonStage: "closed",
      pickCount: 4,
      state: "open",
    });
  });
});

describe(placeShownPanel, () => {
  it("should follow the other box, count a new pick and take the focus choice when the reader moves to the item's other place", () => {
    expect(placeShownPanel(openPanel, "start@other", true)).toStrictEqual({
      ...openPanel,
      boxKey: "start@other",
      focusesHeading: true,
      pickCount: 4,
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

describe(selectedKeyOf, () => {
  it("should mark the followed box while open and none when the panel is put away", () => {
    expect([
      selectedKeyOf(openPanel),
      selectedKeyOf({ ...openPanel, state: "closed" }),
    ]).toStrictEqual(["start", ""]);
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

describe(lessonOpenedPanel, () => {
  const panel: Panel = { ...openPanel, lessonStage: "closed" };

  it("should open the lesson, read as asked, when the panel is still open on the item that asked for it", () => {
    expect(lessonOpenedPanel(panel, "start", "preview")).toStrictEqual({
      ...panel,
      lessonAccess: "preview",
      lessonStage: "open",
    });
  });

  it.each<readonly [string, Panel]>([
    ["closed", { ...panel, state: "closed" }],
    ["moved to another item", { ...panel, nodeId: "ex-dig" }],
  ])(
    "should leave the panel as it is when it was %s before the lesson opened",
    (_situation, current) => {
      expect(lessonOpenedPanel(current, "start", "preview")).toBe(current);
    }
  );
});
