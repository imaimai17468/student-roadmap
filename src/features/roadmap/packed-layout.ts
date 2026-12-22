import { Array, Option } from "effect";
import type { GraphLayout, PlacedNode, RoadmapNode } from "./graph.ts";

/** A box as `PackedLayout` holds it: its item by id, and its parent in a list that is empty where it has none. */
type PackedNode = Omit<PlacedNode, "node" | "parentId"> & {
  readonly nodeId: string;
  readonly parentIds: readonly string[];
};

/** A layout as plain JSON, which leaves the items themselves out. */
export type PackedLayout = Omit<GraphLayout, "nodes"> & {
  readonly nodes: readonly PackedNode[];
};

export const packLayout = (layout: GraphLayout): PackedLayout => ({
  ...layout,
  nodes: layout.nodes.map(({ node, parentId, ...placed }) => ({
    ...placed,
    nodeId: node.id,
    parentIds: Option.toArray(parentId),
  })),
});

/** The layout `packLayout` packed, its boxes holding the items of `nodes`. A box whose item `nodes` lacks is left out. */
export const unpackLayout = (
  packed: PackedLayout,
  nodes: readonly RoadmapNode[]
): GraphLayout => {
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  return {
    ...packed,
    nodes: packed.nodes.flatMap(({ nodeId, parentIds, ...placed }) =>
      Option.toArray(
        Option.map(Option.fromNullishOr(nodesById.get(nodeId)), (node) => ({
          ...placed,
          node,
          parentId: Array.head(parentIds),
        }))
      )
    ),
  };
};
