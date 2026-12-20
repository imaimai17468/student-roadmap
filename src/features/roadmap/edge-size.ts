import { Option } from "effect";
import { EDGE_LOCKED, EDGE_MIN_PIXELS, EDGE_WIDTH } from "./edge.tuning.ts";
import type { Bounds } from "./graph.ts";
import type { MeasuredScreen, View } from "./viewport.ts";
import { graphUnitsPerPixel } from "./viewport.ts";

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

/**
 * The sizes a layer of lines drawn at `view` takes on `screen`, the map's box
 * on screen, or their sizes in graph units while that box is not measured yet.
 */
export const edgeSizeOn = (
  view: View,
  viewBox: Bounds,
  screen: MeasuredScreen
): EdgeSize =>
  Option.match(screen, {
    onNone: () => GRAPH_EDGE_SIZE,
    onSome: (measured) =>
      edgeSizeAt(graphUnitsPerPixel(view, viewBox, measured)),
  });
