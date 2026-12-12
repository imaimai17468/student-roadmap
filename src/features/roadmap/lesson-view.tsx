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
 * A dialog item's lesson over the whole screen: the guide at the bottom right
 * says `lines` one bubble at a time, and 「完了」 can be pressed from the first
 * line on.
 */
export const LessonView = ({
  lines,
  nextButtonRef,
  onComplete,
  onLeave,
  title,
}: LessonViewProps) => {
  const [position, setPosition] = useState(() => startPosition(lines));
  const latestLine = `lesson-line-${position.said.length - 1}`;
  return (
    <section
      aria-labelledby="lesson-title"
      className="fixed inset-0 z-10 flex flex-col gap-6 overflow-y-auto bg-card p-4 text-card-foreground sm:p-6"
      data-lesson-surface=""
    >
      <div className="flex flex-col items-start gap-3">
        <Button
          className="-ml-2"
          data-lesson-part="menu"
          onClick={onLeave}
          variant="ghost"
        >
          <ArrowLeftIcon />
          {LESSON_COPY.backToMenu}
        </Button>
        <h2
          className="w-fit text-xl leading-snug font-bold tracking-tight"
          data-lesson-title=""
          id="lesson-title"
        >
          {title}
        </h2>
      </div>

      <div
        className="mt-auto flex w-full max-w-xl flex-col items-end gap-5 self-end"
        data-lesson-part="talk"
      >
        <div className="relative flex w-full flex-col items-end gap-3">
          <div
            aria-label={LESSON_COPY.log}
            aria-live="polite"
            className="w-full"
            role="log"
          >
            <ol className="flex w-full flex-col items-end gap-2">
              {position.said.map((text, index) => (
                <li
                  className="max-w-full rounded-2xl rounded-br-sm bg-muted px-4 py-3 text-base leading-relaxed tracking-wide"
                  data-lesson-bubble=""
                  id={`lesson-line-${index}`}
                  key={text}
                >
                  {text}
                </li>
              ))}
            </ol>
          </div>
          <button
            aria-describedby={latestLine}
            aria-disabled={!hasUnsaid(position)}
            className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-muted-foreground outline-none after:absolute after:inset-0 after:cursor-pointer focus-visible:ring-2 focus-visible:ring-ring aria-disabled:opacity-50 aria-disabled:after:cursor-default [&_svg]:size-4"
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

        <div className="flex items-end gap-4">
          <div className="flex flex-col items-end gap-1.5 pb-1">
            <Button onClick={onComplete} size="lg">
              {LESSON_COPY.complete}
            </Button>
            <p className="text-xs text-muted-foreground">
              {LESSON_COPY.completeNote}
            </p>
          </div>
          <img
            alt={LESSON_COPY.avatarAlt}
            className="size-20 shrink-0 rounded-full border sm:size-24"
            height={256}
            src="/guide-avatar.webp"
            width={256}
          />
        </div>
      </div>
    </section>
  );
};
