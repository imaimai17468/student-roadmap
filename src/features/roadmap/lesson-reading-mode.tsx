import { cn } from "@/shared/lib/utils";
import type { ReadingMode } from "./lesson.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";

/** What the switch is set on: the card's band in the strong colour, or the page around the card. */
export type ReadingModeSurface = "band" | "page";

/** The frame and the two buttons' looks on each surface, the pressed one filled. */
const LOOK_OF_SURFACE = {
  band: {
    button: "text-on-strong aria-pressed:bg-on-strong aria-pressed:text-strong",
    frame: "border-on-strong",
  },
  page: {
    button:
      "bg-map-card text-foreground aria-pressed:bg-strong aria-pressed:text-on-strong",
    frame: "border-strong",
  },
} satisfies Record<ReadingModeSurface, { button: string; frame: string }>;

const BUTTON =
  "px-2.5 py-1 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring";

interface LessonReadingModeProps {
  readonly className?: string;
  readonly mode: ReadingMode;
  readonly onReadInSlides: () => void;
  readonly onReadWhole: () => void;
  readonly surface: ReadingModeSurface;
}

/** 「スライド」 and 「全文」, which switch how the reader reads the lesson, the one in use pressed. */
export const LessonReadingMode = ({
  className,
  mode,
  onReadInSlides,
  onReadWhole,
  surface,
}: LessonReadingModeProps) => {
  const look = LOOK_OF_SURFACE[surface];
  return (
    <fieldset
      className={cn(
        "flex shrink-0 overflow-hidden rounded-md border",
        look.frame,
        className
      )}
      data-lesson-mode={surface}
      data-lesson-part="mode"
    >
      <legend className="sr-only">{LESSON_COPY.readingMode}</legend>
      <button
        aria-pressed={mode === "slide"}
        className={cn(BUTTON, look.button)}
        onClick={onReadInSlides}
        type="button"
      >
        {LESSON_COPY.slide}
      </button>
      <button
        aria-pressed={mode === "whole"}
        className={cn(BUTTON, look.button)}
        onClick={onReadWhole}
        type="button"
      >
        {LESSON_COPY.whole}
      </button>
    </fieldset>
  );
};
