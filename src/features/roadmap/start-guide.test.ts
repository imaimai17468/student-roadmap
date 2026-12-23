import { describe, expect, it } from "vite-plus/test";
import type { NodeMode } from "./graph.ts";
import type {
  Goal,
  StartChoice,
  StartGuide,
  StartSources,
} from "./start-guide.ts";
import {
  CLOSED_GUIDE,
  goalsOf,
  guideHolding,
  itemCardsOf,
  itemIdsOf,
  returnedGuide,
  shownGuideOf,
  unreadLessonIdsOf,
  viewBefore,
  viewOfChoice,
} from "./start-guide.ts";

const TALK: NodeMode = { kind: "dialog", lines: ["話"] };

const node = (id: string, mode: NodeMode) =>
  [id, { id, mode, summary: `${id}の要約`, title: `${id}の題` }] as const;

const SOURCES: StartSources = {
  boxesById: new Map([
    ["means", [{ key: "means" }]],
    ["web", [{ key: "web" }, { key: "web@other" }]],
    ["build", [{ key: "build" }]],
    ["reflect", [{ key: "reflect" }]],
    ["unlisted", [{ key: "unlisted" }]],
  ]),
  nodes: new Map([
    node("means", TALK),
    node("web", TALK),
    node("build", { kind: "progress" }),
    node("reflect", { kind: "reflection" }),
    node("unplaced", TALK),
  ]),
  places: {
    boxes: new Map([
      [
        "web",
        {
          key: "web",
          node: { title: "webの題" },
          parentKeys: [],
          track: "expertise",
        },
      ],
    ]),
    categories: [{ id: "ability", label: "能力形成" }],
    tracks: [{ category: "ability", id: "expertise", label: "技術を学ぶ" }],
  },
};

const goal = (id: string): Goal => ({
  id,
  itemIds: { around: ["web"], core: ["means", "build"] },
  label: `${id}の目標`,
});

const ALONE: StartChoice = { ...goal("alone"), kind: "goal" };

const GROUP: Extract<StartChoice, { kind: "group" }> = {
  chooseAgain: "選び直す",
  goals: [goal("first"), goal("second")],
  id: "group",
  kind: "group",
  label: "目標の集まり",
};

describe(goalsOf, () => {
  it("should give the goal itself or those of its group when a choice is either", () => {
    expect([goalsOf(ALONE), goalsOf(GROUP)]).toStrictEqual([
      [ALONE],
      GROUP.goals,
    ]);
  });
});

describe(itemIdsOf, () => {
  it("should name the items of every part when the goal leaves some parts out", () => {
    expect(new Set(itemIdsOf(goal("some")))).toStrictEqual(
      new Set(["means", "build", "web"])
    );
  });
});

describe(viewOfChoice, () => {
  it("should list a goal's items at once and a group's goals first when a choice is either", () => {
    expect([viewOfChoice(ALONE), viewOfChoice(GROUP)]).toStrictEqual([
      { goal: ALONE, kind: "goal" },
      { group: GROUP, kind: "choosing-goal" },
    ]);
  });
});

describe(viewBefore, () => {
  const choices = [ALONE, GROUP];

  it("should lead back to the choices when the goal is one of them", () => {
    expect(viewBefore(ALONE, choices)).toStrictEqual({ kind: "choosing" });
  });

  it("should lead back to the group when the goal is in one", () => {
    expect(GROUP.goals.map((each) => viewBefore(each, choices))).toStrictEqual([
      { group: GROUP, kind: "choosing-goal" },
      { group: GROUP, kind: "choosing-goal" },
    ]);
  });
});

describe(itemCardsOf, () => {
  it("should show an item at its first box, with where it belongs and what it is, when it is listed", () => {
    expect(itemCardsOf(["web"], SOURCES)).toStrictEqual([
      {
        id: "web",
        key: "web",
        kindLabel: "文章",
        path: ["能力形成", "技術を学ぶ"],
        summary: "webの要約",
        title: "webの題",
      },
    ]);
  });

  it.each(["unplaced", "unlisted"])(
    "should leave %s out when the map does not hold both the item and its box",
    (id) => {
      expect(itemCardsOf([id], SOURCES)).toStrictEqual([]);
    }
  );
});

describe(returnedGuide, () => {
  it("should show the same choice at once when a lesson opened from it is left", () => {
    const guide: StartGuide = {
      goal: goal("chosen"),
      kind: "goal",
      motion: "move",
    };

    expect(returnedGuide(guide)).toStrictEqual({ ...guide, motion: "instant" });
  });

  it("should stay closed when the lesson was opened from elsewhere", () => {
    expect(returnedGuide(CLOSED_GUIDE)).toStrictEqual({ kind: "closed" });
  });
});

describe(guideHolding, () => {
  it("should hold the lessons listed now when the guide shows the ones to read later", () => {
    expect(
      guideHolding({ held: ["a"], kind: "read-later", motion: "move" }, [
        "b",
        "a",
      ])
    ).toStrictEqual({ held: ["b", "a"], kind: "read-later", motion: "move" });
  });

  it("should stay as it is when the guide shows something else", () => {
    const guide: StartGuide = { kind: "choosing", motion: "move" };

    expect(guideHolding(guide, ["a"])).toBe(guide);
  });
});

describe(shownGuideOf, () => {
  const guide: StartGuide = { kind: "choosing", motion: "move" };

  it("should show the guide when no lesson covers it, one only asked for included", () => {
    expect([
      shownGuideOf(guide, "closed"),
      shownGuideOf(guide, "asked"),
    ]).toStrictEqual([guide, guide]);
  });

  it("should show no guide when a lesson is open over it", () => {
    expect(shownGuideOf(guide, "open")).toStrictEqual({ kind: "closed" });
  });
});

describe(unreadLessonIdsOf, () => {
  const ids = ["web", "build", "means", "reflect"];

  it("should name the lessons in their order and none of the other items when nothing is done", () => {
    expect(unreadLessonIdsOf(ids, SOURCES.nodes, new Map())).toStrictEqual([
      "web",
      "means",
    ]);
  });

  it("should leave out an item the map does not hold when it is listed", () => {
    expect(
      unreadLessonIdsOf(["unlisted", "web"], SOURCES.nodes, new Map())
    ).toStrictEqual(["web"]);
  });

  it("should leave out a lesson that is done and keep one in progress when both are listed", () => {
    expect(
      unreadLessonIdsOf(
        ids,
        SOURCES.nodes,
        new Map([
          ["means", "done"],
          ["web", "doing"],
        ])
      )
    ).toStrictEqual(["web"]);
  });
});
