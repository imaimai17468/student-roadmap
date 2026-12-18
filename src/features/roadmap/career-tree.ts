import { CAREER_INTRO, CAREER_OUTLINE } from "./career-tree.content.ts";
import type { RoadmapEdge, RoadmapNode } from "./graph.ts";
import { outlineGraph } from "./outline.ts";

const CAREER = outlineGraph(CAREER_INTRO, CAREER_OUTLINE);

/** The items of 「キャリア・社会理解」: its opening lesson, the eight groups below it and the items under each. */
export const CAREER_NODES: readonly RoadmapNode[] = [
  CAREER_INTRO,
  ...CAREER.nodes,
];

/** The edges among those items, each item leading to every item listed under it at once. */
export const CAREER_EDGES: readonly RoadmapEdge[] = CAREER.edges;
