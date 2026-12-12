import { describe, expect, it } from "vite-plus/test";
import type { LessonStage } from "./lesson.ts";
import {
  SURFACE_OF_STAGE,
  hasUnsaid,
  lessonMotionFor,
  sayNext,
  startPosition,
  statusOnLessonStart,
} from "./lesson.ts";
import type { InputKind, Motion } from "./motion.ts";
import type { Status } from "./progress.ts";
import type { Surface } from "./shortcuts.ts";

describe(startPosition, () => {
  it("should say only the first line when the lesson opens", () => {
    expect(startPosition(["a", "b", "c"])).toStrictEqual({
      said: ["a"],
      unsaid: ["b", "c"],
    });
  });
});

describe(sayNext, () => {
  it("should say the following line when a line is left", () => {
    expect(sayNext({ said: ["a"], unsaid: ["b", "c"] })).toStrictEqual({
      said: ["a", "b"],
      unsaid: ["c"],
    });
  });

  it("should keep the lesson as it is when the last line is said", () => {
    expect(sayNext({ said: ["a", "b"], unsaid: [] })).toStrictEqual({
      said: ["a", "b"],
      unsaid: [],
    });
  });
});

describe(hasUnsaid, () => {
  it.each<readonly [boolean, readonly string[]]>([
    [true, ["c"]],
    [false, []],
  ])("should answer %s when the lines left are %j", (isLeft, unsaid) => {
    expect(hasUnsaid({ said: ["a"], unsaid })).toBe(isLeft);
  });
});

describe(statusOnLessonStart, () => {
  it.each<readonly [Status, Status]>([
    ["todo", "doing"],
    ["doing", "doing"],
    ["done", "done"],
  ])("should turn %s into %s when the lesson starts", (status, next) => {
    expect(statusOnLessonStart(status)).toBe(next);
  });
});

describe(lessonMotionFor, () => {
  it.each<readonly [Motion, boolean, boolean, InputKind]>([
    ["move", true, false, "pointer"],
    ["instant", true, false, "keyboard"],
    ["fade", true, true, "pointer"],
    ["instant", false, false, "pointer"],
    ["instant", false, true, "pointer"],
  ])(
    "should %s when view transitions are %s, reduced motion is %s and the input is %s",
    (motion, canTransition, reducesMotion, input) => {
      expect(lessonMotionFor(canTransition, reducesMotion, input)).toBe(motion);
    }
  );
});

describe("the surface of each lesson stage", () => {
  it.each<readonly [LessonStage, Surface]>([
    ["closed", "map"],
    ["panel-title", "lesson"],
    ["open", "lesson"],
  ])("should pick the surface when the stage is %s", (stage, surface) => {
    expect(SURFACE_OF_STAGE[stage]).toBe(surface);
  });
});
