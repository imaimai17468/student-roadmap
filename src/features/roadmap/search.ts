import { Array, Iterable, Option, String } from "effect";
import type { Category, CategoryId, RoadmapNode, Track } from "./graph.ts";

const KATAKANA = /[ァ-ヶ]/gu;
const KANA_OFFSET = 0x60;

/**
 * Folds the differences a search should ignore: full- and half-width forms,
 * letter case, and katakana against hiragana, so 「さーくる」 finds 「サークル」.
 */
export const normalizeText = (text: string): string =>
  text
    .normalize("NFKC")
    .toLowerCase()
    .replaceAll(KATAKANA, (char) =>
      globalThis.String.fromCodePoint(
        Option.getOrThrow(Option.fromNullishOr(char.codePointAt(0))) -
          KANA_OFFSET
      )
    );

/** The names a node's category and track go by, which a search also reads. */
export interface Taxonomy {
  readonly categories: readonly Category[];
  readonly tracks: readonly Track[];
}

const labelOf = (
  entries: readonly { readonly id: string; readonly label: string }[],
  id: string
): readonly string[] =>
  Option.toArray(
    Option.map(
      Array.findFirst(entries, (entry) => entry.id === id),
      (entry) => entry.label
    )
  );

const searchableText = (node: RoadmapNode, taxonomy: Taxonomy): string =>
  normalizeText(
    [
      node.title,
      node.summary,
      node.timing,
      ...node.actions,
      ...labelOf(taxonomy.categories, node.category),
      ...labelOf(taxonomy.tracks, node.track),
    ].join("\n")
  );

export interface NodeFilter {
  /** Categories to keep. An empty set keeps every category. */
  readonly categories: ReadonlySet<CategoryId>;
  readonly query: string;
}

export const NO_FILTER: NodeFilter = { categories: new Set(), query: "" };

const queryTerms = (query: string): readonly string[] =>
  normalizeText(query).split(/\s+/u).filter(String.isNonEmpty);

export const isFiltering = (filter: NodeFilter): boolean =>
  !Iterable.isEmpty(filter.categories) ||
  Array.isReadonlyArrayNonEmpty(queryTerms(filter.query));

/**
 * The nodes `filter` keeps, in the order `nodes` lists them. Every word of the
 * query has to appear somewhere in the item's title, summary, timing, actions,
 * category name or track name.
 */
export const filterNodes = (
  nodes: readonly RoadmapNode[],
  taxonomy: Taxonomy,
  filter: NodeFilter
): readonly RoadmapNode[] => {
  const terms = queryTerms(filter.query);
  return nodes.filter((node) => {
    if (
      !Iterable.isEmpty(filter.categories) &&
      !filter.categories.has(node.category)
    ) {
      return false;
    }
    const text = searchableText(node, taxonomy);
    return terms.every((term) => text.includes(term));
  });
};

/** Turns one category on or off in the filter's category set. */
export const toggleCategory = (
  filter: NodeFilter,
  category: CategoryId
): NodeFilter => {
  const next = new Set(filter.categories);
  if (next.has(category)) {
    next.delete(category);
  } else {
    next.add(category);
  }
  return { ...filter, categories: next };
};

/**
 * The ids of the nodes a filter leaves out, which the map draws faded rather
 * than removing, so the shape of the map stays put while searching. `kept` is
 * what `filterNodes` returned, and nothing fades while no filter applies.
 */
export const dimmedIds = (
  nodes: readonly RoadmapNode[],
  kept: readonly RoadmapNode[],
  isActive: boolean
): ReadonlySet<string> => {
  if (!isActive) {
    return new Set();
  }
  const keptIds = new Set(kept.map((node) => node.id));
  const ids = nodes.map((node) => node.id);
  return new Set(ids.filter((id) => !keptIds.has(id)));
};
