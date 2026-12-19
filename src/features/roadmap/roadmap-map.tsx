import type { ReactNode, RefObject } from "react";
import {
  useCallback,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { categoryLabelSizeOn } from "./category-label.ts";
import { drawingsFor, drawnLayersOf, planeDrawingsOf } from "./drawn-view.ts";
import type { Gesture } from "./gesture.ts";
import {
  IDLE_GESTURE,
  isDragging,
  isPressed,
  pointerMoveOf,
  pressPointer,
  releasePointer,
  trackPointer,
} from "./gesture.ts";
import type { GraphLayout, Point } from "./graph.ts";
import { sharedIdsOf } from "./graph.ts";
import { createLayerCatchUp, withLayerView } from "./layer-catch-up.ts";
import { MapEdgeLayer } from "./map-edge-layer.tsx";
import { MapLayerBox } from "./map-layer-box.tsx";
import type { MapLayer } from "./map-layers.ts";
import {
  filteredDrawingOf,
  mapLayersOf,
  PLANE_OF_LAYER,
} from "./map-layers.ts";
import { MapNodes } from "./map-nodes.tsx";
import type { MapNodesProps } from "./map-nodes.tsx";
import { MapPlaneBox } from "./map-plane-box.tsx";
import { MapSectors } from "./map-sectors.tsx";
import {
  MAP_LAYER_COUNTS,
  MAP_OVERSCAN,
  VIEW_SETTLE_MS,
} from "./map.tuning.ts";
import { PAGE_COPY } from "./roadmap-ui.content.ts";
import { createViewBatch } from "./view-batch.ts";
import { watchViewSettle } from "./view-settle.ts";
import type { ViewStore } from "./view-store.ts";
import type { MeasuredScreen, ViewUpdate } from "./viewport.ts";
import {
  clientToViewBox,
  grownAround,
  initialView,
  measuredScreenOf,
  UNMEASURED_SCREEN,
  wheelFactor,
  zoomAt,
} from "./viewport.ts";
import "./roadmap.css";

export interface RoadmapMapProps extends MapNodesProps {
  readonly layout: GraphLayout;
  readonly onViewChange: (update: ViewUpdate) => void;
  /** Drawn over the items, inside the map's pan and zoom. */
  readonly overlay?: ReactNode;
  /** The map's frame on screen, which a pan or a zoom in progress leaves in place. */
  readonly mapRef: RefObject<HTMLDivElement | null>;
  /**
   * The view, which this map follows by moving and scaling its layers. It
   * draws one layer again on each new view once the view nears the edge of
   * that layer's drawing, and every layer again once the view settles, one
   * layer per frame.
   */
  readonly viewStore: ViewStore;
}

const planeOf = (layer: MapLayer) => PLANE_OF_LAYER[layer.kind];

const clientPoint = (event: { clientX: number; clientY: number }): Point => ({
  x: event.clientX,
  y: event.clientY,
});

// A touch moving on the map pans or pinches it, so the page itself is kept
// from scrolling, bouncing, reloading or zooming under it.
const holdPageStill = (event: TouchEvent) => {
  event.preventDefault();
};

/**
 * The map itself, drawn as a stack of layers, each an SVG whose viewBox is the
 * graph's bounds grown `MAP_OVERSCAN` times, inside a box that much larger
 * than the frame, so the frame shows the graph's bounds and the
 * server-rendered page already shows the whole map at any screen size;
 * dragging, pinching, the wheel and the keyboard move the view inside it.
 */
export const RoadmapMap = ({
  boxNotes,
  celebration,
  layout,
  locked,
  onSelect,
  onViewChange,
  overlay,
  progress,
  selectedId,
  selectedKey,
  mapRef,
  categories,
  tracks,
  viewStore,
}: RoadmapMapProps) => {
  const view = useSyncExternalStore(
    viewStore.subscribe,
    viewStore.getSnapshot,
    viewStore.getSnapshot
  );
  const gesture = useRef<Gesture>(IDLE_GESTURE);
  const [screen, setScreen] = useState<MeasuredScreen>(UNMEASURED_SCREEN);
  const [pixelRatio, setPixelRatio] = useState(1);
  const { bounds } = layout;
  const sharedIds = useMemo(() => sharedIdsOf(layout.nodes), [layout]);
  const layers = useMemo(() => mapLayersOf(layout, MAP_LAYER_COUNTS), [layout]);
  const [drawnLayers, setDrawnLayers] = useState(() =>
    drawnLayersOf(layers.map(viewStore.getSnapshot))
  );
  const shown = drawingsFor(view, layers, drawnLayers, bounds, screen);
  if (shown.drawn !== drawnLayers) {
    setDrawnLayers(
      (drawn) => drawingsFor(view, layers, drawn, bounds, screen).drawn
    );
  }
  const planes = planeDrawingsOf(shown.drawings, planeOf, bounds, screen);
  const layerCount = layers.length;
  const drawnBounds = grownAround(bounds, MAP_OVERSCAN);

  const selectUnlessDragged = useCallback(
    (key: string) => {
      if (!isDragging(gesture.current)) {
        onSelect(key);
      }
    },
    [onSelect]
  );

  // The frame stays in place while the box inside it moves and scales, so
  // pointer positions and the map's box on screen are read from the frame.
  const attachFrame = useCallback(
    (element: HTMLDivElement) => {
      mapRef.current = element;
      const toViewBox = (client: Point): Point =>
        clientToViewBox(client, bounds, element.getBoundingClientRect());
      const opening = element.getBoundingClientRect();
      const opened = initialView(bounds, opening, { x: 0, y: 0 });
      onViewChange(() => opened);
      setDrawnLayers((drawn) => drawnLayersOf(drawn.views.map(() => opened)));
      setScreen(
        measuredScreenOf({ height: opening.height, width: opening.width })
      );
      // A window moved to a screen with another pixel ratio keeps its size, so
      // the ratio is watched apart from the frame's size.
      const pixelRatioQuery = () =>
        window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      const ratioWatch = { query: pixelRatioQuery() };
      const handleRatioChange = () => {
        setPixelRatio(window.devicePixelRatio);
        ratioWatch.query = pixelRatioQuery();
        ratioWatch.query.addEventListener("change", handleRatioChange, {
          once: true,
        });
      };
      setPixelRatio(window.devicePixelRatio);
      ratioWatch.query.addEventListener("change", handleRatioChange, {
        once: true,
      });
      const frames = {
        cancel: (frameId: number) => {
          cancelAnimationFrame(frameId);
        },
        request: (callback: () => void) => requestAnimationFrame(callback),
      };
      const catchUp = createLayerCatchUp(
        Array.from({ length: layerCount }, (_, layer) => layer),
        frames,
        (settled) => settled === viewStore.getSnapshot(),
        (layer, settled) => {
          setDrawnLayers((drawn) => ({
            ...drawn,
            views: withLayerView(drawn.views, layer, settled),
          }));
        }
      );
      const stopSettleWatch = watchViewSettle(
        viewStore,
        catchUp.start,
        {
          clear: (timerId) => {
            window.clearTimeout(timerId);
          },
          start: (callback, delayMs) => window.setTimeout(callback, delayMs),
        },
        VIEW_SETTLE_MS,
        () => isPressed(gesture.current)
      );
      const batch = createViewBatch(onViewChange, frames);
      const handleWheel = (event: WheelEvent) => {
        event.preventDefault();
        const anchor = toViewBox(clientPoint(event));
        batch.queue((current) =>
          zoomAt(current, wheelFactor(event.deltaY), anchor)
        );
      };
      const handlePointerDown = (event: PointerEvent) => {
        gesture.current = pressPointer(
          gesture.current,
          event.pointerId,
          clientPoint(event)
        );
      };
      const handlePointerMove = (event: PointerEvent) => {
        const before = gesture.current;
        const after = trackPointer(before, event.pointerId, clientPoint(event));
        gesture.current = after;
        const move = pointerMoveOf(before, after, toViewBox);
        if (move.kind === "move") {
          batch.queue(move.update);
        }
      };
      // The gesture's last move is applied before the click that may follow,
      // so a click's glide is not stopped by that move a frame later.
      const handlePointerUp = (event: PointerEvent) => {
        batch.flush();
        gesture.current = releasePointer(gesture.current, event.pointerId);
      };
      const handleKeyDown = () => {
        gesture.current = IDLE_GESTURE;
      };
      const screenObserver = new ResizeObserver(() => {
        const { height, width } = element.getBoundingClientRect();
        setScreen(measuredScreenOf({ height, width }));
      });
      screenObserver.observe(element);
      element.addEventListener("wheel", handleWheel, { passive: false });
      element.addEventListener("pointerdown", handlePointerDown);
      element.addEventListener("pointermove", handlePointerMove);
      // A pointer released over the panel or the controls is let go too.
      window.addEventListener("pointerup", handlePointerUp);
      window.addEventListener("pointercancel", handlePointerUp);
      element.addEventListener("keydown", handleKeyDown);
      element.addEventListener("touchmove", holdPageStill, { passive: false });
      return () => {
        stopSettleWatch();
        catchUp.stop();
        ratioWatch.query.removeEventListener("change", handleRatioChange);
        batch.cancel();
        screenObserver.disconnect();
        element.removeEventListener("touchmove", holdPageStill);
        element.removeEventListener("wheel", handleWheel);
        element.removeEventListener("pointerdown", handlePointerDown);
        element.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
        window.removeEventListener("pointercancel", handlePointerUp);
        element.removeEventListener("keydown", handleKeyDown);
        mapRef.current = null;
      };
    },
    [bounds, layerCount, mapRef, onViewChange, viewStore]
  );

  return (
    <div
      className="relative size-full overflow-clip bg-map-surface"
      data-dotted-surface=""
      data-map-canvas=""
      ref={attachFrame}
    >
      <figure
        aria-label={`${PAGE_COPY.title}の全体図`}
        className="absolute inset-0 m-0"
      >
        {planes.map((plane, planeIndex) => (
          <MapPlaneBox box={plane.box} key={`${plane.plane}-${planeIndex}`}>
            {plane.layers.map(({ drawing, placement: box }, index) => {
              const { layer, view: layerView } = drawing;
              const key = `${layer.kind}-${index}`;
              switch (layer.kind) {
                case "sectors": {
                  return (
                    <MapLayerBox
                      box={box}
                      exposure="hidden"
                      key={key}
                      layerView={layerView}
                      viewBox={drawnBounds}
                    >
                      <MapSectors
                        labelSize={categoryLabelSizeOn(
                          screen,
                          layerView,
                          bounds,
                          layout.categoryLabelSize
                        )}
                        layout={layout}
                      />
                    </MapLayerBox>
                  );
                }
                case "edgeMargin":
                case "edges": {
                  const filtered = filteredDrawingOf(shown.drawings, drawing);
                  return (
                    <MapLayerBox
                      box={box}
                      exposure="hidden"
                      key={key}
                      layerView={layerView}
                      viewBox={drawnBounds}
                    >
                      <MapEdgeLayer
                        celebration={celebration}
                        edges={layer.edges}
                        filteredBoxScale={filtered.box.scale}
                        filteredView={filtered.view}
                        kind={layer.kind}
                        layerView={layerView}
                        locked={locked}
                        pixelRatio={pixelRatio}
                        screen={screen}
                        selectedId={selectedId}
                        viewBox={bounds}
                      />
                    </MapLayerBox>
                  );
                }
                case "nodes": {
                  return (
                    <MapLayerBox
                      box={box}
                      exposure="contents"
                      key={key}
                      layerView={layerView}
                      viewBox={drawnBounds}
                    >
                      <MapNodes
                        boxNotes={boxNotes}
                        categories={categories}
                        celebration={celebration}
                        locked={locked}
                        nodes={layer.nodes}
                        onSelect={selectUnlessDragged}
                        progress={progress}
                        selectedId={selectedId}
                        selectedKey={selectedKey}
                        sharedIds={sharedIds}
                        tracks={tracks}
                      />
                    </MapLayerBox>
                  );
                }
                case "overlay": {
                  return (
                    <MapLayerBox
                      box={box}
                      exposure="contents"
                      key={key}
                      layerView={layerView}
                      viewBox={drawnBounds}
                    >
                      {overlay}
                    </MapLayerBox>
                  );
                }
                default: {
                  return layer satisfies never;
                }
              }
            })}
          </MapPlaneBox>
        ))}
      </figure>
    </div>
  );
};
