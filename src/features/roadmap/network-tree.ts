import type { RoadmapEdge, RoadmapNode } from "./graph.ts";
import { NETWORK_INTRO, NETWORK_OUTLINE } from "./network-tree.content.ts";
import { outlineGraph } from "./outline.ts";

const NETWORK = outlineGraph(NETWORK_INTRO, NETWORK_OUTLINE);

/** The items of 「人脈・社会的資産」: its opening lesson, the six groups below it and the items under each. */
export const NETWORK_NODES: readonly RoadmapNode[] = [
  NETWORK_INTRO,
  ...NETWORK.nodes,
];

/** The edges among those items, each item leading to every item listed under it at once. */
export const NETWORK_EDGES: readonly RoadmapEdge[] = NETWORK.edges;
