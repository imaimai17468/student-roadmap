import { LessonExampleBox } from "./lesson-example-box.tsx";
import { LessonStandingBubble } from "./lesson-standing-bubble.tsx";
import { LessonWords } from "./lesson-words.tsx";
import type { BubbleContent, Reveal, TypedPiece } from "./lesson.ts";
import { isStandingBubble } from "./lesson.ts";

export interface LessonBubbleProps {
  readonly bubble: BubbleContent;
  /** Called as each piece of a line typing in appears. */
  readonly onPieceShown: (piece: TypedPiece) => void;
  readonly reveal: Reveal;
}

/**
 * What one bubble of a lesson shows: words, an example in its box, a
 * comparison of two sides, code with its description, a question with the
 * owner's thinking folded under it, or a diagram with its description. A
 * comparison, code, a question and a diagram stand whole and type nothing.
 */
export const LessonBubble = ({
  bubble,
  onPieceShown,
  reveal,
}: LessonBubbleProps) => {
  if (isStandingBubble(bubble)) {
    return <LessonStandingBubble bubble={bubble} />;
  }
  const words = (
    <LessonWords bubble={bubble} onPieceShown={onPieceShown} reveal={reveal} />
  );
  if (bubble.kind === "example") {
    return <LessonExampleBox>{words}</LessonExampleBox>;
  }
  return words;
};
