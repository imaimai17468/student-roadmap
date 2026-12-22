import { describe, expect, it } from "vite-plus/test";
import type { BreadcrumbBox } from "./breadcrumb.ts";
import type { NodeMode, TrackId } from "./graph.ts";
import type { ResultSources } from "./search-result.ts";
import { itemResultsOf, resultsOf } from "./search-result.ts";

const box = (
  key: string,
  title: string,
  track: TrackId,
  ...parentKeys: string[]
): BreadcrumbBox => ({ key, node: { title }, parentKeys, track });

const BOXES = [
  box("intro", "志向の見方", "expertise"),
  box("sql", "SQL", "expertise", "intro"),
  box("sql@data", "SQL", "expertise", "intro"),
];

const SOURCES: ResultSources = {
  boxesById: new Map([
    ["intro", [{ key: "intro" }]],
    ["sql", [{ key: "sql" }, { key: "sql@data" }]],
    ["stray", [{ key: "stray" }]],
  ]),
  places: {
    boxes: new Map(BOXES.map((each) => [each.key, each])),
    categories: [{ id: "ability", label: "能力形成" }],
    tracks: [{ category: "ability", id: "expertise", label: "技術を学ぶ" }],
  },
  progress: new Map([["intro", "done"]]),
};

const listed = (id: string, title: string, mode: NodeMode) =>
  resultsOf({ kind: "found", nodes: [{ id, mode, title }], total: 1 }, SOURCES);

describe(resultsOf, () => {
  it("should list an item once, at its first box, when it has several boxes", () => {
    expect(listed("sql", "SQL", { kind: "progress" })).toStrictEqual([
      {
        key: "sql",
        kindLabel: "ToDo",
        path: ["能力形成", "技術を学ぶ"],
        stateLabel: "未着手",
        title: "SQL",
      },
    ]);
  });

  it("should keep the track's name in the path when the item opens the track under another title", () => {
    expect(
      listed("intro", "志向の見方", { kind: "dialog", lines: ["話"] })
    ).toStrictEqual([
      {
        key: "intro",
        kindLabel: "文章",
        path: ["能力形成", "技術を学ぶ"],
        stateLabel: "完了",
        title: "志向の見方",
      },
    ]);
  });

  it("should give no path when the breadcrumb does not hold the box", () => {
    expect(listed("stray", "迷子", { kind: "reflection" })).toStrictEqual([
      {
        key: "stray",
        kindLabel: "ToDo",
        path: [],
        stateLabel: "まだ",
        title: "迷子",
      },
    ]);
  });

  it("should leave an item out when the map draws no box for it", () => {
    expect(listed("none", "なし", { kind: "progress" })).toStrictEqual([]);
  });

  it("should list nothing when nothing was found", () => {
    expect(resultsOf({ kind: "missed" }, SOURCES)).toStrictEqual([]);
  });
});

describe(itemResultsOf, () => {
  it("should list the items in the order named, without those the map does not hold, when several are named", () => {
    const nodes = new Map(
      ["intro", "sql", "unplaced"].map((id) => [
        id,
        { id, mode: { kind: "progress" }, title: `${id}の題` } as const,
      ])
    );

    expect(
      itemResultsOf(["sql", "unplaced", "gone", "intro"], nodes, SOURCES).map(
        ({ key, title }) => [key, title]
      )
    ).toStrictEqual([
      ["sql", "sqlの題"],
      ["intro", "introの題"],
    ]);
  });
});
