import { LessonExampleBox } from "./lesson-example-box.tsx";
import { LessonListItems } from "./lesson-list-items.tsx";
import { LessonStandingBubble } from "./lesson-standing-bubble.tsx";
import type { BubbleContent } from "./lesson.ts";
import { isStandingBubble } from "./lesson.ts";

export interface LessonWholeTextLineProps {
  readonly bubble: BubbleContent;
}

/**
 * One line of a lesson read whole: a paragraph, a sentence set apart, a
 * quotation with who it is from, an example in its box, a list, a comparison
 * of two sides, code, a question with the owner's thinking folded under it,
 * or a diagram with its description. A step of a diagram shows what it
 * shows, with nothing coming in, since the whole text does not move.
 */
export const LessonWholeTextLine = ({ bubble }: LessonWholeTextLineProps) => {
  if (isStandingBubble(bubble)) {
    return (
      <LessonStandingBubble bubble={bubble} diagramBefore={{ kind: "none" }} />
    );
  }
  if (bubble.kind === "example") {
    return (
      <LessonExampleBox>
        <p>{bubble.text}</p>
      </LessonExampleBox>
    );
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
