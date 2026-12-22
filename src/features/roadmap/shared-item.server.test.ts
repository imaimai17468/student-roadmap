// @vitest-environment node

import { describe, expect, it } from "@effect/vitest";
import { Option } from "effect";
import type { LessonLine } from "./graph.ts";
import { MERGED_ITEMS } from "./merged-items.content.ts";
import { NODES } from "./roadmap.content.ts";
import {
  pictureOf,
  readSharedAddress,
  sharedPageAt,
  sharedPageOf,
  sharedPageProps,
  wordsOf,
} from "./shared-item.server.ts";
import { START_LESSON_LINES } from "./start-lesson.content.ts";

const [[FOLDED, TOOK_OVER] = ["", ""]] = MERGED_ITEMS;

const STEP = NODES.find((node) => node.mode.kind === "progress")?.id ?? "";

const LINE_COUNT = START_LESSON_LINES.length;

describe("the address of an item", () => {
  it.each([
    [
      "an item of the map",
      "start",
      { kind: "opens", opening: { id: "start", kind: "item" } },
    ],
    [
      "an item folded into another",
      FOLDED,
      { kind: "moved", path: `/items/${TOOK_OVER}` },
    ],
    ["no item", "nothing-here", { kind: "missing" }],
  ])(
    "should tell what to do when the address names %s",
    (_label, id, address) => {
      expect(readSharedAddress({ address: id })).toStrictEqual(address);
    }
  );

  it("should find nothing when the address names no item at all", () => {
    expect(readSharedAddress({})).toStrictEqual({ kind: "missing" });
  });
});

describe("the address of a slide", () => {
  it.each([["1"], [String(LINE_COUNT)]])(
    "should open the slide when the lesson has a slide %s",
    (slide) => {
      expect(readSharedAddress({ address: `start/${slide}` })).toStrictEqual({
        kind: "opens",
        opening: { id: "start", kind: "slide", place: Number(slide) },
      });
    }
  );

  it.each([
    ["0"],
    ["01"],
    ["1.0"],
    ["1x"],
    ["x1"],
    ["-1"],
    ["one"],
    [String(LINE_COUNT + 1)],
  ])("should move to the item when the slide is written %j", (slide) => {
    expect(readSharedAddress({ address: `start/${slide}` })).toStrictEqual({
      kind: "moved",
      path: "/items/start",
    });
  });

  it("should move to the item when it is no lesson", () => {
    expect(readSharedAddress({ address: `${STEP}/1` })).toStrictEqual({
      kind: "moved",
      path: `/items/${STEP}`,
    });
  });

  it("should open the same thing when a slash is added at the end", () => {
    expect(
      ["start/", "start/2/"].map((address) => readSharedAddress({ address }))
    ).toStrictEqual(
      ["start", "start/2"].map((address) => readSharedAddress({ address }))
    );
  });

  it("should move to the item when the slide between two slashes is empty", () => {
    expect(readSharedAddress({ address: "start//" })).toStrictEqual({
      kind: "moved",
      path: "/items/start",
    });
  });

  it("should find nothing when more follows the slide", () => {
    expect(readSharedAddress({ address: "start/1/2" })).toStrictEqual({
      kind: "missing",
    });
  });

  it("should do as the item's address does when it opens nothing itself", () => {
    expect([
      readSharedAddress({ address: `${FOLDED}/1` }),
      readSharedAddress({ address: "nothing-here/1" }),
    ]).toStrictEqual([
      { kind: "moved", path: `/items/${TOOK_OVER}` },
      { kind: "missing" },
    ]);
  });
});

describe(sharedPageProps, () => {
  it("should hand the page what to open, and answer otherwise when there is nothing to open", () => {
    const answers = {
      missing: () => "not found",
      moved: (path: string) => `to ${path}`,
    };

    expect(
      ["start", FOLDED, "nothing-here"].map((id) =>
        sharedPageProps(readSharedAddress({ address: id }), answers)
      )
    ).toStrictEqual([
      { opening: { id: "start", kind: "item" } },
      `to /items/${TOOK_OVER}`,
      "not found",
    ]);
  });
});

