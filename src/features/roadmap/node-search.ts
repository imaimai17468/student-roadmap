import { Array, Option, String } from "effect";
import type { RoadmapNode } from "./graph.ts";

/** Whether the search is on screen over the map. */
export type SearchStage = "closed" | "open";

/** The part of an item the search reads. */
export type SearchedNode = Pick<
  RoadmapNode,
  "id" | "summary" | "tier" | "title"
>;

/** A word that leads to an item, and where the item stands among those it leads to. */
interface IndexedAlias {
  readonly place: number;
  readonly text: string;
}

/** An item with its text folded as `foldText` folds it. */
interface IndexedNode<N> {
  readonly aliases: readonly IndexedAlias[];
  readonly node: N;
  readonly summary: string;
  readonly title: string;
}

type SearchIndex<N> = readonly IndexedNode<N>[];

/**
 * What a query finds: nothing asked while it holds no letters, no item, or
 * the first of the `total` items that match.
 */
export type SearchOutcome<N> =
  | { readonly kind: "idle" }
  | { readonly kind: "missed" }
  | {
      readonly kind: "found";
      readonly nodes: Array.NonEmptyReadonlyArray<N>;
      readonly total: number;
    };

const KATAKANA = /[ァ-ヶ]/gu;

const KANA_DISTANCE = 0x60;

/** Spaces and the marks between words, which 「UI/UX」 and 「UIUX」 differ by. */
const SEPARATORS = /[\s・/.\-_]/gu;

/**
 * `text` with what the search ignores folded away: full and half width,
 * upper and lower case, hiragana and katakana, and the separators between
 * words.
 */
export const foldText = (text: string): string =>
  text
    .normalize("NFKC")
    .toLowerCase()
    .replaceAll(SEPARATORS, "")
    .replaceAll(KATAKANA, (kana) =>
      globalThis.String.fromCodePoint(
        Option.getOrThrow(Option.fromNullishOr(kana.codePointAt(0))) -
          KANA_DISTANCE
      )
    );

/** `nodes` with their text folded once, and the aliases that lead to each. */
export const searchIndexOf = <N extends SearchedNode>(
  nodes: readonly N[],
  aliases: ReadonlyMap<string, readonly string[]>
): SearchIndex<N> => {
  const aliasesById = Map.groupBy(
    [...aliases].flatMap(([alias, ids]) =>
      ids.map((id, place) => ({ id, place, text: foldText(alias) }))
    ),
    (alias) => alias.id
  );
  return nodes.map((node) => ({
    aliases: aliasesById.get(node.id) ?? [],
    node,
    summary: foldText(node.summary),
    title: foldText(node.title),
  }));
};

interface Match<N> {
  readonly node: N;
  /** Where the item stands among those that match in the same way, smallest first. */
  readonly place: number;
  /** Which way the item matches, the nearest way first. */
  readonly rank: number;
}

const placeWhere = (matches: boolean, place: number): Option.Option<number> => {
  if (matches) {
    return Option.some(place);
  }
  return Option.none();
};

/**
 * The nearest way `entry` matches `query`: its whole title, the start of its
 * title, the start of an alias, a part of its title, then a part of its
 * summary. Items matching in the same way stand by tier, so a field comes
 * before the items inside it, and those an alias leads to in the order the
 * alias lists them.
 */
const matchOf = <N extends SearchedNode>(
  { aliases, node, summary, title }: IndexedNode<N>,
  query: string
): Option.Option<Match<N>> =>
  Array.head(
    [
      placeWhere(title === query, node.tier),
      placeWhere(title.startsWith(query), node.tier),
      Option.map(
        Array.head(aliases.filter(({ text }) => text.startsWith(query))),
        ({ place }) => place
      ),
      placeWhere(title.includes(query), node.tier),
      placeWhere(summary.includes(query), node.tier),
    ].flatMap((found, rank) =>
      Option.toArray(found.pipe(Option.map((place) => ({ node, place, rank }))))
    )
  );

/** The items of `index` that match `text`, the nearest first and at most `limit` of them. */
export const searchNodes = <N extends SearchedNode>(
  index: SearchIndex<N>,
  text: string,
  limit: number
): SearchOutcome<N> => {
  const query = foldText(text);
  if (String.isEmpty(query)) {
    return { kind: "idle" };
  }
  const matches = index
    .flatMap((entry) => Option.toArray(matchOf(entry, query)))
    .toSorted((one, other) => one.rank - other.rank || one.place - other.place);
  return Array.match(
    matches.slice(0, limit).map(({ node }) => node),
    {
      onEmpty: (): SearchOutcome<N> => ({ kind: "missed" }),
      onNonEmpty: (nodes) => ({ kind: "found", nodes, total: matches.length }),
    }
  );
};
