import type { RefObject } from "react";
import { useCallback, useRef } from "react";
import type { Gesture } from "./gesture.ts";
import {
  IDLE_GESTURE,
  isDragging,
  pointerMoveOf,
  pressPointer,
  releasePointer,
  trackPointer,
} from "./gesture.ts";
import type { GraphLayout, Point, TrackId } from "./graph.ts";
import { edgePath } from "./graph.ts";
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
  readonly layout: GraphLayout;
  readonly locked: ReadonlySet<string>;
  readonly onSelect: (id: string) => void;
  readonly onViewChange: (update: ViewUpdate) => void;
  readonly progress: Progress;
  readonly selectedId: string;
  readonly svgRef: RefObject<SVGSVGElement | null>;
  readonly trackLabels: ReadonlyMap<TrackId, string>;
  readonly view: View;
}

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
  layout,
  locked,
  onSelect,
  onViewChange,
  progress,
  selectedId,
  svgRef,
  trackLabels,
  view,
}: RoadmapMapProps) => {
  const gesture = useRef<Gesture>(IDLE_GESTURE);
  const { bounds } = layout;

  const selectUnlessDragged = (id: string) => {
    if (!isDragging(gesture.current)) {
      onSelect(id);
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
      viewBox={`${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}`}
    >
      <g transform={`translate(${view.x} ${view.y}) scale(${view.scale})`}>
        <g aria-hidden="true">
          {layout.edges.map((edge) => (
            <path
              d={edgePath(edge)}
              data-active={
                edge.sourceId === selectedId || edge.targetId === selectedId
              }
              data-map-edge={edge.kind}
              key={edge.id}
            />
          ))}
        </g>
        {layout.nodes.map((placed) => (
          <RoadmapNode
            trackLabel={trackLabels.get(placed.node.track) ?? ""}
            isLocked={locked.has(placed.node.id)}
            isSelected={placed.node.id === selectedId}
            key={placed.node.id}
            onSelect={selectUnlessDragged}
            placed={placed}
            status={statusOf(progress, placed.node.id)}
          />
        ))}
      </g>
    </svg>
  );
};
