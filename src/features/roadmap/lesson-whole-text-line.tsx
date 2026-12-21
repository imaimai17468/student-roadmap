import { LessonDiagramFigure } from "./lesson-diagram-figure.tsx";
import { LessonListItems } from "./lesson-list-items.tsx";
import type { BubbleContent } from "./lesson.ts";

export interface LessonWholeTextLineProps {
  readonly bubble: BubbleContent;
}

/**
 * One line of a lesson read whole: a paragraph, a sentence set apart, a
 * quotation with who it is from, a list, or a diagram with its description.
 */
export const LessonWholeTextLine = ({ bubble }: LessonWholeTextLineProps) => {
  if (bubble.kind === "mermaid") {
    return <LessonDiagramFigure diagram={bubble} />;
  }
  if (bubble.kind === "list") {
    return <LessonListItems data-lesson-copy="list" items={bubble.items} />;
  }
  if (bubble.kind === "quote") {
    return (
      <blockquote data-lesson-copy="quote">
        <p>{bubble.text}</p>
        <p data-lesson-source="">{bubble.source}</p>
      </blockquote>
    );
  }
  if (bubble.kind === "statement") {
    return <p data-lesson-copy="statement">{bubble.text}</p>;
  }
  return <p>{bubble.text}</p>;
};
