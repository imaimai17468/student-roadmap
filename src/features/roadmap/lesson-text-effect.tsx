import { cn } from "@/shared/lib/utils";
import type { TextEffect } from "./lesson.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";

/** The word that tells the reader, beside the label, which effect is on. */
const STATE_OF_EFFECT = {
  none: LESSON_COPY.textEffectNone,
  typing: LESSON_COPY.textEffectTyping,
} satisfies Record<TextEffect, string>;

/** The effect a press switches to from each one. */
const NEXT_EFFECT = {
  none: "typing",
  typing: "none",
} satisfies Record<TextEffect, TextEffect>;

export interface LessonTextEffectProps {
  readonly className?: string;
  readonly effect: TextEffect;
  readonly onChoose: (effect: TextEffect) => void;
}

/**
 * 「文字の演出」, which turns the typing of new lines on and off for every
 * lesson, pressed while the lines type in. Its name stays the same either
 * way, so assistive technology reads its state from whether it is pressed,
 * and the word beside the label shows the same state on screen.
 */
export const LessonTextEffect = ({
  className,
  effect,
  onChoose,
}: LessonTextEffectProps) => (
  <button
    aria-pressed={effect === "typing"}
    className={cn(
      "inline-flex h-9 items-center gap-1.5 rounded-md px-2 text-sm whitespace-nowrap text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-10 sm:text-base",
      className
    )}
    data-lesson-text-effect={effect}
    onClick={() => {
      onChoose(NEXT_EFFECT[effect]);
    }}
    type="button"
  >
    {LESSON_COPY.textEffect}
    <span aria-hidden="true" className="font-medium text-foreground">
      {STATE_OF_EFFECT[effect]}
    </span>
  </button>
);
