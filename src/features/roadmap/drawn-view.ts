import { Array, Option } from "effect";
import type { Bounds } from "./graph.ts";
import { MAP_OVERSCAN, MAP_REDRAW_AHEAD, ZOOM_OUT_LEAD } from "./map.tuning.ts";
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
 * How far the screen has moved toward the edge of a drawing made at another
 * view: out of the middle `MAP_REDRAW_AHEAD` of it, or past its edge.
 */
type EdgeReach = "nearEdge" | "pastEdge";

/**
 * How far `screen` showing `view` has moved toward the edge of the SVG drawn
 * at `drawnView`, or none while it is still inside the drawing's middle. The
 * drawing spans `MAP_OVERSCAN` times the screen each way, centred on the part
 * of the graph the screen showed at `drawnView`.
 */
const edgeReachOf: Measure<Option.Option<EdgeReach>> = (
  view,
  drawnView,
  viewBox,
  screen
) => {
  const visible = visibleGraphArea(view, viewBox, screen);
  const drawnVisible = visibleGraphArea(drawnView, viewBox, screen);
  if (contains(grownAround(drawnVisible, MAP_REDRAW_AHEAD), visible)) {
    return Option.none();
  }
  if (contains(grownAround(drawnVisible, MAP_OVERSCAN), visible)) {
    return Option.some("nearEdge");
  }
  return Option.some("pastEdge");
};

/**
 * The view to draw the SVG at again, once its drawing at `drawnView` nears
 * the edge of the screen showing `view` or leaves it: `view` itself, or, where
 * the view's scale is below the drawing's, `view` zoomed out further by
 * `ZOOM_OUT_LEAD`, so a long zoom out draws the SVG again fewer times.
 */
