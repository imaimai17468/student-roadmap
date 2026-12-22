import { Array, Predicate } from "effect";
import type {
  LessonCode,
  LessonComparison,
  LessonDiagram,
  LessonExample,
  LessonLine,
  LessonLines,
  LessonList,
  LessonInteractive,
  LessonQuestion,
  LessonQuote,
  LessonStatement,
} from "./graph.ts";
import type { InputKind, Motion } from "./motion.ts";
import { motionFor } from "./motion.ts";
import type { Status } from "./progress.ts";
import type { Surface } from "./shortcuts.ts";

/**
 * Where a lesson stands on the page: not shown, asked for while the page still
 * shows what it was opened from, or open over the whole screen.
 */
export type LessonStage = "asked" | "closed" | "open";

/** The surface keys act on in each stage. */
export const SURFACE_OF_STAGE = {
  asked: "map",
  closed: "map",
  open: "lesson",
} satisfies Record<LessonStage, Surface>;

/** How far a lesson has got: the lines said so far, and the ones still to come. */
export interface LessonPosition {
  readonly said: Array.NonEmptyReadonlyArray<LessonLine>;
  readonly unsaid: readonly LessonLine[];
}

/**
 * A lesson of `lines` with its first `count` lines said, at least the first
 * and at most all of them.
 */
export const positionAfter = (
  lines: LessonLines,
  count: number
): LessonPosition => {
  const saidCount = Math.min(Math.max(count, 1), lines.length);
  return {
    said: Array.prepend(lines.slice(1, saidCount), Array.headNonEmpty(lines)),
    unsaid: lines.slice(saidCount),
  };
};

/** The lesson after its next line is said. After the last line it stays as it is. */
export const sayNext = (position: LessonPosition): LessonPosition => ({
  said: Array.appendAll(position.said, position.unsaid.slice(0, 1)),
  unsaid: position.unsaid.slice(1),
});

/** Whether a line is left to say. */
export const hasUnsaid = (position: LessonPosition): boolean =>
  Array.isReadonlyArrayNonEmpty(position.unsaid);

/**
 * The lesson after its line on screen is taken back, so the line said before
 * it is the one on screen again. On the first line it stays as it is.
 */
export const sayPrevious = (position: LessonPosition): LessonPosition => {
  const earlier = Array.initNonEmpty(position.said);
  if (!Array.isReadonlyArrayNonEmpty(earlier)) {
    return position;
  }
  return {
    said: earlier,
    unsaid: Array.prepend(position.unsaid, Array.lastNonEmpty(position.said)),
  };
};

/** Whether a line was said before the one on screen. */
export const hasSaidBefore = (position: LessonPosition): boolean =>
  Array.isReadonlyArrayNonEmpty(Array.initNonEmpty(position.said));

/**
 * A bubble of words that types in a character at a time: a paragraph, a
 * sentence set apart, a quotation, or an example.
 */
type RunningBubble =
  | { readonly kind: "paragraph"; readonly text: string }
  | LessonStatement
  | LessonQuote
  | LessonExample;

/** A bubble of words: running text, or a list of items. */
export type TextBubble = RunningBubble | LessonList;

/**
 * A bubble that stands whole rather than typing in: a comparison, code, a
 * question with the owner's thinking folded under it, a material to work
 * with, or a diagram.
 */
export type StandingBubble =
  | LessonComparison
  | LessonCode
  | LessonQuestion
  | LessonInteractive
  | LessonDiagram;

/** A bubble as it is drawn: words, or one that stands whole. */
export type BubbleContent = TextBubble | StandingBubble;

/** Tell how a line of a lesson is drawn in its bubble. */
export const classifyLine = (line: LessonLine): BubbleContent => {
  if (Predicate.isString(line)) {
    return { kind: "paragraph", text: line };
  }
  return line;
};

/** Tell how the line said last, the one on screen, is drawn in its bubble. */
export const classifyLineOnScreen = (position: LessonPosition): BubbleContent =>
  classifyLine(Array.lastNonEmpty(position.said));

/**
 * How the words of a line said for the first time come onto a lesson's card,
 * as the reader chose: typing in a piece at a time, or with no effect, whole
 * at once.
 */
export type TextEffect = "typing" | "none";

/**
 * How a line's text comes onto the screen: typing in a piece at a time, as
 * the guide says it, or whole at once.
 */
export type Reveal = "typing" | "whole";

