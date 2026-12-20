import { describe, expect, it } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { LessonBubble } from "./lesson-bubble.tsx";

describe(LessonBubble, () => {
  it("should show the text alone when the bubble is a paragraph", () => {
    const { container } = render(
      <LessonBubble bubble={{ kind: "paragraph", text: "一つ目の段落" }} />
    );

    expect([
      container.textContent,
      container.querySelector("ul"),
    ]).toStrictEqual(["一つ目の段落", null]);
  });

  it("should show each item on a list line of its own, in order, when the bubble is a list", () => {
    const { container } = render(
      <LessonBubble bubble={{ items: ["一つ目", "二つ目"], kind: "list" }} />
    );

    expect(
      Array.from(
        container.querySelectorAll("ul[data-lesson-list] > li"),
        (item) => item.textContent
      )
    ).toStrictEqual(["一つ目", "二つ目"]);
  });
});
