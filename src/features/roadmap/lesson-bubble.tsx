import type { BubbleContent } from "./lesson.ts";

export interface LessonBubbleProps {
  readonly bubble: BubbleContent;
}

/**
 * What one bubble of a lesson shows: a paragraph as it is written, or a list
 * with each item on a line of its own behind a bullet.
 */
export const LessonBubble = ({ bubble }: LessonBubbleProps) => {
  if (bubble.kind === "paragraph") {
    return bubble.text;
  }
  return (
    <ul data-lesson-list="">
      {bubble.items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
};
