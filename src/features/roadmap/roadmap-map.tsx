import type { CSSProperties, ReactNode, RefObject } from "react";
import { useCallback, useId, useMemo, useRef } from "react";
import type { Celebration } from "./celebration.ts";
import {
  CELEBRATION_TIMELINE,
  nodeCelebrationOf,
  shownStatusOf,
} from "./celebration.ts";
import { boxPlaceOf } from "./detail-meta.ts";
import { EdgeBleedFilter } from "./edge-bleed-filter.tsx";
import { edgeStrokesOf } from "./edge-stroke.ts";
import { EDGE_LOCKED } from "./edge.tuning.ts";
import type { Gesture } from "./gesture.ts";
import {
  IDLE_GESTURE,
  isDragging,
  pointerMoveOf,
  pressPointer,
  releasePointer,
  trackPointer,
} from "./gesture.ts";
import type { Category, GraphLayout, Point, Track } from "./graph.ts";
import { edgePath, sectorPath, sharedIdsOf, touchesItem } from "./graph.ts";
import { CATEGORY_LABEL } from "./map.tuning.ts";
import type { Progress } from "./progress.ts";
import { statusOf } from "./progress.ts";
import { RoadmapNode } from "./roadmap-node.tsx";
import { PAGE_COPY } from "./roadmap-ui.content.ts";
import type { View, ViewUpdate } from "./viewport.ts";
import {
  clientToViewBox,
  initialView,
  wheelFactor,
  zoomAt,
} from "./viewport.ts";
import "./roadmap.css";

export interface RoadmapMapProps {
  readonly celebration: Celebration;
  readonly layout: GraphLayout;
  readonly locked: ReadonlySet<string>;
  /** Called with the key of the box picked. */
  readonly onSelect: (key: string) => void;
  readonly onViewChange: (update: ViewUpdate) => void;
  /** Drawn over the items, inside the map's pan and zoom. */
  readonly overlay?: ReactNode;
  readonly progress: Progress;
  readonly selectedId: string;
  /** The key of the open item's box the view follows. */
  readonly selectedKey: string;
  /** What a screen reader hears after a box's state, by box key. */
  readonly boxNotes: ReadonlyMap<string, readonly string[]>;
  readonly svgRef: RefObject<SVGSVGElement | null>;
  readonly categories: readonly Category[];
  /** The tracks, whose names and categories name and colour the boxes that sit in them. */
  readonly tracks: readonly Track[];
  readonly view: View;
}

const { burst, grow, unlock } = CELEBRATION_TIMELINE;

/** The celebration's timeline and the locked lines' look, which the map's stylesheet reads. */
const MAP_STYLE: CSSProperties & Record<`--${string}`, string> = {
  "--celebration-burst-delay": `${burst.delay}ms`,
  "--celebration-burst-duration": `${burst.duration}ms`,
  "--celebration-grow-delay": `${grow.delay}ms`,
  "--celebration-grow-duration": `${grow.duration}ms`,
  "--celebration-unlock-delay": `${unlock.delay}ms`,
  "--celebration-unlock-duration": `${unlock.duration}ms`,
  "--edge-locked-dash": `${EDGE_LOCKED.dash} ${EDGE_LOCKED.gap}`,
  "--edge-locked-opacity": `${EDGE_LOCKED.opacity}`,
};

const clientPoint = (event: { clientX: number; clientY: number }): Point => ({
  x: event.clientX,
  y: event.clientY,
});

