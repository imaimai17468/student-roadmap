import type { RoadmapEdge, RoadmapNode } from "./graph.ts";
import { LIFE_INTRO, LIFE_OUTLINE } from "./life-tree.content.ts";
import { outlineGraph } from "./outline.ts";

const LIFE = outlineGraph(LIFE_INTRO, LIFE_OUTLINE);

/** The items of 「人生経験・自己形成」: its opening lesson, the nine groups below it and the items under each. */
export const LIFE_NODES: readonly RoadmapNode[] = [LIFE_INTRO, ...LIFE.nodes];

/** The edges among those items, each item leading to every item listed under it at once. */
export const LIFE_EDGES: readonly RoadmapEdge[] = LIFE.edges;
