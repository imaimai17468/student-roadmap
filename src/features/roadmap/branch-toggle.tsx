import {
  branchToggleIconPath,
  branchToggleLabel,
  branchToggleText,
  branchToggleWidth,
} from "./branch-toggle-shape.ts";
import type { CategoryId, Point } from "./graph.ts";
import type { MapCustomStyle } from "./map-custom-style.ts";
import { BRANCH_TOGGLE } from "./map.tuning.ts";
import type { Motion } from "./motion.ts";
import type { BranchMark } from "./shown-map.ts";

interface BranchToggleProps {
  /** The middle of the pill's top, in graph units. */
  readonly at: Point;
  readonly boxKey: string;
  /** The category of the track the box sits in, which colours the toggle as it colours the box. */
  readonly category: CategoryId;
  /** How many times the toggle is drawn larger, so a finger finds it where the zoom draws it small. */
  readonly growth: number;
  readonly mark: BranchMark;
  /** How the toggle comes in: dripping, fading, or at once. */
  readonly motion: Motion;
  /** Called with the key of the box whose branch is shown or hidden. */
  readonly onToggle: (key: string) => void;
  /** The title of the item whose box the toggle hangs below. */
  readonly title: string;
}

/**
 * The pill hanging below the open item's box that shows or hides the boxes
 * laid out from it: an icon of which way a press moves the branch, and the
 * count of the boxes it hides or the word for closing it. A press reaches it
 * a little past the pill to the sides and below. It is a link so the
 * keyboard reaches it inside the map's SVG, and Space presses it as Enter
 * does, once per press, as on a button.
 */
export const BranchToggle = ({
  at,
  boxKey,
  category,
  growth,
  mark,
  motion,
  onToggle,
  title,
}: BranchToggleProps) => {
  const text = branchToggleText(mark);
  const width = branchToggleWidth(text);
  const x = Number(at.x.toFixed(1));
  const y = Number(at.y.toFixed(1));
  const left = x - width / 2;
  const middle = y + BRANCH_TOGGLE.height / 2;
  const { baseline, focusGap, height, iconGap, iconSize, padding, pressReach } =
    BRANCH_TOGGLE;
  const dripStyle: MapCustomStyle = {
    "--branch-toggle-drop": `${BRANCH_TOGGLE.drop * growth}px`,
  };
  const grownStyle: MapCustomStyle = {
    "--branch-toggle-growth": `${growth}`,
  };
  return (
    <a
      aria-expanded={mark.kind === "open"}
      aria-label={branchToggleLabel(title, mark)}
      data-branch={mark.kind}
      data-branch-toggle=""
      data-category={category}
      data-motion={motion}
      data-toggle-key={boxKey}
      href={`#${boxKey}`}
      onClick={(event) => {
        event.preventDefault();
        onToggle(boxKey);
      }}
      onKeyDown={(event) => {
        if (event.key === " ") {
          event.preventDefault();
          if (!event.repeat) {
            onToggle(boxKey);
          }
        }
      }}
      style={dripStyle}
    >
      <g data-map-part="toggle-pressable">
        <g data-map-part="toggle-grown" style={grownStyle}>
          <rect
            data-map-part="toggle-press"
            height={height + pressReach}
            width={width + pressReach * 2}
            x={left - pressReach}
            y={y}
          />
          <rect
            data-map-part="toggle-focus"
            height={height + focusGap * 2}
            rx={height / 2 + focusGap}
            width={width + focusGap * 2}
            x={left - focusGap}
            y={y - focusGap}
          />
          <rect
            data-map-part="toggle-body"
            height={height}
            rx={height / 2}
            width={width}
            x={left}
            y={y}
          />
          <path
            d={branchToggleIconPath(
              mark,
              { x: left + padding, y: middle - iconSize / 2 },
              iconSize
            )}
            data-map-part="toggle-icon"
          />
          <text
            data-map-part="toggle-text"
            x={left + padding + iconSize + iconGap}
            y={middle + baseline}
          >
            {text}
          </text>
        </g>
      </g>
    </a>
  );
};
