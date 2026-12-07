import { Array, Option } from "effect";
import type { Connections, RoadmapNode } from "./graph.ts";

/** Which way a linked item sits from the open one. */
export type LinkKind = keyof Connections;

export interface LinkedGroup {
  readonly items: readonly RoadmapNode[];
  readonly kind: LinkKind;
}

const LINK_ORDER: readonly LinkKind[] = ["next", "related", "previous"];

/**
 * The items linked to the open one, grouped next steps first, then related
 * items, then the steps that lead here. A group with no item is left out, and
 * an id naming no node in `nodes` is skipped.
 */
export const linkedGroups = (
  connections: Connections,
  nodes: readonly RoadmapNode[]
): readonly LinkedGroup[] => {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  return LINK_ORDER.flatMap((kind) => {
    const items = connections[kind].flatMap((id) =>
      Option.toArray(Option.fromNullishOr(byId.get(id)))
    );
    if (!Array.isReadonlyArrayNonEmpty(items)) {
      return [];
    }
    return [{ items, kind }];
  });
};
