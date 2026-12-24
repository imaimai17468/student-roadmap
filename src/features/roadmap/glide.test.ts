import { describe, expect, it } from "vite-plus/test";
import type { Glide } from "./glide.ts";
import { easeInOut, glideFrame, heldGlide, viewBetween } from "./glide.ts";
import type { Point } from "./graph.ts";
import { LONGEST_GLIDE_FRAME } from "./map.tuning.ts";
import type { View } from "./viewport.ts";
import { viewBoxToGraph } from "./viewport.ts";

const rounded = (value: View | Point) =>
  Object.fromEntries(
    Object.entries(value).map(([key, number]) => [
      key,
      Math.round(number * 1000) / 1000,
    ])
  );

const anchor = { x: 100, y: 50 };
const from: View = { scale: 2, x: 10, y: 20 };
const to: View = { scale: 8, x: -500, y: 200 };

describe(easeInOut, () => {
  it.each([
    [0, 0],
    [0.25, 1 / 32],
    [0.5, 0.5],
    [0.75, 31 / 32],
    [1, 1],
  ])(
    "should turn %s of the time into %s of the way when easing",
    (progress, eased) => {
      expect(easeInOut(progress)).toBeCloseTo(eased, 10);
    }
  );
});

describe(viewBetween, () => {
  it("should show the start view when none of the way has passed", () => {
    expect(rounded(viewBetween(from, to, anchor, 0))).toStrictEqual(
      rounded(from)
    );
  });

  it("should show the end view when all of the way has passed", () => {
    expect(rounded(viewBetween(from, to, anchor, 1))).toStrictEqual(
      rounded(to)
    );
  });

  it("should zoom by the same ratio on each half when halfway", () => {
    expect(viewBetween(from, to, anchor, 0.5).scale).toBeCloseTo(4, 10);
  });

  it("should move the graph point under the anchor in a straight line when halfway", () => {
    const start = viewBoxToGraph(from, anchor);
    const end = viewBoxToGraph(to, anchor);

    expect(
      rounded(viewBoxToGraph(viewBetween(from, to, anchor, 0.5), anchor))
    ).toStrictEqual(
      rounded({ x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 })
    );
  });
});

describe(glideFrame, () => {
  const glide: Glide = { anchor, duration: 600, from, startedAt: 1000, to };

  it("should show the start view when the frame comes before the glide began", () => {
    const frame = glideFrame(glide, 900);

    expect({ kind: frame.kind, view: rounded(frame.view) }).toStrictEqual({
      kind: "moving",
      view: rounded(from),
    });
  });

  it("should show the eased view when the glide is under way", () => {
    expect(glideFrame(glide, 1000 + 600 / 4)).toStrictEqual({
      kind: "moving",
      view: viewBetween(from, to, anchor, easeInOut(0.25)),
    });
  });

  it.each([600, 1200])(
    "should arrive at the end view exactly when %s milliseconds have passed",
    (elapsed) => {
      expect(glideFrame(glide, 1000 + elapsed)).toStrictEqual({
        kind: "arrived",
        view: to,
      });
    }
  );
});

describe(heldGlide, () => {
  const glide: Glide = { anchor, duration: 600, from, startedAt: 1000, to };

  it("should go on as it was when the frame came in time", () => {
    expect(heldGlide(glide, 1200, 1200 + LONGEST_GLIDE_FRAME)).toStrictEqual(
      glide
    );
  });

  it("should move on by the longest frame alone when the page was too busy to draw", () => {
    const now = 1200 + 500;

    expect(glideFrame(heldGlide(glide, 1200, now), now)).toStrictEqual(
      glideFrame(glide, 1200 + LONGEST_GLIDE_FRAME)
    );
  });
});
