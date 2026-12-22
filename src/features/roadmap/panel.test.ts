import { describe, expect, it } from "vite-plus/test";
import type { Panel, Pick } from "./panel.ts";
import {
  closedPanel,
  INITIAL_PANEL,
  lessonAskedPanel,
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
  lessonArrival: { kind: "opened" },
  lessonId: "start",
  lessonOpener: "detail",
  lessonStage: "open",
  motion: "fade",
  nodeId: "start",
  pickCount: 3,
  state: "open",
  trail: [
    {
      panel: INITIAL_PANEL,
      reading: { kind: "details" },
      view: { scale: 1, x: 0, y: 0 },
    },
  ],
};

describe("the panel a page opens with", () => {
  it("should be put away on no item, with no lesson, no blockers, no pick counted and nothing to animate when the page loads", () => {
    expect(INITIAL_PANEL).toStrictEqual({
      blockers: [],
      boxKey: "",
      focusesHeading: false,
      lessonAccess: "preview",
      lessonArrival: { kind: "opened" },
      lessonId: "",
      lessonOpener: "detail",
      lessonStage: "closed",
      motion: "instant",
      nodeId: "",
      pickCount: 0,
      state: "closed",
      trail: [],
    });
  });
});

describe(pickedPanel, () => {
  it("should open on the picked item with the lesson put away and the pick counted when an item is picked", () => {
    expect(pickedPanel(openPanel, pick)).toStrictEqual({
      ...pick,
      lessonAccess: "recorded",
      lessonArrival: { kind: "opened" },
      lessonId: "start",
      lessonOpener: "detail",
      lessonStage: "closed",
      pickCount: 4,
      state: "open",
      trail: [],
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

describe(lessonAskedPanel, () => {
  it("should remember the lesson, how it is read and what it was asked from, and leave the item in the panel, when another item's lesson is asked for", () => {
    const panel: Panel = {
      ...closedPanel(openPanel, "instant"),
      lessonArrival: { kind: "returned", mode: "whole" },
    };

    expect(
      lessonAskedPanel(panel, {
        access: "preview",
        id: "tech-explore",
        opener: "start-guide",
      })
    ).toStrictEqual({
      ...panel,
      lessonAccess: "preview",
      lessonArrival: { kind: "opened" },
      lessonId: "tech-explore",
      lessonOpener: "start-guide",
      lessonStage: "asked",
    });
  });
});

describe(lessonOpenedPanel, () => {
  const asked = lessonAskedPanel(openPanel, {
    access: "recorded",
    id: "start",
    opener: "detail",
  });

  it("should open the lesson when it is still asked for", () => {
    expect(lessonOpenedPanel(asked)).toStrictEqual({
      ...asked,
      lessonStage: "open",
    });
  });

  it("should open the lesson asked for last, read as it was asked for, when two are asked for before the first opens", () => {
    const askedAgain = lessonAskedPanel(asked, {
      access: "preview",
      id: "ex-dig",
      opener: "start-guide",
    });

    expect(lessonOpenedPanel(askedAgain)).toMatchObject({
      lessonAccess: "preview",
      lessonArrival: { kind: "opened" },
      lessonId: "ex-dig",
      lessonStage: "open",
    });
  });

  it.each<readonly [string, Panel]>([
    ["closed", closedPanel(asked, "instant")],
    ["moved to another item", pickedPanel(asked, pick)],
  ])(
    "should leave the panel as it is when it was %s before the lesson opened",
    (_situation, current) => {
      expect(lessonOpenedPanel(current)).toBe(current);
    }
  );
});
