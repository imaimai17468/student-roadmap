import { memo } from "react";
import type { Celebration } from "./celebration.ts";
import { edgeDrawingOf } from "./edge-drawing.ts";
import { edgeSizeOn } from "./edge-size.ts";
import type { Bounds, PlacedEdge } from "./graph.ts";
import type { MapCustomStyle } from "./map-custom-style.ts";
import { MapEdgeSketch } from "./map-edge-sketch.tsx";
import { MapEdges } from "./map-edges.tsx";
import type { MeasuredScreen, View } from "./viewport.ts";

interface MapEdgeLayerProps {
  readonly celebration: Celebration;
  /** The items that are done, whose lines are drawn solid. */
  readonly doneIds: ReadonlySet<string>;
  readonly edges: readonly PlacedEdge[];
  /** The view the layer is drawn at. */
  readonly layerView: View;
  readonly screen: MeasuredScreen;
  readonly selectedId: string;
  /** The graph's bounds, which the map's SVGs are laid out around. */
  readonly viewBox: Bounds;
}

/** A layer of the map's lines, at the widths and dashes `layerView` draws them at. */
const MapEdgeLayerDrawing = ({
  celebration,
  doneIds,
  edges,
  layerView,
  screen,
  selectedId,
  viewBox,
}: MapEdgeLayerProps) => {
  const size = edgeSizeOn(layerView, viewBox, screen);
  const drawing = edgeDrawingOf(edges, screen);
  const edgeStyle: MapCustomStyle = {
    "--edge-active-width": `${size.activeWidth}`,
    "--edge-dash-pattern": `${size.dash} ${size.gap}`,
    "--edge-width": `${size.width}`,
  };
  return (
    <g style={edgeStyle}>
      {drawing.kind === "sketch" && <MapEdgeSketch path={drawing.path} />}
      {drawing.kind === "strokes" && (
        <MapEdges
          celebration={celebration}
          doneIds={doneIds}
          edges={edges}
          selectedId={selectedId}
        />
      )}
    </g>
  );
};

/**
 * Memoized, so that a layer of lines renders again only when its drawing
 * changes, and not on each frame of a pan.
 */
export const MapEdgeLayer = memo(MapEdgeLayerDrawing);
