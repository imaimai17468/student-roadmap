import type { ReactNode } from "react";
import { LESSON_COPY } from "./roadmap-ui.content.ts";

export interface LessonExampleBoxProps {
  readonly children: ReactNode;
}

/**
 * An example set in a box a step off the card's surface, under a label saying
 * it is an example, so the reader can tell it from the point it illustrates.
 */
export const LessonExampleBox = ({ children }: LessonExampleBoxProps) => (
  <div className="grid gap-2 rounded-lg bg-muted p-4" data-lesson-example="">
    <span className="text-muted-foreground" data-lesson-example-label="">
      {LESSON_COPY.example}
    </span>
    <div>{children}</div>
  </div>
);
