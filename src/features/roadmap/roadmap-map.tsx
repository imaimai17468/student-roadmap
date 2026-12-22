import type { ReactNode, RefObject } from "react";
import {
  useCallback,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { BranchMotionStore } from "./branch-motion-store.ts";
import { drawnMapOf, leavingOf, motionAmong } from "./branch-motion.ts";
import type { ShownBranchToggle } from "./branch-toggle-shape.ts";
import {
  branchToggleGrowthOn,
  branchToggleTopOf,
} from "./branch-toggle-shape.ts";
import { BranchToggle } from "./branch-toggle.tsx";
import { BROWSER_FRAMES, BROWSER_TIMER } from "./browser-scheduler.ts";
import { categoryLabelSizeOn } from "./category-label.ts";
import { boxPlaceOf } from "./detail-meta.ts";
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
import { mapLayersOf, PLANE_OF_LAYER, shownLayersOf } from "./map-layers.ts";
import { MapNodes } from "./map-nodes.tsx";
import type { MapNodesProps } from "./map-nodes.tsx";
import { MapPlaneBox } from "./map-plane-box.tsx";
import { MapSectors } from "./map-sectors.tsx";
import {
  MAP_LAYER_COUNTS,
  MAP_OVERSCAN,
  VIEW_SETTLE_MS,
} from "./map.tuning.ts";
import type { Motion } from "./motion.ts";
import { PAGE_COPY } from "./roadmap-ui.content.ts";
import type { ShownMap } from "./shown-map.ts";
import { createViewBatch } from "./view-batch.ts";
import { watchViewSettle } from "./view-settle.ts";
import type { ViewStore } from "./view-store.ts";
import type { MeasuredScreen, Size, View, ViewUpdate } from "./viewport.ts";
import {
  clientToViewBox,
  grownAround,
  openingView,
  measuredScreenOf,
  UNMEASURED_SCREEN,
  wheelFactor,
  zoomAt,
} from "./viewport.ts";
import "./roadmap.css";

interface RoadmapMapProps extends Omit<MapNodesProps, "branchMotion"> {
  /**
   * The motions of branches the reader opens and closes, which this map
   * follows on its own, so a step of one draws the map alone again.
   */
  readonly branchMotions: Pick<BranchMotionStore, "getSnapshot" | "subscribe">;
  /** The toggle of the open item's branch, drawn over everything else on the map. */
  readonly branchToggle: ShownBranchToggle;
  /** How the toggle of the open item's branch comes in. */
  readonly branchToggleMotion: Motion;
  readonly layout: GraphLayout;
  readonly onViewChange: (update: ViewUpdate) => void;
  /** Called with the data attributes of an element on the map that takes keyboard focus. */
  readonly onFocusBox: (dataset: DOMStringMap) => void;
  /** Called with the key of the box whose branch the reader shows or hides. */
  readonly onToggleBranch: (key: string) => void;
  /**
   * Called with the view and the map's size on screen once the view comes to
   * rest, when the map is first measured, and when its size changes.
   */
  readonly onViewSettle: (view: View, screen: Size) => void;
  /**
   * Draws what goes over the items, inside the map's pan and zoom, under the
   * toggle of the open item's branch, given how many times that toggle is
   * grown at the zoom on screen.
   */
  readonly renderOverlay: (toggleGrowth: number) => ReactNode;
  /** The map's frame on screen, which a pan or a zoom in progress leaves in place. */
  readonly mapRef: RefObject<HTMLDivElement | null>;
  /** The boxes and lines of `layout` drawn, with the branches below the boxes. */
  readonly shown: ShownMap;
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
  branchMotions,
  branchOpening,
  branchToggle,
  branchToggleMotion,
  celebration,
  layout,
  locked,
  onSelect,
  onToggleBranch,
  onFocusBox,
  onViewChange,
  onViewSettle,
  renderOverlay,
  progress,
  selectedId,
  selectedKey,
  mapRef,
  shown: shownMap,
  categories,
  tracks,
  viewStore,
}: RoadmapMapProps) => {
  const view = useSyncExternalStore(
    viewStore.subscribe,
    viewStore.getSnapshot,
    viewStore.getSnapshot
  );
  const branchMotion = useSyncExternalStore(
    branchMotions.subscribe,
    branchMotions.getSnapshot,
    branchMotions.getSnapshot
  );
  const gesture = useRef<Gesture>(IDLE_GESTURE);
  const [screen, setScreen] = useState<MeasuredScreen>(UNMEASURED_SCREEN);
  const { bounds } = layout;
  const sharedIds = useMemo(() => sharedIdsOf(layout.nodes), [layout]);
  const wholeLayers = useMemo(
    () => mapLayersOf(layout, MAP_LAYER_COUNTS),
    [layout]
  );
  // What a closing branch hides stays drawn until it has shrunk away. The
  // drawing changes only when what leaves does, so the layers, and the layers
  // of boxes a motion leaves alone, are not drawn again on its steps.
  const leaving = leavingOf(branchMotion);
  const drawnMap = useMemo(
    () => drawnMapOf(layout, shownMap, leaving),
    [layout, leaving, shownMap]
  );
  const layers = useMemo(
    () => shownLayersOf(wholeLayers, drawnMap),
    [wholeLayers, drawnMap]
  );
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

  // A press that dragged the map and ends over a box neither opens the box
  // nor toggles its branch.
  const unlessDragged = useCallback(
    (action: "select" | "toggle", key: string) => {
      if (!isDragging(gesture.current)) {
        ({ select: onSelect, toggle: onToggleBranch })[action](key);
      }
    },
    [onSelect, onToggleBranch]
  );
  const selectUnlessDragged = useCallback(
    (key: string) => {
      unlessDragged("select", key);
    },
    [unlessDragged]
  );
  const toggleUnlessDragged = useCallback(
    (key: string) => {
      unlessDragged("toggle", key);
    },
    [unlessDragged]
  );

  // The frame stays in place while the box inside it moves and scales, so
  // pointer positions and the map's box on screen are read from the frame.
  const attachFrame = useCallback(
    (element: HTMLDivElement) => {
      mapRef.current = element;
      const toViewBox = (client: Point): Point =>
        clientToViewBox(client, bounds, element.getBoundingClientRect());
      const sizeOnScreen = (): Size => {
        const { height, width } = element.getBoundingClientRect();
        return { height, width };
      };
      const opening = sizeOnScreen();
      const opened = openingView(bounds, opening);
      onViewChange(() => opened);
      onViewSettle(opened, opening);
      setDrawnLayers((drawn) => drawnLayersOf(drawn.views.map(() => opened)));
      setScreen(measuredScreenOf(opening));
      const frames = BROWSER_FRAMES;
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
        (settled) => {
          onViewSettle(settled, sizeOnScreen());
          catchUp.start(settled);
        },
        BROWSER_TIMER,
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
      const handleFocusIn = (event: FocusEvent) => {
        if (event.target instanceof SVGElement) {
          onFocusBox(event.target.dataset);
        }
      };
      const screenObserver = new ResizeObserver(() => {
        const size = sizeOnScreen();
        onViewSettle(viewStore.getSnapshot(), size);
        setScreen(measuredScreenOf(size));
      });
      screenObserver.observe(element);
      element.addEventListener("wheel", handleWheel, { passive: false });
      element.addEventListener("pointerdown", handlePointerDown);
      element.addEventListener("pointermove", handlePointerMove);
      // A pointer released over the panel or the controls is let go too.
      window.addEventListener("pointerup", handlePointerUp);
      window.addEventListener("pointercancel", handlePointerUp);
      element.addEventListener("keydown", handleKeyDown);
      element.addEventListener("focusin", handleFocusIn);
      element.addEventListener("touchmove", holdPageStill, { passive: false });
      return () => {
        stopSettleWatch();
        catchUp.stop();
        batch.cancel();
        screenObserver.disconnect();
        element.removeEventListener("touchmove", holdPageStill);
        element.removeEventListener("wheel", handleWheel);
        element.removeEventListener("pointerdown", handlePointerDown);
        element.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
        window.removeEventListener("pointercancel", handlePointerUp);
        element.removeEventListener("keydown", handleKeyDown);
        element.removeEventListener("focusin", handleFocusIn);
        mapRef.current = null;
      };
    },
    [
      bounds,
      layerCount,
      mapRef,
      onFocusBox,
      onViewChange,
      onViewSettle,
      viewStore,
    ]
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
                case "edges": {
                  return (
                    <MapLayerBox
                      box={box}
                      exposure="hidden"
                      key={key}
                      layerView={layerView}
                      viewBox={drawnBounds}
                    >
                      <MapEdgeLayer
                        branchMotion={branchMotion}
                        celebration={celebration}
                        edges={layer.edges}
                        layerView={layerView}
                        locked={locked}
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
                        branchMotion={motionAmong(branchMotion, layer.nodes)}
                        branchOpening={branchOpening}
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
                  const branchToggleGrowth = branchToggleGrowthOn(
                    screen,
                    layerView,
                    bounds
                  );
                  return (
                    <MapLayerBox
                      box={box}
                      exposure="contents"
                      key={key}
                      layerView={layerView}
                      viewBox={drawnBounds}
                    >
                      {renderOverlay(branchToggleGrowth)}
                      {branchToggle.kind === "shown" && (
                        <BranchToggle
                          at={branchToggleTopOf(
                            branchToggle.box,
                            branchToggleGrowth
                          )}
                          boxKey={branchToggle.box.key}
                          category={
                            boxPlaceOf(
                              branchToggle.box.track,
                              branchToggle.box.node,
                              tracks,
                              categories
                            ).category
                          }
                          growth={branchToggleGrowth}
                          key={branchToggle.box.key}
                          mark={branchToggle.mark}
                          motion={branchToggleMotion}
                          onToggle={toggleUnlessDragged}
                          title={branchToggle.box.node.title}
                        />
                      )}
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
