import { SquareCheckIcon } from "lucide-react";
import { LESSON_COPY } from "./roadmap-ui.content.ts";

/** 「完了」 at the end of a lesson that counts in the progress, which can be pressed from the first line on. */
export const LessonComplete = ({
  onComplete,
}: {
  readonly onComplete: () => void;
}) => (
  <button
    aria-describedby="lesson-complete-note"
    aria-labelledby="lesson-complete-label"
    className="grid w-58 shrink-0 self-end overflow-hidden rounded-lg border border-strong"
    data-lesson-finish=""
    data-lesson-part="finish"
    onClick={onComplete}
    type="button"
  >
    <span
      className="flex items-center justify-center gap-2 bg-strong font-semibold text-on-strong"
      data-lesson-finish-main=""
    >
      <SquareCheckIcon aria-hidden="true" className="size-4.5" />
      <span id="lesson-complete-label">{LESSON_COPY.complete}</span>
    </span>
    <span
      className="flex items-center justify-center bg-map-card text-xs whitespace-nowrap text-muted-foreground"
      data-lesson-finish-note=""
      id="lesson-complete-note"
    >
      {LESSON_COPY.completeNote}
    </span>
  </button>
);
