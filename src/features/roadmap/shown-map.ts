import { Array, Option, Record } from "effect";
import type { GraphLayout, PlacedEdge, PlacedNode } from "./graph.ts";

/**
 * How a box with boxes laid out from it shows them: `open` shows them, and
 * `closed` hides them and counts the boxes hidden below it at any depth.
 */
export type BranchMark =
  | { readonly kind: "open" }
  | { readonly kind: "closed"; readonly hidden: number };

/** The part of the map that is drawn, out of the whole layout. */
export interface ShownMap {
  /** The mark of each box drawn that has boxes laid out from it, by box key. */
  readonly branches: ReadonlyMap<string, BranchMark>;
  /** The lines drawn: those from a box drawn to at least one box drawn. */
  readonly edges: readonly PlacedEdge[];
  /** The boxes drawn, in the order the layout lists them. */
  readonly nodes: readonly PlacedNode[];
}

/** What decides which boxes of the layout are drawn. */
export interface MapScope {
  /** Whether a box shows the boxes laid out from it. */
  readonly isOpen: (box: PlacedNode) => boolean;
  /**
   * Whether the drawing starts at a box, which draws it whatever the boxes
   * above it show and leaves those boxes out unless another start reaches
   * them.
   */
  readonly isStart: (box: PlacedNode) => boolean;
}

/** Whether `box` is laid out from no other, where the whole map starts. */
export const isLaidOutFromNone = (
  box: Pick<PlacedNode, "parentKeys">
): boolean => Array.isReadonlyArrayEmpty(box.parentKeys);

/**
 * The boxes and lines of `layout` drawn under `scope`. A box the drawing
 * starts at is drawn, and any other box is drawn where one of the boxes it is
 * laid out from is drawn and open, so a box shared under several parents is
 * drawn under each parent that shows it and hidden under the rest. A line is
 * drawn where the box it leaves and one of the boxes it leads to are drawn,
 * which drops a comb's trunk, buses and branches once nothing on the comb is
 * drawn.
 */
export const shownMapOf = (
  layout: Pick<GraphLayout, "edges" | "nodes">,
  { isOpen, isStart }: MapScope
): ShownMap => {
  const byKey = new Map(layout.nodes.map((box) => [box.key, box]));
  const childrenOf = Array.groupBy(
    layout.nodes.flatMap((box) =>
      box.parentKeys.map((parentKey) => ({ box, parentKey }))
    ),
    ({ parentKey }) => parentKey
  );
  const childKeysOf = (key: string): readonly string[] =>
    Option.match(Record.get(childrenOf, key), {
      onNone: () => [],
      onSome: (children) => children.map(({ box }) => box.key),
    });
  const parentsOf = (box: PlacedNode): readonly PlacedNode[] =>
    box.parentKeys.flatMap((parentKey) =>
      Option.toArray(Option.fromNullishOr(byKey.get(parentKey)))
    );
  const isBoxDrawn = (box: PlacedNode): boolean =>
    isStart(box) ||
    parentsOf(box).some((parent) => isOpen(parent) && isBoxDrawn(parent));
  const isDrawn = (key: string): boolean =>
    Option.exists(Option.fromNullishOr(byKey.get(key)), isBoxDrawn);
  // Each box hidden below `key`, listed once for each path down to it.
  const hiddenBelow = (key: string): readonly string[] =>
    childKeysOf(key).flatMap((child) =>
      Option.match(
        Option.liftPredicate(child, (shown) => !isDrawn(shown)),
        {
          onNone: () => [],
          onSome: (hidden) => [hidden, ...hiddenBelow(hidden)],
        }
      )
    );
  const markOf = (box: PlacedNode): BranchMark => {
    if (isOpen(box)) {
      return { kind: "open" };
    }
    return { hidden: new Set(hiddenBelow(box.key)).size, kind: "closed" };
  };
  const nodes = layout.nodes.filter(isBoxDrawn);
  return {
    branches: new Map(
      nodes
        .filter((box) => Record.has(childrenOf, box.key))
        .map((box): readonly [string, BranchMark] => [box.key, markOf(box)])
    ),
    edges: layout.edges.filter(
      (edge) => isDrawn(edge.sourceKey) && edge.targetKeys.some(isDrawn)
    ),
    nodes,
  };
};
