import { Array, Option } from "effect";
import type { BreadcrumbPlaces } from "./breadcrumb.ts";
import type { PlacedNode, RoadmapNode } from "./graph.ts";
import type { LessonStage } from "./lesson.ts";
import type { Motion } from "./motion.ts";
import { ITEM_KIND_LABELS } from "./node-search.content.ts";
import type { Progress } from "./progress.ts";
import { statusOf } from "./progress.ts";
import type { ReadLater } from "./read-later.ts";
import { pathOf } from "./search-result.ts";

/**
 * A part of what leads to a goal: what it is mostly made of, what surrounds
 * and supports that, what to try, and what connects it to work.
 */
export type GoalPart = "around" | "core" | "try" | "work";

/** What the reader wants, and the items that lead there, in no order to follow. A part that holds none is left out. */
export interface Goal {
  readonly id: string;
  readonly itemIds: Readonly<Partial<Record<GoalPart, readonly string[]>>>;
  readonly label: string;
}

/** Goals of one sort, picked from in a view of their own. */
interface GoalGroup {
  /** The button that goes back to the group from one of its goals. */
  readonly chooseAgain: string;
  readonly goals: readonly Goal[];
  readonly id: string;
  readonly label: string;
}

/** An answer to what the reader wants: a goal, or a group of goals to pick from. */
export type StartChoice =
  | (Goal & { readonly kind: "goal" })
  | (GoalGroup & { readonly kind: "group" });

/** The goals `choice` leads to: itself, or those of its group. */
export const goalsOf = (choice: StartChoice): readonly Goal[] => {
  if (choice.kind === "group") {
    return choice.goals;
  }
  return [choice];
};

/** Every item that leads to `goal`. */
export const itemIdsOf = (goal: Goal): readonly string[] =>
  Object.values(goal.itemIds).flat();

/**
 * A view of the guide: the choices, a group's goals, the items that lead to
 * a goal, the lesson `id` of a side trip, or the lessons to read later, with
 * those its list keeps once they are taken off.
 */
export type StartGuideView =
  | { readonly kind: "choosing" }
  | { readonly id: string; readonly kind: "side-trip" }
  | { readonly group: GoalGroup; readonly kind: "choosing-goal" }
  | { readonly goal: Goal; readonly kind: "goal" }
  | { readonly held: ReadLater; readonly kind: "read-later" };

/** The guide on screen, and how the view it shows came there. */
export type OpenStartGuide = StartGuideView & { readonly motion: Motion };

export type StartGuide = { readonly kind: "closed" } | OpenStartGuide;

export const CLOSED_GUIDE: StartGuide = { kind: "closed" };

/**
 * `guide` as it comes back from under a lesson, where the lesson's own
 * transition shows it, so it plays no entrance of its own.
 */
export const returnedGuide = (guide: StartGuide): StartGuide => {
  if (guide.kind !== "closed") {
    return { ...guide, motion: "instant" };
  }
  return guide;
};

/**
 * `guide` with the lessons to read later it shows now held in its list, so
 * one saved since the list was opened stays there too once it is taken off.
 */
export const guideHolding = (
  guide: StartGuide,
  listed: ReadLater
): StartGuide => {
  if (guide.kind === "read-later") {
    return { ...guide, held: listed };
  }
  return guide;
};

/** What is on screen of `guide`, which steps aside while a lesson opened from it is open. */
export const shownGuideOf = (
  guide: StartGuide,
  stage: LessonStage
): StartGuide => {
  if (stage === "open") {
    return CLOSED_GUIDE;
  }
  return guide;
};

/** The view `choice` opens. */
export const viewOfChoice = (choice: StartChoice): StartGuideView => {
  if (choice.kind === "group") {
    return { group: choice, kind: "choosing-goal" };
  }
  return { goal: choice, kind: "goal" };
};

/**
 * The view of `choices` that `goal` was picked from: its group's, or the
 * choices themselves, whichever way the reader came to the goal.
 */
export const viewBefore = (
  goal: Goal,
  choices: readonly StartChoice[]
): Extract<StartGuideView, { kind: "choosing" | "choosing-goal" }> => {
  const groups = choices.filter((choice) => choice.kind === "group");
  return Option.match(
    Array.findFirst(groups, (group) => group.goals.includes(goal)),
    {
      onNone: () => ({ kind: "choosing" }),
      onSome: (group) => ({ group, kind: "choosing-goal" }),
    }
  );
};

/** A lesson the guide offers to start from, as its card shows it. */
export interface StartEntry {
  readonly id: string;
  /** The key of the box the item is shown at on the map. */
  readonly key: string;
  readonly kindLabel: string;
  /** The names of the steps down to the item, the widest first. */
  readonly path: readonly string[];
  readonly summary: string;
  readonly title: string;
}

/** What `itemCardsOf` reads about the map. */
export interface StartSources {
  /** The boxes of each item, the box in the item's own place first. */
  readonly boxesById: ReadonlyMap<string, readonly Pick<PlacedNode, "key">[]>;
  readonly nodes: ReadonlyMap<
    string,
    Pick<RoadmapNode, "id" | "mode" | "summary" | "title">
  >;
  readonly places: BreadcrumbPlaces;
}

const cardOf = (id: string, sources: StartSources): Option.Option<StartEntry> =>
  Option.all({
    box: Option.fromNullishOr(sources.boxesById.get(id)).pipe(
      Option.flatMap(Array.head)
    ),
    node: Option.fromNullishOr(sources.nodes.get(id)),
  }).pipe(
    Option.map(({ box: { key }, node: { mode, summary, title } }) => ({
      id,
      key,
      kindLabel: ITEM_KIND_LABELS[mode.kind],
      path: pathOf(key, title, sources.places),
      summary,
      title,
    }))
  );

/** The cards of the lessons `ids`, in their order, leaving out one the map does not hold. */
export const itemCardsOf = (
  ids: readonly string[],
  sources: StartSources
): readonly StartEntry[] =>
  ids.flatMap((id) => Option.toArray(cardOf(id, sources)));

/** The lessons among the items `ids` that are not done yet, in their order, which a reader may keep to read later. */
export const unreadLessonIdsOf = (
  ids: readonly string[],
  nodes: StartSources["nodes"],
  progress: Progress
): readonly string[] =>
  ids.filter(
    (id) =>
      nodes.get(id)?.mode.kind === "dialog" && statusOf(progress, id) !== "done"
  );
