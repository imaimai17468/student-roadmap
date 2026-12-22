import type { LessonArrival, LessonStage, ReadingMode } from "./lesson.ts";
import type { Motion } from "./motion.ts";
import type { StartGuide } from "./start-guide.ts";
import type { View } from "./viewport.ts";

/**
 * What a lesson is opened from, and so what leaving it goes back to: the
 * detail panel, or a card of the guide to where to start.
 */
export type LessonOpener = "detail" | "start-guide";

/** Whether the detail panel is on screen or put away. */
type PanelState = "open" | "closed";

/**
 * What the reader followed a related item from, as they left it: the panel,
 * how the map was placed, and whether they were on the item's details or in
 * its lesson, at which line, how it was read, and what the guide to where to
 * start showed under it.
 */
export interface TrailStop {
  readonly panel: Panel;
  readonly reading:
    | { readonly kind: "details" }
    | {
        readonly guide: StartGuide;
        readonly kind: "lesson";
        readonly mode: ReadingMode;
        readonly place: number;
      };
  readonly view: View;
}

/**
 * The item the panel shows and how it shows it. `nodeId` stays on the last
 * item after the panel closes, so the panel keeps its content while it leaves,
 * and is empty only before any item has been opened.
 */
export interface Panel {
  /** The key of the item's box the view follows, which of its boxes on the map it was opened from or moved to. */
  readonly boxKey: string;
  readonly focusesHeading: boolean;
  /** Whether the reader asked for the lesson or came back to it. */
  readonly lessonArrival: LessonArrival;
  /** The item whose lesson was opened last, which the panel need not show. */
  readonly lessonId: string;
  readonly lessonOpener: LessonOpener;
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
  /** The items the reader followed related items from to reach this one, the first one first. */
  readonly trail: readonly TrailStop[];
}

export const INITIAL_PANEL: Panel = {
  boxKey: "",
  focusesHeading: false,
  lessonArrival: { kind: "opened" },
  lessonId: "",
  lessonOpener: "detail",
  lessonStage: "closed",
  motion: "instant",
  nodeId: "",
  pickCount: 0,
  state: "closed",
  trail: [],
};

/** What picking an item decides about the panel, besides the item itself. */
export interface Pick {
  readonly boxKey: string;
  readonly focusesHeading: boolean;
  readonly motion: Motion;
  readonly nodeId: string;
}

/**
 * The panel opened on a picked item, with any lesson put away. An item picked
 * on its own starts afresh, with nothing to go back to.
 */
export const pickedPanel = (current: Panel, pick: Pick): Panel => ({
  ...current,
  ...pick,
  lessonStage: "closed",
  pickCount: current.pickCount + 1,
  state: "open",
  trail: [],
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

/** What asking for a lesson decides: whose it is and what it is opened from. */
interface LessonAsk {
  readonly id: string;
  readonly opener: LessonOpener;
}

/** The panel once a lesson is asked for, still showing what it showed. */
export const lessonAskedPanel = (
  current: Panel,
  { id, opener }: LessonAsk
): Panel => ({
  ...current,
  lessonArrival: { kind: "opened" },
  lessonId: id,
  lessonOpener: opener,
  lessonStage: "asked",
});

/**
 * The panel with the lesson asked for last open. It stays as it is where no
 * lesson is asked for any longer, because what asked for it was closed or
 * moved to another item meanwhile.
 */
export const lessonOpenedPanel = (current: Panel): Panel => {
  if (current.lessonStage === "asked") {
    return { ...current, lessonStage: "open" };
  }
  return current;
};
