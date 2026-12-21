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
