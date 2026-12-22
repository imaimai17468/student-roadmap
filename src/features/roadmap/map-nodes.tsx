import { Fragment, memo } from "react";
import { branchToggleAt } from "./branch-toggle-shape.ts";
import { BranchToggle } from "./branch-toggle.tsx";
import type { Celebration } from "./celebration.ts";
import { nodeCelebrationOf, shownStatusOf } from "./celebration.ts";
import { boxPlaceOf } from "./detail-meta.ts";
import type { Category, PlacedNode, Track } from "./graph.ts";
import type { Progress } from "./progress.ts";
import { statusOf } from "./progress.ts";
import { RoadmapNode } from "./roadmap-node.tsx";
import type { BranchMark } from "./shown-map.ts";

export interface MapNodesProps {
  /** What a screen reader hears after a box's state, by box key. */
  readonly boxNotes: ReadonlyMap<string, readonly string[]>;
  readonly categories: readonly Category[];
  readonly celebration: Celebration;
  readonly locked: ReadonlySet<string>;
  /** Called with the key of the box picked. */
  readonly onSelect: (key: string) => void;
  /** Called with the key of the box whose branch the reader shows or hides. */
  readonly onToggleBranch: (key: string) => void;
  readonly progress: Progress;
  readonly selectedId: string;
  /** The key of the open item's box, which the view follows. */
  readonly selectedKey: string;
  /** The tracks, whose names and categories name and colour the boxes that sit in them. */
  readonly tracks: readonly Track[];
}

/**
 * One box for each of `nodes`, the places items sit on the map, each followed
 * by the toggle of the branch below it where `branches` marks one.
 */
const MapNodesLayer = ({
  boxNotes,
  branches,
  categories,
  celebration,
  locked,
  nodes,
  onSelect,
  onToggleBranch,
  progress,
  selectedId,
  selectedKey,
  sharedIds,
  tracks,
}: MapNodesProps & {
  /** The mark of each box's branch, by box key, for the boxes that have one. */
  readonly branches: ReadonlyMap<string, BranchMark>;
  readonly nodes: readonly PlacedNode[];
  /** The items with a box under more than one parent, among all the map's boxes. */
  readonly sharedIds: ReadonlySet<string>;
}) =>
  nodes.map((placed) => {
    const place = boxPlaceOf(placed.track, placed.node, tracks, categories);
    const status = statusOf(progress, placed.node.id);
    const branch = branches.get(placed.key);
    return (
      <Fragment key={placed.key}>
        <RoadmapNode
          category={place.category}
          celebration={nodeCelebrationOf(celebration, placed.node.id)}
          trackLabel={place.trackLabel}
          isLocked={locked.has(placed.node.id)}
          isCurrent={placed.key === selectedKey}
          isSelected={placed.node.id === selectedId}
          isShared={sharedIds.has(placed.node.id)}
          notes={boxNotes.get(placed.key) ?? []}
          onSelect={onSelect}
          placed={placed}
          shownStatus={shownStatusOf(celebration, placed.node.id, status)}
          status={status}
        />
        {branch !== undefined && (
          <BranchToggle
            at={branchToggleAt(placed)}
            boxKey={placed.key}
            category={place.category}
            mark={branch}
            onToggle={onToggleBranch}
            title={placed.node.title}
          />
        )}
      </Fragment>
    );
  });

/**
 * Memoized on props a moving view leaves alone, so drawing the map again at a
 * new view changes the transform around it and none of what it draws.
 */
export const MapNodes = memo(MapNodesLayer);
