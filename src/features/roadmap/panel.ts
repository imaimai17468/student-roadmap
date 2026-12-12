import type { LessonStage } from "./lesson.ts";
import type { Motion } from "./motion.ts";

/** Whether the detail panel is on screen or put away. */
export type PanelState = "open" | "closed";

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
  readonly focusesHeading: boolean;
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
  focusesHeading: false,
  lessonStage: "closed",
  motion: "instant",
  nodeId: "",
  pickCount: 0,
  state: "closed",
};

/** What picking an item decides about the panel, besides the item itself. */
export interface Pick {
  readonly blockers: readonly string[];
  readonly focusesHeading: boolean;
  readonly motion: Motion;
  readonly nodeId: string;
}

/** The panel opened on a picked item, with any lesson put away. */
export const pickedPanel = (current: Panel, pick: Pick): Panel => ({
  ...pick,
  lessonStage: "closed",
  pickCount: current.pickCount + 1,
  state: "open",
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

/**
 * The panel with `nodeId`'s lesson open. The panel stays as it is where it
 * was closed or moved to another item after the lesson was asked for, so a
 * lesson opens only over the item that asked for it.
 */
export const lessonOpenedPanel = (current: Panel, nodeId: string): Panel => {
  if (current.state === "open" && current.nodeId === nodeId) {
    return { ...current, lessonStage: "open" };
  }
  return current;
};
