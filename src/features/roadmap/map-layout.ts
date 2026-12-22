import { layoutGraph } from "./graph.ts";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";

/**
 * Where every box and line of the map stands. Working it out takes seconds on
 * a phone or a Worker, so a production build answers this module with the
 * layout already worked out.
 */
export const MAP_LAYOUT = layoutGraph(NODES, EDGES, TRACKS, CATEGORIES);