/**
 * How a line said for the first time comes in with each motion. A line that
 * moves in types in. One that only fades, because the reader asked for
 * reduced motion, and one that switches at once, because the reader pressed
 * a key, come in whole.
 */
const REVEAL_OF_MOTION = {
  fade: "whole",
  instant: "whole",
  move: "typing",
} satisfies Record<Motion, Reveal>;

/**
 * Whether a bubble of each kind can type in, or always comes in whole. A
 * comparison and code are read as a whole, side by side or line by line, a
 * question stands whole so its thinking can be opened at once, a material is
 * there to be worked with, and a diagram has no text to type.
 */
const TYPING_OF_KIND = {
  code: "whole",
  comparison: "whole",
  example: "typing",
  interactive: "whole",
  list: "typing",
  mermaid: "whole",
  paragraph: "typing",
  question: "whole",
  quote: "typing",
  statement: "typing",
} satisfies {
  readonly [Kind in BubbleContent["kind"]]: Kind extends StandingBubble["kind"]
    ? "whole"
    : "typing";
};

/** Whether `bubble` stands whole rather than typing in. */
export const isStandingBubble = (
  bubble: BubbleContent
): bubble is StandingBubble => TYPING_OF_KIND[bubble.kind] === "whole";

/**
 * Pick how `line`, said for the first time, comes in with `motion`. A kind
 * that can type in does as the motion says while the reader keeps the typing
 * effect, and comes in whole once they have turned it off. One that always
 * comes in whole does so whatever the motion and the effect.
 */
const pickFirstReveal = (
  line: LessonLine,
  motion: Motion,
  textEffect: TextEffect
): Reveal => {
  const reveal = TYPING_OF_KIND[classifyLine(line).kind];
  if (reveal === "typing" && textEffect === "typing") {
    return REVEAL_OF_MOTION[motion];
  }
  return "whole";
};

/**
 * A piece of a line that appears at once while the line types in, and its
 * place in the order the pieces appear, counted in characters.
 */
export interface TypedPiece {
  /** Whether the line has typed in once this piece has appeared. */
  readonly ends: boolean;
  readonly order: number;
  readonly text: string;
}

const characterSegmenter = new Intl.Segmenter("ja", {
  granularity: "grapheme",
});

/** Split `text` into the characters the reader sees, an emoji with its modifiers as one. */
const splitCharacters = (text: string): readonly string[] =>
  Array.fromIterable(characterSegmenter.segment(text)).map(
    ({ segment }) => segment
  );

const markLast = (
  pieces: readonly Omit<TypedPiece, "ends">[]
): readonly TypedPiece[] => {
  const unmarked = pieces.map((piece) => ({ ...piece, ends: false }));
  if (Array.isReadonlyArrayNonEmpty(unmarked)) {
    return Array.modifyLastNonEmpty(unmarked, (piece) => ({
      ...piece,
      ends: true,
    }));
  }
  return [];
};

/**
 * Split a bubble into the pieces it types in by. Running text, a sentence set
 * apart and a quotation included, types in a character at a time. A list
 * types in an item at a time, each item whole, after the time the items
 * before it would take to type character by character, so a list is read at
 * the pace a paragraph is.
 */
export const splitIntoPieces = (bubble: TextBubble): readonly TypedPiece[] => {
  if (bubble.kind !== "list") {
    return markLast(
      splitCharacters(bubble.text).map((text, order) => ({ order, text }))
    );
  }
  const orders = Array.scan(
    bubble.items,
    0,
    (order, item) => order + splitCharacters(item).length
  );
  return markLast(
    Array.zipWith(bubble.items, orders, (text, order) => ({ order, text }))
  );
};

/**
 * What the line on screen is doing: coming in, standing still, or going away
 * before the line it steps to comes in.
 */
export type LineStage = "entering" | "shown" | "leaving";

/** Which way the reader last stepped through the lines. */
export type LineStep = "next" | "previous";

/**
 * A lesson as the reader sees it: how far it has got, what its line is doing,
 * the step that brought the line or is taking it away, the motion it moves
 * with, how much of its text is on screen, and the text effect the reader
 * chose for the lines said for the first time.
 */
export interface LessonScreen {
  readonly motion: Motion;
  readonly position: LessonPosition;
  readonly reveal: Reveal;
  readonly stage: LineStage;
  readonly step: LineStep;
  readonly textEffect: TextEffect;
}

