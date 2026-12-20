import { Array, Option } from "effect";
import type {
  CategoryId,
  ItemLink,
  LessonLines,
  MarkedKind,
  NodeMode,
  RoadmapEdge,
  RoadmapNode,
  Tier,
  TrackId,
} from "./graph.ts";
import { TIERS } from "./graph.ts";

/**
 * An item written once in an outline: what the map shows for it, the lines
 * the guide speaks where it is a lesson, and the items listed under it.
 */
export interface OutlineItem {
  readonly id: string;
  readonly lines?: LessonLines;
  readonly links?: Array.NonEmptyReadonlyArray<ItemLink>;
  readonly summary: string;
  readonly timing: string;
  readonly title: string;
  readonly under?: readonly OutlineEntry[];
}

/** An item written elsewhere, listed again under one more parent by its id. */
export interface OutlineReference {
  readonly also: string;
}

export type OutlineEntry = OutlineItem | OutlineReference;

/** Where an outline hangs: the item it starts under, and the field, path and tier of that item. */
export interface OutlineRoot {
  readonly category: CategoryId;
  readonly id: string;
  readonly tier: Tier;
  readonly track: TrackId;
}

export interface OutlineGraph {
  readonly edges: readonly RoadmapEdge[];
  readonly nodes: readonly RoadmapNode[];
}

/** The tier one step further out, or `tier` itself where it is the outermost. */
const tierAfter = (tier: Tier): Tier =>
  Option.getOrElse(Array.get(TIERS, tier + 1), () => tier);

/** The edge by which `from` leads on to `to`, which waits until `from` is done. */
export const leadTo = (from: string, to: string): RoadmapEdge => ({
  from,
  kind: "next",
  to,
});

/**
 * What an item without lines is in each track: a step to learn or practise,
 * or, in 人生経験・自己形成, a prompt for experience or reflection.
 */
const ITEM_KIND_OF_TRACK = {
  career: "progress",
  collaboration: "progress",
  expertise: "progress",
  intellect: "progress",
  life: "reflection",
  network: "progress",
  start: "progress",
} satisfies Record<TrackId, MarkedKind>;

const isReference = (entry: OutlineEntry): entry is OutlineReference =>
  "also" in entry;

/**
 * The nodes and edges an outline writes under `root`, parents before the
 * items under them. An item leads to every item listed under it, and an
 * item with items under it lays them on a comb. An item without lines is the
 * kind `ITEM_KIND_OF_TRACK` names for the root's track. A reference adds only an
 * edge, of the kind `either`, from the item it is listed under.
 */
export const outlineGraph = (
  root: OutlineRoot,
  entries: readonly OutlineEntry[]
): OutlineGraph => {
  const tier = tierAfter(root.tier);
  const parts = entries.map((entry): OutlineGraph => {
    if (isReference(entry)) {
      return {
        edges: [{ from: root.id, kind: "either", to: entry.also }],
        nodes: [],
      };
    }
    const { id, lines, links, summary, timing, title, under = [] } = entry;
    const below = outlineGraph({ ...root, id, tier }, under);
    const node: RoadmapNode = {
      ...(Array.isReadonlyArrayNonEmpty(under) && { branches: "comb" }),
      category: root.category,
      id,
      ...(links && { links }),
      mode: Option.match(Option.fromNullishOr(lines), {
        onNone: (): NodeMode => ({ kind: ITEM_KIND_OF_TRACK[root.track] }),
        onSome: (spoken): NodeMode => ({ kind: "dialog", lines: spoken }),
      }),
      summary,
      tier,
      timing,
      title,
      track: root.track,
    };
    return {
      edges: [leadTo(root.id, id), ...below.edges],
      nodes: [node, ...below.nodes],
    };
  });
  return {
    edges: parts.flatMap((part) => part.edges),
    nodes: parts.flatMap((part) => part.nodes),
  };
};

/**
 * `edges` with every edge into an item some `either` edge leads to made
 * `either` as well, so an item listed under several parents opens when any
 * one of them is done, whichever parent wrote it.
 */
export const withSharedEdges = (
  edges: readonly RoadmapEdge[]
): readonly RoadmapEdge[] => {
  const shared = new Set(
    edges.filter((edge) => edge.kind === "either").map((edge) => edge.to)
  );
  return edges.map((edge): RoadmapEdge => {
    if (shared.has(edge.to)) {
      return { ...edge, kind: "either" };
    }
    return edge;
  });
};
