import { describe, expect, it } from "@effect/vitest";
import { Effect } from "effect";
import type { DiagramElement } from "@/shared/lib/diagram-tree.ts";
import { settledMarkup } from "./settled-markup.ts";
import { drawSharedCard } from "./shared-card.ts";
import type { SharedCard, SlideContent } from "./shared-card.ts";
import { SITE_METADATA } from "./site-metadata.content.ts";

const parsed = (card: SharedCard) =>
  settledMarkup(drawSharedCard(card)).pipe(
    Effect.map((markup) => new DOMParser().parseFromString(markup, "text/html"))
  );

const textsOf = (root: Pick<Document, "querySelectorAll">, selector: string) =>
  [...root.querySelectorAll(selector)].map((element) =>
    element.textContent.trim()
  );

const drawSlide = (content: SlideContent) =>
  parsed({ at: 2, content, kind: "slide", title: "題名", total: 5 }).pipe(
    Effect.map((page) => page.querySelector("article > div") ?? page.body)
  );

/** The sizes an item titled `text` is drawn at: its title's, then its summary's. */
const sizesOf = (text: string) =>
  parsed({
    category: "self",
    kind: "item",
    placeLabel: "",
    summary: text.repeat(8),
    title: text,
  }).pipe(
    Effect.map((page) =>
      [...page.querySelectorAll<HTMLElement>("[style]")].map(
        ({ style }) => style.fontSize
      )
    )
  );

/** The size the first text in `body` with one of its own is set at. */
const sizeIn = (body: Element) =>
  body.querySelector<HTMLElement>("[style*=font-size]")?.style.fontSize;

describe("an item's picture", () => {
  it.effect(
    "should show where the item stands, its title and its summary over the site's name when it is shared",
    () =>
      Effect.gen(function* () {
        const page = yield* parsed({
          category: "society",
          kind: "item",
          placeLabel: "社会接続 / キャリア",
          summary: "概要",
          title: "題名",
        });

        expect({
          dots: page.querySelectorAll(".bg-category-society").length,
          texts: textsOf(page, "main > p, main > h1, footer"),
        }).toStrictEqual({
          dots: 1,
          texts: ["社会接続 / キャリア", "題名", "概要", SITE_METADATA.title],
        });
      })
  );

  it.effect(
    "should set a long title and a long summary smaller when they would not fit",
    () =>
      Effect.gen(function* () {
        expect([
          yield* sizesOf("あ".repeat(10)),
          yield* sizesOf("あ".repeat(25)),
        ]).toStrictEqual([
          ["65px", "31px"],
          ["38px", "27px"],
        ]);
      })
  );
});

describe("the dot of an item's picture", () => {
  it.effect.each(["ability", "self", "society", "start"] as const)(
    "should take the colour of %s when the item belongs there",
    (category) =>
      Effect.gen(function* () {
        const page = yield* parsed({
          category,
          kind: "item",
          placeLabel: "",
          summary: "",
          title: "",
        });

        expect(page.querySelectorAll(`.bg-category-${category}`)).toHaveLength(
          1
        );
      })
  );
});

