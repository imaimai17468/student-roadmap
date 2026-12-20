import { describe, expect, it } from "vite-plus/test";
import type {
  LessonPosition,
  LessonScreen,
  LessonStage,
  LineStage,
} from "./lesson.ts";
import {
  SURFACE_OF_STAGE,
  classifyLine,
  classifyLineOnScreen,
  hasUnsaid,
  lessonMotionFor,
  openScreen,
  pressNext,
  sayNext,
  settleLine,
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

describe(classifyLine, () => {
  it("should draw one paragraph of the text when the line is written as text", () => {
    expect(classifyLine("a")).toStrictEqual({ kind: "paragraph", text: "a" });
  });

  it("should draw the list with its items in order when the line is written as a list", () => {
    expect(classifyLine({ items: ["a", "b"], kind: "list" })).toStrictEqual({
      items: ["a", "b"],
      kind: "list",
    });
  });
});

describe(classifyLineOnScreen, () => {
  it("should draw the line said last when lines have been said", () => {
    expect(
      classifyLineOnScreen({
        said: ["a", { items: ["b", "c"], kind: "list" }],
        unsaid: ["d"],
      })
    ).toStrictEqual({ items: ["b", "c"], kind: "list" });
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

const MIDDLE: LessonPosition = { said: ["a"], unsaid: ["b"] };
const AFTER: LessonPosition = { said: ["a", "b"], unsaid: [] };

describe(openScreen, () => {
  it("should show the first line in place when the lesson opens", () => {
    expect(openScreen(["a", "b"])).toStrictEqual({
      motion: "instant",
      position: MIDDLE,
      stage: "shown",
    });
  });
});

describe(pressNext, () => {
  it.each<readonly [Motion]>([["move"], ["fade"]])(
    "should send the line away first when the next one comes in with %s",
    (motion) => {
      expect(
        pressNext(
          { motion: "instant", position: MIDDLE, stage: "shown" },
          motion
        )
      ).toStrictEqual({ motion, position: MIDDLE, stage: "leaving" });
    }
  );

  it("should show the next line in place when it switches at once", () => {
    expect(
      pressNext({ motion: "move", position: MIDDLE, stage: "shown" }, "instant")
    ).toStrictEqual({ motion: "instant", position: AFTER, stage: "shown" });
  });

  it.each<readonly [LineStage, Motion]>([
    ["leaving", "move"],
    ["entering", "fade"],
  ])(
    "should bring the next line in at once when asked again while a line is %s, with %s",
    (stage, motion) => {
      expect(
        pressNext({ motion: "move", position: MIDDLE, stage }, motion)
      ).toStrictEqual({ motion, position: AFTER, stage: "entering" });
    }
  );

  it("should keep the lesson as it is when the last line is said", () => {
    const screen: LessonScreen = {
      motion: "instant",
      position: AFTER,
      stage: "shown",
    };
    expect(pressNext(screen, "move")).toBe(screen);
  });
});

describe(settleLine, () => {
  it("should stand the line still when it has come in", () => {
    expect(
      settleLine({ motion: "move", position: AFTER, stage: "entering" })
    ).toStrictEqual({ motion: "move", position: AFTER, stage: "shown" });
  });

  it("should bring the next line in with the same motion when the line has gone", () => {
    expect(
      settleLine({ motion: "fade", position: MIDDLE, stage: "leaving" })
    ).toStrictEqual({ motion: "fade", position: AFTER, stage: "entering" });
  });

  it("should keep the lesson as it is when the line stands still", () => {
    const screen: LessonScreen = {
      motion: "move",
      position: MIDDLE,
      stage: "shown",
    };
    expect(settleLine(screen)).toBe(screen);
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
    ["open", "lesson"],
  ])("should pick the surface when the stage is %s", (stage, surface) => {
    expect(SURFACE_OF_STAGE[stage]).toBe(surface);
  });
});
