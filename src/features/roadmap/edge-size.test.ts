import { describe, expect, it } from "vite-plus/test";
import { edgeSizeAt, edgeSizeOn } from "./edge-size.ts";
import { EDGE_DASHED, EDGE_MIN_PIXELS, EDGE_WIDTH } from "./edge.tuning.ts";
import { FIT_VIEW, measuredScreenOf, UNMEASURED_SCREEN } from "./viewport.ts";

const viewBox = { height: 1000, width: 2000, x: -1000, y: -500 };

const GRAPH_SIZE = {
  activeWidth: EDGE_WIDTH.active,
  dash: EDGE_DASHED.dash,
  gap: EDGE_DASHED.gap,
  width: EDGE_WIDTH.line,
};

describe(edgeSizeAt, () => {
  it("should draw the lines at their graph sizes when a pixel spans few graph units", () => {
    expect(edgeSizeAt(0.5)).toStrictEqual(GRAPH_SIZE);
  });

  it("should raise each size to its least pixels when the view is zoomed far out", () => {
    expect(edgeSizeAt(30)).toStrictEqual({
      activeWidth: EDGE_MIN_PIXELS.active * 30,
      dash: EDGE_MIN_PIXELS.dash * 30,
      gap: EDGE_MIN_PIXELS.gap * 30,
      width: EDGE_MIN_PIXELS.line * 30,
    });
  });
});

describe(edgeSizeOn, () => {
  it("should draw the lines at their graph sizes when the screen is not measured yet", () => {
    expect(edgeSizeOn(FIT_VIEW, viewBox, UNMEASURED_SCREEN)).toStrictEqual(
      GRAPH_SIZE
    );
  });

  it("should size the lines for the zoom when the screen is measured", () => {
    // 400 pixels show the 2000-unit-wide viewBox, 5 units to a pixel.
    const screen = measuredScreenOf({ height: 1000, width: 400 });

    expect(edgeSizeOn(FIT_VIEW, viewBox, screen)).toStrictEqual(edgeSizeAt(5));
  });
});