describe("a slide's picture", () => {
  it.effect(
    "should show the guide, the title and the slide's place when it is shared",
    () =>
      Effect.gen(function* () {
        const page = yield* parsed({
          at: 2,
          content: { kind: "text", text: "<b>本文</b>" },
          kind: "slide",
          title: "題名",
          total: 5,
        });

        expect({
          avatar: page.querySelector("img")?.src.startsWith("data:image/webp"),
          texts: textsOf(page, "h1, article p, footer span"),
        }).toStrictEqual({
          avatar: true,
          texts: ["題名", "<b>本文</b>", SITE_METADATA.title, "2 / 5"],
        });
      })
  );

  it.effect(
    "should set a long title smaller when it would run past the band",
    () =>
      Effect.gen(function* () {
        const page = yield* parsed({
          at: 1,
          content: { kind: "text", text: "本文" },
          kind: "slide",
          title: "あ".repeat(30),
          total: 1,
        });

        expect(page.querySelector("h1")?.style.fontSize).toBe("26px");
      })
  );

  it.effect.each<readonly [string, SlideContent, readonly string[]]>([
    ["a statement", { kind: "statement", text: "一文" }, ["一文"]],
    [
      "an example under its label",
      { kind: "example", label: "たとえば", text: "例" },
      ["たとえば", "例"],
    ],
    [
      "a quotation in brackets over its source",
      { kind: "quote", source: "誰か", text: "言葉" },
      ["「言葉」", "誰か"],
    ],
    [
      "each item of a list",
      { items: ["一", "二"], kind: "list" },
      ["一", "二"],
    ],
    [
      "each column under its heading, then the note",
      {
        columns: [
          { heading: "左", items: ["一", "二"] },
          { heading: "右", items: ["三"] },
        ],
        kind: "columns",
        note: "補足",
      },
      ["左", "一", "二", "右", "三", "補足"],
    ],
  ])("should show %s when the slide holds one", ([, content, texts]) =>
    Effect.gen(function* () {
      const body = yield* drawSlide(content);

      expect(textsOf(body, "p, li, h2")).toStrictEqual(texts);
    })
  );

  it.effect(
    "should give every column the same width when the slide compares",
    () =>
      Effect.gen(function* () {
        const body = yield* drawSlide({
          columns: [
            { heading: "左", items: [] },
            { heading: "中", items: [] },
            { heading: "右", items: [] },
          ],
          kind: "columns",
          note: "",
        });

        expect(body.innerHTML).toContain("repeat(3, minmax(0, 1fr))");
      })
  );

  const LINE = "あ".repeat(20);

  // The text room holds five lines at the largest size, and 20 characters fill a line there.
  it.effect.each<readonly [string, SlideContent, SlideContent]>([
    [
      "a paragraph",
      { kind: "text", text: LINE.repeat(4) },
      { kind: "text", text: LINE.repeat(6) },
    ],
    [
      "a statement, with a line to spare",
      { kind: "statement", text: LINE.repeat(3) },
      { kind: "statement", text: LINE.repeat(5) },
    ],
    [
      "an example, counting its label",
      { kind: "example", label: "例", text: LINE.repeat(3) },
      { kind: "example", label: "例", text: LINE.repeat(5).slice(0, 98) },
    ],
    [
      "a quotation, counting its source",
      { kind: "quote", source: "誰か", text: LINE.repeat(3) },
      { kind: "quote", source: LINE, text: LINE.repeat(4) },
    ],
    [
      "a list, a line to each item at least",
      { items: ["一", "二", "三", "四", "五"], kind: "list" },
      { items: ["一", "二", "三", "四", "五", "六"], kind: "list" },
    ],
    [
      "a list, leaving room for its bullets",
      { items: Array.from({ length: 5 }, () => LINE.slice(1)), kind: "list" },
      { items: Array.from({ length: 5 }, () => LINE), kind: "list" },
    ],
    [
      "columns, by the width of each",
      {
        columns: [
          { heading: "左", items: ["あ".repeat(16)] },
          { heading: "右", items: [] },
        ],
        kind: "columns",
        note: "",
      },
      {
        columns: [
          { heading: "左", items: [LINE] },
          { heading: "右", items: [] },
        ],
        kind: "columns",
        note: "",
      },
    ],
    [
      "columns, by the tallest",
      {
        columns: [
          { heading: "左", items: ["一"] },
          { heading: "右", items: ["二"] },
        ],
        kind: "columns",
        note: "",
      },
      {
        columns: [
          { heading: "左", items: ["一"] },
          { heading: "右", items: ["二", "三", "四"] },
        ],
        kind: "columns",
        note: "",
      },
    ],
  ])(
    "should set %s smaller only when it would not fit",
    ([, fits, overflows]) =>
      Effect.gen(function* () {
        const [large, small] = [
          yield* drawSlide(fits),
          yield* drawSlide(overflows),
        ];

        expect([sizeIn(large), sizeIn(small)]).toStrictEqual(["40px", "33px"]);
      })
  );
});

const partOf = (
  tag: string,
  attributes: DiagramElement["attributes"]
): DiagramElement => ({
  attributes,
  children: [],
  kind: "element",
  style: {},
  tag,
});

