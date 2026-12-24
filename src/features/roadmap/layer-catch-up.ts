import { Array, Option } from "effect";
import type { FrameScheduler } from "./view-batch.ts";
import type { View } from "./viewport.ts";

/**
 * `layerViews` with the layer at `index` drawn at `view` and the rest left as
 * they are, or `layerViews` itself where no layer sits at `index` or the one
 * there is drawn at `view` already.
 */
export const withLayerView = (
  layerViews: readonly View[],
  index: number,
  view: View
): readonly View[] => {
  if (layerViews[index] === view) {
    return layerViews;
  }
  return Array.replace(layerViews, index, view).pipe(
    Option.getOrElse(() => layerViews)
  );
};

/** The frame the catch-up running asked for, to draw its next layer on. */
interface WaitingLayer {
  frameId: Option.Option<number>;
}

/** Draws the map's layers again, one per frame, after the view settles. */
interface LayerCatchUp {
  /**
   * Has `drawLayer` draw each of `layers` again at `view`, one layer on each
   * of the next frames, in their order, so that no frame lays out more than one layer,
   * and stops the catch-up running before it. Until a layer is drawn again,
   * the box holding it is moved and scaled to show `view`. Once `isCurrent`
   * says the view has moved on, as when a new pan or zoom starts, it draws no
   * more layers, and those left keep being moved and scaled.
   */
  readonly start: (view: View) => void;
  /** Draws no more layers until the next `start`. */
  readonly stop: () => void;
}

export const createLayerCatchUp = (
  layers: readonly number[],
  frames: FrameScheduler,
  isCurrent: (view: View) => boolean,
  drawLayer: (layer: number, view: View) => void
): LayerCatchUp => {
  const waiting: WaitingLayer = { frameId: Option.none() };
  const stop = () => {
    waiting.frameId.pipe(Option.map(frames.cancel));
  };
  const drawNext = (left: readonly number[], view: View): void => {
    waiting.frameId = Array.head(left).pipe(
      Option.map((layer) =>
        frames.request(() => {
          if (!isCurrent(view)) {
            return;
          }
          drawLayer(layer, view);
          drawNext(Array.drop(left, 1), view);
        })
      )
    );
  };
  return {
    start: (view) => {
      stop();
      drawNext(layers, view);
    },
    stop,
  };
};
