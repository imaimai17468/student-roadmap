import { act, fireEvent, within } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, onTestFinished, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { TooltipProvider } from "@/shared/ui/tooltip";
import type { LessonLines } from "./graph.ts";
import type { ReadingModeSurface } from "./lesson-reading-mode.tsx";
import { LessonView } from "./lesson-view.tsx";
import type { TextEffect } from "./lesson.ts";
import type { TextEffectStore } from "./text-effect-store.ts";

const noop = () => {};

/** A reader who keeps the typing effect and never changes it. */
const KEEPS_TYPING: TextEffectStore = {
  current: () => "typing",
  keep: noop,
};

/** A store that starts on `effect` and records each choice the reader makes. */
const recordingStore = (effect: TextEffect) => {
  const chosen: TextEffect[] = [];
  const store: TextEffectStore = {
    current: () => effect,
    keep: (next) => {
      chosen.push(next);
    },
  };
  return { chosen, store };
};

/**
 * jsdom lays nothing out, so it gives an element no `scrollTo`, which the
 * view calls to show each new line from its top and the whole text from the
 * line the reader was on.
 */
const giveElementsScrollTo = () => {
  Object.defineProperty(Element.prototype, "scrollTo", {
    configurable: true,
    value: noop,
  });
  onTestFinished(() => {
    Reflect.deleteProperty(Element.prototype, "scrollTo");
  });
};

/**
 * Presses 「スライド」 or 「全文」 on the switch set on `surface`: the card's
 * band, or the row above the card a phone shows it in. jsdom applies no
 * stylesheet, so both switches are there whatever the width.
 */
const pressReadingMode = (
  container: HTMLElement,
  surface: ReadingModeSurface,
  label: string
) => {
  const readingMode = container.querySelector<HTMLElement>(
    `[data-lesson-mode="${surface}"]`
  );
  fireEvent.click(
    within(readingMode ?? container).getByRole("button", { name: label })
  );
};

const renderLesson = (lines: LessonLines) =>
  render(
    <TooltipProvider>
      <LessonView
        arrival={{ kind: "opened" }}
        currentMotion={() => "instant"}
        id="lesson"
        lines={lines}
        nextButtonRef={createRef()}
        onComplete={noop}
        onLeave={noop}
        onPlaceChange={noop}
        onShare={noop}
        onShowRelated={noop}
        previousButtonRef={createRef()}
        related={[]}
        startPlace={1}
        textEffect={KEEPS_TYPING}
        title="UIライブラリ・フレームワーク"
      />
    </TooltipProvider>
  );

/**
 * Lays the whole text's lines out as a browser would, each `height` tall
 * with `gap` between them, in a scroller 200 tall, and scrolls the text to
 * `scrollTop`.
 */
const layOutWholeText = (
  container: HTMLElement,
  height: number,
  gap: number,
  scrollTop: number
) => {
  Array.from(
    container.querySelectorAll("[data-lesson-whole-line]"),
    (line, index) =>
      Object.defineProperties(line, {
        offsetHeight: { value: height },
        offsetTop: { value: index * (height + gap) },
      })
  );
  const scroller = container.querySelector("[data-lesson-whole]");
  const lineCount = container.querySelectorAll(
    "[data-lesson-whole-line]"
  ).length;
  if (scroller !== null) {
    Object.defineProperties(scroller, {
      clientHeight: { value: 200 },
      scrollHeight: { value: lineCount * (height + gap) - gap },
    });
    scroller.scrollTop = scrollTop;
  }
};

/**
 * Ends the animation running on `element`. jsdom has no AnimationEvent, so
 * React listens for the prefixed name.
 */
const endAnimation = (element: Element) => {
  act(() => {
    element.dispatchEvent(new Event("webkitAnimationEnd", { bubbles: true }));
  });
};

