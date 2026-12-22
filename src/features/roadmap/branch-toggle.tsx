import {
  branchToggleLabel,
  branchToggleText,
  branchToggleWidth,
} from "./branch-toggle-shape.ts";
import type { CategoryId, Point } from "./graph.ts";
import { BRANCH_TOGGLE } from "./map.tuning.ts";
import type { BranchMark } from "./shown-map.ts";

export interface BranchToggleProps {
  /** Where the toggle's centre is drawn, in graph units. */
  readonly at: Point;
  readonly boxKey: string;
  /** The category of the track the box sits in, which colours the toggle as it colours the box. */
  readonly category: CategoryId;
  readonly mark: BranchMark;
  /** Called with the key of the box whose branch is shown or hidden. */
  readonly onToggle: (key: string) => void;
  readonly title: string;
}

/**
 * The control below a box that shows or hides the boxes laid out from it,
 * apart from the box itself, which opens the item's detail. Hidden, whether
 * closed or simplified by the zoom, it reads as the count of the boxes it
 * hides, and shown, as a minus sign.
 */
export const BranchToggle = ({
  at,
  boxKey,
  category,
  mark,
  onToggle,
  title,
}: BranchToggleProps) => {
  const text = branchToggleText(mark);
  const width = branchToggleWidth(text);
  const x = Number(at.x.toFixed(1));
  const y = Number(at.y.toFixed(1));
  const { baseline, focusGap, height, minusReach } = BRANCH_TOGGLE;
  return (
    <a
      aria-expanded={mark.kind === "open"}
      aria-label={branchToggleLabel(title, mark)}
      data-branch={mark.kind}
      data-branch-toggle=""
      data-toggle-key={boxKey}
      data-category={category}
      href={`#${boxKey}`}
      onClick={(event) => {
        event.preventDefault();
        onToggle(boxKey);
      }}
    >
      <rect
        data-map-part="toggle-focus"
        height={height + focusGap * 2}
        rx={height / 2 + focusGap}
        width={width + focusGap * 2}
        x={x - width / 2 - focusGap}
        y={y - height / 2 - focusGap}
      />
      <rect
        data-map-part="toggle-body"
        height={height}
        rx={height / 2}
        width={width}
        x={x - width / 2}
        y={y - height / 2}
      />
      {mark.kind !== "open" && (
        <text data-map-part="toggle-text" x={x} y={y + baseline}>
          {text}
        </text>
      )}
      {mark.kind === "open" && (
        <path
          d={`M ${x - minusReach} ${y} H ${x + minusReach}`}
          data-map-part="toggle-minus"
        />
      )}
    </a>
  );
};