/** A diagram `width` wide and `height` high, holding one box. */
const diagramOf = (
  width: number,
  height: number,
  description = "図の説明",
  parts: readonly DiagramElement[] = []
): SlideContent => ({
  description,
  drawing: {
    attributes: { viewBox: `0 0 ${width} ${height}` },
    children: [
      {
        attributes: { markerEnd: "url(#end)" },
        children: [{ kind: "text", text: "<箱>" }],
        kind: "element",
        style: {},
        tag: "text",
      },
      ...parts,
    ],
    kind: "element",
    style: {},
    tag: "svg",
  },
  kind: "diagram",
});

const drawDiagramSlide = (content: SlideContent) =>
  parsed({ at: 2, content, kind: "slide", title: "題名", total: 5 }).pipe(
    Effect.map((page) => page.querySelector("article") ?? page.body)
  );

describe("a diagram in a slide's picture", () => {
  it.effect(
    "should show the drawing over its description when there is room for both",
    () =>
      Effect.gen(function* () {
        const slide = yield* drawDiagramSlide(diagramOf(1054, 200));

        expect({
          marker: slide.querySelector("text")?.getAttribute("marker-end"),
          size: slide
            .querySelector("[data-diagram] > div")
            ?.getAttribute("style"),
          texts: textsOf(slide, "h1, text, p"),
          viewBox: slide
            .querySelector("[data-diagram] > div > svg")
            ?.getAttribute("viewBox"),
        }).toStrictEqual({
          marker: "url(#end)",
          size: "width: 1054px; height: 200px",
          texts: ["題名", "<箱>", "図の説明"],
          viewBox: "0 0 1054 200",
        });
      })
  );

  // The room is 326 high, the space over the description 16, and one line of it 30 at the smallest.
  it.effect.each([
    ["hold", 280, "<箱> 図の説明"],
    ["not hold", 281, "<箱>"],
  ] as const)(
    "should drop the description when the room left does %s it",
    ([, height, texts]) =>
      Effect.gen(function* () {
        const slide = yield* drawDiagramSlide(diagramOf(1054, height));

        expect(
          textsOf(slide, "h1, article > div").map((text) =>
            text.replaceAll(/\s+/gu, " ")
          )
        ).toStrictEqual(["題名", texts]);
      })
  );

  it.effect(
    "should be drawn in two rows joined by its line when one row leaves its labels too small to read",
    () =>
      Effect.gen(function* () {
        const slide = yield* drawDiagramSlide(
          diagramOf(2108, 155, "図の説明", [
            partOf("rect", { className: "node", width: "1000", x: "0" }),
            partOf("rect", { className: "node", width: "1000", x: "1108" }),
            partOf("path", {
              className: "flowchart-link",
              d: "M1000,60L1108,60",
            }),
          ])
        );
        const [join] = slide.querySelectorAll("[data-diagram] > svg path");

        expect({
          join: join?.getAttribute("d")?.startsWith("M 1054 60 "),
          joinedOver: slide
            .querySelector("[data-diagram] > svg")
            ?.getAttribute("viewBox"),
          rows: [...slide.querySelectorAll("[data-diagram] > div > svg")].map(
            (row) => row.getAttribute("viewBox")
          ),
        }).toStrictEqual({
          join: true,
          joinedOver: "0 0 1054 326",
          rows: ["0 0 1054 155", "1054 0 1054 155"],
        });
      })
  );

  it.effect(
    "should count the description's lines at the length they are held to when it is long",
    () =>
      Effect.gen(function* () {
        const slide = yield* drawDiagramSlide(
          diagramOf(1054, 240, "あ".repeat(39))
        );

        expect(slide.querySelector("p")?.style.fontSize).toBe("22px");
      })
  );

  it.effect(
    "should show the description beside the guide when the drawing cannot be fitted",
    () =>
      Effect.gen(function* () {
        const body = yield* drawSlide({
          description: "図の説明",
          drawing: {
            attributes: {},
            children: [],
            kind: "element",
            style: {},
            tag: "svg",
          },
          kind: "diagram",
        });

        expect(textsOf(body, "p")).toStrictEqual(["図の説明"]);
      })
  );
});
