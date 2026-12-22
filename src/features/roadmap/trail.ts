import type { LessonAccess } from "./lesson-access.ts";
import type { Motion } from "./motion.ts";
import type { Panel, Pick, TrailStop } from "./panel.ts";
import { pickedPanel } from "./panel.ts";

/** The item the reader followed a related item from: the one whose lesson was open, or the one in the panel. */
export const stopIdOf = ({ panel, reading }: TrailStop): string =>
  ({ details: panel.nodeId, lesson: panel.lessonId })[reading.kind];

/**
 * The panel opened on `pick`, a related item followed from `stop`, which the
 * reader can go back to. The panel stays as it is where it is no longer the
 * one `stop` was taken from, so a second press while the first still moves
 * the page follows nothing twice.
 */
export const followedPanel = (
  current: Panel,
  stop: TrailStop,
  pick: Pick
): Panel => {
  if (current === stop.panel) {
    return { ...pickedPanel(current, pick), trail: [...current.trail, stop] };
  }
  return current;
};

/** What going back decides anew, rather than taking it from when the reader left. */
interface Return {
  /** How the lesson is read, where the reader left one. */
  readonly access: LessonAccess;
  readonly blockers: readonly string[];
  readonly motion: Motion;
}

/**
 * What going back to `stop` does to the lesson: a stop on the details keeps no
 * lesson that was only asked for, and one in a lesson opens it again, read as
 * `access` says and laid out as it was left.
 */
const lessonOnReturn = (
  { reading }: TrailStop,
  access: LessonAccess
): Partial<Panel> => {
  if (reading.kind === "details") {
    return { lessonStage: "closed" };
  }
  return {
    lessonAccess: access,
    lessonArrival: { kind: "returned", mode: reading.mode },
  };
};

/**
 * The panel back as it was at `stop`, with the stops before it left to go
 * back to. The panel stays as it is where it was closed since, or where
 * `stop` is no longer the last one.
 */
export const returnedPanel = (
  current: Panel,
  stop: TrailStop,
  { access, blockers, motion }: Return
): Panel => {
  if (current.state !== "open" || current.trail.at(-1) !== stop) {
    return current;
  }
  return {
    ...stop.panel,
    ...lessonOnReturn(stop, access),
    blockers,
    focusesHeading: false,
    motion,
    pickCount: current.pickCount + 1,
  };
};
