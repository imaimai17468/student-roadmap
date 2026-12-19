import type { CSSProperties, ReactNode, RefObject } from "react";
import {
  useCallback,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { categoryLabelSizeOn } from "./category-label.ts";
import { CELEBRATION_TIMELINE } from "./celebration.ts";
import { drawingFor } from "./drawn-view.ts";
import { EdgeBleedFilter } from "./edge-bleed-filter.tsx";
import { edgeDrawingOf } from "./edge-drawing.ts";
import { EDGE_LOCKED } from "./edge.tuning.ts";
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
import type { Point } from "./graph.ts";
import { MapEdges } from "./map-edges.tsx";
import type { MapNodesProps } from "./map-nodes.tsx";
import { MapNodes } from "./map-nodes.tsx";
import { MapSectors } from "./map-sectors.tsx";
import { MAP_OVERSCAN, VIEW_SETTLE_MS } from "./map.tuning.ts";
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
  readonly onViewChange: (update: ViewUpdate) => void;
  /** Drawn over the items, inside the map's pan and zoom. */
  readonly overlay?: ReactNode;
  /** The map's frame on screen, which a pan or a zoom in progress leaves in place. */
  readonly mapRef: RefObject<HTMLDivElement | null>;
  /**
   * The view, which this map follows by moving and scaling its drawing and
   * draws again once the view settles.
   */
  readonly viewStore: ViewStore;
}

const { burst, grow, unlock } = CELEBRATION_TIMELINE;

/** Inline styles that hand the map's stylesheet values through custom properties. */
type MapCustomStyle = CSSProperties & Record<`--${string}`, string>;

/** The celebration's timeline and the locked lines' opacity, which the map's stylesheet reads. */
const MAP_STYLE: MapCustomStyle = {
  "--celebration-burst-delay": `${burst.delay}ms`,
  "--celebration-burst-duration": `${burst.duration}ms`,
  "--celebration-grow-delay": `${grow.delay}ms`,
  "--celebration-grow-duration": `${grow.duration}ms`,
  "--celebration-unlock-delay": `${unlock.delay}ms`,
  "--celebration-unlock-duration": `${unlock.duration}ms`,
  "--edge-locked-opacity": `${EDGE_LOCKED.opacity}`,
};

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
 * The map itself. Its viewBox is the graph's bounds grown `MAP_OVERSCAN`
 * times, inside a box that much larger than the frame, so the frame shows the
 * graph's bounds and the server-rendered page already shows the whole map at
 * any screen size; dragging, pinching, the wheel and the keyboard move the
 * view inside it.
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
  const [drawnView, setDrawnView] = useState(viewStore.getSnapshot);
  const { bounds } = layout;
  const { box, view: svgView } = drawingFor(view, drawnView, bounds, screen);
  if (svgView !== drawnView) {
    setDrawnView(svgView);
  }
  const drawnBounds = grownAround(bounds, MAP_OVERSCAN);
  const boxStyle: MapCustomStyle = {
    "--map-box-scale": `${box.scale}`,
    "--map-box-x": `${box.x}px`,
    "--map-box-y": `${box.y}px`,
    "--map-overscan": `${MAP_OVERSCAN}`,
  };
  const edgeFilterId = useId();
  const plainMarginId = useId();
  const edgeDrawing = edgeDrawingOf(
    svgView,
    bounds,
    screen,
    pixelRatio,
    box.scale
  );
  const sectorStyle: MapCustomStyle = {
    "--category-label-size": `${categoryLabelSizeOn(screen, svgView, bounds)}px`,
  };
  const edgeStyle: MapCustomStyle = {
    "--edge-active-width": `${edgeDrawing.size.activeWidth}`,
    "--edge-locked-dash": `${edgeDrawing.size.dash} ${edgeDrawing.size.gap}`,
    "--edge-width": `${edgeDrawing.size.width}`,
  };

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
      setDrawnView(opened);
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
      const stopSettleWatch = watchViewSettle(
        viewStore,
        setDrawnView,
        {
          clear: (timerId) => {
            window.clearTimeout(timerId);
          },
          start: (callback, delayMs) => window.setTimeout(callback, delayMs),
        },
        VIEW_SETTLE_MS,
        () => isPressed(gesture.current)
      );
      const batch = createViewBatch(onViewChange, {
        cancel: (frameId) => {
          cancelAnimationFrame(frameId);
        },
        request: (callback) => requestAnimationFrame(callback),
      });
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
    [bounds, mapRef, onViewChange, viewStore]
  );

  return (
    <div
      className="relative size-full overflow-clip bg-map-surface"
      data-dotted-surface=""
      data-map-canvas=""
      ref={attachFrame}
    >
      <div data-map-box="" style={boxStyle}>
        <svg
          aria-label={`${PAGE_COPY.title}の全体図`}
          className="size-full"
          preserveAspectRatio="xMidYMid meet"
          style={MAP_STYLE}
          viewBox={`${drawnBounds.x} ${drawnBounds.y} ${drawnBounds.width} ${drawnBounds.height}`}
        >
          <defs>
            <EdgeBleedFilter id={edgeFilterId} region={edgeDrawing.region} />
          </defs>
          <g
            transform={`translate(${svgView.x} ${svgView.y}) scale(${svgView.scale})`}
          >
            <g style={sectorStyle}>
              <MapSectors layout={layout} />
            </g>
            <g
              aria-hidden="true"
              clipPath={`url(#${plainMarginId})`}
              style={edgeStyle}
            >
              <clipPath id={plainMarginId}>
                <path clipRule="evenodd" d={edgeDrawing.plainMargin} />
              </clipPath>
              <MapEdges
                celebration={celebration}
                layout={layout}
                locked={locked}
                selectedId={selectedId}
              />
            </g>
            <g
              aria-hidden="true"
              filter={`url(#${edgeFilterId})`}
              style={edgeStyle}
            >
              <MapEdges
                celebration={celebration}
                layout={layout}
                locked={locked}
                selectedId={selectedId}
              />
            </g>
            <MapNodes
              boxNotes={boxNotes}
              categories={categories}
              celebration={celebration}
              layout={layout}
              locked={locked}
              onSelect={selectUnlessDragged}
              progress={progress}
              selectedId={selectedId}
              selectedKey={selectedKey}
              tracks={tracks}
            />
            {overlay}
          </g>
        </svg>
      </div>
    </div>
  );
};
