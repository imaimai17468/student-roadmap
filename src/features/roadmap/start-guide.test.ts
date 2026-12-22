import { describe, expect, it } from "vite-plus/test";
import type { NodeMode, RoadmapEdge } from "./graph.ts";
import type {
  Start,
  StartChoice,
  StartGuide,
  StartSources,
} from "./start-guide.ts";
import {
  CLOSED_GUIDE,
  guideHolding,
  returnedGuide,
  shownGuideOf,
  startCardsOf,
} from "./start-guide.ts";

const TALK: NodeMode = { kind: "dialog", lines: ["話"] };

const node = (id: string, mode: NodeMode) =>
  [id, { id, mode, summary: `${id}の要約`, title: `${id}の題` }] as const;

const link = (from: string, to: string): RoadmapEdge => ({
  from,
  kind: "next",
  to,
});

const SOURCES: StartSources = {
  boxesById: new Map([
    ["means", [{ key: "means" }]],
    ["web", [{ key: "web" }, { key: "web@other" }]],
    ["build", [{ key: "build" }]],
    ["reflect", [{ key: "reflect" }]],
    ["unlisted", [{ key: "unlisted" }]],
  ]),
  links: [link("means", "web"), link("means", "build"), link("web", "reflect")],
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
  progress: new Map(),
};

const choiceOf = (...starts: StartChoice["starts"]): StartChoice => ({
  id: "choice",
  label: "選択肢",
  starts,
});

const actionsAt = (progress: StartSources["progress"], ...ids: string[]) =>
  startCardsOf(
    choiceOf(...ids.map((id) => ({ id, kind: "item" }) satisfies Start)),
    { ...SOURCES, progress }
  ).map(({ action, id }) => [id, action]);

describe(startCardsOf, () => {
  it("should show an item at its first box, with where it belongs and what it is, when a choice leads to it", () => {
    expect(
      startCardsOf(choiceOf({ id: "web", kind: "item" }), SOURCES)
    ).toStrictEqual([
      {
        action: "readAhead",
        id: "web",
        key: "web",
        kindLabel: "文章",
        path: ["能力形成", "技術を学ぶ"],
        summary: "webの要約",
        title: "webの題",
      },
    ]);
  });

  it("should list an item and then each item right below it when a choice leads to both", () => {
    expect(
      startCardsOf(
        choiceOf({ id: "means", kind: "item" }, { id: "means", kind: "below" }),
        SOURCES
      ).map(({ id }) => id)
    ).toStrictEqual(["means", "web", "build"]);
  });

  it("should offer to read an unlocked lesson, to read a locked one ahead and to show the details of the rest when a choice leads to each", () => {
    expect([
      actionsAt(new Map(), "means", "web", "build", "reflect"),
      actionsAt(new Map([["means", "done"]]), "web"),
    ]).toStrictEqual([
      [
        ["means", "read"],
        ["web", "readAhead"],
        ["build", "detail"],
        ["reflect", "detail"],
      ],
      [["web", "read"]],
    ]);
  });

  it.each(["unplaced", "unlisted"])(
    "should leave %s out when the map does not hold both the item and its box",
    (id) => {
      expect(
        startCardsOf(choiceOf({ id, kind: "item" }), SOURCES)
      ).toStrictEqual([]);
    }
  );
});

describe(returnedGuide, () => {
  it("should show the same choice at once when a lesson opened from it is left", () => {
    const guide: StartGuide = {
      choice: choiceOf(),
      kind: "chosen",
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
    const guide: StartGuide = { kind: "choosing-theme", motion: "move" };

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
