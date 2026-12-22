import { Array, Option } from "effect";
import type { BreadcrumbPlaces } from "./breadcrumb.ts";
import { breadcrumbOf } from "./breadcrumb.ts";
import type { PlacedNode, RoadmapNode } from "./graph.ts";
import { ITEM_KIND_LABELS } from "./node-search.content.ts";
import type { SearchOutcome } from "./node-search.ts";
import type { Progress } from "./progress.ts";
import { statusOf } from "./progress.ts";
import { STATUS_LABELS } from "./roadmap-ui.content.ts";

/** An item as a list of items off the map shows it. */
export interface SearchResult {
  /** The key of the box the item is opened at. */
  readonly key: string;
  readonly kindLabel: string;
  /** The names of the steps down to the item, the widest first. */
  readonly path: readonly string[];
  readonly stateLabel: string;
  readonly title: string;
}

/** What `searchResultOf` reads about the map and the reader's progress. */
export interface ResultSources {
  /** The boxes of each item, the box in the item's own place first. */
  readonly boxesById: ReadonlyMap<string, readonly Pick<PlacedNode, "key">[]>;
  readonly places: BreadcrumbPlaces;
  readonly progress: Progress;
}

/**
 * The steps the breadcrumb shows down to the box keyed `key`, without the
 * box itself where it goes by `title` there too. The box that opens a track
 * goes by the track's name, so that name stays.
 */
export const pathOf = (
  key: string,
  title: string,
  places: BreadcrumbPlaces
): readonly string[] => {
  const breadcrumb = breadcrumbOf(key, places);
  if (breadcrumb.kind === "none") {
    return [];
  }
  return [
    ...breadcrumb.above.map(({ label }) => label),
    ...[breadcrumb.current.label].filter((label) => label !== title),
  ];
};

/**
 * `node` as one result at the first of its boxes, however many boxes it has,
 * or none where the map draws no box for it.
 */
const searchResultOf = (
  { id, mode, title }: Pick<RoadmapNode, "id" | "mode" | "title">,
  { boxesById, places, progress }: ResultSources
): Option.Option<SearchResult> =>
  Option.fromNullishOr(boxesById.get(id)).pipe(
    Option.flatMap(Array.head),
    Option.map(({ key }) => ({
      key,
      kindLabel: ITEM_KIND_LABELS[mode.kind],
      path: pathOf(key, title, places),
      stateLabel: STATUS_LABELS[mode.kind][statusOf(progress, id)],
      title,
    }))
  );

/** The results of `outcome`, in its order, and none while it finds no item. */
export const resultsOf = (
  outcome: SearchOutcome<Pick<RoadmapNode, "id" | "mode" | "title">>,
  sources: ResultSources
): readonly SearchResult[] => {
  if (outcome.kind !== "found") {
    return [];
  }
  return outcome.nodes.flatMap((node) =>
    Option.toArray(searchResultOf(node, sources))
  );
};

/** The items `ids` as results, in their order, leaving out one the map does not hold. */
export const itemResultsOf = (
  ids: readonly string[],
  nodes: ReadonlyMap<string, Pick<RoadmapNode, "id" | "mode" | "title">>,
  sources: ResultSources
): readonly SearchResult[] =>
  ids.flatMap((id) =>
    Option.fromNullishOr(nodes.get(id)).pipe(
      Option.flatMap((node) => searchResultOf(node, sources)),
      Option.toArray
    )
  );
