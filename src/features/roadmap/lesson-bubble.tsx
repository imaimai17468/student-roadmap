import type { AnimationEvent } from "react";
import { LessonDiagramFigure } from "./lesson-diagram-figure.tsx";
import { LessonLineSpoken } from "./lesson-line-spoken.tsx";
import type {
  BubbleContent,
  Reveal,
  TextBubble,
  TypedPiece,
} from "./lesson.ts";
import { splitIntoPieces } from "./lesson.ts";
import type { MapCustomStyle } from "./map-custom-style.ts";

export interface LessonBubbleProps {
  readonly bubble: BubbleContent;
  /** Called as each piece of a line typing in appears. */
  readonly onPieceShown: (piece: TypedPiece) => void;
  readonly reveal: Reveal;
}

/** The elements a copy on screen is built from: the whole copy, and each piece in it. */
interface CopyElements {
  readonly copy: "span" | "ul";
  readonly piece: "span" | "li";
}

/** A paragraph is a run of characters, and a list a list of items. */
const ELEMENTS_OF_KIND = {
  list: { copy: "ul", piece: "li" },
  paragraph: { copy: "span", piece: "span" },
} satisfies Record<TextBubble["kind"], CopyElements>;

/**
 * The pieces' own animations end inside the typed copy, so the line's motion
 * around it hears only its own.
 */
const keepPieceAnimationsInside = (event: AnimationEvent) => {
  event.stopPropagation();
};

/**
 * What one bubble of a lesson shows: a paragraph as it is written, a list
 * with each item on a line of its own behind a bullet, or a diagram with its
 * description, which has no text to type in. For words, assistive technology
 * reads a copy of the whole line, so a screen reader hears it once, in full,
 * and the copy on screen, hidden from it, types in a piece at a time while
 * `reveal` is typing. Every piece is laid out from the start, so the bubble
 * keeps one size while the line types in.
 */
export const LessonBubble = ({
  bubble,
  onPieceShown,
  reveal,
}: LessonBubbleProps) => {
  if (bubble.kind === "mermaid") {
    return <LessonDiagramFigure diagram={bubble} />;
  }
  const { copy: Copy, piece: Piece } = ELEMENTS_OF_KIND[bubble.kind];
  return (
    <>
      <LessonLineSpoken bubble={bubble} />
      <Copy
        aria-hidden="true"
        data-lesson-copy={bubble.kind}
        data-lesson-typed={reveal}
        onAnimationEnd={keepPieceAnimationsInside}
      >
        {splitIntoPieces(bubble).map((piece) => {
          const orderStyle: MapCustomStyle = {
            "--piece-order": `${piece.order}`,
          };
          return (
            <Piece
              data-lesson-piece=""
              key={piece.order}
              onAnimationEnd={() => {
                onPieceShown(piece);
              }}
              style={orderStyle}
            >
              {piece.text}
            </Piece>
          );
        })}
      </Copy>
    </>
  );
};
