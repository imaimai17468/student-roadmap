import { memo, useMemo } from "react";
import type { Celebration } from "./celebration.ts";
import { edgeStrokesOf } from "./edge-stroke.ts";
import type { GraphLayout } from "./graph.ts";
import { edgePath, touchesItem } from "./graph.ts";

/** The lines between items, each drawn as the strokes its state takes. */
const MapEdgesLayer = ({
  celebration,
  layout,
  locked,
  selectedId,
}: {
  readonly celebration: Celebration;
  readonly layout: GraphLayout;
  readonly locked: ReadonlySet<string>;
  readonly selectedId: string;
}) => {
  const edgePaths = useMemo(
    () => new Map(layout.edges.map((edge) => [edge.id, edgePath(edge)])),
    [layout]
  );
  return layout.edges.flatMap((edge) =>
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
