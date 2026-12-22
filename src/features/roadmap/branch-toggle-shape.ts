import type { Point } from "./graph.ts";
import { BRANCH_TOGGLE, NODE_SIZE } from "./map.tuning.ts";
import { BRANCH_COPY } from "./roadmap-ui.content.ts";
import type { BranchMark } from "./shown-map.ts";

/**
 * Where the toggle of the branch below `box` is drawn: on the box's lower
 * edge where the box lies below the hub and its upper edge otherwise, moved
 * along that edge towards the side facing away from the hub, where the boxes
 * laid out from it lie, and clear of the label inside the box.
 */
export const branchToggleAt = (box: Point): Point => {
  const x =
    box.x +
    Math.cos(Math.atan2(box.y, box.x)) *
      (NODE_SIZE.width / 2 - BRANCH_TOGGLE.cornerClearance);
  if (box.y > 0) {
    return { x, y: box.y + NODE_SIZE.height / 2 };
  }
  return { x, y: box.y - NODE_SIZE.height / 2 };
};

/** The text the toggle shows: the count of the boxes it hides, or nothing while they show. */
export const branchToggleText = (mark: BranchMark): string => {
  if (mark.kind === "closed") {
    return `+${mark.hidden}${BRANCH_COPY.unit}`;
  }
  return "";
};

/**
 * What a screen reader hears for the toggle below the box titled `title`,
 * before its expanded state: the boxes below it, counted while they are
 * hidden.
 */
export const branchToggleLabel = (title: string, mark: BranchMark): string => {
  if (mark.kind === "closed") {
    return `${title}${BRANCH_COPY.below}${mark.hidden}${BRANCH_COPY.unit}`;
  }
  return `${title}${BRANCH_COPY.below}${BRANCH_COPY.unit}`;
};

const HALF_WIDTH = /[ -~]/gu;

/**
 * The width of the toggle's pill for `text`, in graph units: a half-width
 * character takes about half a full-width one's room, and an empty text
 * leaves a circle.
 */
export const branchToggleWidth = (text: string): number => {
  const fullWidth = text.replaceAll(HALF_WIDTH, "").length;
  return Math.max(
    BRANCH_TOGGLE.height,
    BRANCH_TOGGLE.padding +
      (text.length - fullWidth) * BRANCH_TOGGLE.halfWidthAdvance +
      fullWidth * BRANCH_TOGGLE.fullWidthAdvance
  );
};
