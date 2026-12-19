import type { ReactNode } from "react";
import { Burst } from "./burst.tsx";
import type { NodeCelebration } from "./celebration.ts";
import type { CategoryId, PlacedNode, Point } from "./graph.ts";
import { labelLines, nodeRoleOf } from "./graph.ts";
import { nodeStateOf } from "./lock.ts";
import { BOX_RECT, NODE_SIZE } from "./map.tuning.ts";
import { nodeAriaLabel } from "./node-aria-label.ts";
import type { Status } from "./progress.ts";
import { NODE_STATE_LABELS } from "./roadmap-ui.content.ts";

const LABEL_CHARS = 10;

/** How far, in graph units, the second box of a shared item sits below and right of its own. */
const STACK_OFFSET = 6;

const LINE_HEIGHT = 19;
const MARK_X = -NODE_SIZE.width / 2 + 20;
const LABEL_X = MARK_X + 18;

/**
 * The mark at a node's left edge, centred on the point it is handed, which
 * tells the statuses apart by shape as well as by fill: an empty ring, a
 * half-filled ring, a filled circle with a check, and, for a reflection item
 * touched, a ring around a dot, which has no check because such an item is
 * never finished. Its parts take the point
 * itself rather than sitting in a translated group, because each group with a
 * transform of its own adds to what the browser recomposes on every frame the
 * map moves.
 */
const STATUS_MARKS = {
  doing: (at) => (
    <>
      <circle cx={at.x} cy={at.y} data-map-part="mark" r="8" />
      <path
        d={`M ${at.x} ${at.y - 8} a 8 8 0 0 1 0 16 Z`}
        data-map-part="mark-fill"
      />
    </>
  ),
  done: (at) => (
    <>
      <circle cx={at.x} cy={at.y} data-map-part="mark-fill" r="9" />
      <path
        d={`M ${at.x - 4} ${at.y + 0.5} l 2.8 2.9 l 5.4 -6.2`}
        data-map-part="check"
      />
    </>
  ),
  todo: (at) => <circle cx={at.x} cy={at.y} data-map-part="mark" r="8" />,
  touched: (at) => (
    <>
      <circle cx={at.x} cy={at.y} data-map-part="mark" r="8" />
      <circle cx={at.x} cy={at.y} data-map-part="mark-fill" r="4" />
    </>
  ),
} satisfies Record<Status, (at: Point) => ReactNode>;

export interface RoadmapNodeProps {
  /** The category of the track the box sits in, which a box shared from another category takes too. */
  readonly category: CategoryId;
  /** The part the item plays in the completion animation now playing. */
  readonly celebration: NodeCelebration;
  /** Whether this box is the one the open item was picked from or moved to. */
  readonly isCurrent: boolean;
  /** Drawn faded, because a step before it is not done yet. */
  readonly isLocked: boolean;
  readonly isSelected: boolean;
  /** Drawn with a second box behind it, because the item has a box under another parent too. */
  readonly isShared: boolean;
  /** What a screen reader hears after the state. */
  readonly notes: readonly string[];
  /** Called with the key of the box picked. */
  readonly onSelect: (key: string) => void;
  readonly placed: PlacedNode;
  /** The status the item is drawn with, which lags `status` while a celebration waits. */
  readonly shownStatus: Status;
  readonly status: Status;
  readonly trackLabel: string;
}

export const RoadmapNode = ({
  category,
  celebration,
  isCurrent,
  isLocked,
  isSelected,
  isShared,
  notes,
  onSelect,
  placed,
  shownStatus,
  status,
  trackLabel,
}: RoadmapNodeProps) => {
  const { node } = placed;
  const lines = labelLines(node.title, LABEL_CHARS);
  const x = Number(placed.x.toFixed(1));
  const y = Number(placed.y.toFixed(1));
  return (
    <a
      aria-label={nodeAriaLabel(
        node.title,
        trackLabel,
        NODE_STATE_LABELS[node.mode.kind][nodeStateOf(status, isLocked)],
        notes
      )}
      aria-current={isCurrent}
      data-map-node=""
      data-category={category}
      data-celebration={celebration}
      data-locked={isLocked}
      data-node-id={node.id}
      data-role={nodeRoleOf(node)}
      data-selected={isSelected}
      data-shared={isShared}
      data-status={shownStatus}
      href={`#${node.id}`}
      onClick={(event) => {
        event.preventDefault();
        onSelect(placed.key);
      }}
    >
      <rect
        data-map-part="doing-ring"
        height={NODE_SIZE.height + 20}
        rx="24"
        width={NODE_SIZE.width + 20}
        x={x - NODE_SIZE.width / 2 - 10}
        y={y - NODE_SIZE.height / 2 - 10}
      />
      <rect
        data-map-part="focus"
        height={NODE_SIZE.height + 12}
        rx="20"
        width={NODE_SIZE.width + 12}
        x={x - NODE_SIZE.width / 2 - 6}
        y={y - NODE_SIZE.height / 2 - 6}
      />
      {isShared && (
        <rect
          data-map-part="stack"
          {...BOX_RECT}
          x={x + BOX_RECT.x + STACK_OFFSET}
          y={y + BOX_RECT.y + STACK_OFFSET}
        />
      )}
      <rect
        data-map-part="box"
        {...BOX_RECT}
        x={x + BOX_RECT.x}
        y={y + BOX_RECT.y}
      />
      {celebration === "burst" && (
        <g transform={`translate(${x} ${y})`}>
          <Burst />
        </g>
      )}
      {STATUS_MARKS[shownStatus]({ x: x + MARK_X, y })}
      <text data-map-part="label" x={x + LABEL_X}>
        {lines.map((line, index) => (
          <tspan
            key={line}
            x={x + LABEL_X}
            y={y + (index - (lines.length - 1) / 2) * LINE_HEIGHT + 5}
          >
            {line}
          </tspan>
        ))}
      </text>
    </a>
  );
};
