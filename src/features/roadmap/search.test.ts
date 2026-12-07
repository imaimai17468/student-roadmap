import { describe, expect, it } from "vite-plus/test";
import type { CategoryId, RoadmapNode } from "./graph.ts";
import type { NodeFilter, Taxonomy } from "./search.ts";
import {
  dimmedIds,
  filterNodes,
  isFiltering,
  NO_FILTER,
  normalizeText,
  toggleCategory,
} from "./search.ts";

const taxonomy: Taxonomy = {
  categories: [
    { id: "communication", label: "コミュニケーション" },
    { id: "tech", label: "技術" },
  ],
  tracks: [
    { category: "communication", id: "community", label: "サークル・学外" },
    { category: "tech", id: "programming", label: "プログラミング" },
  ],
};

const nodes: readonly RoadmapNode[] = [
  {
    actions: ["説明会に行く"],
    category: "communication",
    id: "club",
    summary: "居場所を探す",
    tier: 1,
    timing: "1年の4月",
    title: "新歓をのぞく",
    track: "community",
  },
  {
    actions: ["収入を書き出す"],
    category: "tech",
    id: "budget",
    summary: "家計簿アプリの流れ",
    tier: 1,
    timing: "いつでも",
    title: "収支を記録するアプリを作る",
    track: "programming",
  },
];

const found = (filter: NodeFilter) =>
  filterNodes(nodes, taxonomy, filter).map((node) => node.id);

const onlyCategories = (...ids: readonly CategoryId[]): NodeFilter => ({
  categories: new Set(ids),
  query: "",
});

describe(normalizeText, () => {
  it("should fold width, case and katakana when normalizing", () => {
    expect(normalizeText("ＡＢＣ サークル")).toBe("abc さーくる");
  });
});

describe(filterNodes, () => {
  it.each([
    ["nothing is filtered", NO_FILTER, ["club", "budget"]],
    ["the query is in the title", { ...NO_FILTER, query: "新歓" }, ["club"]],
    [
      "the query is in the summary",
      { ...NO_FILTER, query: "居場所" },
      ["club"],
    ],
    ["the query is in an action", { ...NO_FILTER, query: "説明会" }, ["club"]],
    ["the query is in the timing", { ...NO_FILTER, query: "4月" }, ["club"]],
    [
      "the query names the track in hiragana",
      { ...NO_FILTER, query: "さーくる" },
      ["club"],
    ],
    [
      "the query names the category",
      { ...NO_FILTER, query: "コミュニケーション" },
      ["club"],
    ],
    [
      "one word of the query matches nothing",
      { ...NO_FILTER, query: "新歓 アプリ" },
      [],
    ],
    [
      "every word matches across extra spaces",
      { ...NO_FILTER, query: "  収支　アプリ " },
      ["budget"],
    ],
    ["a category is chosen", onlyCategories("tech"), ["budget"]],
    [
      "the query only matches across the end of one field and the start of the next",
      { ...NO_FILTER, query: "のぞく居場所" },
      [],
    ],
  ])("should keep the expected nodes when %s", (_label, filter, ids) => {
    expect(found(filter)).toStrictEqual(ids);
  });
});

describe(isFiltering, () => {
  it.each([
    ["nothing is set", NO_FILTER, false],
    ["the query is only spaces", { ...NO_FILTER, query: "  " }, false],
    ["the query has a word", { ...NO_FILTER, query: "アプリ" }, true],
    ["a category is chosen", onlyCategories("tech"), true],
  ])(
    "should report whether a filter applies when %s",
    (_label, filter, expected) => {
      expect(isFiltering(filter)).toBe(expected);
    }
  );
});

describe(dimmedIds, () => {
  it.each([
    ["no filter applies", false, []],
    ["a filter applies", true, ["club"]],
  ])("should fade the nodes left out when %s", (_label, isActive, ids) => {
    expect([...dimmedIds(nodes, nodes.slice(1), isActive)]).toStrictEqual(ids);
  });
});

describe(toggleCategory, () => {
  it("should add the category when it is off", () => {
    expect([...toggleCategory(NO_FILTER, "tech").categories]).toStrictEqual([
      "tech",
    ]);
  });

  it("should remove the category when it is on", () => {
    expect(toggleCategory(onlyCategories("tech"), "tech").categories.size).toBe(
      0
    );
  });

  it("should keep the query when a category is toggled", () => {
    expect(
      toggleCategory({ ...NO_FILTER, query: "アプリ" }, "tech").query
    ).toBe("アプリ");
  });

  it("should leave the given filter untouched when a category is toggled", () => {
    toggleCategory(NO_FILTER, "tech");
    expect(NO_FILTER.categories.size).toBe(0);
  });
});
