import { describe, expect, it } from "vite-plus/test";
import type { TextSetting } from "./shared-card.tuning.ts";
import { emsOf, fittedStyle, linesOf, linesOfEach } from "./text-fit.ts";

describe(emsOf, () => {
  it("should count a Japanese character as one em and a Latin one as less when text mixes them", () => {
    expect([emsOf("あいう"), emsOf("ab"), emsOf("あa")]).toStrictEqual([
      3, 1.2, 1.6,
    ]);
  });
});

describe(linesOf, () => {
  it.each([
    ["", 1],
    ["あ".repeat(10), 1],
    ["あ".repeat(11), 2],
    ["あ".repeat(21), 3],
  ])(
    "should leave room at a line's end when it counts the lines of %j",
    (text, lines) => {
      expect(linesOf(text, 11.5)).toBe(lines);
    }
  );

  it("should put one character on a line when a line holds less than one", () => {
    expect(linesOf("あいう", 0.5)).toBe(3);
  });
});

describe(linesOfEach, () => {
  it("should start each text on a line of its own when it counts several", () => {
    expect(linesOfEach(["あ", "あ".repeat(11)], 11.5)).toBe(3);
  });
});

const SETTING: TextSetting = {
  room: { height: 60, width: 100 },
  steps: [
    { leading: 1.5, size: 20 },
    { leading: 1.2, size: 10 },
  ],
};

describe(fittedStyle, () => {
  it.each([
    [
      "fill the room at the largest size",
      2,
      "font-size: 20px; line-height: 1.5",
    ],
    ["fit at a smaller size alone", 3, "font-size: 10px; line-height: 1.2"],
    ["fit at no size", 99, "font-size: 10px; line-height: 1.2"],
  ])(
    "should pick the largest size that fits when the lines %s",
    (_label, lines, style) => {
      expect(fittedStyle(SETTING, () => lines)).toBe(style);
    }
  );

  it("should count the lines by the ems a line holds at each size when it tries them", () => {
    const tried: number[] = [];
    fittedStyle(SETTING, (ems) => {
      tried.push(ems);
      return 99;
    });

    expect(tried).toStrictEqual([5, 10]);
  });
});
