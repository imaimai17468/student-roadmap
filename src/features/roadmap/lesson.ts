import { Array, Predicate } from "effect";
import type { LessonLine, LessonLines, LessonList } from "./graph.ts";
import type { InputKind, Motion } from "./motion.ts";
import { motionFor } from "./motion.ts";
import type { Status } from "./progress.ts";
import type { Surface } from "./shortcuts.ts";

/** Where a lesson stands on the page: not shown, or open over the whole screen. */
export type LessonStage = "closed" | "open";

/** The surface keys act on in each stage. */
export const SURFACE_OF_STAGE = {
  closed: "map",
  open: "lesson",
} satisfies Record<LessonStage, Surface>;

/** How far a lesson has got: the lines said so far, and the ones still to come. */
export interface LessonPosition {
  readonly said: Array.NonEmptyReadonlyArray<LessonLine>;
  readonly unsaid: readonly LessonLine[];
}

/** A lesson of `lines` as it opens, with its first line said. */
export const startPosition = (lines: LessonLines): LessonPosition => ({
  said: [Array.headNonEmpty(lines)],
  unsaid: lines.slice(1),
});

/** The lesson after its next line is said. After the last line it stays as it is. */
export const sayNext = (position: LessonPosition): LessonPosition => ({
  said: Array.appendAll(position.said, position.unsaid.slice(0, 1)),
  unsaid: position.unsaid.slice(1),
});

/** Whether a line is left to say. */
export const hasUnsaid = (position: LessonPosition): boolean =>
  Array.isReadonlyArrayNonEmpty(position.unsaid);

/** A bubble as it is drawn: one paragraph of text, or a list of items. */
export type BubbleContent =
  | { readonly kind: "paragraph"; readonly text: string }
  | LessonList;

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
 * What the line on screen is doing: coming in, standing still, or going away
 * before the next one comes in.
 */
export type LineStage = "entering" | "shown" | "leaving";

/**
 * A lesson as the reader sees it: how far it has got, what its line is doing,
 * and the motion the line came in with and leaves with.
 */
export interface LessonScreen {
  readonly motion: Motion;
  readonly position: LessonPosition;
  readonly stage: LineStage;
}

/** A lesson of `lines` as it opens. Its first line is already in place. */
export const openScreen = (lines: LessonLines): LessonScreen => ({
  motion: "instant",
  position: startPosition(lines),
  stage: "shown",
});

/** How a new line starts: coming in where it moves or fades, in place where it switches at once. */
const STAGE_OF_NEW_LINE = {
  fade: "entering",
  instant: "shown",
  move: "entering",
} satisfies Record<Motion, LineStage>;

const withNextLine = (screen: LessonScreen, motion: Motion): LessonScreen => ({
  motion,
  position: sayNext(screen.position),
  stage: STAGE_OF_NEW_LINE[motion],
});

/**
 * The lesson after the reader asks for the next line with `motion`. A line
 * standing still that moves or fades goes away first, and the next one comes
 * in once it has gone. One switching at once is replaced straight away, and
 * so is a line still coming in or going away, so a reader moving quickly is
 * never held back and never sees a line flash back before it goes. After the
 * last line the lesson stays as it is.
 */
export const pressNext = (
  screen: LessonScreen,
  motion: Motion
): LessonScreen => {
  if (!hasUnsaid(screen.position)) {
    return screen;
  }
  if (screen.stage !== "shown" || motion === "instant") {
    return withNextLine(screen, motion);
  }
  return { ...screen, motion, stage: "leaving" };
};

/**
 * The lesson once its line has finished moving: a line that came in stands
 * still, and after one that went away the next comes in with the same motion.
 */
export const settleLine = (screen: LessonScreen): LessonScreen => {
  if (screen.stage === "entering") {
    return { ...screen, stage: "shown" };
  }
  if (screen.stage === "leaving") {
    return withNextLine(screen, screen.motion);
  }
  return screen;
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
 * How the page moves between the panel and the lesson: as `motionFor` says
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
