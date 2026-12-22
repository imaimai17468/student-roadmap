import { Option } from "effect";
import type { Bounds, PlacedNode, Point } from "./graph.ts";
import { BRANCH_TOGGLE, NODE_SIZE } from "./map.tuning.ts";
import { BRANCH_COPY } from "./roadmap-ui.content.ts";
import type { BranchMark } from "./shown-map.ts";
import type { MeasuredScreen, View } from "./viewport.ts";
import { graphUnitsPerPixel } from "./viewport.ts";

/**
 * Whether the map draws the toggle of a branch, and for which box: only the
 * open item's box has one, and only where boxes are laid out from it.
 */
export type ShownBranchToggle =
  | { readonly kind: "none" }
  | {
      readonly kind: "shown";
      readonly box: PlacedNode;
      readonly mark: BranchMark;
    };

const NO_TOGGLE: ShownBranchToggle = { kind: "none" };

/**
 * The toggle the map draws for the box keyed `selectedKey`, the open item's
 * box or empty while no item is open, among `boxes`, whose branches
 * `branches` marks.
 */
export const shownBranchToggleOf = (
  selectedKey: string,
  branches: ReadonlyMap<string, BranchMark>,
  boxes: ReadonlyMap<string, PlacedNode>
): ShownBranchToggle =>
  Option.all({
    box: Option.fromNullishOr(boxes.get(selectedKey)),
    mark: Option.fromNullishOr(branches.get(selectedKey)),
  }).pipe(
    Option.match({
      onNone: () => NO_TOGGLE,
      onSome: ({ box, mark }): ShownBranchToggle => ({
        box,
        kind: "shown",
        mark,
      }),
    })
  );

/**
 * What the toggle's pill shows besides its icon: the count of the boxes it
 * hides while the branch is hidden, whether closed or simplified by the
 * zoom, and the word for closing it while the branch shows.
 */
export const branchToggleText = (mark: BranchMark): string => {
  if (mark.kind !== "open") {
    return `+${mark.hidden}`;
  }
  return BRANCH_COPY.close;
};

/**
 * What a screen reader hears for the toggle of the box titled `title`,
 * before its expanded state: the boxes below it, counted while they are
 * hidden.
 */
export const branchToggleLabel = (title: string, mark: BranchMark): string => {
  if (mark.kind !== "open") {
    return `${title}${BRANCH_COPY.below}${mark.hidden}${BRANCH_COPY.unit}`;
  }
  return `${title}${BRANCH_COPY.below}${BRANCH_COPY.unit}`;
};

const HALF_WIDTH = /[ -~]/gu;

/**
 * The width of the toggle's pill holding the icon and `text`, in graph
 * units: a half-width character takes about half a full-width one's room.
 */
export const branchToggleWidth = (text: string): number => {
  const fullWidth = text.replaceAll(HALF_WIDTH, "").length;
  const { fullWidthAdvance, halfWidthAdvance, iconGap, iconSize, padding } =
    BRANCH_TOGGLE;
  return (
    padding * 2 +
    iconSize +
    iconGap +
    (text.length - fullWidth) * halfWidthAdvance +
    fullWidth * fullWidthAdvance
  );
};

/**
 * Where the toggle of the branch below `box` hangs, drawn `growth` times its
 * own size: the middle of its pill's top, below the middle of the box's lower
 * edge by a gap that grows with the pill.
 */
export const branchToggleTopOf = (box: Point, growth: number): Point => ({
  x: box.x,
  y: box.y + NODE_SIZE.height / 2 + BRANCH_TOGGLE.gap * growth,
});

/**
 * Where the pill of the toggle below `box` ends, drawn `growth` times its own
 * size, in graph units down the map.
 */
export const branchToggleBottomOf = (box: Point, growth: number): number =>
  branchToggleTopOf(box, growth).y + BRANCH_TOGGLE.height * growth;

/**
 * How many times the toggle is grown on `screen`, the map's box on screen,
 * under `view`, so the area a press reaches is at least
 * `BRANCH_TOGGLE.screenPressHeight` pixels tall; never shrunk, and left as
 * it is while that box is not measured yet.
 */
export const branchToggleGrowthOn = (
  screen: MeasuredScreen,
  view: View,
  viewBox: Bounds
): number =>
  screen.pipe(
    Option.map((measured) =>
      Math.max(
        1,
        (BRANCH_TOGGLE.screenPressHeight *
          graphUnitsPerPixel(view, viewBox, measured)) /
          (BRANCH_TOGGLE.height + BRANCH_TOGGLE.pressReach)
      )
    ),
    Option.getOrElse(() => 1)
  );

/** One chevron of the toggle's icon: its three points on a 24-unit grid. */
type Chevron = readonly [number, number, number, number, number, number];

/**
 * The two chevrons of the toggle's icon, Lucide's chevrons-up-down and
 * chevrons-down-up: pointing apart while the branch is hidden, whether
 * closed or simplified by the zoom, and together while it shows.
 */
const CHEVRONS = {
  closed: [
    [7, 15, 12, 20, 17, 15],
    [7, 9, 12, 4, 17, 9],
  ],
  open: [
    [7, 20, 12, 15, 17, 20],
    [7, 4, 12, 9, 17, 4],
  ],
  simplified: [
    [7, 15, 12, 20, 17, 15],
    [7, 9, 12, 4, 17, 9],
  ],
} satisfies Record<BranchMark["kind"], readonly Chevron[]>;

const ICON_GRID = 24;

/** The path of the toggle's icon for `mark`, `size` units square with its top left at `at`. */
export const branchToggleIconPath = (
  mark: BranchMark,
  at: Point,
  size: number
): string => {
  const scale = size / ICON_GRID;
  const pointAt = (gridX: number, gridY: number) =>
    `${at.x + gridX * scale} ${at.y + gridY * scale}`;
  return CHEVRONS[mark.kind]
    .map(([x0, y0, x1, y1, x2, y2]) =>
      [
        `M ${pointAt(x0, y0)}`,
        `L ${pointAt(x1, y1)}`,
        `L ${pointAt(x2, y2)}`,
      ].join(" ")
    )
    .join(" ");
};
