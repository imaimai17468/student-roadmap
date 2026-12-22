import { memo } from "react";
import type { BranchMotion } from "./branch-motion.ts";
import { boxRevealOf } from "./branch-motion.ts";
import type { BranchOpening } from "./branch-opening.ts";
import { openCauseOf } from "./branch-opening.ts";
import type { Celebration } from "./celebration.ts";
import { nodeCelebrationOf, shownStatusOf } from "./celebration.ts";
import { boxPlaceOf } from "./detail-meta.ts";
import type { Category, PlacedNode, Track } from "./graph.ts";
import type { Progress } from "./progress.ts";
import { statusOf } from "./progress.ts";
import { RoadmapNode } from "./roadmap-node.tsx";

export interface MapNodesProps {
  /** The boxes and lines moving because a branch opened or closed. */
  readonly branchMotion: BranchMotion;
  /** The branches the last change to the map opened, and what opened them. */
  readonly branchOpening: BranchOpening;
  /** What a screen reader hears after a box's state, by box key. */
  readonly boxNotes: ReadonlyMap<string, readonly string[]>;
  readonly categories: readonly Category[];
  readonly celebration: Celebration;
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

/** One box for each of `nodes`, the places items sit on the map. */
const MapNodesLayer = ({
  boxNotes,
  branchMotion,
  branchOpening,
  categories,
  celebration,
  locked,
  nodes,
  onSelect,
  progress,
  selectedId,
  selectedKey,
  sharedIds,
  tracks,
}: MapNodesProps & {
  readonly nodes: readonly PlacedNode[];
  /** The items with a box under more than one parent, among all the map's boxes. */
  readonly sharedIds: ReadonlySet<string>;
}) =>
  nodes.map((placed) => {
    const place = boxPlaceOf(placed.track, placed.node, tracks, categories);
    const status = statusOf(progress, placed.node.id);
    return (
      <RoadmapNode
        branchOpenedBy={openCauseOf(branchOpening, placed.key)}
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
        reveal={boxRevealOf(branchMotion, placed.key)}
        shownStatus={shownStatusOf(celebration, placed.node.id, status)}
        status={status}
      />
    );
  });

/**
 * Memoized on props a moving view leaves alone, so drawing the map again at a
 * new view changes the transform around it and none of what it draws.
 */
export const MapNodes = memo(MapNodesLayer);
