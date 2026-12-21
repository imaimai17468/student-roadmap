import { LessonDiagramFigure } from "./lesson-diagram-figure.tsx";
import { LessonListItems } from "./lesson-list-items.tsx";
import type { BubbleContent } from "./lesson.ts";

export interface LessonWholeTextLineProps {
  readonly bubble: BubbleContent;
}

/** One line of a lesson read whole: a paragraph, a list, or a diagram with its description. */
export const LessonWholeTextLine = ({ bubble }: LessonWholeTextLineProps) => {
  if (bubble.kind === "mermaid") {
    return <LessonDiagramFigure diagram={bubble} />;
  }
  if (bubble.kind === "list") {
    return <LessonListItems data-lesson-copy="list" items={bubble.items} />;
  }
  return <p>{bubble.text}</p>;
};
