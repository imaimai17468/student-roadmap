import { describe, expect, it } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { LessonWholeTextLine } from "./lesson-whole-text-line.tsx";

describe(LessonWholeTextLine, () => {
  it("should set a paragraph as plain running text when the line is a paragraph", () => {
    const { container } = render(
      <LessonWholeTextLine bubble={{ kind: "paragraph", text: "一つ目" }} />
    );

    expect([
      container.querySelector("p")?.textContent,
      container.querySelector("[data-lesson-copy]"),
    ]).toStrictEqual(["一つ目", null]);
  });

  it("should mark a sentence set apart as a statement when the line is a statement", () => {
    const { container } = render(
      <LessonWholeTextLine bubble={{ kind: "statement", text: "急がない" }} />
    );

    expect([
      container.querySelector("p")?.textContent,
      container.querySelector<HTMLElement>("p")?.dataset.lessonCopy,
    ]).toStrictEqual(["急がない", "statement"]);
  });

  it("should set a quotation in a blockquote with who it is from after the words when the line is a quote", () => {
    const { container } = render(
      <LessonWholeTextLine
        bubble={{ kind: "quote", source: "ある設計者", text: "引く" }}
      />
    );

    expect(
      Array.from(
        container.querySelectorAll<HTMLElement>(
          'blockquote[data-lesson-copy="quote"] p'
        ),
        (line) => [line.textContent, line.dataset.lessonSource !== undefined]
      )
    ).toStrictEqual([
      ["引く", false],
      ["ある設計者", true],
    ]);
  });

  it("should set each item of a list on a list line of its own when the line is a list", () => {
    const { container } = render(
      <LessonWholeTextLine bubble={{ items: ["一", "二"], kind: "list" }} />
    );

    expect(
      Array.from(container.querySelectorAll("li"), (item) => item.textContent)
    ).toStrictEqual(["一", "二"]);
  });
});

describe("a structured line read whole by LessonWholeTextLine", () => {
  it("should set an example in its box under its label when the line is an example", () => {
    const { container } = render(
      <LessonWholeTextLine bubble={{ kind: "example", text: "家計簿" }} />
    );

    expect([
      container.querySelector("[data-lesson-example-label]")?.textContent,
      container.querySelector("[data-lesson-example] p")?.textContent,
    ]).toStrictEqual(["たとえば", "家計簿"]);
  });

  it("should set each side of a comparison under its own heading, in order, when the line is a comparison", () => {
    const { container } = render(
      <LessonWholeTextLine
        bubble={{
          kind: "comparison",
          sides: [
            { heading: "目的駆動", items: ["作りたいもの"] },
            { heading: "手段駆動", items: ["使いたい技術", "作れるもの"] },
          ],
        }}
      />
    );

    expect(
      Array.from(container.querySelectorAll("section"), (side) => [
        side.querySelector("h3")?.textContent,
        Array.from(side.querySelectorAll("li"), (item) => item.textContent),
      ])
    ).toStrictEqual([
      ["目的駆動", ["作りたいもの"]],
      ["手段駆動", ["使いたい技術", "作れるもの"]],
    ]);
  });

  it("should set each of three sides under its own heading, in order, with the note after them, when the comparison has three sides and a note", () => {
    const { container } = render(
      <LessonWholeTextLine
        bubble={{
          kind: "comparison",
          note: "どれから始めてもよい",
          sides: [
            { heading: "目的駆動", items: ["作りたいもの"] },
            { heading: "手段駆動", items: ["使いたい技術"] },
            { heading: "探索駆動", items: ["興味のあるもの"] },
          ],
        }}
      />
    );

    expect(
      Array.from(
        container.querySelectorAll("[data-lesson-comparison] > *"),
        (part) => part.querySelector("h3")?.textContent ?? part.textContent
      )
    ).toStrictEqual([
      "目的駆動",
      "手段駆動",
      "探索駆動",
      "どれから始めてもよい",
    ]);
  });

  it("should set code as written when the line is code", () => {
    const { container } = render(
      <LessonWholeTextLine
        bubble={{
          description: "1 を出す",
          kind: "code",
          language: "TypeScript",
          source: "log(1)",
        }}
      />
    );

    expect(container.querySelector("pre code")?.textContent).toBe("log(1)");
  });
});
