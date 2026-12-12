import { ArrowLeftIcon, ChevronRightIcon } from "lucide-react";
import type { Ref } from "react";
import { useState } from "react";
import { Button } from "@/shared/ui/button";
import type { LessonLines } from "./graph.ts";
import { hasUnsaid, sayNext, startPosition } from "./lesson.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";

export interface LessonViewProps {
  readonly lines: LessonLines;
  /** The control focus moves to when the lesson opens. */
  readonly nextButtonRef: Ref<HTMLButtonElement>;
  readonly onComplete: () => void;
  readonly onLeave: () => void;
  readonly title: string;
}

/**
 * A dialog item's lesson over the whole screen: a card the guide speaks from,
 * with the guide at its top left, the title in its top band, and only the
 * line said last in its body. 「完了」 can be pressed from the first line on.
 */
export const LessonView = ({
  lines,
  nextButtonRef,
  onComplete,
  onLeave,
  title,
}: LessonViewProps) => {
  const [position, setPosition] = useState(() => startPosition(lines));
  const currentLine = position.said.at(-1) ?? "";
  return (
    <section
      aria-labelledby="lesson-title"
      className="fixed inset-0 z-10 flex flex-col gap-4 overflow-y-auto bg-card p-4 text-card-foreground sm:p-6"
      data-lesson-surface=""
    >
      <Button
        className="-ml-2 self-start"
        data-lesson-part="menu"
        onClick={onLeave}
        variant="ghost"
      >
        <ArrowLeftIcon />
        {LESSON_COPY.backToMenu}
      </Button>

      <div className="flex flex-1 items-center justify-center pb-16 sm:pb-24">
        <div
          className="relative w-full"
          data-lesson-card=""
          data-lesson-part="card"
        >
          <div
            className="overflow-hidden rounded-2xl bg-muted"
            data-lesson-card-surface=""
          >
            <div
              className="flex items-center bg-foreground px-5 text-background"
              data-lesson-card-band=""
            >
              <h2
                className="w-fit text-base leading-snug font-bold tracking-tight"
                data-lesson-title=""
                id="lesson-title"
              >
                {title}
              </h2>
            </div>

            <div
              className="relative flex flex-col gap-3 pr-5 pb-4"
              data-lesson-card-body=""
            >
              <div aria-atomic="true" aria-live="polite">
                <p
                  className="text-lg leading-relaxed tracking-wide"
                  id="lesson-line"
                >
                  {currentLine}
                </p>
              </div>
              <button
                aria-describedby="lesson-line"
                aria-disabled={!hasUnsaid(position)}
                className="inline-flex h-8 items-center gap-1.5 self-end rounded-md px-2.5 text-sm font-medium text-muted-foreground outline-none after:absolute after:inset-0 after:cursor-pointer focus-visible:ring-2 focus-visible:ring-ring aria-disabled:opacity-50 aria-disabled:after:cursor-default [&_svg]:size-4"
                onClick={() => {
                  setPosition(sayNext);
                }}
                ref={nextButtonRef}
                type="button"
              >
                {LESSON_COPY.next}
                <ChevronRightIcon aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="absolute top-0 left-0 flex flex-col items-center gap-1"
            data-lesson-guide=""
          >
            <img
              alt={LESSON_COPY.guideName}
              className="aspect-square w-full rounded-full border"
              height={256}
              src="/guide-avatar.webp"
              width={256}
            />
            <span
              aria-hidden="true"
              className="text-xs leading-4 whitespace-nowrap text-muted-foreground"
            >
              {LESSON_COPY.guideName}
            </span>
          </div>
        </div>
      </div>

      <div
        className="flex flex-col items-end gap-1.5 self-end"
        data-lesson-part="finish"
      >
        <Button onClick={onComplete} size="lg">
          {LESSON_COPY.complete}
        </Button>
        <p className="text-xs text-muted-foreground">
          {LESSON_COPY.completeNote}
        </p>
      </div>
    </section>
  );
};
