import type { ReactNode } from "react";
import type { RevealState } from "./branch-motion.ts";
import { boxRevealAttributesOf } from "./branch-motion.ts";
import type { BranchOpenCause } from "./branch-opening.ts";
import { Burst } from "./burst.tsx";
import type { NodeCelebration } from "./celebration.ts";
import type { CategoryId, PlacedNode, Point } from "./graph.ts";
import { labelLines, nodeRoleOf } from "./graph.ts";
import { nodeStateOf } from "./lock.ts";
import { BOX_RECT, NODE_SIZE } from "./map.tuning.ts";
import { nodeAriaLabel } from "./node-aria-label.ts";
import type { Status } from "./progress.ts";
import { NODE_STATE_LABELS } from "./roadmap-ui.content.ts";
import type { StatusMark } from "./status-mark.ts";
import { statusMarkOf } from "./status-mark.ts";

const LABEL_CHARS = 10;

/** How far, in graph units, the second box of a shared item sits below and right of its own. */
const STACK_OFFSET = 6;

const LINE_HEIGHT = 19;
const MARK_X = -NODE_SIZE.width / 2 + 20;
const LABEL_X = MARK_X + 18;

/**
 * The body of a checkbox and of a speech bubble: each runs from 8 above the
 * mark's point to `depth` below it, 8 to each side, with corners of `radius`.
 */
interface MarkBody {
  readonly depth: number;
  readonly radius: number;
}

const BOX_BODY = { depth: 8, radius: 3.5 } satisfies MarkBody;

const BUBBLE_BODY = { depth: 4, radius: 4 } satisfies MarkBody;

/**
 * Traces the outline of a speech bubble centred on `at`, its body above and
 * its tail at the lower left, grown by `grow` on every side.
 */
const traceBubble = (at: Point, grow: number) => {
  const left = at.x - 8 - grow;
  const right = at.x + 8 + grow;
  const top = at.y - 8 - grow;
  const bottom = at.y + BUBBLE_BODY.depth + grow;
  const radius = BUBBLE_BODY.radius + grow;
  return [
    `M ${left + radius} ${top} H ${right - radius}`,
    `A ${radius} ${radius} 0 0 1 ${right} ${top + radius} V ${bottom - radius}`,
    `A ${radius} ${radius} 0 0 1 ${right - radius} ${bottom} H ${at.x}`,
    `L ${at.x - 6 - grow / 2} ${at.y + 8.5 + grow} L ${left + radius} ${bottom}`,
    `A ${radius} ${radius} 0 0 1 ${left} ${bottom - radius} V ${top + radius}`,
    `A ${radius} ${radius} 0 0 1 ${left + radius} ${top} Z`,
  ].join(" ");
};

const drawBubble = (at: Point) => (
  <path d={traceBubble(at, 0)} data-map-part="mark" />
);

const drawBox = (at: Point) => (
  <rect
    data-map-part="mark"
    height={8 + BOX_BODY.depth}
    rx={BOX_BODY.radius}
    width="16"
    x={at.x - 8}
    y={at.y - 8}
  />
);

const drawRing = (at: Point) => (
  <circle cx={at.x} cy={at.y} data-map-part="mark" r="8" />
);

const drawCheck = (at: Point) => (
  <path
    d={`M ${at.x - 4} ${at.y + 0.5} l 2.8 2.9 l 5.4 -6.2`}
    data-map-part="check"
  />
);

/** Draws `outline` with the right half of its `body` filled. */
const drawHalfFilled = (
  at: Point,
  outline: ReactNode,
  { depth, radius }: MarkBody
) => (
  <>
    {outline}
    <path
      d={[
        `M ${at.x} ${at.y - 8} H ${at.x + 8 - radius}`,
        `A ${radius} ${radius} 0 0 1 ${at.x + 8} ${at.y - 8 + radius}`,
        `V ${at.y + depth - radius}`,
        `A ${radius} ${radius} 0 0 1 ${at.x + 8 - radius} ${at.y + depth} H ${at.x} Z`,
      ].join(" ")}
      data-map-part="mark-fill"
    />
  </>
);

/**
 * The mark at a node's left edge, centred on the point it is handed. Its shape
 * tells the item's kind and its fill the status: empty, the right half, or
 * whole with a check, and a reflection item touched takes a ring around a dot,
 * with no check because such an item is never finished. Its parts take
 * the point itself rather than sitting in a translated group, because each
 * group with a transform of its own adds to what the browser recomposes on
 * every frame the map moves.
 */
const STATUS_MARKS = {
  "box-empty": drawBox,
  "box-full": (at) => (
    <>
      <rect
        data-map-part="mark-fill"
        height="18"
        rx="4.5"
        width="18"
        x={at.x - 9}
        y={at.y - 9}
      />
      {drawCheck(at)}
    </>
  ),
  "box-half": (at) => drawHalfFilled(at, drawBox(at), BOX_BODY),
  "bubble-empty": drawBubble,
  "bubble-full": (at) => (
    <>
      <path d={traceBubble(at, 1)} data-map-part="mark-fill" />
      {drawCheck({ x: at.x, y: at.y - 0.9 })}
    </>
  ),
  "bubble-half": (at) => drawHalfFilled(at, drawBubble(at), BUBBLE_BODY),
  "ring-dot": (at) => (
    <>
      {drawRing(at)}
      <circle cx={at.x} cy={at.y} data-map-part="mark-fill" r="4" />
    </>
  ),
  "ring-empty": drawRing,
} satisfies Record<StatusMark, (at: Point) => ReactNode>;

interface RoadmapNodeProps {
  /** What opened the box's branch in the last change to the map, or none. */
  readonly branchOpenedBy: BranchOpenCause | "none";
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
  /** Where the box stands in a branch opening or closing on the map. */
  readonly reveal: RevealState;
  /** The status the item is drawn with, which lags `status` while a celebration waits. */
  readonly shownStatus: Status;
  readonly status: Status;
  readonly trackLabel: string;
}

export const RoadmapNode = ({
  branchOpenedBy,
  category,
  celebration,
  isCurrent,
  isLocked,
  isSelected,
  isShared,
  notes,
  onSelect,
  placed,
  reveal,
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
      {...boxRevealAttributesOf(reveal)}
      aria-label={nodeAriaLabel(
        node.title,
        trackLabel,
        NODE_STATE_LABELS[node.mode.kind][nodeStateOf(status, isLocked)],
        notes
      )}
      aria-current={isCurrent}
      data-box-key={placed.key}
      data-branch-opened={branchOpenedBy}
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
      {STATUS_MARKS[statusMarkOf(node.mode.kind, shownStatus)]({
        x: x + MARK_X,
        y,
      })}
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
