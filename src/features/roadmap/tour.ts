import { Array, Option } from "effect";
import { branchToggleBottomOf } from "./branch-toggle-shape.ts";
import type { Bounds, PlacedNode, Point } from "./graph.ts";
import type { LessonStage } from "./lesson.ts";
import { SURFACE_OF_STAGE } from "./lesson.ts";
import { NODE_SIZE, TOUR_GEOMETRY } from "./map.tuning.ts";
import type { Motion } from "./motion.ts";
import type { Surface } from "./shortcuts.ts";
import type { Rect, Size } from "./viewport.ts";

/**
 * One step of the map tour: the items it lights up, and what it says about
 * them. A step lights up the boxes of its items, or the box of its one item
 * with the toggle the map hangs below it.
 */
export type TourStep =
  | {
      readonly lit: "boxes";
      readonly targets: Array.NonEmptyReadonlyArray<string>;
      readonly text: string;
    }
  | {
      readonly lit: "branch-toggle";
      readonly targets: readonly [string];
      readonly text: string;
    };

/** The map tour, either not shown or showing the step at `index`. */
export type Tour =
  | { readonly kind: "closed" }
  | {
      readonly index: number;
      readonly kind: "open";
      readonly step: TourStep;
    };

export const CLOSED_TOUR: Tour = { kind: "closed" };

/** The tour at its first step. */
export const startedTour = (
  steps: Array.NonEmptyReadonlyArray<TourStep>
): Tour => ({ index: 0, kind: "open", step: steps[0] });

/**
 * The tour on screen: the one the reader opened, or, on a device that has
 * not seen it yet, the tour from its first step.
 */
export const shownTourOf = (
  tour: Tour,
  hasSeen: boolean,
  steps: Array.NonEmptyReadonlyArray<TourStep>
): Tour => {
  if (tour.kind === "closed" && !hasSeen) {
    return startedTour(steps);
  }
  return tour;
};

const NO_TARGETS: readonly string[] = [];

/** The items the tour on screen lights up, none while it is closed. */
export const tourTargetsOf = (tour: Tour): readonly string[] => {
  if (tour.kind === "closed") {
    return NO_TARGETS;
  }
  return tour.step.targets;
};

/** What the tour on screen lights up besides its items' boxes, nothing while it is closed. */
export const tourLitOf = (tour: Tour): TourStep["lit"] => {
  if (tour.kind === "closed") {
    return "boxes";
  }
  return tour.step.lit;
};

/** Whether a dialog other than the tour is on screen over the map. */
export type DialogStage = "closed" | "open";

/** Whether any of the dialogs whose stages are `stages` is on screen. */
export const dialogStageOf = (stages: readonly string[]): DialogStage => {
  if (stages.every((stage) => stage === "closed")) {
    return "closed";
  }
  return "open";
};

/** What takes the keys: the tour or a dialog while it is open, else the lesson's stage. */
export const surfaceOf = (
  tour: Tour,
  stage: LessonStage,
  dialog: DialogStage
): Surface => {
  if (tour.kind === "open") {
    return "tour";
  }
  if (dialog === "open") {
    return "dialog";
  }
  return SURFACE_OF_STAGE[stage];
};

/** What moving past the step on screen does: show the next step, or end the tour. */
type TourChange =
  | { readonly kind: "show"; readonly tour: Tour }
  | { readonly kind: "finish" };

const FINISH: TourChange = { kind: "finish" };

/** What moving past the step at `shownIndex` does. */
export const nextTourChange = (
  shownIndex: number,
  steps: readonly TourStep[]
): TourChange => {
  const index = shownIndex + 1;
  return Option.match(Array.get(steps, index), {
    onNone: () => FINISH,
    onSome: (step) => ({ kind: "show", tour: { index, kind: "open", step } }),
  });
};

/** The box whose branch toggle the map draws, and how the toggle comes in. */
export interface ToggleShown {
  readonly key: string;
  readonly motion: Motion;
}

/** What a step lights up: the items it names, and what it lights with them. */
export interface TourLighting {
  readonly lit: TourStep["lit"];
  readonly targets: readonly string[];
}

/** The box a step's toggle hangs below: the first box of the first item it names. */
const toggleBoxOf = (
  nodes: readonly PlacedNode[],
  targets: readonly string[]
): Option.Option<PlacedNode> =>
  Option.flatMap(Array.head(targets), (target) =>
    Array.findFirst(nodes, (placed) => placed.node.id === target)
  );

/**
 * The toggle the map draws while `tour` is on screen: below the box a step
 * lighting the toggle hangs it from, drawn at once since the step shows it
 * rather than a press, and else `selected`, the open item's.
 */
