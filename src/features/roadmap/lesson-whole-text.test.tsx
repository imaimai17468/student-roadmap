import { fireEvent } from "@testing-library/react";
import { describe, expect, it, onTestFinished } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { watchResizes } from "@/shared/testing/watch-resizes";
import { LessonWholeText } from "./lesson-whole-text.tsx";

/**
 * Renders the whole text of three lines opened on the third, recording every
 * scroll the text makes, and hands back `moveHereTo`, which lays the third
 * line's top out at a new offset.
 */
const renderOnThirdLine = () => {
  const scrolls: number[] = [];
  Object.defineProperty(Element.prototype, "scrollTo", {
    configurable: true,
    value: (options: ScrollToOptions) => {
      scrolls.push(options.top ?? 0);
    },
  });
  onTestFinished(() => {
    Reflect.deleteProperty(Element.prototype, "scrollTo");
  });
  const view = render(
    <LessonWholeText here={3} lines={["一", "二", "三"]} related={null} />
  );
  const here = view.container.querySelector('[data-lesson-here="true"]');
  const moveHereTo = (top: number) => {
    Object.defineProperty(here, "offsetTop", {
      configurable: true,
      value: top,
    });
  };
  return { moveHereTo, scrolls, view };
};

describe(LessonWholeText, () => {
  it("should keep the line the reader was on at the top when a line above it grows after the text opens", () => {
    const { resize } = watchResizes();
    const { moveHereTo, scrolls } = renderOnThirdLine();

    moveHereTo(450);
    resize();

    expect(scrolls.at(-1)).toBe(450);
  });

  it("should leave the text where the reader put it when a line grows after the reader scrolled it", () => {
    const { resize } = watchResizes();
    const { moveHereTo, scrolls, view } = renderOnThirdLine();
    const scroller =
      view.container.querySelector("[data-lesson-whole]") ?? view.container;
    scroller.scrollTop = 120;
    fireEvent.scroll(scroller);
    const before = [...scrolls];

    moveHereTo(450);
    resize();

    expect(scrolls).toStrictEqual(before);
  });

  it("should keep holding the line when the text scrolls less than a pixel from where it was held", () => {
    const { resize } = watchResizes();
    const { moveHereTo, scrolls, view } = renderOnThirdLine();
    const scroller =
      view.container.querySelector("[data-lesson-whole]") ?? view.container;
    scroller.scrollTop = 0.5;
    fireEvent.scroll(scroller);

    moveHereTo(450);
    resize();

    expect(scrolls.at(-1)).toBe(450);
  });

  it("should stop holding the line when the text closes", () => {
    const { resize } = watchResizes();
    const { moveHereTo, scrolls, view } = renderOnThirdLine();
    const before = [...scrolls];
    view.unmount();

    moveHereTo(450);
    resize();

    expect(scrolls).toStrictEqual(before);
  });
});