/**
 * The map itself. Its viewBox is the graph's bounds, so the server-rendered
 * page already shows the whole map at any screen size; dragging, pinching,
 * the wheel and the keyboard move the view inside it.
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
  svgRef,
  categories,
  tracks,
  view,
}: RoadmapMapProps) => {
  const gesture = useRef<Gesture>(IDLE_GESTURE);
  const { bounds } = layout;
  const edgeFilterId = useId();
  // The view changes on every pointer move while the layout does not, so the
  // lines are drawn once per layout.
  const edgePaths = useMemo(
    () => new Map(layout.edges.map((edge) => [edge.id, edgePath(edge)])),
    [layout]
  );

  const sharedIds = useMemo(() => sharedIdsOf(layout.nodes), [layout]);

  const selectUnlessDragged = (key: string) => {
    if (!isDragging(gesture.current)) {
      onSelect(key);
    }
  };

  const attachSvg = useCallback(
    (element: SVGSVGElement) => {
      svgRef.current = element;
      const toViewBox = (client: Point): Point =>
        clientToViewBox(client, bounds, element.getBoundingClientRect());
      onViewChange(() =>
        initialView(bounds, element.getBoundingClientRect(), { x: 0, y: 0 })
      );
      const handleWheel = (event: WheelEvent) => {
        event.preventDefault();
        const anchor = toViewBox(clientPoint(event));
        onViewChange((current) =>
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
          onViewChange(move.update);
        }
      };
      const handlePointerUp = (event: PointerEvent) => {
        gesture.current = releasePointer(gesture.current, event.pointerId);
      };
      const handleKeyDown = () => {
        gesture.current = IDLE_GESTURE;
      };
      element.addEventListener("wheel", handleWheel, { passive: false });
      element.addEventListener("pointerdown", handlePointerDown);
      element.addEventListener("pointermove", handlePointerMove);
      element.addEventListener("pointerup", handlePointerUp);
      element.addEventListener("pointercancel", handlePointerUp);
      element.addEventListener("keydown", handleKeyDown);
      return () => {
        element.removeEventListener("wheel", handleWheel);
        element.removeEventListener("pointerdown", handlePointerDown);
        element.removeEventListener("pointermove", handlePointerMove);
        element.removeEventListener("pointerup", handlePointerUp);
        element.removeEventListener("pointercancel", handlePointerUp);
        element.removeEventListener("keydown", handleKeyDown);
        svgRef.current = null;
      };
    },
    [bounds, onViewChange, svgRef]
  );

  return (
    <svg
      aria-label={`${PAGE_COPY.title}の全体図`}
      className="size-full bg-map-surface"
      data-dotted-surface=""
      data-map-canvas=""
      preserveAspectRatio="xMidYMid meet"
      ref={attachSvg}
      style={MAP_STYLE}
      viewBox={`${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}`}
    >
      <defs>
        <EdgeBleedFilter id={edgeFilterId} />
      </defs>
      <g transform={`translate(${view.x} ${view.y}) scale(${view.scale})`}>
        <g aria-hidden="true" data-map-part="sectors">
          {layout.sectors.map((sector) => (
            <g data-category={sector.category} key={sector.category}>
              <path d={sectorPath(sector)} data-map-part="sector" />
              <text
                data-map-part="category-label"
                fontSize={CATEGORY_LABEL.fontSize}
                letterSpacing={`${CATEGORY_LABEL.letterSpacing}em`}
                x={sector.labelAt.x.toFixed(1)}
                y={sector.labelAt.y.toFixed(1)}
              >
                {sector.label}
              </text>
            </g>
          ))}
        </g>
        <g aria-hidden="true" filter={`url(#${edgeFilterId})`}>
          {layout.edges.flatMap((edge) =>
            edgeStrokesOf(edge, celebration, locked).map((stroke) => (
              <path
                d={edgePaths.get(edge.id)}
                data-active={touchesItem(edge, selectedId)}
                data-edge-part={edge.part}
                data-map-edge={edge.kind}
                key={stroke.key}
                {...stroke.attributes}
              />
            ))
          )}
        </g>
        {layout.nodes.map((placed) => {
          const place = boxPlaceOf(
            placed.track,
            placed.node,
            tracks,
            categories
          );
          return (
            <RoadmapNode
              category={place.category}
              celebration={nodeCelebrationOf(celebration, placed.node.id)}
              trackLabel={place.trackLabel}
              isLocked={locked.has(placed.node.id)}
              isCurrent={placed.key === selectedKey}
              isSelected={placed.node.id === selectedId}
              isShared={sharedIds.has(placed.node.id)}
              key={placed.key}
              notes={boxNotes.get(placed.key) ?? []}
              onSelect={selectUnlessDragged}
              placed={placed}
              shownStatus={shownStatusOf(
                celebration,
                placed.node.id,
                statusOf(progress, placed.node.id)
              )}
              status={statusOf(progress, placed.node.id)}
            />
          );
        })}
        {overlay}
      </g>
    </svg>
  );
};
