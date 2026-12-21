import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import type { LessonQuestion } from "./graph.ts";
import { LESSON_LINE_CONTROL } from "./lesson-control.tuning.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";

/** What last opened or closed the thinking: a pointer or a key. */
type RevealInput = "key" | "pointer";

export interface LessonQuestionRevealProps {
  readonly question: LessonQuestion;
}

/**
 * A question put to the reader, with the owner's thinking on it folded under
 * 「考えを見る」. The reader opens it if they want to, by pointer, key or
 * screen reader as any disclosure opens, and may move on without opening it.
 * It opens closed each time the line is said, and the whole text shows it
 * the same way. It records whether a pointer or a key worked it, so the
 * stylesheet animates only an opening a pointer made.
 */
export const LessonQuestionReveal = ({
  question,
}: LessonQuestionRevealProps) => {
  const [input, setInput] = useState<RevealInput>("pointer");
  return (
    <div className="grid gap-4" data-lesson-question="">
      <p className="font-bold">{question.question}</p>
      <details data-lesson-reveal="" data-lesson-reveal-input={input}>
        <summary
          className={cn(LESSON_LINE_CONTROL, "inline-flex cursor-pointer")}
          onKeyDown={() => {
            setInput("key");
          }}
          onPointerDown={() => {
            setInput("pointer");
          }}
        >
          {LESSON_COPY.revealThought}
        </summary>
        <div className="grid gap-3 pt-4" data-lesson-thought="">
          {question.answer.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </details>
    </div>
  );
};