/**
 * A lesson of `lines` as it opens with `motion` and `textEffect` on line
 * `place`, counted from 1 and held between the first line and the last. That
 * line is already in place, and types in where the lesson opened with a
 * moving motion, the reader keeps the typing effect, and the line has text to
 * type, even on a line the reader reached before, who may have left it
 * before it had typed in.
 */
export const openScreen = (
  lines: LessonLines,
  motion: Motion,
  place: number,
  textEffect: TextEffect
): LessonScreen => {
  const position = positionAfter(lines, place);
  return {
    motion: "instant",
    position,
    reveal: pickFirstReveal(
      Array.lastNonEmpty(position.said),
      motion,
      textEffect
    ),
    stage: "shown",
    step: "next",
    textEffect,
  };
};

/**
 * The lesson once the reader chooses `textEffect`. Turning the effect off
 * while a line types in shows the whole line at once, and turning it on
 * leaves the line on screen as it is, so the choice reaches the lines said
 * after it.
 */
export const chooseTextEffect = (
  screen: LessonScreen,
  textEffect: TextEffect
): LessonScreen => {
  if (textEffect === "none") {
    return { ...screen, reveal: "whole", textEffect };
  }
  return { ...screen, textEffect };
};

/** How a new line starts: coming in where it moves or fades, in place where it switches at once. */
const STAGE_OF_NEW_LINE = {
  fade: "entering",
  instant: "shown",
  move: "entering",
} satisfies Record<Motion, LineStage>;

const POSITION_AFTER_STEP = {
  next: sayNext,
  previous: sayPrevious,
} satisfies Record<LineStep, (position: LessonPosition) => LessonPosition>;

/**
 * Pick how the line a step brings in shows its text: a line said for the
 * first time comes in as its motion says, and one the reader goes back to has
 * been read already, so it comes in whole.
 */
const pickRevealAfterStep = (
  step: LineStep,
  motion: Motion,
  position: LessonPosition,
  textEffect: TextEffect
): Reveal => {
  if (step === "next") {
    return pickFirstReveal(
      Array.lastNonEmpty(position.said),
      motion,
      textEffect
    );
  }
  return "whole";
};

/** Take the screen's step, bringing the line it goes to in with `motion`. */
const takeStep = (screen: LessonScreen, motion: Motion): LessonScreen => {
  const position = POSITION_AFTER_STEP[screen.step](screen.position);
  return {
    ...screen,
    motion,
    position,
    reveal: pickRevealAfterStep(
      screen.step,
      motion,
      position,
      screen.textEffect
    ),
    stage: STAGE_OF_NEW_LINE[motion],
  };
};

/** What each step needs to move: a line left to say, or a line said before. */
const CAN_TAKE_STEP = {
  next: hasUnsaid,
  previous: hasSaidBefore,
} satisfies Record<LineStep, (position: LessonPosition) => boolean>;

/**
 * The lesson after the reader asks for `step`'s line with `motion`, by
 * 「次へ」 or 「前へ」.
 *
 * A line standing still that moves or fades goes away first, and the line
 * stepped to comes in once it has gone. One switching at once is replaced
 * straight away, and so is a line still coming in, so a reader moving quickly
 * is never held back. While the line goes away, a press the same way brings
 * in the line it was going to at once, so the reader never sees a line flash
 * back before it goes, and a press the other way calls the step off, bringing
 * the line back whole.
 *
 * A press of 「次へ」 while the line is typing in shows the whole line instead
 * of moving on. A line the reader goes back to comes back whole, typing or
 * not, since they have read it. With no line to step to the lesson stays as
 * it is.
 */
export const pressStep = (
  screen: LessonScreen,
  step: LineStep,
  motion: Motion
): LessonScreen => {
  if (screen.stage === "leaving") {
    if (screen.step === step) {
      return takeStep(screen, motion);
    }
    return {
      ...screen,
      motion,
      reveal: "whole",
      stage: STAGE_OF_NEW_LINE[motion],
      step,
    };
  }
  if (step === "next" && screen.reveal === "typing") {
    return { ...screen, reveal: "whole" };
  }
  if (!CAN_TAKE_STEP[step](screen.position)) {
    return screen;
  }
  if (screen.stage === "entering" || motion === "instant") {
    return takeStep({ ...screen, step }, motion);
  }
  return { ...screen, motion, stage: "leaving", step };
};

/**
 * The lesson once its line has finished moving: a line that came in stands
 * still, and after one that went away the line stepped to comes in with the
 * same motion.
 */
