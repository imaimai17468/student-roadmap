import { describe, expect, it } from "vite-plus/test";
import { foldedCountOf } from "./breadcrumb-fold.ts";

const WIDTHS = { above: [80, 100, 90], current: 120, more: 40, whole: 50 };

describe(foldedCountOf, () => {
  it.each([
    { available: 440, folded: 0, when: "every step exactly fits" },
    { available: 439, folded: 1, when: "the steps are a pixel too wide" },
    {
      available: 400,
      folded: 1,
      when: "leaving out one step makes exactly enough room",
    },
    {
      available: 399,
      folded: 2,
      when: "leaving out one step is a pixel short",
    },
    { available: 300, folded: 2, when: "only the nearest step has room" },
    { available: 299, folded: 3, when: "no step has room" },
    { available: 100, folded: 3, when: "the open box alone is too wide" },
  ])(
    "should leave out $folded steps from the top when $when",
    ({ available, folded }) => {
      expect(foldedCountOf(WIDTHS, available)).toBe(folded);
    }
  );

  it("should leave out nothing when there is no step above the open box", () => {
    expect(foldedCountOf({ ...WIDTHS, above: [] }, 10)).toBe(0);
  });
});
