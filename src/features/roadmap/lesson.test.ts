import { describe, expect, it, vi } from "vite-plus/test";
import type { LessonDiagram, LessonLine } from "./graph.ts";
import type {
  LessonPosition,
  LessonScreen,
  LessonStage,
  LineClickTarget,
  LineStage,
  LineStep,
  Reveal,
} from "./lesson.ts";
import {
  SURFACE_OF_STAGE,
  canPressNext,
  canPressPrevious,
  chooseTextEffect,
  classifyLine,
  classifyLineClick,
  classifyLineOnScreen,
  hasSaidBefore,
  hasUnsaid,
  lessonMotionFor,
  numberLines,
  locateLineClick,
  openScreen,
  pickLineToResume,
  placeHeadingTo,
  placeOnArrival,
  placeOnScreen,
  positionAfter,
  pressStep,
  modeOnArrival,
  resumeScreen,
  screenOnArrival,
  sayNext,
  sayPrevious,
  settleLine,
  showPiece,
  statusOnLessonStart,
  splitIntoPieces,
} from "./lesson.ts";
import type { InputKind, Motion } from "./motion.ts";
import type { Status } from "./progress.ts";
import type { Surface } from "./shortcuts.ts";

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

const DIAGRAM: LessonDiagram = {
  description: "図の説明：a から b に進む。",
  kind: "mermaid",
  name: "a-to-b",
  narrowSource: "flowchart TB",
  source: "flowchart LR\n    a --> b",
};

