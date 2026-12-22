import type { DiagramBefore } from "./diagram-step.ts";
import { LessonCodeBlock } from "./lesson-code-block.tsx";
import { LessonComparisonSides } from "./lesson-comparison-sides.tsx";
import { LessonDiagramFigure } from "./lesson-diagram-figure.tsx";
import { LessonInteractiveFigure } from "./lesson-interactive-figure.tsx";
import { LessonQuestionReveal } from "./lesson-question-reveal.tsx";
import type { StandingBubble } from "./lesson.ts";

export interface LessonStandingBubbleProps {
  readonly bubble: StandingBubble;
  /** For a diagram, what the line before showed of it. */
  readonly diagramBefore: DiagramBefore;
}

/**
 * A bubble that stands whole, drawn the same on the card and in the whole
 * text: a comparison of its sides, code with its description, a question
 * with the owner's thinking folded under it, a material to work with, or a
 * diagram with its description.
 */
export const LessonStandingBubble = ({
  bubble,
  diagramBefore,
}: LessonStandingBubbleProps) => {
  if (bubble.kind === "comparison") {
    return <LessonComparisonSides comparison={bubble} />;
  }
  if (bubble.kind === "code") {
    return <LessonCodeBlock code={bubble} />;
  }
  if (bubble.kind === "question") {
    return <LessonQuestionReveal question={bubble} />;
  }
  if (bubble.kind === "interactive") {
    return <LessonInteractiveFigure interactive={bubble} />;
  }
  return <LessonDiagramFigure before={diagramBefore} diagram={bubble} />;
};
