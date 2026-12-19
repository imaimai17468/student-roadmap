import { memo, useMemo } from "react";
import type { Celebration } from "./celebration.ts";
import { nodeCelebrationOf, shownStatusOf } from "./celebration.ts";
import { boxPlaceOf } from "./detail-meta.ts";
import type { Category, GraphLayout, Track } from "./graph.ts";
import { sharedIdsOf } from "./graph.ts";
import type { Progress } from "./progress.ts";
import { statusOf } from "./progress.ts";
import { RoadmapNode } from "./roadmap-node.tsx";

export interface MapNodesProps {
  /** What a screen reader hears after a box's state, by box key. */
  readonly boxNotes: ReadonlyMap<string, readonly string[]>;
  readonly categories: readonly Category[];
  readonly celebration: Celebration;
  readonly layout: GraphLayout;
  readonly locked: ReadonlySet<string>;
  /** Called with the key of the box picked. */
  readonly onSelect: (key: string) => void;
  readonly progress: Progress;
  readonly selectedId: string;
  /** The key of the open item's box, which the view follows. */
  readonly selectedKey: string;
  /** The tracks, whose names and categories name and colour the boxes that sit in them. */
  readonly tracks: readonly Track[];
}

/** One box per place an item sits on the map. */
const MapNodesLayer = ({
  boxNotes,
  categories,
  celebration,
  layout,
  locked,
  onSelect,
  progress,
  selectedId,
  selectedKey,
  tracks,
}: MapNodesProps) => {
  const sharedIds = useMemo(() => sharedIdsOf(layout.nodes), [layout]);
  return layout.nodes.map((placed) => {
    const place = boxPlaceOf(placed.track, placed.node, tracks, categories);
    const status = statusOf(progress, placed.node.id);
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
        onSelect={onSelect}
        placed={placed}
        shownStatus={shownStatusOf(celebration, placed.node.id, status)}
        status={status}
      />
    );
  });
};

/**
 * Memoized on props a moving view leaves alone, so drawing the map again at a
 * new view changes the transform around it and none of what it draws.
 */
export const MapNodes = memo(MapNodesLayer);
