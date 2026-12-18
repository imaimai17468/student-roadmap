import type { RoadmapEdge, RoadmapNode } from "./graph.ts";
import {
  INTELLECT_INTRO,
  INTELLECT_OUTLINE,
} from "./intellect-tree.content.ts";
import { outlineGraph } from "./outline.ts";

const INTELLECT = outlineGraph(INTELLECT_INTRO, INTELLECT_OUTLINE);

/** The items of 「教養・知的能力」: its opening lesson, the nine groups below it and the items under each. */
export const INTELLECT_NODES: readonly RoadmapNode[] = [
  INTELLECT_INTRO,
  ...INTELLECT.nodes,
];

/** The edges among those items, each item leading to every item listed under it at once. */
export const INTELLECT_EDGES: readonly RoadmapEdge[] = INTELLECT.edges;
