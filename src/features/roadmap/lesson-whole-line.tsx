import type { TextBubble } from "./lesson.ts";

export interface LessonWholeLineProps {
  readonly bubble: TextBubble;
}

/** A lesson's line whole, as assistive technology reads it, hidden from view. */
export const LessonWholeLine = ({ bubble }: LessonWholeLineProps) => {
  if (bubble.kind === "paragraph") {
    return <span className="sr-only select-none">{bubble.text}</span>;
  }
  return (
    <ul className="sr-only select-none">
      {bubble.items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
};
