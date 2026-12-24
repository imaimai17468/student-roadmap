import { describe, expect, it } from "vite-plus/test";
import { SEARCH_ALIASES } from "./node-search.content.ts";
import type { SearchedNode } from "./node-search.ts";
import { foldText, searchIndexOf, searchNodes } from "./node-search.ts";
import { NODES } from "./roadmap.content.ts";

const item = (
  id: string,
  title: string,
  rest: Partial<Pick<SearchedNode, "summary" | "tier">> = {}
): SearchedNode => ({ id, summary: "", tier: 3, title, ...rest });

/** The ids `text` finds among `nodes`, in order. */
const found = (
  text: string,
  nodes: readonly SearchedNode[],
  aliases: ReadonlyMap<string, readonly string[]> = new Map()
): readonly string[] => {
  const outcome = searchNodes(searchIndexOf(nodes, aliases), text, 10);
  if (outcome.kind !== "found") {
    return [];
  }
  return outcome.nodes.map(({ id }) => id);
};

describe(foldText, () => {
  it.each([
    ["full width and upper case", "ＲＥＡＣＴ", "react"],
    ["half-width kana", "ｹﾞｰﾑ", "げーむ"],
    ["the first and last katakana folded", "ァヶ", "ぁゖ"],
    ["a mark that is no kana", "ー", "ー"],
    [
      "separators and spaces",
      "UI/UX・CI-CD Node.js a_b　c",
      "uiuxcicdnodejsabc",
    ],
  ])("should fold %s away when it is given", (_label, text, folded) => {
    expect(foldText(text)).toBe(folded);
  });
});

describe(searchNodes, () => {
  it("should put a whole title first, then a title's start, an alias, a part of a title and a part of a summary when each matches", () => {
    expect(
      found(
        "ゲーム",
        [
          item("summary", "映像", { summary: "ゲームの映像" }),
          item("part", "個人のゲーム"),
          item("alias", "遊び"),
          item("start", "ゲームエンジン"),
          item("whole", "ゲーム"),
        ],
        new Map([["ゲーム制作", ["alias"]]])
      )
    ).toStrictEqual(["whole", "start", "alias", "part", "summary"]);
  });

  it("should put the wider item first when two match in the same way", () => {
    expect(
      found("web", [
        item("deep", "Web標準", { tier: 5 }),
        item("wide", "Web開発", { tier: 2 }),
        item("deep-part", "モダンWeb", { tier: 5 }),
        item("wide-part", "現代のWeb", { tier: 2 }),
        item("deep-summary", "甲", { summary: "Webの話", tier: 5 }),
        item("wide-summary", "乙", { summary: "Webの話", tier: 2 }),
        item("deep-whole", "Web", { tier: 5 }),
        item("wide-whole", "WEB", { tier: 2 }),
      ])
    ).toStrictEqual([
      "wide-whole",
      "deep-whole",
      "wide",
      "deep",
      "wide-part",
      "deep-part",
      "wide-summary",
      "deep-summary",
    ]);
  });

  it("should keep the order the alias lists its items in when an alias leads to several", () => {
    expect(
      found(
        "就活",
        [item("wide", "社会", { tier: 1 }), item("near", "キャリア")],
        new Map([["就活", ["near", "wide"]]])
      )
    ).toStrictEqual(["near", "wide"]);
  });

  it("should not match an alias when the text is only inside it", () => {
    expect(
      found(
        "制作",
        [item("alias", "遊び")],
        new Map([["ゲーム制作", ["alias"]]])
      )
    ).toStrictEqual([]);
  });

  it.each(["", " 　", "・"])(
    "should ask for nothing when the text %j holds no letters",
    (text) => {
      expect(
        searchNodes(searchIndexOf([item("a", "甲")], new Map()), text, 10)
      ).toStrictEqual({ kind: "idle" });
    }
  );

  it("should say nothing was found when no item matches", () => {
    expect(
      searchNodes(searchIndexOf([item("a", "甲")], new Map()), "乙", 10)
    ).toStrictEqual({ kind: "missed" });
  });

  it("should list the nearest items up to the limit and count them all when more match", () => {
    const nodes = [item("a", "甲一"), item("b", "甲"), item("c", "甲二")];

    expect(searchNodes(searchIndexOf(nodes, new Map()), "甲", 2)).toStrictEqual(
      { kind: "found", nodes: [nodes[1], nodes[0]], total: 3 }
    );
  });
});

describe("the aliases on the map", () => {
  it("should lead only to items on the map when an alias names them", () => {
    const ids = new Set(NODES.map(({ id }) => id));

    expect(
      [...SEARCH_ALIASES.values()].flat().filter((id) => !ids.has(id))
    ).toStrictEqual([]);
  });

  it.each([
    [
      "就活",
      [
        "就活の軸の決め方",
        "就活の軸の具体化",
        "キャリア選択",
        "社会との接続の仕方",
      ],
    ],
    ["生成ＡＩ", ["生成AI", "AIの扱い方"]],
    ["げーむ制作", ["ゲーム・グラフィックス"]],
    ["ものづくり", ["個人開発・プロダクト開発"]],
  ])(
    "should find the items %s means first when it is typed",
    (text, titles) => {
      const outcome = searchNodes(
        searchIndexOf(NODES, SEARCH_ALIASES),
        text,
        titles.length
      );

      expect(outcome).toMatchObject({
        nodes: titles.map((title) => ({ title })),
      });
    }
  );
});
