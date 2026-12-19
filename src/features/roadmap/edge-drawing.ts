import { Option } from "effect";
import { EDGE_LOCKED, EDGE_MIN_PIXELS, EDGE_WIDTH } from "./edge.tuning.ts";
import type { Bounds } from "./graph.ts";
import type { MeasuredScreen, View } from "./viewport.ts";
import { graphUnitsPerPixel, visibleGraphArea } from "./viewport.ts";

/**
 * The area the lines' ink filter is computed over. Until the map's box on
 * screen is measured it is the lines' own box with a margin. Once it is, it is
 * the part of the graph on screen: WebKit draws nothing for a filter whose
 * area in device pixels is too large, and the lines' own box, zoomed in to a
 * readable size on a phone, is far larger than the screen.
 */
export type EdgeFilterRegion =
  | {
      readonly filterUnits: "objectBoundingBox";
      readonly height: string;
      readonly width: string;
      readonly x: string;
      readonly y: string;
    }
  | ({ readonly filterUnits: "userSpaceOnUse" } & Bounds);

const LINES_REGION: EdgeFilterRegion = {
  filterUnits: "objectBoundingBox",
  height: "120%",
  width: "120%",
  x: "-10%",
  y: "-10%",
};

/** The widths and dash lengths the map's lines are drawn at, in graph units. */
export interface EdgeSize {
  readonly activeWidth: number;
  readonly dash: number;
  readonly gap: number;
  readonly width: number;
}

/** The lines' sizes in graph units, as `EDGE_WIDTH` and `EDGE_LOCKED` give them. */
const GRAPH_EDGE_SIZE: EdgeSize = {
  activeWidth: EDGE_WIDTH.active,
  dash: EDGE_LOCKED.dash,
  gap: EDGE_LOCKED.gap,
  width: EDGE_WIDTH.line,
};

/**
 * The lines' sizes where one CSS pixel spans `unitsPerPixel` graph units: the
 * sizes in `EDGE_WIDTH` and `EDGE_LOCKED`, raised to `EDGE_MIN_PIXELS` where
 * the zoom would draw them smaller than that.
 */
export const edgeSizeAt = (unitsPerPixel: number): EdgeSize => ({
  activeWidth: Math.max(
    EDGE_WIDTH.active,
    EDGE_MIN_PIXELS.active * unitsPerPixel
  ),
  dash: Math.max(EDGE_LOCKED.dash, EDGE_MIN_PIXELS.dash * unitsPerPixel),
  gap: Math.max(EDGE_LOCKED.gap, EDGE_MIN_PIXELS.gap * unitsPerPixel),
  width: Math.max(EDGE_WIDTH.line, EDGE_MIN_PIXELS.line * unitsPerPixel),
});

/** How the map draws its lines under `view`: the filter's area and the lines' sizes. */
export interface EdgeDrawing {
  readonly region: EdgeFilterRegion;
  readonly size: EdgeSize;
}

/**
 * How the lines are drawn under `view` on `screen`, the map's box on screen,
 * or at their sizes in graph units while that box is not measured yet.
 */
export const edgeDrawingOf = (
  view: View,
  viewBox: Bounds,
  screen: MeasuredScreen
): EdgeDrawing =>
  Option.match(screen, {
    onNone: () => ({ region: LINES_REGION, size: GRAPH_EDGE_SIZE }),
    onSome: (measured) => ({
      region: {
        filterUnits: "userSpaceOnUse",
        ...visibleGraphArea(view, viewBox, measured),
      },
      size: edgeSizeAt(graphUnitsPerPixel(view, viewBox, measured)),
    }),
  });
