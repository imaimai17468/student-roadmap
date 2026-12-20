import { EXPLORE_EDGES, EXPLORE_NODES } from "./explore-tree.content.ts";
import type { RoadmapEdge, RoadmapNode } from "./graph.ts";
import { leadTo, outlineGraph, withSharedEdges } from "./outline.ts";
import { TECH_AI_OUTLINE } from "./tech-ai.content.ts";
import { TECH_COMMON_OUTLINE } from "./tech-common.content.ts";
import { TECH_MEANS_OUTLINE } from "./tech-means.content.ts";
import {
  TECH_PURPOSE_EDGES,
  TECH_PURPOSE_NODES,
} from "./tech-purpose.content.ts";
import { TECH_DRIVERS } from "./tech-tree.content.ts";

const MEANS = outlineGraph(TECH_DRIVERS.means, TECH_MEANS_OUTLINE);

const COMMON = outlineGraph(TECH_DRIVERS.common, TECH_COMMON_OUTLINE);

const AI = outlineGraph(TECH_DRIVERS.ai, TECH_AI_OUTLINE);

/**
 * The items of 「技術を学ぶ」 below its opening lesson: the three ways in,
 * 共通技術 and 「AIの扱い方」, and under each the fields, lessons and steps it leads to. Each
 * item leads to every item listed under it at once, with no order among
 * them.
 */
export const TECH_NODES: readonly RoadmapNode[] = [
  TECH_DRIVERS.purpose,
  ...TECH_PURPOSE_NODES,
  TECH_DRIVERS.means,
  ...MEANS.nodes,
  TECH_DRIVERS.explore,
  ...EXPLORE_NODES,
  TECH_DRIVERS.ai,
  ...AI.nodes,
  TECH_DRIVERS.common,
  ...COMMON.nodes,
];

/** The edges among those items, an item listed under several parents opening when any one of them is done. */
export const TECH_EDGES: readonly RoadmapEdge[] = withSharedEdges([
  leadTo("expertise-intro", TECH_DRIVERS.purpose.id),
  ...TECH_PURPOSE_EDGES,
  leadTo("expertise-intro", TECH_DRIVERS.means.id),
  ...MEANS.edges,
  leadTo("expertise-intro", TECH_DRIVERS.explore.id),
  ...EXPLORE_EDGES,
  leadTo("expertise-intro", TECH_DRIVERS.ai.id),
  ...AI.edges,
  leadTo("expertise-intro", TECH_DRIVERS.common.id),
  ...COMMON.edges,
]);
