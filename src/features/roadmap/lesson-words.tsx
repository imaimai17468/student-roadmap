import type { AnimationEvent } from "react";
import { LessonLineSpoken } from "./lesson-line-spoken.tsx";
import type { Reveal, TextBubble, TypedPiece } from "./lesson.ts";
import { splitIntoPieces } from "./lesson.ts";
import type { MapCustomStyle } from "./map-custom-style.ts";

/** The elements a copy on screen is built from: the whole copy, and each piece in it. */
interface CopyElements {
  readonly copy: "span" | "ul";
  readonly piece: "span" | "li";
}

/** Running text is a run of characters, and a list a list of items. */
const ELEMENTS_OF_KIND = {
  example: { copy: "span", piece: "span" },
  list: { copy: "ul", piece: "li" },
  paragraph: { copy: "span", piece: "span" },
  quote: { copy: "span", piece: "span" },
  statement: { copy: "span", piece: "span" },
} satisfies Record<TextBubble["kind"], CopyElements>;

/**
 * The pieces' own animations end inside the typed copy, so the line's motion
 * around it hears only its own.
 */
const keepPieceAnimationsInside = (event: AnimationEvent) => {
  event.stopPropagation();
};

export interface LessonWordsProps {
  readonly bubble: TextBubble;
  /** Called as each piece of a line typing in appears. */
  readonly onPieceShown: (piece: TypedPiece) => void;
  readonly reveal: Reveal;
}

/**
 * A bubble of words: a paragraph as it is written, a sentence set apart, a
 * quotation in 「」 with who it is from under it, an example, or a list with
 * each item on a line of its own behind a bullet. A quotation's 「 stands
 * from the start and its 」 comes in after the last character, while who it
 * is from stands whole from the start and assistive technology reads it after
 * the words. Assistive technology reads a copy of the whole line, so a screen
 * reader hears it once, in full, and the copy on screen, hidden from it,
 * types in a piece at a time while `reveal` is typing. Every piece is laid
 * out from the start, so the bubble keeps one size while the line types in.
 */
export const LessonWords = ({
  bubble,
  onPieceShown,
  reveal,
}: LessonWordsProps) => {
  const { copy: Copy, piece: Piece } = ELEMENTS_OF_KIND[bubble.kind];
  const pieces = splitIntoPieces(bubble);
  const closingStyle: MapCustomStyle = {
    "--piece-order": `${pieces.length}`,
  };
  return (
    <>
      <LessonLineSpoken bubble={bubble} />
      <Copy
        aria-hidden="true"
        data-lesson-copy={bubble.kind}
        data-lesson-typed={reveal}
        onAnimationEnd={keepPieceAnimationsInside}
      >
        {bubble.kind === "quote" && <span data-lesson-quote-mark="">「</span>}
        {pieces.map((piece) => {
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
        {bubble.kind === "quote" && (
          <span
            data-lesson-piece=""
            data-lesson-quote-mark=""
            style={closingStyle}
          >
            」
          </span>
        )}
      </Copy>
      {bubble.kind === "quote" && (
        <span className="block" data-lesson-source="">
          {bubble.source}
        </span>
      )}
    </>
  );
};