describe(sharedPageOf, () => {
  it("should introduce an item by its place, title and summary when its address is shared", () => {
    expect(
      Option.getOrThrow(sharedPageOf({ id: "tm-frontend", kind: "item" }))
    ).toStrictEqual({
      card: {
        category: "ability",
        kind: "item",
        placeLabel: "能力形成 / 技術を学ぶ",
        summary:
          "ブラウザで動き、利用者が直接操作する部分を作る分野のことを、案内役と話しながら知る。",
        title: "フロントエンド",
      },
      description:
        "ブラウザで動き、利用者が直接操作する部分を作る分野のことを、案内役と話しながら知る。",
      imagePath: "/og/items/tm-frontend",
      pageTitle: "フロントエンド | いまいまいのエンジニアになるまで",
      path: "/items/tm-frontend",
      title: "フロントエンド",
    });
  });

  it("should introduce a slide by its place in the lesson and its words when its address is shared", () => {
    expect(
      Option.getOrThrow(
        sharedPageOf({ id: "expertise-intro", kind: "slide", place: 3 })
      )
    ).toMatchObject({
      card: {
        at: 3,
        content: { kind: "columns" },
        kind: "slide",
        title: "志向の見方",
        total: 10,
      },
      description:
        "目的駆動: 作りたいものから手段を探す 手段駆動: 使いたい技術から可能性を探す 探索駆動: まだ分からなくても興味のあるものに触れる 相互に移行でき、どれから始めてもよい",
      imagePath: "/og/items/expertise-intro/3",
      pageTitle: "志向の見方（3 / 10） | いまいまいのエンジニアになるまで",
      path: "/items/expertise-intro/3",
      title: "志向の見方（3 / 10）",
    });
  });

  it.each([
    { id: "nothing-here", kind: "item" },
    { id: "start", kind: "slide", place: LINE_COUNT + 1 },
    { id: STEP, kind: "slide", place: 1 },
  ] as const)(
    "should introduce nothing when the map does not hold $id",
    (opening) => {
      expect(sharedPageOf(opening)).toStrictEqual(Option.none());
    }
  );
});

describe(sharedPageAt, () => {
  it("should give a picture to an address on the map alone when pictures are asked for", () => {
    expect(
      [
        readSharedAddress({ address: "start" }),
        readSharedAddress({ address: "start/1" }),
        readSharedAddress({ address: FOLDED }),
        readSharedAddress({ address: "nothing-here" }),
        readSharedAddress({ address: "start/999" }),
        readSharedAddress({ address: `${STEP}/1` }),
      ].map((address) =>
        Option.match(sharedPageAt(address), {
          onNone: () => "none",
          onSome: ({ imagePath }) => imagePath,
        })
      )
    ).toStrictEqual([
      "/og/items/start",
      "/og/items/start/1",
      "none",
      "none",
      "none",
      "none",
    ]);
  });
});

const SIDES = [
  { heading: "A", items: ["a", "b"] },
  { heading: "B", items: ["c"] },
] as const;

describe("a slide in its picture", () => {
  it.each<readonly [string, LessonLine, object, string]>([
    ["a paragraph", "text", { kind: "text", text: "text" }, "text"],
    [
      "a statement",
      { kind: "statement", text: "text" },
      { kind: "statement", text: "text" },
      "text",
    ],
    [
      "a quotation",
      { kind: "quote", source: "who", text: "text" },
      { kind: "quote", source: "who", text: "text" },
      "text",
    ],
    [
      "an example",
      { kind: "example", text: "text" },
      { kind: "example", label: "たとえば", text: "text" },
      "text",
    ],
    [
      "a list",
      { items: ["a", "b"], kind: "list" },
      { items: ["a", "b"], kind: "list" },
      "a b",
    ],
    [
      "a comparison",
      { kind: "comparison", note: "note", sides: SIDES },
      { columns: SIDES, kind: "columns", note: "note" },
      "A: a b B: c note",
    ],
    [
      "a comparison without a note",
      { kind: "comparison", sides: SIDES },
      { columns: SIDES, kind: "columns", note: "" },
      "A: a b B: c",
    ],
    [
      "a question, without its thinking",
      { answer: ["hidden"], kind: "question", question: "why" },
      { kind: "text", text: "why" },
      "why",
    ],
    [
      "code, by its description",
      { description: "does", kind: "code", language: "ts", source: "x" },
      { kind: "text", text: "does" },
      "does",
    ],
    [
      "a diagram, by its description",
      { description: "shows", kind: "mermaid", name: "n", source: "x" },
      { kind: "text", text: "shows" },
      "shows",
    ],
    [
      "a material, by its description",
      { description: "lets", kind: "interactive", name: "sharing" },
      { kind: "text", text: "lets" },
      "lets",
    ],
  ])(
    "should hold %s when the slide is shared",
    (_label, line, picture, words) => {
      const held = pictureOf(line);

      expect({ held, words: wordsOf(held) }).toStrictEqual({
        held: picture,
        words,
      });
    }
  );
});