export const settleLine = (screen: LessonScreen): LessonScreen => {
  if (screen.stage === "entering") {
    return { ...screen, stage: "shown" };
  }
  if (screen.stage === "leaving") {
    return takeStep(screen, screen.motion);
  }
  return screen;
};

/**
 * The lesson once `piece` of its line has appeared. Once the last piece has,
 * the line has typed in and the whole of it is on screen.
 */
export const showPiece = (
  screen: LessonScreen,
  piece: TypedPiece
): LessonScreen => {
  if (piece.ends) {
    return { ...screen, reveal: "whole" };
  }
  return screen;
};

/**
 * Whether 「次へ」 does anything: it answers while a line goes away, shows
 * the whole line while the line types in, and moves on while a line is left
 * to say.
 */
export const canPressNext = (screen: LessonScreen): boolean =>
  screen.stage === "leaving" ||
  screen.reveal === "typing" ||
  hasUnsaid(screen.position);

/**
 * Whether 「前へ」 does anything: it answers while a line goes away, and goes
 * back while a line was said before the one on screen.
 */
export const canPressPrevious = (screen: LessonScreen): boolean =>
  screen.stage === "leaving" || hasSaidBefore(screen.position);

/**
 * How the reader reads a lesson: a line at a time on its card, as the guide
 * says it, or every line at once, scrolled through.
 */
export type ReadingMode = "slide" | "whole";

/** Where the line on screen stands among the lesson's lines, counted from 1. */
interface LinePlace {
  readonly at: number;
  readonly total: number;
}

/** Tell where the line on screen stands among the lesson's lines. */
export const placeOnScreen = (position: LessonPosition): LinePlace => ({
  at: position.said.length,
  total: position.said.length + position.unsaid.length,
});

/**
 * The line, counted from 1, the reader is on or heading to: where a line is
 * going away, the line its step brings next, and otherwise the line on
 * screen. A step reported this way keeps its place even where the reader
 * leaves before the line has gone.
 */
export const placeHeadingTo = (screen: LessonScreen): number => {
  if (screen.stage === "leaving") {
    return placeOnScreen(POSITION_AFTER_STEP[screen.step](screen.position)).at;
  }
  return placeOnScreen(screen.position).at;
};

/** A line of a lesson with its place among the lesson's lines, counted from 1. */
interface NumberedLine {
  readonly line: LessonLine;
  readonly place: number;
}

/** Number a lesson's lines by their places, counted from 1. */
export const numberLines = (lines: LessonLines): readonly NumberedLine[] =>
  lines.map((line, index) => ({ line, place: index + 1 }));

/**
 * A lesson of `lines` as the reader comes back to its card from reading it
 * whole or from a related item, on its `count`th line, keeping `textEffect` for the lines after it.
 * The reader has read that line, so it stands whole and still.
 */
export const resumeScreen = (
  lines: LessonLines,
  count: number,
  textEffect: TextEffect
): LessonScreen => ({
  motion: "instant",
  position: positionAfter(lines, count),
  reveal: "whole",
  stage: "shown",
  step: "next",
  textEffect,
});

/**
 * How the reader comes to a lesson: opening it, by a link to the line
 * `place`, counted from 1, or back from a related item they followed from it,
 * to the way they were reading it.
 */
export type LessonArrival =
  | { readonly kind: "linked"; readonly place: number }
  | { readonly kind: "opened" }
  | { readonly kind: "returned"; readonly mode: ReadingMode };

/** The way a lesson is read as the reader comes to it. */
export const modeOnArrival = (arrival: LessonArrival): ReadingMode => {
  if (arrival.kind === "returned") {
    return arrival.mode;
  }
  return "slide";
};

/** The line, counted from 1, a lesson opens on: the one a link names, or `kept`, where the reader left it. */
export const placeOnArrival = (
  arrival: LessonArrival,
  kept: number
): number => {
  if (arrival.kind === "linked") {
    return arrival.place;
  }
  return kept;
};

/**
 * A lesson as the reader comes to it on line `place`: opened as `openScreen`
 * says, with the motion `motionNow` tells, or, for a reader coming back, with
 * the line whole, since they have read it. A line a link names stands whole
 * too, so the server draws the slide the reader asked for, and asks for no
 * motion, which only a browser knows.
 */
