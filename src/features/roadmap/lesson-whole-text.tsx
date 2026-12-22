import type { ReactNode } from "react";
import type { LessonLines } from "./graph.ts";
import { LessonWholeTextLine } from "./lesson-whole-text-line.tsx";
import { classifyLine, numberLines } from "./lesson.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";

/**
 * Brings the line the reader was on to the top as the text opens, and keeps
 * it there while a line above it changes height, such as a diagram whose
 * drawing comes in after the text is on screen, until the text is scrolled
 * anywhere else: by the wheel, a key, a touch, the scrollbar, a search in the
 * page or a move of focus. A browser without scroll anchoring would otherwise
 * push the line down by the drawing's height. The scroller is the lines'
 * offset parent and has no padding above them, so the line reaches the top at
 * its own offset.
 */
const holdLineHere = (
  scroller: HTMLElement | null
): (() => void) | undefined => {
  const lines = scroller?.querySelector("[data-lesson-whole-lines]");
  const here = lines?.querySelector<HTMLElement>('[data-lesson-here="true"]');
  if (
    scroller === null ||
    lines === null ||
    lines === undefined ||
    here === null ||
    here === undefined
  ) {
    return undefined;
  }
  const held = { scrollTop: 0 };
  const showHere = () => {
    scroller.scrollTo({ top: here.offsetTop });
    held.scrollTop = scroller.scrollTop;
  };
  const resizes = new ResizeObserver(showHere);
  const scrolls = new AbortController();
  const letGo = () => {
    resizes.disconnect();
    scrolls.abort();
  };
  // A browser reports a scroll in fractions of a pixel, so the text counts as
  // moved only once it lies a pixel or more from where it was held.
  const letGoWhenMoved = () => {
    if (Math.abs(scroller.scrollTop - held.scrollTop) >= 1) {
      letGo();
    }
  };
  showHere();
  resizes.observe(lines);
  scroller.addEventListener("scroll", letGoWhenMoved, {
    passive: true,
    signal: scrolls.signal,
  });
  return letGo;
};

interface LessonWholeTextProps {
  /** Which line, counted from 1, the reader was on, marked and scrolled to as the text opens. */
  readonly here: number;
  readonly lines: LessonLines;
  /** What stands under the last line. */
  readonly related: ReactNode;
}

/**
 * Every line of a lesson at once, read by scrolling, opening with the line
 * the reader was on on the card marked at the top.
 */
export const LessonWholeText = ({
  here,
  lines,
  related,
}: LessonWholeTextProps) => (
  <section
    aria-label={LESSON_COPY.wholeText}
    className="relative min-h-0 flex-1 overflow-y-auto"
    data-lesson-whole=""
    ref={holdLineHere}
  >
    <div data-lesson-whole-lines="">
      {numberLines(lines).map(({ line, place }) => (
        <div
          data-lesson-here={place === here}
          data-lesson-whole-line=""
          key={place}
        >
          <LessonWholeTextLine bubble={classifyLine(line)} />
        </div>
      ))}
    </div>
    <div className="pt-8 pb-2 pl-3.75">{related}</div>
  </section>
);
