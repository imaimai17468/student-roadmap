import { LessonCodeBlock } from "./lesson-code-block.tsx";
import { LessonComparisonSides } from "./lesson-comparison-sides.tsx";
import { LessonDiagramFigure } from "./lesson-diagram-figure.tsx";
import type { StandingBubble } from "./lesson.ts";

export interface LessonStandingBubbleProps {
  readonly bubble: StandingBubble;
}

/**
 * A bubble that stands whole, drawn the same on the card and in the whole
 * text: a comparison of two sides, code with its description, or a diagram
 * with its description.
 */
export const LessonStandingBubble = ({ bubble }: LessonStandingBubbleProps) => {
  if (bubble.kind === "comparison") {
    return <LessonComparisonSides comparison={bubble} />;
  }
  if (bubble.kind === "code") {
    return <LessonCodeBlock code={bubble} />;
  }
  return <LessonDiagramFigure diagram={bubble} />;
};