export const screenOnArrival = (
  arrival: LessonArrival,
  lines: LessonLines,
  motionNow: () => Motion,
  place: number,
  textEffect: TextEffect
): LessonScreen => {
  if (arrival.kind === "opened") {
    return openScreen(lines, motionNow(), place, textEffect);
  }
  return resumeScreen(lines, place, textEffect);
};

/**
 * The first line, counted from 1, whose bottom lies below `scrollTop`, where
 * `lineBottoms` holds each line's bottom measured from the top of the first
 * line. Scrolled past every line, it is the last.
 */
const pickLineAtTop = (
  lineBottoms: readonly number[],
  scrollTop: number
): number => {
  const below = lineBottoms.findIndex((bottom) => bottom > scrollTop);
  if (below === -1) {
    return lineBottoms.length;
  }
  return below + 1;
};

/**
 * How a lesson read whole is scrolled as the reader leaves it, in pixels
 * measured from the top of its first line.
 */
interface WholeTextScroll {
  /** Which line, counted from 1, the text opened on. */
  readonly here: number;
  /** Where the top of the line the text opened on lies. */
  readonly hereTop: number;
  readonly lineBottoms: readonly number[];
  /** How far the text scrolls at most. */
  readonly maxScrollTop: number;
  readonly scrollTop: number;
}

/**
 * Whether two scroll positions count as one. A browser reports a scroll in
 * fractions of a pixel, so positions less than a pixel apart are one.
 */
const isSameScroll = (one: number, other: number): boolean =>
  Math.abs(one - other) < 1;

/**
 * Pick which line, counted from 1, the reader resumes on as they leave a
 * lesson read whole. Left where it opened, which falls short of a line near
 * the end because the text scrolls no further, they stay on the line they
 * came from. Scrolled to the end, they are on the last line, which can never
 * reach the top. Otherwise they are on the line at the top.
 */
export const pickLineToResume = (scroll: WholeTextScroll): number => {
  const openedAt = Math.min(scroll.hereTop, scroll.maxScrollTop);
  if (isSameScroll(scroll.scrollTop, openedAt)) {
    return scroll.here;
  }
  if (isSameScroll(scroll.scrollTop, scroll.maxScrollTop)) {
    return scroll.lineBottoms.length;
  }
  return pickLineAtTop(scroll.lineBottoms, scroll.scrollTop);
};

/** What a click on the line does: move to the next line, or nothing. */
type LineClick = "next" | "none";

/**
 * What a click on the line lands on: its text, a link in it, a control in it
 * such as a button, a field or anywhere in a material, or a box that scrolls
 * on its own, a diagram's or code's.
 */
export type LineClickTarget = "control" | "link" | "scroller" | "text";

/** Tell what the element a click on the line started from lands on. */
export const locateLineClick = (target: EventTarget): LineClickTarget => {
  if (!(target instanceof Element)) {
    return "text";
  }
  if (Predicate.isNotNullish(target.closest("a"))) {
    return "link";
  }
  if (
    Predicate.isNotNullish(
      target.closest(
        "button, input, select, textarea, label, summary, [data-lesson-interactive]"
      )
    )
  ) {
    return "control";
  }
  if (
    Predicate.isNotNullish(
      target.closest("[data-lesson-diagram], [data-lesson-code-source]")
    )
  ) {
    return "scroller";
  }
  return "text";
};

/**
 * Tell what a click on the line does. A click that ends a text selection, or
 * lands on a link or a control, is left to the selection, the link or the
 * control. One on a box that scrolls on its own, a diagram's or code's, is
 * left to the box, which the reader scrolls and touches to read, so only
 * 「次へ」 moves on from it. Any other click moves on as 「次へ」 does.
 */
export const classifyLineClick = (
  isSelectingText: boolean,
  target: LineClickTarget
): LineClick => {
  if (isSelectingText || target !== "text") {
    return "none";
  }
  return "next";
};

/**
 * The status an item takes when its lesson starts. An item not started yet
 * becomes in progress, and one already in progress or done keeps its status.
 */
export const statusOnLessonStart = (status: Status): Status => {
  if (status === "todo") {
    return "doing";
  }
  return status;
};

/**
 * How the page moves between a lesson and what it was opened from: as `motionFor` says
 * where the browser has view transitions, and at once where it has none.
 */
export const lessonMotionFor = (
  canTransition: boolean,
  reducesMotion: boolean,
  input: InputKind
): Motion => {
  if (canTransition) {
    return motionFor(reducesMotion, input);
  }
  return "instant";
};
