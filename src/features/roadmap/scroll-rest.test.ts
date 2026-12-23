import { describe, expect, it } from "vite-plus/test";
import { edgeFadesOf, scrollStepOf } from "./scroll-rest.ts";
import { SCROLL_REST } from "./scroll-rest.tuning.ts";

const TALL = 300;

const boxOf = (
  scrollTop: number,
  scrollHeight: number,
  clientHeight = TALL
) => ({
  clientHeight,
  scrollHeight,
  scrollTop,
});

describe(edgeFadesOf, () => {
  it.each([
    ["the text fits", boxOf(0, TALL), { above: 0, below: 0 }],
    [
      "the text starts here",
      boxOf(0, 900),
      { above: 0, below: SCROLL_REST.fade },
    ],
    [
      "text is hidden on both sides",
      boxOf(300, 900),
      { above: SCROLL_REST.fade, below: SCROLL_REST.fade },
    ],
    [
      "the text ends here",
      boxOf(600, 900),
      { above: SCROLL_REST.fade, below: 0 },
    ],
    [
      "the end is a part of a pixel away",
      boxOf(599.5, 900),
      { above: SCROLL_REST.fade, below: 0 },
    ],
    [
      "one pixel is left on each side",
      boxOf(1, TALL + 2),
      { above: 0, below: 0 },
    ],
    [
      "two pixels are left below",
      boxOf(0, TALL + 2),
      { above: 0, below: SCROLL_REST.fadeUnderArrow },
    ],
  ])(
    "should fade each edge the text goes on past when %s",
    (_when, box, fades) => {
      expect(edgeFadesOf(box)).toStrictEqual(fades);
    }
  );

  it("should fade no more than what is hidden above, and enough for the arrow below, when both edges are nearly reached", () => {
    expect(edgeFadesOf(boxOf(10, TALL + 30))).toStrictEqual({
      above: 10,
      below: SCROLL_REST.fadeUnderArrow,
    });
  });

  it("should leave most of the text clear when the box is low", () => {
    expect(edgeFadesOf(boxOf(200, 900, 60))).toStrictEqual({
      above: 60 * SCROLL_REST.fadeShare,
      below: 60 * SCROLL_REST.fadeShare,
    });
  });
});

describe(scrollStepOf, () => {
  it("should keep the last of the text on screen when more than one screen is hidden below", () => {
    expect(scrollStepOf(boxOf(100, 900))).toBe(TALL - SCROLL_REST.kept);
  });

  it("should stop at the end of the text when the rest fits on the screen", () => {
    expect(scrollStepOf(boxOf(550, 900))).toBe(50);
  });

  it("should still move on by half the box when the box is lower than what is kept", () => {
    expect(scrollStepOf(boxOf(0, 900, 60))).toBe(30);
  });
});
