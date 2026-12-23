import { act, fireEvent } from "@testing-library/react";
import { describe, expect, it, onTestFinished } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { watchResizes } from "@/shared/testing/watch-resizes";
import { LessonLineScroller } from "./lesson-line-scroller.tsx";
import type { Motion } from "./motion.ts";

/**
 * Renders a text in a box 300 high, in a card with a 「次へ」, and records
 * each scroll the arrow asks for. The text is `textHeight` high until `growTo`
 * gives it another height, where jsdom measures everything as 0. `scrollTo`
 * puts the text at a place, as the reader's finger does.
 */
const renderText = (textHeight: number, motion: Motion = "move") => {
  const text = { height: textHeight };
  const scrolls: ScrollToOptions[] = [];
  Object.defineProperties(Element.prototype, {
    clientHeight: { configurable: true, value: 300 },
    scrollBy: {
      configurable: true,
      value: (options: ScrollToOptions) => {
        scrolls.push(options);
      },
    },
    scrollHeight: { configurable: true, get: () => text.height },
  });
  onTestFinished(() => {
    Reflect.deleteProperty(Element.prototype, "clientHeight");
    Reflect.deleteProperty(Element.prototype, "scrollBy");
    Reflect.deleteProperty(Element.prototype, "scrollHeight");
  });
  const { resize } = watchResizes();
  const view = render(
    <div data-lesson-card="">
      <LessonLineScroller currentMotion={() => motion} onClick={() => {}}>
        text
      </LessonLineScroller>
      <button data-lesson-next="" type="button">
        次へ
      </button>
    </div>
  );
  const scroller = view.getByRole("presentation");
  const arrow = view.getByRole("button", { name: "続きを表示" });
  const content =
    view.container.querySelector("[data-lesson-line-content]") ?? scroller;
  return {
    arrow,
    growTo: (height: number) => {
      text.height = height;
      act(() => {
        resize(content);
      });
    },
    isArrowShown: () => arrow.dataset.lessonScrollOn,
    next: view.getByRole("button", { name: "次へ" }),
    scrollTo: (top: number) => {
      act(() => {
        scroller.scrollTop = top;
        fireEvent.scroll(scroller);
      });
    },
    scrolls,
  };
};

describe(LessonLineScroller, () => {
  it("should show the arrow until the end of the text is on screen when the text is taller than its box", () => {
    const { isArrowShown, scrollTo } = renderText(900);
    const atTop = isArrowShown();
    scrollTo(600);

    expect([atTop, isArrowShown()]).toStrictEqual(["true", "false"]);
  });

  it("should show the arrow when a text that fitted grows taller than its box", () => {
    const { growTo, isArrowShown } = renderText(300);
    const fitting = isArrowShown();
    growTo(900);

    expect([fitting, isArrowShown()]).toStrictEqual(["false", "true"]);
  });

  it.each([
    ["move", "smooth"],
    ["fade", "instant"],
    ["instant", "instant"],
  ] as const)(
    "should scroll on when the arrow is pressed and a change plays with the motion %s",
    (motion, behavior) => {
      const { arrow, scrolls } = renderText(900, motion);
      fireEvent.click(arrow);

      expect(scrolls).toStrictEqual([{ behavior, top: 228 }]);
    }
  );

  it.each([
    [
      "the end comes on screen",
      (text: ReturnType<typeof renderText>) => {
        text.scrollTo(600);
      },
    ],
    [
      "the text comes to fit",
      (text: ReturnType<typeof renderText>) => {
        text.growTo(300);
      },
    ],
  ])("should hand focus on the arrow to 「次へ」 when %s", (_when, change) => {
    const text = renderText(900);
    text.arrow.focus();
    text.scrollTo(100);
    const midway = document.activeElement;
    change(text);

    expect([midway, document.activeElement]).toStrictEqual([
      text.arrow,
      text.next,
    ]);
  });
});
