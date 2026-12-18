import {
  COLLABORATION_INTRO,
  COLLABORATION_OUTLINE,
} from "./collaboration-tree.content.ts";
import type { RoadmapEdge, RoadmapNode } from "./graph.ts";
import { outlineGraph } from "./outline.ts";

const COLLABORATION = outlineGraph(COLLABORATION_INTRO, COLLABORATION_OUTLINE);

/** The items of 「対人・協働能力」: its opening lesson, the seven groups below it and the items under each. */
export const COLLABORATION_NODES: readonly RoadmapNode[] = [
  COLLABORATION_INTRO,
  ...COLLABORATION.nodes,
];

/** The edges among those items, each item leading to every item listed under it at once. */
export const COLLABORATION_EDGES: readonly RoadmapEdge[] = COLLABORATION.edges;