export const toggleShownOf = (
  tour: Tour,
  nodes: readonly PlacedNode[],
  selected: ToggleShown
): ToggleShown => {
  if (tour.kind === "closed" || tour.step.lit === "boxes") {
    return selected;
  }
  return Option.match(toggleBoxOf(nodes, tour.step.targets), {
    onNone: () => selected,
    onSome: (placed) => ({ key: placed.key, motion: "instant" }),
  });
};

/**
 * The boxes a step lights up: those of every item it names, or the one box
 * its toggle hangs below.
 */
const LIT_BOXES = {
  boxes: (nodes, targets) => {
    const wanted = new Set(targets);
    return nodes.filter((placed) => wanted.has(placed.node.id));
  },
  "branch-toggle": (nodes, targets) =>
    Option.toArray(toggleBoxOf(nodes, targets)),
} satisfies Record<
  TourStep["lit"],
  (
    nodes: readonly PlacedNode[],
    targets: readonly string[]
  ) => readonly PlacedNode[]
>;

/**
 * The lowest edge of what a step lights below each of its boxes beyond the
 * box itself, drawn `toggleGrowth` times its own size: nothing for its boxes
 * alone, and the bottom of the toggle hanging below the box.
 */
const LIT_BELOW = {
  boxes: () => [],
  "branch-toggle": (boxes, toggleGrowth) =>
    boxes.map((box) => branchToggleBottomOf(box, toggleGrowth)),
} satisfies Record<
  TourStep["lit"],
  (boxes: readonly Point[], toggleGrowth: number) => readonly number[]
>;

const HUB: Point = { x: 0, y: 0 };

/**
 * The box `step` lights up, in graph units: the boxes it lights, and the
 * toggle below them, drawn `toggleGrowth` times its own size, where it
 * lights that too, with room around them. Where none of them is on the map
 * it is the box of an item on the hub.
 */
export const tourBoxOf = (
  nodes: readonly PlacedNode[],
  step: TourLighting,
  toggleGrowth: number
): Bounds => {
  const lit: readonly Point[] = LIT_BOXES[step.lit](nodes, step.targets);
  const centers = Array.match(lit, {
    onEmpty: () => [HUB],
    onNonEmpty: (found) => found,
  });
  const xs = centers.map((point) => point.x);
  const ys = centers.map((point) => point.y);
  const { holePadding } = TOUR_GEOMETRY;
  const halfWidth = NODE_SIZE.width / 2 + holePadding;
  const halfHeight = NODE_SIZE.height / 2 + holePadding;
  const left = Math.min(...xs) - halfWidth;
  const top = Math.min(...ys) - halfHeight;
  const right = Math.max(...xs) + halfWidth;
  const bottom = Math.max(
    Math.max(...ys) + halfHeight,
    ...LIT_BELOW[step.lit](lit, toggleGrowth).map((edge) => edge + holePadding)
  );
  return { height: bottom - top, width: right - left, x: left, y: top };
};

/**
 * Where on screen a step's items are brought, and the room they are fitted
 * into: centred across `rect`, the map's box on screen, and in its upper part,
 * so the explanation fits below them.
 */
interface TourFrame {
  readonly anchor: Point;
  readonly room: Size;
}

export const tourFrame = (rect: Rect): TourFrame => ({
  anchor: {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height * TOUR_GEOMETRY.anchorShare,
  },
  room: {
    height: rect.height * TOUR_GEOMETRY.roomShare,
    width: rect.width - TOUR_GEOMETRY.screenMargin * 2,
  },
});

/**
 * The top left corner of the explanation, `card` in size, beside `hole`, the
 * lit box on a `screen` of that size: below the hole where it fits there,
 * else above it, else at the bottom of the screen over the hole's lower part.
 * It is centred under the hole and kept off the screen's edges.
 */
export const cardPlacement = (hole: Rect, card: Size, screen: Size): Point => {
  const { cardGap, screenMargin } = TOUR_GEOMETRY;
  const centred = hole.left + hole.width / 2 - card.width / 2;
  const x = Math.max(
    screenMargin,
    Math.min(centred, screen.width - screenMargin - card.width)
  );
  const below = hole.top + hole.height + cardGap;
  if (below + card.height <= screen.height - screenMargin) {
    return { x, y: below };
  }
  const above = hole.top - cardGap - card.height;
  if (above >= screenMargin) {
    return { x, y: above };
  }
  return {
    x,
    y: Math.max(screenMargin, screen.height - screenMargin - card.height),
  };
};
