import { Array } from "effect";
import type { Status } from "./progress.ts";
import type { Surface } from "./shortcuts.ts";

/**
 * Where a lesson stands on the page: not shown, the panel cut down to its
 * title while it grows into the lesson or shrinks back, or open.
 */
export type LessonStage = "closed" | "panel-title" | "open";

/** The surface keys act on in each stage, so Escape leaves a lesson that is still opening. */
export const SURFACE_OF_STAGE = {
  closed: "map",
  open: "lesson",
  "panel-title": "lesson",
} satisfies Record<LessonStage, Surface>;

/** How far a lesson has got: the lines said so far, and the ones still to come. */
export interface LessonPosition {
  readonly said: readonly string[];
  readonly unsaid: readonly string[];
}

/** A lesson of `lines` as it opens, with its first line said. */
export const startPosition = (lines: readonly string[]): LessonPosition => ({
  said: lines.slice(0, 1),
  unsaid: lines.slice(1),
});

/** The lesson after its next line is said. After the last line it stays as it is. */
export const sayNext = (position: LessonPosition): LessonPosition => ({
  said: [...position.said, ...position.unsaid.slice(0, 1)],
  unsaid: position.unsaid.slice(1),
});

/** Whether a line is left to say. */
export const hasUnsaid = (position: LessonPosition): boolean =>
  Array.isReadonlyArrayNonEmpty(position.unsaid);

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

/** How the page moves between the panel and the lesson. */
export type LessonMotion = "animate" | "instant";

/** What the reader last used: a key, or a pointer such as a mouse or a finger. */
export type InputKind = "keyboard" | "pointer";

/**
 * The lesson animates only when a pointer started the move, the browser has
 * view transitions, and the reader has not asked for reduced motion. A move
 * started from the keyboard switches at once, as do the others.
 */
export const lessonMotionFor = (
  canTransition: boolean,
  reducesMotion: boolean,
  input: InputKind
): LessonMotion => {
  if (canTransition && !reducesMotion && input === "pointer") {
    return "animate";
  }
  return "instant";
};
