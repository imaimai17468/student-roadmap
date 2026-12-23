// @vitest-environment node

import { describe, expect, it } from "@effect/vitest";
import { Effect, Option } from "effect";
import type { DiagramNode } from "@/shared/lib/diagram-tree.ts";
import type { LessonLine } from "./graph.ts";
import { MERGED_ITEMS } from "./merged-items.content.ts";
import type { SharedOpening } from "./opening.ts";
import { NODES } from "./roadmap.content.ts";
import {
  drawnDiagram,
  loadDrawing,
  pictureOf,
  readSharedAddress,
  sharedPageOf,
  sharedPageProps,
  sharedPictureAt,
  sharedPictureResult,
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

/** What the picture at `address` holds and the path it is served at, or none where there is no picture. */
const pictureAt = (address: string) =>
  sharedPictureResult(readSharedAddress({ address })).pipe(
    Effect.map((shared) =>
      Option.match(shared, {
        onNone: () => "none",
        onSome: ({ card, imagePath }) => {
          if (card.kind === "item") {
            return [imagePath, "item"];
          }
          return [imagePath, ...Object.keys(card.content)];
        },
      })
    )
  );

describe(sharedPictureResult, () => {
  it.effect(
    "should give a picture to an address on the map alone when pictures are asked for",
    () =>
      Effect.gen(function* () {
        expect(
          yield* Effect.all(
            [
              "start",
              "start/1",
              "tm-fe-reactive/11",
              FOLDED,
              "nothing-here",
              "start/999",
              `${STEP}/1`,
            ].map(pictureAt)
          )
        ).toStrictEqual([
          ["/og/items/start", "item"],
          ["/og/items/start/1", "kind", "text"],
          ["/og/items/tm-fe-reactive/11", "description", "drawing", "kind"],
          "none",
          "none",
          "none",
          "none",
        ]);
      })
  );
});

const DIAGRAM = {
  description: "shows",
  kind: "mermaid",
  name: "tm-be-layers-dip",
  narrowSource: "flowchart TB",
  source: "x",
} as const;

/** The mark on each marked part of `node`, with the id that names the part. */
const marksIn = (node: DiagramNode): readonly string[] => {
  if (node.kind === "text") {
    return [];
  }
  return [
    ...Option.toArray(
      Option.fromNullishOr(node.attributes["data-diagram-part"])
    ).map(
      (mark) => `${mark} ${node.attributes["data-id"] ?? node.attributes.id}`
    ),
    ...node.children.flatMap(marksIn),
  ];
};

/** The marks a picture's drawing carries. */
const marksOf = (picture: Effect.Success<ReturnType<typeof loadDrawing>>) => {
  if (picture.kind !== "diagram") {
    return Option.none();
  }
  return new Set(marksIn(picture.drawing));
};

const loadPicture = (line: LessonLine) => loadDrawing(pictureOf(line));

describe("the picture of what an address opens", () => {
  it.effect.each<readonly [string, SharedOpening]>([
    ["start", { id: "start", kind: "item" }],
    ["start/2", { id: "start", kind: "slide", place: 2 }],
  ])(
    "should hold what the page says of itself when the address is %s",
    ([address, opening]) =>
      Effect.gen(function* () {
        const { card, imagePath } = Option.getOrThrow(sharedPageOf(opening));

        expect(
          yield* Effect.promise(() =>
            sharedPictureAt(readSharedAddress({ address }))
          )
        ).toStrictEqual(Option.some({ card, imagePath }));
      })
  );
});

describe("the diagram of a slide in its picture", () => {
  it.effect(
    "should be drawn with its description when the lesson holds its drawing",
    () =>
      Effect.gen(function* () {
        expect(yield* loadPicture(DIAGRAM)).toMatchObject({
          description: "shows",
          drawing: { kind: "element", tag: "svg" },
          kind: "diagram",
        });
      })
  );

  it.effect(
    "should have its other parts hidden when the slide shows some of them",
    () =>
      Effect.gen(function* () {
        const [whole, step] = yield* Effect.all([
          loadPicture(DIAGRAM),
          loadPicture({ ...DIAGRAM, shown: ["BEFORE", "B1", "B2"] }),
        ]);

        expect([whole, step].map(marksOf)).toStrictEqual([
          new Set(),
          new Set([
            "hidden diagram-tm-be-layers-dip-AFTER",
            "hidden L_C1_C2_0",
            "hidden L_C3_C2_0",
            "hidden L_BEFORE_AFTER_0",
            "hidden diagram-tm-be-layers-dip-flowchart-C1-2",
            "hidden diagram-tm-be-layers-dip-flowchart-C2-3",
            "hidden diagram-tm-be-layers-dip-flowchart-C3-4",
          ]),
        ]);
      })
  );

  it.effect("should give way to its description when it has no drawing", () =>
    Effect.gen(function* () {
      expect(
        yield* loadPicture({ ...DIAGRAM, name: "no-such-diagram" })
      ).toStrictEqual({ kind: "text", text: "shows" });
    })
  );

  it("should give way to its description when its drawing did not load", () => {
    expect(drawnDiagram(DIAGRAM, { kind: "text", text: "" })).toStrictEqual({
      kind: "text",
      text: "shows",
    });
  });

  it.effect("should leave any other slide as it is", () =>
    Effect.gen(function* () {
      expect(yield* loadPicture("text")).toStrictEqual({
        kind: "text",
        text: "text",
      });
    })
  );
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
      "a diagram, described in words",
      DIAGRAM,
      { diagram: DIAGRAM, kind: "diagram" },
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
