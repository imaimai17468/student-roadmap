import { fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import type { LessonQuestion } from "./graph.ts";
import { LessonQuestionReveal } from "./lesson-question-reveal.tsx";

const QUESTION: LessonQuestion = {
  answer: [
    "見た目が同じことと、変更理由が同じことは違う。",
    "だから先に変更理由を見る。",
  ],
  kind: "question",
  question: "見た目が同じコンポーネントは共通化するべきか？",
};

describe(LessonQuestionReveal, () => {
  it("should show the question with the owner's thinking folded under 考えを見る, closed, when it is drawn", () => {
    const { container } = render(<LessonQuestionReveal question={QUESTION} />);
    const reveal = container.querySelector("details");

    expect([
      container.querySelector("[data-lesson-question] > p")?.textContent,
      reveal?.querySelector("summary")?.textContent,
      reveal?.open,
    ]).toStrictEqual([QUESTION.question, "考えを見る", false]);
  });

  it("should keep each paragraph of the owner's thinking, in order, inside the disclosure when the question is drawn", () => {
    const { container } = render(<LessonQuestionReveal question={QUESTION} />);

    expect(
      Array.from(
        container.querySelectorAll("details [data-lesson-thought] p"),
        (paragraph) => paragraph.textContent
      )
    ).toStrictEqual(QUESTION.answer);
  });

  it("should record key as what worked the disclosure when the reader works it from the keyboard", () => {
    const { container } = render(<LessonQuestionReveal question={QUESTION} />);

    fireEvent.keyDown(container.querySelector("summary") ?? container);

    expect(
      container.querySelector<HTMLElement>("details")?.dataset.lessonRevealInput
    ).toBe("key");
  });

  it("should record pointer again when the reader works the disclosure by pointer after a key", () => {
    const { container } = render(<LessonQuestionReveal question={QUESTION} />);
    const summary = container.querySelector("summary") ?? container;

    fireEvent.keyDown(summary);
    fireEvent.pointerDown(summary);

    expect(
      container.querySelector<HTMLElement>("details")?.dataset.lessonRevealInput
    ).toBe("pointer");
  });
});
