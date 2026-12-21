import type { LessonLines } from "./graph.ts";
import { LessonWholeTextLine } from "./lesson-whole-text-line.tsx";
import { classifyLine, numberLines } from "./lesson.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";

/**
 * The scroller is the lines' offset parent and has no padding above them, so
 * the line the reader was on reaches the top at its own offset.
 */
const scrollToLineHere = (scroller: HTMLElement | null) => {
  const here = scroller?.querySelector<HTMLElement>(
    '[data-lesson-here="true"]'
  );
  if (here !== null && here !== undefined) {
    scroller?.scrollTo({ top: here.offsetTop });
  }
};

export interface LessonWholeTextProps {
  /** Which line, counted from 1, the reader was on, marked and scrolled to as the text opens. */
  readonly here: number;
  readonly lines: LessonLines;
}

/**
 * Every line of a lesson at once, read by scrolling, opening with the line
 * the reader was on on the card marked at the top.
 */
export const LessonWholeText = ({ here, lines }: LessonWholeTextProps) => (
  <section
    aria-label={LESSON_COPY.wholeText}
    className="relative min-h-0 flex-1 overflow-y-auto"
    data-lesson-whole=""
    ref={scrollToLineHere}
  >
    {numberLines(lines).map(({ line, place }) => (
      <div
        data-lesson-here={place === here}
        data-lesson-whole-line=""
        key={place}
      >
        <LessonWholeTextLine bubble={classifyLine(line)} />
      </div>
    ))}
  </section>
);
