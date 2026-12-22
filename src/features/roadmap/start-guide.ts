import { Array, Option } from "effect";
import type { BreadcrumbPlaces } from "./breadcrumb.ts";
import type {
  NodeMode,
  PlacedNode,
  RoadmapEdge,
  RoadmapNode,
} from "./graph.ts";
import type { LessonAccess } from "./lesson-access.ts";
import { lessonAccessOf } from "./lesson-access.ts";
import type { LessonStage } from "./lesson.ts";
import { lockOf } from "./lock.ts";
import type { Motion } from "./motion.ts";
import { ITEM_KIND_LABELS } from "./node-search.content.ts";
import type { Progress } from "./progress.ts";
import type { ReadLater } from "./read-later.ts";
import { pathOf } from "./search-result.ts";

/** Where a choice leads: to an item itself, or to each of the items right below it. */
export interface Start {
  readonly id: string;
  readonly kind: "below" | "item";
}

/** An answer to what the reader is interested in, and where it leads. */
export interface StartChoice {
  readonly id: string;
  readonly label: string;
  readonly starts: readonly Start[];
}

/** A question to read by, and the items that look at it from different fields, in no order to follow. */
export interface ThemeRead {
  readonly id: string;
  readonly introduction: string;
  readonly itemIds: readonly string[];
  readonly label: string;
}

/**
 * A view of the guide: the choices, what one leads to, the lesson `id` of a
 * side trip, the themes, what one gathers, or the lessons to read later, with
 * those its list keeps once they are taken off.
 */
export type StartGuideView =
  | { readonly kind: "choosing" }
  | { readonly choice: StartChoice; readonly kind: "chosen" }
  | { readonly id: string; readonly kind: "side-trip" }
  | { readonly kind: "choosing-theme" }
  | { readonly held: ReadLater; readonly kind: "read-later" }
  | { readonly kind: "theme"; readonly theme: ThemeRead };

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

/** What a card's first button does: opens the lesson one way or the other, or shows an item that has none. */
type StartAction = "detail" | "read" | "readAhead";

/** An item the guide offers to start from, as its card shows it. */
export interface StartEntry {
  readonly action: StartAction;
  readonly id: string;
  /** The key of the box the item is shown at on the map. */
  readonly key: string;
  readonly kindLabel: string;
  /** The names of the steps down to the item, the widest first. */
  readonly path: readonly string[];
  readonly summary: string;
  readonly title: string;
}

/** What `startCardsOf` reads about the map and the reader's progress. */
export interface StartSources {
  /** The boxes of each item, the box in the item's own place first. */
  readonly boxesById: ReadonlyMap<string, readonly Pick<PlacedNode, "key">[]>;
  readonly links: readonly RoadmapEdge[];
  readonly nodes: ReadonlyMap<
    string,
    Pick<RoadmapNode, "id" | "mode" | "summary" | "title">
  >;
  readonly places: BreadcrumbPlaces;
  readonly progress: Progress;
}

const ACTION_OF_ACCESS = {
  preview: "readAhead",
  recorded: "read",
} satisfies Record<LessonAccess, StartAction>;

const actionOf = (
  id: string,
  kind: NodeMode["kind"],
  { links, progress }: StartSources
): StartAction => {
  if (kind !== "dialog") {
    return "detail";
  }
  return ACTION_OF_ACCESS[lessonAccessOf(lockOf(id, links, progress))];
};

const startIdsOf = (
  { id, kind }: Start,
  links: readonly RoadmapEdge[]
): readonly string[] => {
  if (kind === "item") {
    return [id];
  }
  return links
    .values()
    .filter((link) => link.from === id)
    .map((link) => link.to)
    .toArray();
};

const cardOf = (id: string, sources: StartSources): Option.Option<StartEntry> =>
  Option.all({
    box: Option.fromNullishOr(sources.boxesById.get(id)).pipe(
      Option.flatMap(Array.head)
    ),
    node: Option.fromNullishOr(sources.nodes.get(id)),
  }).pipe(
    Option.map(({ box: { key }, node: { mode, summary, title } }) => ({
      action: actionOf(id, mode.kind, sources),
      id,
      key,
      kindLabel: ITEM_KIND_LABELS[mode.kind],
      path: pathOf(key, title, sources.places),
      summary,
      title,
    }))
  );

/** The cards of the items `ids`, in their order, leaving out one the map does not hold. */
export const itemCardsOf = (
  ids: readonly string[],
  sources: StartSources
): readonly StartEntry[] =>
  ids.flatMap((id) => Option.toArray(cardOf(id, sources)));

/** The cards of the items `choice` leads to. */
export const startCardsOf = (
  choice: StartChoice,
  sources: StartSources
): readonly StartEntry[] =>
  itemCardsOf(
    choice.starts.flatMap((start) => startIdsOf(start, sources.links)),
    sources
  );
