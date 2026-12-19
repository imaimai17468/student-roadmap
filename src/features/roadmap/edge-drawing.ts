import { Option } from "effect";
import {
  EDGE_FILTER_MAX_DEVICE_PIXELS,
  EDGE_LOCKED,
  EDGE_MIN_PIXELS,
  EDGE_WIDTH,
} from "./edge.tuning.ts";
import type { Bounds } from "./graph.ts";
import { MAP_OVERSCAN } from "./map.tuning.ts";
import type { MeasuredScreen, Size, View } from "./viewport.ts";
import {
  graphUnitsPerPixel,
  grownAround,
  visibleGraphArea,
} from "./viewport.ts";

/**
 * The area the lines' ink filter is computed over. Until the map's box on
 * screen is measured it is the lines' own box with a margin. Once it is, it is
 * the part of the graph on screen and as much of the overscan around it as
 * WebKit still filters: WebKit draws nothing for a filter whose area in device
 * pixels is too large, and the lines' own box, zoomed in to a readable size on
 * a phone, is far larger than the screen.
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

/**
 * How the map draws its lines under `view`: the filter's area, the lines'
 * sizes, and `plainMargin`, the SVG path of the band from the filter's area
 * out to the edge of the SVG's overscan, where the lines are drawn again
 * without the filter. The band is off screen at rest and comes into view only
 * while a pan or a zoom out moves the drawing before it is drawn again. The
 * path is empty, so the band holds no line, while the screen is not measured.
 */
export interface EdgeDrawing {
  readonly plainMargin: string;
  readonly region: EdgeFilterRegion;
  readonly size: EdgeSize;
}

/** A rectangle as an SVG path, which a second one inside it cuts a hole in under the even-odd rule. */
const rectPathOf = ({ height, width, x, y }: Bounds): string =>
  `M${x} ${y}h${width}v${height}h${-width}Z`;

/**
 * How many times the drawn screen's width and height the filter's area spans
 * on `screen` at `pixelRatio` device pixels to a CSS pixel, while the box
 * holding the drawing is scaled by `boxScale`. At rest it reaches as far into
 * the overscan as WebKit still draws the filter, and never less than the
 * screen itself, so the lines look the same at rest on every screen. WebKit
 * draws a box scaled up at the larger size, which multiplies the filter's
 * device pixels, so while the box is scaled up the reach shrinks by the
 * scale, rounded up to a power of two so that it changes, and the lines are
 * drawn again, only each time the zoom in doubles. It never shrinks below the
 * part of the drawing on screen, which WebKit can always filter where it can
 * filter the screen.
 */
export const filterReachOf = (
  screen: Size,
  pixelRatio: number,
  boxScale: number
): number => {
  const devicePixels = screen.width * screen.height * pixelRatio ** 2;
  const reach = Math.sqrt(EDGE_FILTER_MAX_DEVICE_PIXELS / devicePixels);
  const enlargement = Math.max(1, 2 ** Math.ceil(Math.log2(boxScale)));
  const onScreen = 1 / Math.max(1, boxScale);
  return Math.max(
    Math.min(MAP_OVERSCAN, Math.max(1, reach)) / enlargement,
    onScreen
  );
};

/**
 * Where the filtered lines are drawn: the view their layer is drawn at, and
 * how much the box holding that layer is scaled.
 */
export interface FilteredLines {
  readonly boxScale: number;
  readonly view: View;
}

/**
 * How a layer of lines drawn at `view` is drawn on `screen`, the map's box on
 * screen at `pixelRatio`, with the filtered lines placed as `filtered` says,
 * or at their sizes in graph units while that box is not measured yet. The
 * filter's area and the hole the band cuts around it both follow the filtered
 * lines, whatever view this layer is drawn at, so the band and the filtered
 * lines never overlap and leave no gap between them.
 */
export const edgeDrawingOf = (
  view: View,
  filtered: FilteredLines,
  viewBox: Bounds,
  screen: MeasuredScreen,
  pixelRatio: number
): EdgeDrawing =>
  Option.match(screen, {
    onNone: () => ({
      plainMargin: "",
      region: LINES_REGION,
      size: GRAPH_EDGE_SIZE,
    }),
    onSome: (measured) => {
      const filterArea = grownAround(
        visibleGraphArea(filtered.view, viewBox, measured),
        filterReachOf(measured, pixelRatio, filtered.boxScale)
      );
      const drawnArea = grownAround(
        visibleGraphArea(view, viewBox, measured),
        MAP_OVERSCAN
      );
      return {
        plainMargin: `${rectPathOf(drawnArea)}${rectPathOf(filterArea)}`,
        region: { filterUnits: "userSpaceOnUse", ...filterArea },
        size: edgeSizeAt(graphUnitsPerPixel(view, viewBox, measured)),
      };
    },
  });