describe(classifyLine, () => {
  it("should draw the diagram as it is written when the line is a diagram", () => {
    expect(classifyLine(DIAGRAM)).toStrictEqual(DIAGRAM);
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

describe(sayPrevious, () => {
  it("should take the line on screen back when a line was said before it", () => {
    expect(sayPrevious({ said: ["a", "b"], unsaid: ["c"] })).toStrictEqual({
      said: ["a"],
      unsaid: ["b", "c"],
    });
  });

  it("should keep the lesson as it is when the first line is on screen", () => {
    const position: LessonPosition = { said: ["a"], unsaid: ["b"] };

    expect(sayPrevious(position)).toBe(position);
  });
});

describe(hasSaidBefore, () => {
  it.each<readonly [boolean, LessonPosition]>([
    [true, { said: ["a", "b"], unsaid: [] }],
    [false, { said: ["a"], unsaid: ["b"] }],
  ])("should answer %s when the lines said are %j", (isSaid, position) => {
    expect(hasSaidBefore(position)).toBe(isSaid);
  });
});

describe(splitIntoPieces, () => {
  it("should type a character at a time, ending on the last, when the bubble is a paragraph", () => {
    expect(splitIntoPieces({ kind: "paragraph", text: "話す" })).toStrictEqual([
      { ends: false, order: 0, text: "話" },
      { ends: true, order: 1, text: "す" },
    ]);
  });

  it("should type a character at a time when the bubble is a sentence set apart or a quotation", () => {
    expect([
      splitIntoPieces({ kind: "statement", text: "急ぐ" }).length,
      splitIntoPieces({ kind: "quote", source: "誰か", text: "引く" }).length,
    ]).toStrictEqual([2, 2]);
  });

  it("should type nothing when the paragraph is empty", () => {
    expect(splitIntoPieces({ kind: "paragraph", text: "" })).toStrictEqual([]);
  });

  it("should keep an emoji and its modifiers in one piece when the paragraph holds one", () => {
    expect(
      splitIntoPieces({ kind: "paragraph", text: "a👍🏽" }).map(
        ({ text }) => text
      )
    ).toStrictEqual(["a", "👍🏽"]);
  });

  it("should type an item at a time, each after the characters before it, when the bubble is a list", () => {
    expect(
      splitIntoPieces({ items: ["一つ目", "二つ", "三"], kind: "list" })
    ).toStrictEqual([
      { ends: false, order: 0, text: "一つ目" },
      { ends: false, order: 3, text: "二つ" },
      { ends: true, order: 5, text: "三" },
    ]);
  });
});

const MIDDLE: LessonPosition = { said: ["a"], unsaid: ["b"] };
const AFTER: LessonPosition = { said: ["a", "b"], unsaid: [] };

/** A screen standing still on its line, shown whole, after a step to the next line. */
const screenOf = (fields: Partial<LessonScreen>): LessonScreen => ({
  motion: "instant",
  position: MIDDLE,
  reveal: "whole",
  stage: "shown",
  step: "next",
  textEffect: "typing",
  ...fields,
});

const pressStepNext = (screen: LessonScreen, motion: Motion) =>
  pressStep(screen, "next", motion);
const pressStepPrevious = (screen: LessonScreen, motion: Motion) =>
  pressStep(screen, "previous", motion);

describe(openScreen, () => {
  it.each<readonly [Motion, Reveal]>([
    ["move", "typing"],
    ["fade", "whole"],
    ["instant", "whole"],
  ])(
    "should show the first line in place, coming in %s, when the lesson opens with %s",
    (motion, reveal) => {
      expect(openScreen(["a", "b"], motion, 1, "typing")).toStrictEqual(
        screenOf({ reveal })
      );
    }
  );
});

describe("each kind of line coming in", () => {
  it.each<readonly [string, LessonLine, Reveal]>([
    [
      "whole",
      {
        kind: "comparison",
        sides: [
          { heading: "目的駆動", items: ["作りたいもの"] },
          { heading: "手段駆動", items: ["使いたい技術"] },
        ],
      },
      "whole",
    ],
    [
      "whole",
      {
        description: "1 を出す",
        kind: "code",
        language: "TypeScript",
        source: "log(1)",
      },
      "whole",
    ],
    ["typing", { kind: "example", text: "たとえば" }, "typing"],
    ["typing", { items: ["一", "二"], kind: "list" }, "typing"],
    ["typing", { kind: "quote", source: "誰か", text: "引く" }, "typing"],
    ["typing", { kind: "statement", text: "急がない" }, "typing"],
    [
      "whole",
      {
        description: "色を選んで比を見る。",
        kind: "interactive",
        name: "contrast",
      },
      "whole",
    ],
    [
      "whole",
      {
        answer: ["見た目と変更理由は違う。"],
        kind: "question",
        question: "共通化すべきか？",
      },
      "whole",
    ],
  ])(
    "should come in %s when the lesson opens moving on %o",
    (_, line, reveal) => {
      expect(openScreen([line, "b"], "move", 1, "typing").reveal).toBe(reveal);
    }
  );
});

describe(placeHeadingTo, () => {
  it.each<readonly [number, LineStage, LineStep]>([
    [2, "shown", "next"],
    [3, "leaving", "next"],
    [1, "leaving", "previous"],
    [2, "entering", "previous"],
  ])(
    "should give line %d when the line on screen, the second, is %s after a step %s",
    (place, stage, step) => {
      expect(
        placeHeadingTo(
          screenOf({
            position: { said: ["a", "b"], unsaid: ["c"] },
            stage,
            step,
          })
        )
      ).toBe(place);
    }
  );
});

describe("a lesson opening where the reader left it", () => {
  it("should open on the kept line with the lines before it said and the rest still to come when a place is kept", () => {
    expect(
      openScreen(["a", "b", "c", "d"], "instant", 3, "typing").position
    ).toStrictEqual({
      said: ["a", "b", "c"],
      unsaid: ["d"],
    });
  });

  it("should bring the kept line in as its own kind says, whole for a diagram, when the lesson opens on it moving", () => {
    expect(openScreen(["a", DIAGRAM], "move", 2, "typing").reveal).toBe(
      "whole"
    );
  });

  it("should open on the last line when the kept place lies past the end", () => {
    expect(
      openScreen(["a", "b"], "instant", 9, "typing").position.unsaid
    ).toStrictEqual([]);
  });
});

describe("a diagram coming in", () => {
  it("should show the first line whole when the lesson opens moving on a diagram, which has no text to type", () => {
    expect(openScreen([DIAGRAM, "b"], "move", 1, "typing").reveal).toBe(
      "whole"
    );
  });

  it("should bring the next line in whole when it is a diagram and switches in at once", () => {
    expect(
      pressStepNext(
        screenOf({ position: { said: ["a"], unsaid: [DIAGRAM] } }),
        "instant"
      )
    ).toStrictEqual(
      screenOf({ position: { said: ["a", DIAGRAM], unsaid: [] } })
    );
  });

  it("should bring the next line in whole when it is a diagram coming in moving", () => {
    expect(
      settleLine(
        screenOf({
          motion: "move",
          position: { said: ["a"], unsaid: [DIAGRAM] },
          stage: "leaving",
        })
      ).reveal
    ).toBe("whole");
  });

  it("should type the next line in after a diagram when it is text and comes in moving", () => {
    expect(
      settleLine(
        screenOf({
          motion: "move",
          position: { said: [DIAGRAM], unsaid: ["b"] },
          stage: "leaving",
        })
      ).reveal
    ).toBe("typing");
  });
});

describe("pressStep toward the next line", () => {
  it.each<readonly [Motion]>([["move"], ["fade"]])(
    "should send the line away first when the next one comes in with %s",
    (motion) => {
      expect(pressStepNext(screenOf({}), motion)).toStrictEqual(
        screenOf({ motion, stage: "leaving" })
      );
    }
  );

  it("should show the next line in place and whole when it switches at once", () => {
    expect(
      pressStepNext(screenOf({ motion: "move" }), "instant")
    ).toStrictEqual(screenOf({ position: AFTER, stage: "shown" }));
  });

  it.each<readonly [Motion, Reveal]>([
    ["move", "typing"],
    ["fade", "whole"],
  ])(
    "should bring the next line in at once, %s and %s, when asked again while a line comes in",
    (motion, reveal) => {
      expect(
        pressStepNext(screenOf({ motion: "move", stage: "entering" }), motion)
      ).toStrictEqual(
        screenOf({ motion, position: AFTER, reveal, stage: "entering" })
      );
    }
  );

  it("should bring in the next line at once when asked again while the line goes away to it", () => {
    expect(
      pressStepNext(screenOf({ motion: "move", stage: "leaving" }), "move")
    ).toStrictEqual(
      screenOf({
        motion: "move",
        position: AFTER,
        reveal: "typing",
        stage: "entering",
      })
    );
  });

  it.each<readonly [Motion, LineStage]>([
    ["move", "entering"],
    ["instant", "shown"],
  ])(
    "should call the step back off, with %s, when asked while the line goes away to the line before",
    (motion, stage) => {
      expect(
        pressStepNext(
          screenOf({
            motion: "move",
            position: AFTER,
            stage: "leaving",
            step: "previous",
          }),
          motion
        )
      ).toStrictEqual(screenOf({ motion, position: AFTER, stage }));
    }
  );

  it.each<readonly [LineStage, LessonPosition]>([
    ["shown", MIDDLE],
    ["entering", MIDDLE],
    ["shown", AFTER],
  ])(
    "should show the whole line instead of moving on when the line types in while %s at %j",
    (stage, position) => {
      expect(
        pressStepNext(screenOf({ position, reveal: "typing", stage }), "move")
      ).toStrictEqual(screenOf({ position, reveal: "whole", stage }));
    }
  );

  it("should keep the lesson as it is when the last line is said", () => {
    const screen = screenOf({ position: AFTER });

    expect(pressStepNext(screen, "move")).toBe(screen);
  });
});

describe("pressStep toward the line before", () => {
  it.each<readonly [Motion]>([["move"], ["fade"]])(
    "should send the line away first when the line before comes back with %s",
    (motion) => {
      expect(
        pressStepPrevious(screenOf({ position: AFTER }), motion)
      ).toStrictEqual(
        screenOf({
          motion,
          position: AFTER,
          stage: "leaving",
          step: "previous",
        })
      );
    }
  );

  it.each<readonly [LineStage, Motion, LineStage]>([
    ["shown", "instant", "shown"],
    ["entering", "move", "entering"],
  ])(
    "should bring the line before back whole at once when the line is %s and the motion is %s, even while it types in",
    (stage, motion, arrivedStage) => {
      expect(
        pressStepPrevious(
          screenOf({ position: AFTER, reveal: "typing", stage }),
          motion
        )
      ).toStrictEqual(
        screenOf({
          motion,
          position: MIDDLE,
          stage: arrivedStage,
          step: "previous",
        })
      );
    }
  );

  it("should bring in the line before at once when asked again while the line goes away to it", () => {
    expect(
      pressStepPrevious(
        screenOf({
          motion: "move",
          position: AFTER,
          stage: "leaving",
          step: "previous",
        }),
        "fade"
      )
    ).toStrictEqual(
      screenOf({
        motion: "fade",
        position: MIDDLE,
        stage: "entering",
        step: "previous",
      })
    );
  });

  it("should call the step to the next line off when asked while the line goes away to it", () => {
    expect(
      pressStepPrevious(screenOf({ motion: "move", stage: "leaving" }), "move")
    ).toStrictEqual(
      screenOf({ motion: "move", stage: "entering", step: "previous" })
    );
  });

  it("should keep the lesson as it is when the first line is on screen, even while it types in", () => {
    const screen = screenOf({ reveal: "typing" });

    expect(pressStepPrevious(screen, "move")).toBe(screen);
  });
});

describe(settleLine, () => {
  it("should stand the line still when it has come in", () => {
    expect(
      settleLine(screenOf({ motion: "move", stage: "entering" }))
    ).toStrictEqual(screenOf({ motion: "move", stage: "shown" }));
  });

  it.each<readonly [LineStep, Motion, LessonPosition, LessonPosition, Reveal]>([
    ["next", "move", MIDDLE, AFTER, "typing"],
    ["next", "fade", MIDDLE, AFTER, "whole"],
    ["previous", "move", AFTER, MIDDLE, "whole"],
  ])(
    "should bring the line a %s step goes to in with the same motion, %s, when the line has gone",
    (step, motion, position, arrived, reveal) => {
      expect(
        settleLine(screenOf({ motion, position, stage: "leaving", step }))
      ).toStrictEqual(
        screenOf({
          motion,
          position: arrived,
          reveal,
          stage: "entering",
          step,
        })
      );
    }
  );

  it("should keep the lesson as it is when the line stands still", () => {
    const screen = screenOf({ motion: "move" });

    expect(settleLine(screen)).toBe(screen);
  });
});

describe(showPiece, () => {
  it("should show the whole line when the last piece of the line has appeared", () => {
    expect(
      showPiece(screenOf({ reveal: "typing", stage: "entering" }), {
        ends: true,
        order: 1,
        text: "b",
      })
    ).toStrictEqual(screenOf({ reveal: "whole", stage: "entering" }));
  });

  it("should keep the line typing when a piece before the last has appeared", () => {
    const screen = screenOf({ reveal: "typing" });

    expect(showPiece(screen, { ends: false, order: 0, text: "a" })).toBe(
      screen
    );
  });
});

describe(canPressNext, () => {
  it.each<readonly [boolean, LineStage, Reveal, LessonPosition]>([
    [true, "leaving", "whole", AFTER],
    [true, "shown", "typing", AFTER],
    [true, "shown", "whole", MIDDLE],
    [false, "shown", "whole", AFTER],
  ])(
    "should answer %s when the line is %s and %s at %j",
    (canPress, stage, reveal, position) => {
      expect(canPressNext(screenOf({ position, reveal, stage }))).toBe(
        canPress
      );
    }
  );
});

describe(canPressPrevious, () => {
  it.each<readonly [boolean, LineStage, LessonPosition]>([
    [true, "leaving", MIDDLE],
    [true, "shown", AFTER],
    [false, "shown", MIDDLE],
  ])(
    "should answer %s when the line is %s at %j",
    (canPress, stage, position) => {
      expect(canPressPrevious(screenOf({ position, stage }))).toBe(canPress);
    }
  );
});

describe(classifyLineClick, () => {
  it.each<readonly [string, boolean, LineClickTarget]>([
    ["next", false, "text"],
    ["none", true, "text"],
    ["none", false, "link"],
    ["none", false, "scroller"],
    ["none", false, "control"],
  ])(
    "should %s when text is being selected is %s and the click lands on %s",
    (click, isSelectingText, target) => {
      expect(classifyLineClick(isSelectingText, target)).toBe(click);
    }
  );
});

/** A line holding a paragraph with a link in it, a button, a disclosure, a diagram's drawing, and code. */
const lineWithLinkAndDiagram = () => {
  const line = document.createElement("div");
  line.innerHTML =
    '<p>段落<a href="#x"><span>リンク</span></a></p><button type="button"><span>コピー</span></button><details><summary><span>考えを見る</span></summary></details><figure data-lesson-interactive=""><p>コントラスト比</p></figure><div data-lesson-diagram=""><svg><g><text>図</text></g></svg></div><pre data-lesson-code-source=""><code>log(1)</code></pre>';
  return line;
};

describe(locateLineClick, () => {
  it.each<readonly [LineClickTarget, string]>([
    ["text", "p"],
    ["link", "a span"],
    ["control", "button span"],
    ["control", "summary span"],
    ["control", "[data-lesson-interactive] p"],
    ["scroller", "[data-lesson-diagram] text"],
    ["scroller", "[data-lesson-code-source] code"],
  ])("should land on %s when the click starts on %s", (target, selector) => {
    const line = lineWithLinkAndDiagram();

    expect(locateLineClick(line.querySelector(selector) ?? line)).toBe(target);
  });

  it("should land on the text when the click starts on something that is not an element", () => {
    expect(locateLineClick(new EventTarget())).toBe("text");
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
    ["asked", "map"],
    ["closed", "map"],
    ["open", "lesson"],
  ])("should pick the surface when the stage is %s", (stage, surface) => {
    expect(SURFACE_OF_STAGE[stage]).toBe(surface);
  });
});

describe(placeOnScreen, () => {
  it("should count the line on screen from 1 out of every line when the lesson is part way", () => {
    expect(placeOnScreen({ said: ["a", "b"], unsaid: ["c"] })).toStrictEqual({
      at: 2,
      total: 3,
    });
  });
});

describe(positionAfter, () => {
  it.each<readonly [number, LessonPosition]>([
    [2, { said: ["a", "b"], unsaid: ["c"] }],
    [0, { said: ["a"], unsaid: ["b", "c"] }],
    [5, { said: ["a", "b", "c"], unsaid: [] }],
  ])(
    "should say the lines up to the one asked for, but at least the first and at most all, when %s lines are asked for",
    (count, position) => {
      expect(positionAfter(["a", "b", "c"], count)).toStrictEqual(position);
    }
  );
});

describe(resumeScreen, () => {
  it("should stand the line the reader was on whole and still when they come back from reading the lesson whole", () => {
    expect(resumeScreen(["a", "b", "c"], 2, "none")).toStrictEqual({
      motion: "instant",
      position: { said: ["a", "b"], unsaid: ["c"] },
      reveal: "whole",
      stage: "shown",
      step: "next",
      textEffect: "none",
    } satisfies LessonScreen);
  });
});

describe(modeOnArrival, () => {
  it("should read the lesson a line at a time when it is opened, and as it was read when the reader comes back", () => {
    expect([
      modeOnArrival({ kind: "opened" }),
      modeOnArrival({ kind: "returned", mode: "whole" }),
    ]).toStrictEqual(["slide", "whole"]);
  });
});

describe(screenOnArrival, () => {
  it("should type in the line when the lesson is opened, and stand it whole when the reader comes back", () => {
    const lines = ["a", "b", "c"] as const;

    expect([
      screenOnArrival({ kind: "opened" }, lines, () => "move", 2, "typing"),
      screenOnArrival(
        { kind: "returned", mode: "slide" },
        lines,
        () => "move",
        2,
        "typing"
      ),
    ]).toStrictEqual([
      openScreen(lines, "move", 2, "typing"),
      resumeScreen(lines, 2, "typing"),
    ]);
  });

  it("should stand the line whole without asking for a motion when a link opened the lesson", () => {
    const lines = ["a", "b", "c"] as const;
    const motionNow = vi.fn<() => Motion>();

    const screen = screenOnArrival(
      { kind: "linked", place: 2 },
      lines,
      motionNow,
      2,
      "none"
    );

    expect({ asked: motionNow.mock.calls, screen }).toStrictEqual({
      asked: [],
      screen: resumeScreen(lines, 2, "none"),
    });
  });
});

describe(placeOnArrival, () => {
  it("should open the line a link names, and otherwise the line the reader left, when the lesson opens", () => {
    expect([
      placeOnArrival({ kind: "linked", place: 3 }, 5),
      placeOnArrival({ kind: "opened" }, 5),
    ]).toStrictEqual([3, 5]);
  });
});

describe("the text effect turned off", () => {
  it.each<readonly [Motion]>([["move"], ["fade"], ["instant"]])(
    "should show the first line whole when the lesson opens with %s and the effect off",
    (motion) => {
      expect(openScreen(["a", "b"], motion, 1, "none")).toStrictEqual(
        screenOf({ textEffect: "none" })
      );
    }
  );

  it("should bring the next line in whole, still moving, when the effect is off", () => {
    expect(
      settleLine(
        screenOf({ motion: "move", stage: "leaving", textEffect: "none" })
      )
    ).toStrictEqual(
      screenOf({
        motion: "move",
        position: AFTER,
        stage: "entering",
        textEffect: "none",
      })
    );
  });

  it("should bring the next line in typing when the reader turned the effect back on", () => {
    const screen = chooseTextEffect(screenOf({ textEffect: "none" }), "typing");

    expect(settleLine(pressStepNext(screen, "move")).reveal).toBe("typing");
  });
});

describe(chooseTextEffect, () => {
  it("should show the whole line at once when the reader turns the effect off while it types in", () => {
    expect(
      chooseTextEffect(screenOf({ reveal: "typing" }), "none")
    ).toStrictEqual(screenOf({ reveal: "whole", textEffect: "none" }));
  });

  it("should leave a line typing in as it is when the reader turns the effect on", () => {
    expect(
      chooseTextEffect(
        screenOf({ reveal: "typing", textEffect: "none" }),
        "typing"
      )
    ).toStrictEqual(screenOf({ reveal: "typing" }));
  });
});

describe(pickLineToResume, () => {
  const LINE_BOTTOMS = [100, 220, 340, 460];

  it.each<readonly [string, number, number, number, number]>([
    ["left where it opened on a line part way", 2, 120, 120, 2],
    [
      "left where it opened on a line the text cannot scroll to",
      3,
      240,
      200,
      3,
    ],
    ["left within a pixel of where it opened", 3, 240, 199.5, 3],
    ["moved a whole pixel from where it opened", 3, 240, 199, 2],
    ["scrolled to the end", 1, 0, 200, 4],
    ["scrolled to a line's top", 1, 0, 120, 2],
    ["scrolled to a line's bottom", 1, 0, 100, 2],
    ["scrolled into a line", 1, 0, 150, 2],
    ["scrolled back to the top", 3, 240, 0, 1],
  ])(
    "should resume on the right line when the text is %s",
    (_situation, here, hereTop, scrollTop, count) => {
      expect(
        pickLineToResume({
          here,
          hereTop,
          lineBottoms: LINE_BOTTOMS,
          maxScrollTop: 200,
          scrollTop,
        })
      ).toBe(count);
    }
  );

  it("should resume on the last line when the text is scrolled past every line's bottom", () => {
    expect(
      pickLineToResume({
        here: 1,
        hereTop: 0,
        lineBottoms: [100, 220],
        maxScrollTop: 400,
        scrollTop: 300,
      })
    ).toBe(2);
  });
});

describe(numberLines, () => {
  it("should number each line by its place from 1 when the lesson is listed whole", () => {
    expect(numberLines(["a", "b"])).toStrictEqual([
      { line: "a", place: 1 },
      { line: "b", place: 2 },
    ]);
  });
});
