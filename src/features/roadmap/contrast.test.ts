import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { ContrastCriterion, ContrastVerdict } from "./contrast.ts";
import {
  contrastOfHex,
  contrastRatio,
  formatRatio,
  judgeCriterion,
  parseHexColor,
  relativeLuminance,
} from "./contrast.ts";

const BLACK = { blue: 0, green: 0, red: 0 };
const WHITE = { blue: 255, green: 255, red: 255 };

describe(parseHexColor, () => {
  it("should read each channel of a #rrggbb colour in either case when the value is one", () => {
    expect(parseHexColor("#FF8000")).toStrictEqual(
      Option.some({ blue: 0, green: 128, red: 255 })
    );
  });

  it.each(["ff8000", "#ff800", "#ff80001", "x#ff8000", "#gg8000", "red"])(
    "should read nothing when the value is %s",
    (value) => {
      expect(parseHexColor(value)).toStrictEqual(Option.none());
    }
  );
});

describe(relativeLuminance, () => {
  it.each([
    [0, BLACK],
    [1, WHITE],
    // 10 / 255 sits under the 0.04045 knee, so it is divided by 12.92.
    [0.003035269835488375, { blue: 10, green: 10, red: 10 }],
    // 11 / 255 sits just over it, so it takes the 2.4 power curve.
    [0.0033465357638991604, { blue: 11, green: 11, red: 11 }],
    // 128 / 255 sits above it, so it takes the 2.4 power curve.
    [0.21586050011389923, { blue: 128, green: 128, red: 128 }],
    [0.2126, { blue: 0, green: 0, red: 255 }],
    [0.7152, { blue: 0, green: 255, red: 0 }],
    [0.0722, { blue: 255, green: 0, red: 0 }],
  ])("should give %d when the colour is %o", (luminance, color) => {
    expect(relativeLuminance(color)).toBeCloseTo(luminance, 10);
  });
});

describe(contrastRatio, () => {
  it("should give 21 for black on white, the same whichever is the text, when the colours are the two ends", () => {
    expect([
      contrastRatio(BLACK, WHITE),
      contrastRatio(WHITE, BLACK),
    ]).toStrictEqual([21, 21]);
  });

  it("should give 1 when the colours are the same", () => {
    expect(contrastRatio(WHITE, WHITE)).toBe(1);
  });
});

describe(judgeCriterion, () => {
  it.each<readonly [ContrastVerdict, number, ContrastCriterion]>([
    ["meets", 4.5, "normal-aa"],
    ["fails", 4.49, "normal-aa"],
    ["meets", 3, "large-aa"],
    ["fails", 2.99, "large-aa"],
    ["meets", 7, "normal-aaa"],
    ["fails", 6.99, "normal-aaa"],
  ])(
    "should say the pair %s when the ratio is %d and the criterion is %s",
    (verdict, ratio, criterion) => {
      expect(judgeCriterion(ratio, criterion)).toBe(verdict);
    }
  );
});

describe(formatRatio, () => {
  it("should cut the ratio to two decimal places rather than round it when the ratio is given", () => {
    expect([
      formatRatio(4.5),
      formatRatio(21),
      formatRatio(4.47893),
      formatRatio(4.499411115573016),
    ]).toStrictEqual(["4.50", "21.00", "4.47", "4.49"]);
  });
});

describe(contrastOfHex, () => {
  it("should give the ratio of two #rrggbb colours when a colour input gives them", () => {
    expect(contrastOfHex("#000000", "#ffffff")).toBe(21);
  });

  it("should count a value in another form as white when one is not #rrggbb", () => {
    expect([
      contrastOfHex("#000000", "white"),
      contrastOfHex("white", "#000000"),
    ]).toStrictEqual([21, 21]);
  });
});
