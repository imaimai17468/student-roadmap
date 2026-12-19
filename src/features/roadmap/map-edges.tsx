import { memo, useMemo } from "react";
import type { Celebration } from "./celebration.ts";
import { edgeStrokesOf } from "./edge-stroke.ts";
import type { PlacedEdge } from "./graph.ts";
import { edgePath, touchesItem } from "./graph.ts";

/** The lines `edges` between items, each drawn as the strokes its state takes. */
const MapEdgesLayer = ({
  celebration,
  edges,
  locked,
  selectedId,
}: {
  readonly celebration: Celebration;
  readonly edges: readonly PlacedEdge[];
  readonly locked: ReadonlySet<string>;
  readonly selectedId: string;
}) => {
  const edgePaths = useMemo(
    () => new Map(edges.map((edge) => [edge.id, edgePath(edge)])),
    [edges]
  );
  return edges.flatMap((edge) =>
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
  );
};

/**
 * Memoized on props a moving view leaves alone, so drawing the map again at a
 * new view changes the transform around it and none of what it draws.
 */
export const MapEdges = memo(MapEdgesLayer);
