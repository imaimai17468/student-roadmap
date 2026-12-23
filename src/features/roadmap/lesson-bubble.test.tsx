import type { ReactElement } from "react";
import { describe, expect, it, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import type { LessonDiagram } from "./graph.ts";
import { LessonBubble } from "./lesson-bubble.tsx";
import { loadDiagramTree } from "./lesson-diagram-trees.ts";
import type { BubbleContent, TypedPiece } from "./lesson.ts";

const noop = () => {};

const diagramNamed = (name: string): LessonDiagram => ({
  description: "図の説明：左では料金計算がデータベースに依存している。",
  kind: "mermaid",
  name,
  narrowSource: "flowchart TB",
  source: "flowchart LR\n    a --> b",
});

/**
 * Render `element` once both drawings of the diagram named `name` have
 * loaded. Under the act environment Testing Library sets, a render that
 * suspends is not retried when its promise settles, so `waitFor` would wait
 * in vain. Each render suspends on the first drawing React has not read yet
 * and has React mark its promise once it settles, so a render follows the
 * load of each form, and the last one draws both at once.
 */
const renderOnceDrawn = (name: string, element: ReactElement) => {
  render(element);
  return loadDiagramTree(name, "wide")
    ?.then(() => {
      render(element);
      return loadDiagramTree(name, "narrow");
    })
    .then(() => render(element));
};

describe(LessonBubble, () => {
  it("should give assistive technology the whole text and type a copy hidden from it a character at a time when the bubble is a paragraph", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={{ kind: "paragraph", text: "一つ目" }}
        onPieceShown={noop}
        reveal="typing"
      />
    );

    expect([
      container.querySelector(".sr-only")?.textContent,
      container.querySelector<HTMLElement>('[aria-hidden="true"]')?.dataset
        .lessonTyped,
      Array.from(
        container.querySelectorAll("[aria-hidden] [data-lesson-piece]"),
        (piece) => piece.textContent
      ),
      container.querySelector("ul"),
    ]).toStrictEqual(["一つ目", "typing", ["一", "つ", "目"], null]);
  });

  it("should type a sentence set apart a character at a time, marked as a statement, when the bubble is a statement", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={{ kind: "statement", text: "急がない" }}
        onPieceShown={noop}
        reveal="typing"
      />
    );

    expect([
      container.querySelector(".sr-only")?.textContent,
      container.querySelector<HTMLElement>("[data-lesson-copy]")?.dataset
        .lessonCopy,
      container.querySelectorAll("[data-lesson-piece]").length,
      container.querySelector("[data-lesson-source]"),
    ]).toStrictEqual(["急がない", "statement", 4, null]);
  });

  it("should type a quotation in 「」 with 」 after its last character, speak it in 「」, and show who it is from whole, readable by assistive technology, when the bubble is a quote", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={{ kind: "quote", source: "ある設計者", text: "引く" }}
        onPieceShown={noop}
        reveal="typing"
      />
    );
    const source = container.querySelector("[data-lesson-source]");

    expect([
      container.querySelector(".sr-only")?.textContent,
      container.querySelector<HTMLElement>("[data-lesson-copy]")?.textContent,
      Array.from(
        container.querySelectorAll<HTMLElement>("[data-lesson-piece]"),
        (piece) => [
          piece.textContent,
          piece.style.getPropertyValue("--piece-order"),
        ]
      ),
      source?.textContent,
      source?.closest("[aria-hidden]"),
    ]).toStrictEqual([
      "「引く」",
      "「引く」",
      [
        ["引", "0"],
        ["く", "1"],
        ["」", "2"],
      ],
      "ある設計者",
      null,
    ]);
  });

  it("should type an example a character at a time inside its box, under its label, when the bubble is an example", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={{ kind: "example", text: "家計簿" }}
        onPieceShown={noop}
        reveal="typing"
      />
    );

    expect([
      container.querySelector("[data-lesson-example-label]")?.textContent,
      container.querySelector("[data-lesson-example] .sr-only")?.textContent,
      container.querySelectorAll("[data-lesson-example] [data-lesson-piece]")
        .length,
    ]).toStrictEqual(["たとえば", "家計簿", 3]);
  });

  it("should show both sides of a comparison whole, typing nothing, when the bubble is a comparison", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={{
          kind: "comparison",
          sides: [
            { heading: "目的駆動", items: ["作りたいもの"] },
            { heading: "手段駆動", items: ["使いたい技術"] },
          ],
        }}
        onPieceShown={noop}
        reveal="whole"
      />
    );

    expect([
      Array.from(
        container.querySelectorAll("[data-lesson-comparison-heading]"),
        (heading) => heading.textContent
      ),
      container.querySelector("[data-lesson-comparison-note]"),
      container.querySelectorAll("[data-lesson-piece]").length,
    ]).toStrictEqual([["目的駆動", "手段駆動"], null, 0]);
  });

  it("should show three sides of a comparison in as many columns with the note under them, typing nothing, when the comparison has three sides and a note", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={{
          kind: "comparison",
          note: "どれから始めてもよい",
          sides: [
            { heading: "目的駆動", items: ["作りたいもの"] },
            { heading: "手段駆動", items: ["使いたい技術"] },
            { heading: "探索駆動", items: ["興味のあるもの"] },
          ],
        }}
        onPieceShown={noop}
        reveal="whole"
      />
    );
    const comparison = container.querySelector<HTMLElement>(
      "[data-lesson-comparison]"
    );

    expect([
      Array.from(
        container.querySelectorAll("[data-lesson-comparison-heading]"),
        (heading) => heading.textContent
      ),
      comparison?.style.getPropertyValue("--lesson-comparison-sides"),
      Array.from(container.querySelectorAll("section"), (side) =>
        side.style.getPropertyValue("--lesson-comparison-side-order")
      ),
      comparison?.lastElementChild?.textContent,
      container.querySelectorAll("[data-lesson-piece]").length,
    ]).toStrictEqual([
      ["目的駆動", "手段駆動", "探索駆動"],
      "3",
      ["0", "1", "2"],
      "どれから始めてもよい",
      0,
    ]);
  });

  it("should show a question whole with its thinking folded, typing nothing, when the bubble is a question", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={{
          answer: ["変更理由で分ける。"],
          kind: "question",
          question: "共通化すべきか？",
        }}
        onPieceShown={noop}
        reveal="whole"
      />
    );

    expect([
      container.querySelector("details summary")?.textContent,
      container.querySelectorAll("[data-lesson-piece]").length,
    ]).toStrictEqual(["考えを見る", 0]);
  });

  it("should draw the material its name picks with its description under it, typing nothing, when the bubble is a material", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={{
          description: "色を選んで比を見る。",
          kind: "interactive",
          name: "contrast",
        }}
        onPieceShown={noop}
        reveal="whole"
      />
    );

    expect([
      container.querySelector(
        "[data-lesson-interactive] [data-lesson-contrast]"
      )?.tagName,
      container.querySelector("[data-lesson-interactive] figcaption")
        ?.textContent,
      container.querySelectorAll("[data-lesson-piece]").length,
    ]).toStrictEqual(["DIV", "色を選んで比を見る。", 0]);
  });

  it("should put the owner's note under the material's description when the material has one", () => {
    const { container } = render(
      <LessonBubble
        bubble={{
          description: "フォームの共通化を選んで、変更の範囲を見る。",
          kind: "interactive",
          name: "sharing",
          note: "同じ理由で変更されるものを共通化する。",
        }}
        diagramBefore={{ kind: "none" }}
        onPieceShown={noop}
        reveal="whole"
      />
    );

    expect([
      container.querySelector("[data-lesson-interactive] [data-lesson-sharing]")
        ?.tagName,
      Array.from(
        container.querySelectorAll("[data-lesson-interactive] figcaption p"),
        (paragraph) => paragraph.textContent
      ),
    ]).toStrictEqual([
      "DIV",
      [
        "フォームの共通化を選んで、変更の範囲を見る。",
        "同じ理由で変更されるものを共通化する。",
      ],
    ]);
  });

  it("should show code whole, typing nothing, when the bubble is code", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={{
          description: "1 を出す",
          kind: "code",
          language: "TypeScript",
          source: "log(1)",
        }}
        onPieceShown={noop}
        reveal="whole"
      />
    );

    expect([
      container.querySelector("pre code")?.textContent,
      container.querySelectorAll("[data-lesson-piece]").length,
    ]).toStrictEqual(["log(1)", 0]);
  });

  it("should give assistive technology the whole list and show each item on a list line of its own, in order, when the bubble is a list", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={{ items: ["一つ目", "二つ目"], kind: "list" }}
        onPieceShown={noop}
        reveal="whole"
      />
    );

    expect([
      Array.from(
        container.querySelectorAll("ul.sr-only > li"),
        (item) => item.textContent
      ),
      Array.from(
        container.querySelectorAll(
          'ul[data-lesson-copy="list"][aria-hidden="true"][data-lesson-typed="whole"] > li'
        ),
        (item) => item.textContent
      ),
    ]).toStrictEqual([
      ["一つ目", "二つ目"],
      ["一つ目", "二つ目"],
    ]);
  });

  it.each<readonly [BubbleContent]>([
    [{ kind: "paragraph", text: "ab" }],
    [{ items: ["a", "b"], kind: "list" }],
  ])(
    "should report each piece as it appears when the bubble is %j",
    (bubble) => {
      const onPieceShown = vi.fn<(piece: TypedPiece) => void>();
      const { container } = render(
        <LessonBubble
          diagramBefore={{ kind: "none" }}
          bubble={bubble}
          onPieceShown={onPieceShown}
          reveal="typing"
        />
      );

      // jsdom has no AnimationEvent, so React listens for the prefixed name.
      Array.from(container.querySelectorAll("[data-lesson-piece]"), (piece) =>
        piece.dispatchEvent(new Event("webkitAnimationEnd", { bubbles: true }))
      );

      expect(
        onPieceShown.mock.calls.map(([piece]) => piece.text)
      ).toStrictEqual(["a", "b"]);
    }
  );

  it("should draw the diagram hidden from assistive technology with its description under it, and type nothing, when the bubble is a diagram", () => {
    expect.hasAssertions();

    return renderOnceDrawn(
      "tm-be-layers-dip",
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={diagramNamed("tm-be-layers-dip")}
        onPieceShown={noop}
        reveal="typing"
      />
    )?.then(({ container }) => {
      expect([
        container.querySelector("figure figcaption")?.textContent,
        container
          .querySelector("[data-lesson-diagram]")
          ?.getAttribute("aria-hidden"),
        Array.from(
          container.querySelectorAll<HTMLElement>(
            "[data-lesson-diagram] > [data-diagram-form]"
          ),
          (drawn) => [
            drawn.dataset.diagramForm,
            drawn.querySelector("svg")?.getAttribute("viewBox"),
          ]
        ),
        container.querySelector("[data-lesson-piece], .sr-only"),
      ]).toStrictEqual([
        "図の説明：左では料金計算がデータベースに依存している。",
        "true",
        [
          ["wide", "4 1 1216 239.5"],
          ["narrow", "-1 -1 234 367.5999755859375"],
        ],
        null,
      ]);
    });
  });

  it("should give no two elements one id when both forms of a diagram are in the page", () =>
    renderOnceDrawn(
      "tm-be-layers-dip",
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={diagramNamed("tm-be-layers-dip")}
        onPieceShown={noop}
        reveal="typing"
      />
    )?.then(({ container }) => {
      const ids = Array.from(
        container.querySelectorAll("[id]"),
        ({ id }) => id
      );

      expect(ids).toStrictEqual([...new Set(ids)]);
    }));

  it("should set the owner's note on a diagram under its description when the diagram has a note", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={{
          ...diagramNamed("no-such-diagram"),
          note: "結果は複数ある。",
        }}
        onPieceShown={noop}
        reveal="whole"
      />
    );

    expect(
      Array.from(
        container.querySelectorAll("figcaption > p"),
        (paragraph) => paragraph.textContent
      )
    ).toStrictEqual([
      "図の説明：左では料金計算がデータベースに依存している。",
      "結果は複数ある。",
    ]);
  });

  it("should show the description alone when no drawing carries the diagram's name", () => {
    const { container } = render(
      <LessonBubble
        diagramBefore={{ kind: "none" }}
        bubble={diagramNamed("no-such-diagram")}
        onPieceShown={noop}
        reveal="whole"
      />
    );

    expect([
      container.querySelector("figcaption")?.textContent,
      container.querySelector("[data-lesson-diagram]")?.childElementCount,
    ]).toStrictEqual([
      "図の説明：左では料金計算がデータベースに依存している。",
      0,
    ]);
  });
});
