import { describe, expect, it } from "@effect/vitest";
import { edgeDrawingOf } from "./edge-drawing.ts";
import { measuredScreenOf, UNMEASURED_SCREEN } from "./viewport.ts";

const EDGES = [
  { from: { x: 10, y: 20 }, to: { x: 310, y: -80 } },
  { from: { x: 0, y: 0 }, to: { x: 0, y: 50 } },
];

describe(edgeDrawingOf, () => {
  it("should join every line's two ends in one path when the screen is not measured yet", () => {
    expect(edgeDrawingOf(EDGES, UNMEASURED_SCREEN)).toStrictEqual({
      kind: "sketch",
      path: "M10 20l300 -100M0 0l0 50",
    });
  });

  it("should leave the lines to their own strokes when the screen is measured", () => {
    expect(
      edgeDrawingOf(EDGES, measuredScreenOf({ height: 800, width: 1200 }))
    ).toStrictEqual({ kind: "strokes" });
  });
});
