import type { LessonScreen } from "./lesson.ts";
import { canPressNext, statusOnLessonStart } from "./lesson.ts";
import type { Lock } from "./lock.ts";
import type { Status } from "./progress.ts";

/**
 * How a lesson is read: `recorded` counts in the reader's progress, and
 * `preview` reads a lesson whose earlier items are not done yet and leaves
 * the progress as it is.
 */
export type LessonAccess = "preview" | "recorded";

const ACCESS_OF_LOCK = {
  locked: "preview",
  open: "recorded",
} satisfies Record<Lock["kind"], LessonAccess>;

/** How a lesson held back by `lock` is read, wherever on the page it is opened from. */
export const lessonAccessOf = (lock: Lock): LessonAccess =>
  ACCESS_OF_LOCK[lock.kind];

/**
 * How a lesson left while read as `left` is read on going back to it. A
 * preview stays one, and a lesson that counted no longer does where `lock`
 * has come to hold it back.
 */
export const lessonAccessOnReturn = (
  lock: Lock,
  left: LessonAccess
): LessonAccess => {
  if (left === "preview") {
    return left;
  }
  return lessonAccessOf(lock);
};

/** What opening a lesson does: a preview has no status to save. */
type LessonOpening =
  | { readonly access: "preview" }
  | { readonly access: "recorded"; readonly status: Status };

/** What opening a lesson at `status`, held back by `lock`, does. */
export const lessonOpeningOf = (lock: Lock, status: Status): LessonOpening => {
  const access = lessonAccessOf(lock);
  if (access === "preview") {
    return { access };
  }
  return { access, status: statusOnLessonStart(status) };
};

/** What ends a lesson read each way: a preview is only ever closed. */
export type LessonEnding =
  | { readonly access: "preview"; readonly onClose: () => void }
  | { readonly access: "recorded"; readonly onComplete: () => void };

/**
 * What the control after a line does: moves through the lines, closes a
 * preview once its last line has come in, so a quick second press does not
 * close it on a line not read yet, or rests on the last line of a recorded lesson,
 * which 「完了」 ends.
 */
export type NextPress =
  | { readonly kind: "step" }
  | { readonly kind: "close"; readonly onClose: () => void }
  | { readonly kind: "rest" };

export const nextPressOf = (
  screen: LessonScreen,
  ending: LessonEnding
): NextPress => {
  if (canPressNext(screen)) {
    return { kind: "step" };
  }
  if (ending.access === "preview") {
    if (screen.stage === "entering") {
      return { kind: "step" };
    }
    return { kind: "close", onClose: ending.onClose };
  }
  return { kind: "rest" };
};
