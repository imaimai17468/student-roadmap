import { memo } from "react";
import type { BranchMotion } from "./branch-motion.ts";
import type { Celebration } from "./celebration.ts";
import { edgeSizeOn } from "./edge-size.ts";
import type { Bounds, PlacedEdge } from "./graph.ts";
import type { MapCustomStyle } from "./map-custom-style.ts";
import { MapEdges } from "./map-edges.tsx";
import type { MeasuredScreen, View } from "./viewport.ts";

interface MapEdgeLayerProps {
  /** The boxes and lines moving because a branch opened or closed. */
  readonly branchMotion: BranchMotion;
  readonly celebration: Celebration;
  readonly edges: readonly PlacedEdge[];
  /** The view the layer is drawn at. */
  readonly layerView: View;
  readonly locked: ReadonlySet<string>;
  readonly screen: MeasuredScreen;
  readonly selectedId: string;
  /** The graph's bounds, which the map's SVGs are laid out around. */
  readonly viewBox: Bounds;
}

/** A layer of the map's lines, at the widths and dashes `layerView` draws them at. */
const MapEdgeLayerDrawing = ({
  branchMotion,
  celebration,
  edges,
  layerView,
  locked,
  screen,
  selectedId,
  viewBox,
}: MapEdgeLayerProps) => {
  const size = edgeSizeOn(layerView, viewBox, screen);
  const edgeStyle: MapCustomStyle = {
    "--edge-active-width": `${size.activeWidth}`,
    "--edge-locked-dash": `${size.dash} ${size.gap}`,
    "--edge-width": `${size.width}`,
  };
  return (
    <g style={edgeStyle}>
      <MapEdges
        branchMotion={branchMotion}
        celebration={celebration}
        edges={edges}
        locked={locked}
        selectedId={selectedId}
      />
    </g>
  );
};

/**
 * Memoized, so that a layer of lines renders again only when its drawing
 * changes, and not on each frame of a pan.
 */
export const MapEdgeLayer = memo(MapEdgeLayerDrawing);
