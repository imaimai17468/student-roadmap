import { Array, Option } from "effect";
import type { Point } from "./graph.ts";
import type { LessonStage } from "./lesson.ts";
import { SURFACE_OF_STAGE } from "./lesson.ts";
import { TOUR_GEOMETRY } from "./map.tuning.ts";
import type { Surface } from "./shortcuts.ts";
import type { Rect, Size } from "./viewport.ts";

/**
 * What a step of the map tour lights up while the map shows the items `ids`:
 * the items themselves, the button that opens the lessons saved to read later,
 * the guide to where to start or the search, or, on the step that sends the
 * reader off, nothing.
 */
export interface TourSpot {
  readonly ids: Array.NonEmptyReadonlyArray<string>;
  readonly kind: "farewell" | "guide" | "items" | "readLater" | "search";
}

/** One step of the map tour: what it lights up, and what it says about it. */
export interface TourStep {
  readonly spot: TourSpot;
  readonly text: string;
}

/** The steps of one tour, in the order they are shown. */
export type TourSteps = Array.NonEmptyReadonlyArray<TourStep>;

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
export const startedTour = (steps: TourSteps): Tour => ({
  index: 0,
  kind: "open",
  step: steps[0],
});

/**
 * The tour on screen: the one the reader opened, or, on a device that has
 * not seen it yet, the tour from its first step.
 */
export const shownTourOf = (
  tour: Tour,
  hasSeen: boolean,
  steps: TourSteps
): Tour => {
  if (tour.kind === "closed" && !hasSeen) {
    return startedTour(steps);
  }
  return tour;
};

const NO_TARGETS: readonly string[] = [];

/** The items the tour on screen brings into view, none while it is closed. */
export const tourTargetsOf = (tour: Tour): readonly string[] => {
  if (tour.kind === "closed") {
    return NO_TARGETS;
  }
  return tour.step.spot.ids;
};

/** What the tour on screen lights up, or none while it is closed. */
export const tourSpotOf = (tour: Tour): TourSpot["kind"] | "none" => {
  if (tour.kind === "closed") {
    return "none";
  }
  return tour.step.spot.kind;
};

/** Whether a dialog other than the tour is on screen over the map. */
export type DialogStage = "closed" | "open";

/** Whether any of the dialogs and panels whose stages are `stages` is on screen. */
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

/** The top left corner of the explanation, `card` in size, in the middle of a `screen` of that size and kept off its edges. */
export const centredPlacement = (card: Size, screen: Size): Point => {
  const { screenMargin } = TOUR_GEOMETRY;
  return {
    x: Math.max(screenMargin, (screen.width - card.width) / 2),
    y: Math.max(screenMargin, (screen.height - card.height) / 2),
  };
};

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
