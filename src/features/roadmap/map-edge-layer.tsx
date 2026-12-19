import { memo, useId } from "react";
import type { Celebration } from "./celebration.ts";
import { EdgeBleedFilter } from "./edge-bleed-filter.tsx";
import { edgeDrawingOf } from "./edge-drawing.ts";
import type { Bounds, PlacedEdge } from "./graph.ts";
import type { MapCustomStyle } from "./map-custom-style.ts";
import { MapEdges } from "./map-edges.tsx";
import type { MeasuredScreen, View } from "./viewport.ts";

interface MapEdgeLayerProps {
  /**
   * How much the box holding the filtered lines' layer is scaled now, which
   * the filter's area follows.
   */
  readonly filteredBoxScale: number;
  /** The view the filtered lines' layer is drawn at, which the filter's area follows. */
  readonly filteredView: View;
  readonly celebration: Celebration;
  readonly edges: readonly PlacedEdge[];
  /**
   * Which copy of the lines the layer draws: `edges`, inside the area the ink
   * filter covers, or `edgeMargin`, the band past it out to the overscan's
   * edge, drawn without the filter.
   */
  readonly kind: "edgeMargin" | "edges";
  /** The view the layer is drawn at. */
  readonly layerView: View;
  readonly locked: ReadonlySet<string>;
  readonly pixelRatio: number;
  readonly screen: MeasuredScreen;
  readonly selectedId: string;
  /** The graph's bounds, which the map's SVGs are laid out around. */
  readonly viewBox: Bounds;
}

/** A layer of the map's lines, at the widths and dashes `layerView` draws them at. */
const MapEdgeLayerDrawing = ({
  celebration,
  edges,
  filteredBoxScale,
  filteredView,
  kind,
  layerView,
  locked,
  pixelRatio,
  screen,
  selectedId,
  viewBox,
}: MapEdgeLayerProps) => {
  // The filter or the clip path the lines refer to, defined in this layer's
  // own SVG.
  const referenceId = useId();
  const edgeDrawing = edgeDrawingOf(
    layerView,
    { boxScale: filteredBoxScale, view: filteredView },
    viewBox,
    screen,
    pixelRatio
  );
  const edgeStyle: MapCustomStyle = {
    "--edge-active-width": `${edgeDrawing.size.activeWidth}`,
    "--edge-locked-dash": `${edgeDrawing.size.dash} ${edgeDrawing.size.gap}`,
    "--edge-width": `${edgeDrawing.size.width}`,
  };
  const lines = (
    <MapEdges
      celebration={celebration}
      edges={edges}
      locked={locked}
      selectedId={selectedId}
    />
  );
  if (kind === "edges") {
    return (
      <>
        <defs>
          <EdgeBleedFilter id={referenceId} region={edgeDrawing.region} />
        </defs>
        <g filter={`url(#${referenceId})`} style={edgeStyle}>
          {lines}
        </g>
      </>
    );
  }
  return (
    <g clipPath={`url(#${referenceId})`} style={edgeStyle}>
      <clipPath id={referenceId}>
        <path clipRule="evenodd" d={edgeDrawing.plainMargin} />
      </clipPath>
      {lines}
    </g>
  );
};

/**
 * Memoized, so that a layer of lines renders again only when its drawing, the
 * filtered lines' drawing or the scale of their box changes, and not on each
 * frame of a pan.
 */
export const MapEdgeLayer = memo(MapEdgeLayerDrawing);
