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

/** What the guide shows, and how that came on screen. */
export type StartGuide =
  | { readonly kind: "closed" }
  | { readonly kind: "choosing"; readonly motion: Motion }
  | {
      readonly choice: StartChoice;
      readonly kind: "chosen";
      readonly motion: Motion;
    };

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

/** An item a choice leads to, as its card shows it. */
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

/** The cards of the items `choice` leads to, leaving out one the map does not hold. */
export const startCardsOf = (
  choice: StartChoice,
  sources: StartSources
): readonly StartEntry[] =>
  choice.starts
    .flatMap((start) => startIdsOf(start, sources.links))
    .flatMap((id) => Option.toArray(cardOf(id, sources)));
