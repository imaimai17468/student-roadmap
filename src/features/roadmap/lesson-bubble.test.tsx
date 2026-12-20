import { describe, expect, it, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { LessonBubble } from "./lesson-bubble.tsx";
import type { BubbleContent, TypedPiece } from "./lesson.ts";

const noop = () => {};

describe(LessonBubble, () => {
  it("should give assistive technology the whole text and type a copy hidden from it a character at a time when the bubble is a paragraph", () => {
    const { container } = render(
      <LessonBubble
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

  it("should give assistive technology the whole list and show each item on a list line of its own, in order, when the bubble is a list", () => {
    const { container } = render(
      <LessonBubble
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
    "should report each piece as it appears and keep the pieces' animations inside when the bubble is %j",
    (bubble) => {
      const onPieceShown = vi.fn<(piece: TypedPiece) => void>();
      const outside = vi.fn<() => void>();
      const { container } = render(
        <div onAnimationEnd={outside}>
          <LessonBubble
            bubble={bubble}
            onPieceShown={onPieceShown}
            reveal="typing"
          />
        </div>
      );

      // jsdom has no AnimationEvent, so React listens for the prefixed name.
      Array.from(container.querySelectorAll("[data-lesson-piece]"), (piece) =>
        piece.dispatchEvent(new Event("webkitAnimationEnd", { bubbles: true }))
      );

      expect([
        onPieceShown.mock.calls.map(([piece]) => piece.text),
        outside.mock.calls.length,
      ]).toStrictEqual([["a", "b"], 0]);
    }
  );
});
