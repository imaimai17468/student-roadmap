import { describe, expect, it } from "vite-plus/test";
import { edgeDrawingOf, edgeSizeAt, filterReachOf } from "./edge-drawing.ts";
import {
  EDGE_FILTER_MAX_DEVICE_PIXELS,
  EDGE_LOCKED,
  EDGE_MIN_PIXELS,
  EDGE_WIDTH,
} from "./edge.tuning.ts";
import { MAP_OVERSCAN } from "./map.tuning.ts";
import { FIT_VIEW, measuredScreenOf, UNMEASURED_SCREEN } from "./viewport.ts";

const viewBox = { height: 1000, width: 2000, x: -1000, y: -500 };

const GRAPH_SIZE = {
  activeWidth: EDGE_WIDTH.active,
  dash: EDGE_LOCKED.dash,
  gap: EDGE_LOCKED.gap,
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

describe(filterReachOf, () => {
  it("should reach to the overscan's edge when WebKit can filter all of it on the screen", () => {
    expect(filterReachOf({ height: 844, width: 390 }, 1, 1)).toBe(MAP_OVERSCAN);
  });

  it("should reach as far as WebKit still filters when the screen has more device pixels", () => {
    const side = Math.sqrt(EDGE_FILTER_MAX_DEVICE_PIXELS) / 4;
    expect(filterReachOf({ height: side, width: side }, 2, 1)).toBeCloseTo(
      2,
      9
    );
  });

  it("should still filter the whole screen when the screen alone has more device pixels than WebKit filters", () => {
    expect(filterReachOf({ height: 2160, width: 3840 }, 2, 1)).toBe(1);
  });
});

describe("filterReachOf while the box is scaled", () => {
  const phone = { height: 844, width: 390 };

  it("should keep the reach at rest when the box is scaled down by a zoom out", () => {
    expect(filterReachOf(phone, 1, 0.3)).toBe(MAP_OVERSCAN);
  });

  it("should halve the reach when a zoom in scales the box up by up to two", () => {
    expect([
      filterReachOf(phone, 1, 1.01),
      filterReachOf(phone, 1, 2),
    ]).toStrictEqual([MAP_OVERSCAN / 2, MAP_OVERSCAN / 2]);
  });

  it("should divide the reach by the next power of two when a zoom in scales the box up by more than two", () => {
    expect([
      filterReachOf(phone, 1, 2.01),
      filterReachOf(phone, 1, 5),
    ]).toStrictEqual([MAP_OVERSCAN / 4, MAP_OVERSCAN / 8]);
  });

  it("should still reach over the part of the drawing on screen when a zoom in on a screen with many device pixels shrinks the reach below it", () => {
    expect(filterReachOf({ height: 900, width: 1440 }, 2, 1.1)).toBe(1 / 1.1);
  });
});

describe(edgeDrawingOf, () => {
  const atRest = { boxScale: 1, view: FIT_VIEW };

  it("should filter over the lines' own box at their graph sizes, with no plain margin, when the screen is not measured yet", () => {
    expect(
      edgeDrawingOf(FIT_VIEW, atRest, viewBox, UNMEASURED_SCREEN, 1)
    ).toStrictEqual({
      plainMargin: "",
      region: {
        filterUnits: "objectBoundingBox",
        height: "120%",
        width: "120%",
        x: "-10%",
        y: "-10%",
      },
      size: GRAPH_SIZE,
    });
  });

  // 400 pixels show the 2000-unit-wide viewBox, 5 units to a pixel, so the
  // screen shows 2000 × 5000 units from (-1000, -2500).
  const screen = measuredScreenOf({ height: 1000, width: 400 });
  const overscan = {
    height: 5000 * MAP_OVERSCAN,
    width: 2000 * MAP_OVERSCAN,
    x: -1000 * MAP_OVERSCAN,
    y: -2500 * MAP_OVERSCAN,
  };
  const overscanPath = `M${overscan.x} ${overscan.y}h${overscan.width}v${overscan.height}h${-overscan.width}Z`;

  it("should filter over the whole overscan, sized for the zoom, when WebKit can filter all of it", () => {
    expect(edgeDrawingOf(FIT_VIEW, atRest, viewBox, screen, 1)).toStrictEqual({
      plainMargin: `${overscanPath}${overscanPath}`,
      region: { filterUnits: "userSpaceOnUse", ...overscan },
      size: edgeSizeAt(5),
    });
  });

  it("should filter over the screen and leave the rest of the overscan to the plain margin when the screen has too many device pixels", () => {
    expect(edgeDrawingOf(FIT_VIEW, atRest, viewBox, screen, 10)).toStrictEqual({
      plainMargin: `${overscanPath}M-1000 -2500h2000v5000h-2000Z`,
      region: {
        filterUnits: "userSpaceOnUse",
        height: 5000,
        width: 2000,
        x: -1000,
        y: -2500,
      },
      size: edgeSizeAt(5),
    });
  });

  it("should cut the band's hole around the filtered lines' area when the filtered lines are drawn at another view", () => {
    const panned = { scale: 1, x: 300, y: 0 };
    const filtered = { boxScale: 1, view: panned };
    const band = edgeDrawingOf(FIT_VIEW, filtered, viewBox, screen, 10);
    const filter = edgeDrawingOf(panned, filtered, viewBox, screen, 10);
    expect({
      hole: band.plainMargin.replace(overscanPath, ""),
      region: band.region,
    }).toStrictEqual({
      hole: "M-1300 -2500h2000v5000h-2000Z",
      region: filter.region,
    });
  });
});
