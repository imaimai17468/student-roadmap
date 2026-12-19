import { Array, Option } from "effect";
import type { Bounds } from "./graph.ts";
import { MAP_OVERSCAN, ZOOM_OUT_LEAD } from "./map.tuning.ts";
import type { MeasuredScreen, Size, View } from "./viewport.ts";
import {
  centreOf,
  grownAround,
  pixelsPerUnit,
  visibleGraphArea,
} from "./viewport.ts";

/**
 * A measure of how the map shows `view` on `screen` with the SVG, whose
 * viewBox is `viewBox`, drawn at `drawnView`.
 */
type Measure<A> = (
  view: View,
  drawnView: View,
  viewBox: Bounds,
  screen: Size
) => A;

const contains = (outer: Bounds, inner: Bounds): boolean =>
  inner.x >= outer.x &&
  inner.y >= outer.y &&
  inner.x + inner.width <= outer.x + outer.width &&
  inner.y + inner.height <= outer.y + outer.height;

/**
 * `view` zoomed out by `ZOOM_OUT_LEAD` around the centre of `viewBox`, the
 * point the box holding the SVG scales around.
 */
const leadingView = (view: View, viewBox: Bounds): View => {
  const centre = centreOf(viewBox);
  return {
    scale: view.scale / ZOOM_OUT_LEAD,
    x: centre.x - (centre.x - view.x) / ZOOM_OUT_LEAD,
    y: centre.y - (centre.y - view.y) / ZOOM_OUT_LEAD,
  };
};

/**
 * The view to draw the SVG at while the map shows `view` on `screen`, the SVG
 * having been drawn at `drawnView`. Drawing the SVG again lays out every
 * label, which takes far longer than a frame on a phone, so while a pan or a
 * zoom is in progress the box holding the drawing is moved and scaled
 * instead. The drawing spans `MAP_OVERSCAN` times the screen each way, so it
 * keeps filling the screen until the view leaves that area. From there the
 * SVG is drawn at `view`, or, where the view's scale is below the drawing's,
 * at `view` zoomed out further by `ZOOM_OUT_LEAD`, so a long zoom out draws
 * the SVG again fewer times.
 */
const coveringView: Measure<View> = (view, drawnView, viewBox, screen) => {
  const drawnArea = grownAround(
    visibleGraphArea(drawnView, viewBox, screen),
    MAP_OVERSCAN
  );
  if (contains(drawnArea, visibleGraphArea(view, viewBox, screen))) {
    return drawnView;
  }
  if (view.scale < drawnView.scale) {
    return leadingView(view, viewBox);
  }
  return view;
};

/**
 * How the box holding the SVG is moved, in CSS pixels, and scaled around its
 * centre: a graph point the drawing puts at `p` lands where the view draws it.
 */
export interface BoxTransform {
  readonly scale: number;
  readonly x: number;
  readonly y: number;
}

/** The box's transform that shows `view` on `screen` with the SVG drawn at `drawnView`. */
const placeBox: Measure<BoxTransform> = (view, drawnView, viewBox, screen) => {
  const scale = view.scale / drawnView.scale;
  const pixels = pixelsPerUnit(viewBox, screen);
  const centre = centreOf(viewBox);
  return {
    scale,
    x: (view.x - scale * drawnView.x - (1 - scale) * centre.x) * pixels,
    y: (view.y - scale * drawnView.y - (1 - scale) * centre.y) * pixels,
  };
};

/** The view the SVG is drawn at, and how the box holding it is moved and scaled. */
export interface Drawing {
  readonly box: BoxTransform;
  readonly view: View;
}

const UNMOVED_BOX: BoxTransform = { scale: 1, x: 0, y: 0 };

/**
 * How the map shows `view` on `screen`, in the SVG whose viewBox is `viewBox`,
 * the SVG having been drawn at `drawnView`. Until the screen is measured the
 * SVG is drawn at `view` itself in a box left in place.
 */
export const drawingFor = (
  view: View,
  drawnView: View,
  viewBox: Bounds,
  screen: MeasuredScreen
): Drawing =>
  Option.match(screen, {
    onNone: () => ({ box: UNMOVED_BOX, view }),
    onSome: (measured) => {
      const covering = coveringView(view, drawnView, viewBox, measured);
      return {
        box: placeBox(view, covering, viewBox, measured),
        view: covering,
      };
    },
  });

/** How the map shows its layers, and the views they are to be drawn at. */
interface LayerDrawings<L> {
  /** Each layer's drawing, in the order of the layers. */
  readonly drawings: readonly (Drawing & { readonly layer: L })[];
  /** The view each layer is to be drawn at, in the order of the layers. */
  readonly layerViews: readonly View[];
}

/**
 * How the map shows `view` with each of `layers`, drawn at `layerViews` in the
 * same order, and the views the layers are to be drawn at, which are
 * `layerViews` itself while every layer's drawing still covers the screen.
 */
export const drawingsFor = <L>(
  view: View,
  layers: readonly L[],
  layerViews: readonly View[],
  viewBox: Bounds,
  screen: MeasuredScreen
): LayerDrawings<L> => {
  const drawings = Array.zipWith(layers, layerViews, (layer, drawnAt) => ({
    ...drawingFor(view, drawnAt, viewBox, screen),
    drawnAt,
    layer,
  }));
  if (drawings.every((drawing) => drawing.view === drawing.drawnAt)) {
    return { drawings, layerViews };
  }
  return { drawings, layerViews: drawings.map((drawing) => drawing.view) };
};
