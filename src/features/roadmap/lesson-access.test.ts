import { describe, expect, it } from "vite-plus/test";
import type { LessonAccess, LessonEnding } from "./lesson-access.ts";
import {
  lessonAccessOf,
  lessonAccessOnReturn,
  lessonOpeningOf,
  nextPressOf,
} from "./lesson-access.ts";
import type { LessonScreen } from "./lesson.ts";
import { openScreen } from "./lesson.ts";
import type { Lock } from "./lock.ts";
import type { Status } from "./progress.ts";

const LOCKED: Lock = { blockers: ["start"], kind: "locked", needs: "every" };
const OPEN: Lock = { kind: "open" };

const onClose = () => {};

const screenOn = (place: number): LessonScreen =>
  openScreen(["一つ目", "二つ目"], "instant", place, "none");

describe(lessonAccessOf, () => {
  it.each<readonly [LessonAccess, Lock]>([
    ["preview", LOCKED],
    ["recorded", OPEN],
  ])(
    "should read the lesson as a %s one when its lock is %j",
    (access, lock) => {
      expect(lessonAccessOf(lock)).toBe(access);
    }
  );
});

describe(lessonAccessOnReturn, () => {
  it.each<readonly [LessonAccess, LessonAccess, Lock]>([
    ["preview", "preview", OPEN],
    ["preview", "preview", LOCKED],
    ["recorded", "recorded", OPEN],
    ["preview", "recorded", LOCKED],
  ])(
    "should read the lesson as a %s one when it was left as a %s one and its lock is now %j",
    (access, left, lock) => {
      expect(lessonAccessOnReturn(lock, left)).toBe(access);
    }
  );
});

describe(lessonOpeningOf, () => {
  it("should name no status to save when the lesson is still locked", () => {
    expect(lessonOpeningOf(LOCKED, "todo")).toStrictEqual({
      access: "preview",
    });
  });

  it.each<readonly [Status, Status]>([
    ["todo", "doing"],
    ["done", "done"],
  ])(
    "should start an unlocked lesson at %s as %s when it opens",
    (status, saved) => {
      expect(lessonOpeningOf(OPEN, status)).toStrictEqual({
        access: "recorded",
        status: saved,
      });
    }
  );
});

describe(nextPressOf, () => {
  const preview: LessonEnding = { access: "preview", onClose };
  const recorded: LessonEnding = { access: "recorded", onComplete: () => {} };

  it.each([preview, recorded])(
    "should step to the next line when one is left and the lesson is $access",
    (ending) => {
      expect(nextPressOf(screenOn(1), ending)).toStrictEqual({ kind: "step" });
    }
  );

  it("should show the rest of the last line before closing when a preview's last line is still typing in", () => {
    const typing = openScreen(["一つ目"], "move", 1, "typing");

    expect(nextPressOf(typing, preview)).toStrictEqual({ kind: "step" });
  });

  it("should not close yet when a preview's last line is still coming in", () => {
    expect(
      nextPressOf({ ...screenOn(2), stage: "entering" }, preview)
    ).toStrictEqual({ kind: "step" });
  });

  it("should close when a preview's last line is on screen", () => {
    expect(nextPressOf(screenOn(2), preview)).toStrictEqual({
      kind: "close",
      onClose,
    });
  });

  it("should rest when the last line of a lesson that counts is on screen", () => {
    expect(nextPressOf(screenOn(2), recorded)).toStrictEqual({ kind: "rest" });
  });
});
