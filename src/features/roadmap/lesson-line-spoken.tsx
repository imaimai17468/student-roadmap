import { LessonListItems } from "./lesson-list-items.tsx";
import type { TextBubble } from "./lesson.ts";

export interface LessonLineSpokenProps {
  readonly bubble: TextBubble;
}

/** A lesson's line whole, as assistive technology reads it, hidden from view. */
export const LessonLineSpoken = ({ bubble }: LessonLineSpokenProps) => {
  if (bubble.kind === "list") {
    return (
      <LessonListItems className="sr-only select-none" items={bubble.items} />
    );
  }
  if (bubble.kind === "quote") {
    /*
     * A live region is read as plain text, so the 「」 that mark the words as
     * a quotation on screen are spoken here too.
     */
    return <span className="sr-only select-none">「{bubble.text}」</span>;
  }
  return <span className="sr-only select-none">{bubble.text}</span>;
};
