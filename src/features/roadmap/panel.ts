import type { LessonAccess } from "./lesson-access.ts";
import type { LessonStage } from "./lesson.ts";
import type { Motion } from "./motion.ts";

/** Whether the detail panel is on screen or put away. */
type PanelState = "open" | "closed";

/**
 * The item the panel shows and how it shows it. `nodeId` stays on the last
 * item after the panel closes, so the panel keeps its content while it leaves,
 * and is empty only before any item has been opened.
 */
export interface Panel {
  /**
   * Held from when the panel opened, so setting the open item back to 未着手
   * does not disable the picker before the user can undo it.
   */
  readonly blockers: readonly string[];
  /** The key of the item's box the view follows, which of its boxes on the map it was opened from or moved to. */
  readonly boxKey: string;
  readonly focusesHeading: boolean;
  /**
   * How the lesson opened last is read, held from when it opened, so an item
   * another tab unlocks meanwhile does not turn a preview into a lesson that
   * counts under the reader.
   */
  readonly lessonAccess: LessonAccess;
  readonly lessonStage: LessonStage;
  /** How the panel's last opening or closing plays. */
  readonly motion: Motion;
  readonly nodeId: string;
  /**
   * How many times an item has been picked, which keys the panel's content so
   * each pick mounts it afresh and a pick from the keyboard focuses its
   * heading even when the same item was open before.
   */
  readonly pickCount: number;
  readonly state: PanelState;
}

export const INITIAL_PANEL: Panel = {
  blockers: [],
  boxKey: "",
  focusesHeading: false,
  lessonAccess: "preview",
  lessonStage: "closed",
  motion: "instant",
  nodeId: "",
  pickCount: 0,
  state: "closed",
};

/** What picking an item decides about the panel, besides the item itself. */
export interface Pick {
  readonly blockers: readonly string[];
  readonly boxKey: string;
  readonly focusesHeading: boolean;
  readonly motion: Motion;
  readonly nodeId: string;
}

/** The panel opened on a picked item, with any lesson put away. */
export const pickedPanel = (current: Panel, pick: Pick): Panel => ({
  ...current,
  ...pick,
  lessonStage: "closed",
  pickCount: current.pickCount + 1,
  state: "open",
});

/**
 * The panel on the same item, following its box keyed `boxKey` under another
 * parent. The pick is counted as a new one, so the panel's content mounts
 * afresh and a keyboard user's focus goes to its heading rather than off the
 * link that was pressed.
 */
export const placeShownPanel = (
  current: Panel,
  boxKey: string,
  focusesHeading: boolean
): Panel => ({
  ...current,
  boxKey,
  focusesHeading,
  pickCount: current.pickCount + 1,
});

/** The panel put away, keeping its item so it can leave with its content. */
export const closedPanel = (current: Panel, motion: Motion): Panel => ({
  ...current,
  lessonStage: "closed",
  motion,
  state: "closed",
});

/** The item the map marks as selected: the open item, or none while the panel is put away. */
export const selectedIdOf = (panel: Panel): string =>
  ({ closed: "", open: panel.nodeId })[panel.state];

/** The box the map marks as the current one: the open item's followed box, or none while the panel is put away. */
export const selectedKeyOf = (panel: Panel): string =>
  ({ closed: "", open: panel.boxKey })[panel.state];

/**
 * The panel with `nodeId`'s lesson open, read as `access` says. The panel stays as it is where it
 * was closed or moved to another item after the lesson was asked for, so a
 * lesson opens only over the item that asked for it.
 */
export const lessonOpenedPanel = (
  current: Panel,
  nodeId: string,
  access: LessonAccess
): Panel => {
  if (current.state === "open" && current.nodeId === nodeId) {
    return { ...current, lessonAccess: access, lessonStage: "open" };
  }
  return current;
};