const redrawnView = (view: View, drawnView: View, viewBox: Bounds): View => {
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

const UNMOVED_BOX: BoxTransform = { scale: 1, x: 0, y: 0 };

/**
 * The box that moves a drawing made at `drawnView` onto one made at `view`,
 * left in place while the screen is not measured, when every layer is drawn
 * at the view itself.
 */
const boxBetween = (
  view: View,
  drawnView: View,
  viewBox: Bounds,
  screen: MeasuredScreen
): BoxTransform =>
  Option.match(screen, {
    onNone: () => UNMOVED_BOX,
    onSome: (measured) => placeBox(view, drawnView, viewBox, measured),
  });

/**
 * The views the map's layers are drawn at, in the order of the layers, and
 * the view that last drew a layer again ahead of the screen reaching its
 * drawing's edge, so that one view draws at most one layer ahead.
 */
export interface DrawnLayers {
  readonly aheadAt: Option.Option<View>;
  readonly views: readonly View[];
}

/** The layers drawn at `views`, none of them drawn ahead yet. */
export const drawnLayersOf = (views: readonly View[]): DrawnLayers => ({
  aheadAt: Option.none(),
  views,
});

/**
 * The layers as `drawn` with each drawn at the view `drawLayer` gives for it,
 * or `drawn` itself where no view changes.
 */
const redrawn = (
  drawn: DrawnLayers,
  aheadAt: Option.Option<View>,
  drawLayer: (drawnView: View, index: number) => View
): DrawnLayers => {
  const views = drawn.views.map(drawLayer);
  if (views.every((drawnView, index) => drawnView === drawn.views[index])) {
    return drawn;
  }
  return { aheadAt, views };
};

/**
 * The layers to show `view` on `screen` with, drawn as `drawn` says. Drawing
 * a layer again lays out its labels, which takes far longer than a frame on a
 * phone, so while a pan or a zoom is in progress the box holding each drawing
 * is moved and scaled instead. A layer whose drawing no longer covers the
 * screen is drawn again at once. Once a drawing nears its edge, one such
 * layer, the lowest, is drawn again for each new view, so a pan or a zoom
 * spreads the work over its frames before the screen reaches the edge. Until
 * the screen is measured every layer is drawn at `view` itself.
 */
const layersToShow = (
  view: View,
  drawn: DrawnLayers,
  viewBox: Bounds,
  screen: MeasuredScreen
): DrawnLayers =>
  Option.match(screen, {
    onNone: () => redrawn(drawn, drawn.aheadAt, () => view),
    onSome: (measured) => {
      const reaches = drawn.views.map((drawnView) =>
        edgeReachOf(view, drawnView, viewBox, measured)
      );
      const layersPastEdge = reaches.map((reach) =>
        Option.contains(reach, "pastEdge")
      );
      const isAheadAtView = Option.exists(
        drawn.aheadAt,
        (aheadAt) => aheadAt === view
      );
      const ahead = Array.findFirstIndex(reaches, (reach) =>
        Option.contains(reach, "nearEdge")
      ).pipe(Option.filter(() => !isAheadAtView));
      return redrawn(
        drawn,
        Option.as(ahead, view).pipe(Option.orElse(() => drawn.aheadAt)),
        (drawnView, index) => {
          if (layersPastEdge[index] === true || Option.contains(ahead, index)) {
            return redrawnView(view, drawnView, viewBox);
          }
          return drawnView;
        }
      );
    },
  });

/** The view a layer is drawn at, and how the box holding it is moved and scaled. */
export interface Drawing<L> {
  readonly box: BoxTransform;
  readonly layer: L;
  readonly view: View;
}

/** How the map shows its layers, and how they are to be drawn. */
interface LayerDrawings<L> {
  /** Each layer's drawing, in the order of the layers. */
  readonly drawings: readonly Drawing<L>[];
  /** How the layers are to be drawn, which is `drawn` itself while no layer is drawn again. */
  readonly drawn: DrawnLayers;
}

/**
 * How the map shows `view` on `screen` with each of `layers`, drawn as
 * `drawn` says in the same order, in the SVG whose viewBox is `viewBox`, and
 * how the layers are to be drawn.
 */
export const drawingsFor = <L>(
  view: View,
  layers: readonly L[],
  drawn: DrawnLayers,
  viewBox: Bounds,
  screen: MeasuredScreen
): LayerDrawings<L> => {
  const shown = layersToShow(view, drawn, viewBox, screen);
  return {
    drawings: Array.zipWith(layers, shown.views, (layer, drawnView) => ({
      box: boxBetween(view, drawnView, viewBox, screen),
      layer,
      view: drawnView,
    })),
    drawn: shown,
  };
};

/** A layer placed inside its plane, by the box that moves its drawing onto the plane's. */
interface PlacedLayer<L> {
  readonly drawing: Drawing<L>;
  readonly placement: BoxTransform;
}

/** How one plane of layers is shown: its box, and each of its layers placed inside it. */
export interface PlaneDrawing<P, L> {
  readonly box: BoxTransform;
  readonly layers: readonly PlacedLayer<L>[];
  readonly plane: P;
}

/**
 * How `drawings` are painted into planes, bottom first: each run of adjacent
 * layers that `planeOf` puts in one plane is painted into a plane of its own.
 * A plane is moved and scaled as its first layer's box is, and every other
 * layer of it is placed inside it by a box that depends only on the views the
 * two were drawn at, so while a pan or a zoom moves the plane, nothing inside
 * it changes and the browser paints nothing again.
 */
export const planeDrawingsOf = <P, L>(
  drawings: readonly Drawing<L>[],
  planeOf: (layer: L) => P,
  viewBox: Bounds,
  screen: MeasuredScreen
): readonly PlaneDrawing<P, L>[] =>
  Array.match(drawings, {
    onEmpty: () => [],
    onNonEmpty: (all) =>
      Array.groupWith(
        all,
        (drawing, first) => planeOf(drawing.layer) === planeOf(first.layer)
      ).map((members) => {
        const reference = Array.headNonEmpty(members);
        return {
          box: reference.box,
          layers: members.map((drawing) => ({
            drawing,
            placement: boxBetween(
              reference.view,
              drawing.view,
              viewBox,
              screen
            ),
          })),
          plane: planeOf(reference.layer),
        };
      }),
  });