describe(LessonView, () => {
  it("should stay on code when the reader clicks on its source, and move on only from 「次へ」", () => {
    giveElementsScrollTo();
    const { container, getByRole } = render(
      <TooltipProvider>
        <LessonView
          arrival={{ kind: "opened" }}
          currentMotion={() => "instant"}
          id="lesson"
          lines={[
            {
              description: "1 を出す",
              kind: "code",
              language: "TypeScript",
              source: "log(1)",
            },
            "次の段落",
          ]}
          nextButtonRef={createRef()}
          onComplete={noop}
          onLeave={noop}
          onPlaceChange={noop}
          onShare={noop}
          onShowRelated={noop}
          previousButtonRef={createRef()}
          related={[]}
          startPlace={1}
          textEffect={KEEPS_TYPING}
          title="コードの読み方"
        />
      </TooltipProvider>
    );
    const shownLine = () =>
      container.querySelector(
        "[data-lesson-line] figcaption, [data-lesson-line] .sr-only"
      )?.textContent;
    const source = container.querySelector("[data-lesson-code-source]");

    fireEvent.click(source ?? container);
    const afterSourceClick = shownLine();
    fireEvent.click(getByRole("button", { name: "次へ" }));

    expect([source?.tagName, afterSourceClick, shownLine()]).toStrictEqual([
      "PRE",
      "1 を出す",
      "次の段落",
    ]);
  });

  it.each(["次へ", "前へ"])(
    "should move focus from 考えを見る to %s when the reader steps from a question with focus inside it",
    (label) => {
      giveElementsScrollTo();
      const { container, getByRole } = renderLesson([
        "前の段落",
        {
          answer: ["変更理由で分ける。"],
          kind: "question",
          question: "共通化すべきか？",
        },
        "次の段落",
      ]);
      fireEvent.click(getByRole("button", { name: "次へ" }));
      container.querySelector<HTMLElement>("details summary")?.focus();
      const button = getByRole("button", { name: label });

      fireEvent.click(button);

      expect(document.activeElement).toBe(button);
    }
  );

  it("should show each new line from its top, in the card and on the page, when the reader steps", () => {
    giveElementsScrollTo();
    const { container, getByRole } = renderLesson(["前の段落", "次の段落"]);
    const scrolled: Element[] = [];
    vi.spyOn(Element.prototype, "scrollTo").mockImplementation(
      function scrollTo(this: Element) {
        scrolled.push(this);
      }
    );

    fireEvent.click(getByRole("button", { name: "次へ" }));

    expect(scrolled).toStrictEqual([
      container.querySelector("[data-lesson-line-scroller]"),
      container.querySelector("[data-lesson-view]"),
    ]);
  });

  it("should leave focus where it was when the reader steps with focus outside the line", () => {
    giveElementsScrollTo();
    const { getByRole } = renderLesson(["前の段落", "次の段落"]);
    const previous = getByRole("button", { name: "前へ" });
    previous.focus();

    fireEvent.click(getByRole("button", { name: "次へ" }));

    expect(document.activeElement).toBe(previous);
  });

  it("should open on the line the reader left and report each line the card moves to when the reader comes back to a lesson read partway", () => {
    giveElementsScrollTo();
    const places: number[] = [];
    const { container, getByRole } = render(
      <TooltipProvider>
        <LessonView
          arrival={{ kind: "opened" }}
          currentMotion={() => "instant"}
          id="lesson"
          lines={["一", "二", "三", "四"]}
          nextButtonRef={createRef()}
          onComplete={noop}
          onLeave={noop}
          onPlaceChange={(place) => {
            places.push(place);
          }}
          onShare={noop}
          onShowRelated={noop}
          previousButtonRef={createRef()}
          related={[]}
          startPlace={3}
          textEffect={KEEPS_TYPING}
          title="続きから"
        />
      </TooltipProvider>
    );
    const openedOn = container.querySelector(
      "[data-lesson-place]"
    )?.textContent;

    fireEvent.click(getByRole("button", { name: "次へ" }));
    fireEvent.click(getByRole("button", { name: "前へ" }));
    fireEvent.click(getByRole("button", { name: "前へ" }));

    expect([openedOn, places]).toStrictEqual(["3 / 4", [4, 3, 2]]);
  });

  it("should report the line on screen when the reader follows a related item while that line goes away", () => {
    giveElementsScrollTo();
    const places: number[] = [];
    const followed: unknown[] = [];
    const { getByRole } = render(
      <TooltipProvider>
        <LessonView
          arrival={{ kind: "opened" }}
          currentMotion={() => "move"}
          id="lesson"
          lines={["一", "二"]}
          nextButtonRef={createRef()}
          onComplete={noop}
          onLeave={noop}
          onPlaceChange={(place) => {
            places.push(place);
          }}
          onShare={noop}
          onShowRelated={(item, reached) => {
            followed.push([item.id, reached]);
          }}
          previousButtonRef={createRef()}
          related={[
            {
              id: "b",
              key: "b",
              place: [],
              reason: "理由。",
              title: "つながる話",
            },
          ]}
          startPlace={2}
          textEffect={KEEPS_TYPING}
          title="話"
        />
      </TooltipProvider>
    );

    fireEvent.click(getByRole("button", { name: "前へ" }));
    fireEvent.click(getByRole("button", { name: "つながる話" }));

    expect([places, followed]).toStrictEqual([
      [1, 2],
      [["b", { mode: "slide", place: 2 }]],
    ]);
  });

  it("should report the line a moving step heads to before the line has gone when the reader steps by pointer", () => {
    giveElementsScrollTo();
    const places: number[] = [];
    const { getByRole } = render(
      <TooltipProvider>
        <LessonView
          arrival={{ kind: "opened" }}
          currentMotion={() => "move"}
          id="lesson"
          lines={["一", "二", "三"]}
          nextButtonRef={createRef()}
          onComplete={noop}
          onLeave={noop}
          onPlaceChange={(place) => {
            places.push(place);
          }}
          onShare={noop}
          onShowRelated={noop}
          previousButtonRef={createRef()}
          related={[]}
          startPlace={1}
          textEffect={KEEPS_TYPING}
          title="動く一歩"
        />
      </TooltipProvider>
    );

    // The first press shows the typing line whole, and the second sends it
    // away toward the second line, which has not come in yet.
    fireEvent.click(getByRole("button", { name: "次へ" }));
    fireEvent.click(getByRole("button", { name: "次へ" }));

    expect(places).toStrictEqual([1, 2]);
  });

  it("should keep a line coming in until its own animation ends when a figure in it ends its pop first", () => {
    giveElementsScrollTo();
    const { container, getByRole } = render(
      <TooltipProvider>
        <LessonView
          arrival={{ kind: "opened" }}
          currentMotion={() => "move"}
          id="lesson"
          lines={[
            "前の段落",
            {
              description: "1 を出す",
              kind: "code",
              language: "TypeScript",
              source: "log(1)",
            },
          ]}
          nextButtonRef={createRef()}
          onComplete={noop}
          onLeave={noop}
          onPlaceChange={noop}
          onShare={noop}
          onShowRelated={noop}
          previousButtonRef={createRef()}
          related={[]}
          startPlace={1}
          textEffect={KEEPS_TYPING}
          title="図の出方"
        />
      </TooltipProvider>
    );
    const stage = () =>
      container.querySelector<HTMLElement>("[data-lesson-line-stage]")?.dataset
        .lessonLineStage;
    // The first press shows the typing paragraph whole, and the second sends
    // it away, so the code comes in once the paragraph's going away ends.
    fireEvent.click(getByRole("button", { name: "次へ" }));
    fireEvent.click(getByRole("button", { name: "次へ" }));
    const motion = () =>
      container.querySelector("[data-lesson-line-stage]") ?? container;
    endAnimation(motion());

    endAnimation(container.querySelector("[data-lesson-code]") ?? container);
    const afterFigure = stage();
    endAnimation(motion());

    expect([afterFigure, stage()]).toStrictEqual(["entering", "shown"]);
  });

  it("should show which line is on screen out of every line when the reader steps through the lesson", () => {
    giveElementsScrollTo();
    const { container, getByRole } = renderLesson(["一", "二", "三"]);
    const place = () =>
      container.querySelector("[data-lesson-place]")?.textContent;
    const opened = place();

    fireEvent.click(getByRole("button", { name: "次へ" }));

    expect([opened, place()]).toStrictEqual(["1 / 3", "2 / 3"]);
  });

  it("should show every line with the one the reader was on marked when they switch to 「全文」", () => {
    giveElementsScrollTo();
    const { container, getByRole } = renderLesson([
      "一",
      { items: ["項目A", "項目B"], kind: "list" },
      { kind: "statement", text: "一文" },
    ]);
    fireEvent.click(getByRole("button", { name: "次へ" }));

    pressReadingMode(container, "band", "全文");

    expect({
      here: container.querySelector('[data-lesson-here="true"]')?.textContent,
      lines: Array.from(
        container.querySelectorAll("[data-lesson-whole-line]"),
        (line) => line.textContent
      ),
      pressed: Array.from(
        container.querySelectorAll("[data-lesson-mode] [aria-pressed=true]"),
        (button) => button.textContent
      ),
      slide: container.querySelector("[data-lesson-line]"),
    }).toStrictEqual({
      here: "項目A項目B",
      lines: ["一", "項目A項目B", "一文"],
      pressed: ["全文", "全文"],
      slide: null,
    });
  });

  it("should resume on the card from the line at the top of the whole text when the reader switches back to 「スライド」", () => {
    giveElementsScrollTo();
    const { container } = renderLesson(["一", "二", "三"]);
    pressReadingMode(container, "band", "全文");
    layOutWholeText(container, 100, 20, 130);

    pressReadingMode(container, "band", "スライド");

    expect([
      container.querySelector("[data-lesson-place]")?.textContent,
      container.querySelector("[data-lesson-line] .sr-only")?.textContent,
    ]).toStrictEqual(["2 / 3", "二"]);
  });

  it("should stay on the line on screen when the reader presses 「スライド」 while reading the card", () => {
    giveElementsScrollTo();
    const { container, getByRole } = renderLesson(["一", "二", "三"]);
    fireEvent.click(getByRole("button", { name: "次へ" }));

    pressReadingMode(container, "band", "スライド");

    expect(container.querySelector("[data-lesson-place]")?.textContent).toBe(
      "2 / 3"
    );
  });

  it("should come back to the card from the switch above it when the reader reads whole on a phone", () => {
    giveElementsScrollTo();
    const { container } = renderLesson(["一", "二", "三"]);
    pressReadingMode(container, "page", "全文");
    layOutWholeText(container, 100, 20, 0);

    pressReadingMode(container, "page", "スライド");

    expect(container.querySelector("[data-lesson-place]")?.textContent).toBe(
      "1 / 3"
    );
  });

  it("should stay on the line the reader was on when they go to 「全文」 and straight back from a line the text cannot scroll to", () => {
    giveElementsScrollTo();
    const { container, getByRole } = renderLesson(["一", "二", "三", "四"]);
    fireEvent.click(getByRole("button", { name: "次へ" }));
    fireEvent.click(getByRole("button", { name: "次へ" }));
    fireEvent.click(getByRole("button", { name: "次へ" }));
    pressReadingMode(container, "band", "全文");
    // Four lines of 100 with gaps of 20 in a scroller of 200 scroll to 260
    // at most, short of the fourth line's top at 360.
    layOutWholeText(container, 100, 20, 260);

    pressReadingMode(container, "band", "スライド");

    expect(container.querySelector("[data-lesson-place]")?.textContent).toBe(
      "4 / 4"
    );
  });

  it("should show the typing line whole at once and keep the choice when the reader turns the text effect off", () => {
    giveElementsScrollTo();
    const { chosen, store } = recordingStore("typing");
    const { container, getByRole } = render(
      <TooltipProvider>
        <LessonView
          arrival={{ kind: "opened" }}
          currentMotion={() => "move"}
          id="lesson"
          lines={["一", "二"]}
          nextButtonRef={createRef()}
          onComplete={noop}
          onLeave={noop}
          onPlaceChange={noop}
          onShare={noop}
          onShowRelated={noop}
          previousButtonRef={createRef()}
          related={[]}
          startPlace={1}
          textEffect={store}
          title="文字の演出"
        />
      </TooltipProvider>
    );
    const typed = () =>
      container.querySelector<HTMLElement>("[data-lesson-typed]")?.dataset
        .lessonTyped;
    const toggle = getByRole("button", { name: "文字の演出" });
    const before = [typed(), toggle.getAttribute("aria-pressed")];

    fireEvent.click(toggle);

    expect([
      ...before,
      typed(),
      toggle.getAttribute("aria-pressed"),
      chosen,
    ]).toStrictEqual(["typing", "true", "whole", "false", ["none"]]);
  });

  it("should open a lesson with its lines whole when the reader turned the text effect off in an earlier one", () => {
    giveElementsScrollTo();
    const { container } = render(
      <TooltipProvider>
        <LessonView
          arrival={{ kind: "opened" }}
          currentMotion={() => "move"}
          id="lesson"
          lines={["一", "二"]}
          nextButtonRef={createRef()}
          onComplete={noop}
          onLeave={noop}
          onPlaceChange={noop}
          onShare={noop}
          onShowRelated={noop}
          previousButtonRef={createRef()}
          related={[]}
          startPlace={1}
          textEffect={recordingStore("none").store}
          title="文字の演出"
        />
      </TooltipProvider>
    );

    expect(
      container.querySelector<HTMLElement>("[data-lesson-typed]")?.dataset
        .lessonTyped
    ).toBe("whole");
  });
});
