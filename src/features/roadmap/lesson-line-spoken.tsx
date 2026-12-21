import { LessonListItems } from "./lesson-list-items.tsx";
import type { TextBubble } from "./lesson.ts";

export interface LessonLineSpokenProps {
  readonly bubble: TextBubble;
}

/** A lesson's line whole, as assistive technology reads it, hidden from view. */
export const LessonLineSpoken = ({ bubble }: LessonLineSpokenProps) => {
  if (bubble.kind === "paragraph") {
    return <span className="sr-only select-none">{bubble.text}</span>;
  }
  return (
    <LessonListItems className="sr-only select-none" items={bubble.items} />
  );
};
