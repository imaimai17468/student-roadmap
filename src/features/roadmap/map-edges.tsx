import { memo, useMemo } from "react";
import type { Celebration } from "./celebration.ts";
import { edgeStrokesOf } from "./edge-stroke.ts";
import type { PlacedEdge } from "./graph.ts";
import { edgePath, touchesItem } from "./graph.ts";

/**
 * The coats each stroke is painted in, bottom first: the ink's faint, wider
 * halo and the ink. Every halo goes down before any ink, so no line's halo
 * veils another line's ink.
 */
type Coat = "halo" | "ink";

const COATS: readonly Coat[] = ["halo", "ink"];

/** The lines `edges` between items, each drawn as the strokes its state takes. */
const MapEdgesLayer = ({
  celebration,
  doneIds,
  edges,
  selectedId,
}: {
  readonly celebration: Celebration;
  readonly doneIds: ReadonlySet<string>;
  readonly edges: readonly PlacedEdge[];
  readonly selectedId: string;
}) => {
  const edgePaths = useMemo(
    () => new Map(edges.map((edge) => [edge.id, edgePath(edge)])),
    [edges]
  );
  const strokes = edges.flatMap((edge) =>
    edgeStrokesOf(edge, celebration, doneIds).map((stroke) => ({
      edge,
      stroke,
    }))
  );
  return COATS.flatMap((coat) =>
    strokes.map(({ edge, stroke }) => (
      <path
        d={edgePaths.get(edge.id)}
        data-active={touchesItem(edge, selectedId)}
        data-edge-coat={coat}
        data-edge-part={edge.part}
        data-map-edge={edge.kind}
        key={`${coat}:${stroke.key}`}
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
