import type { GraphLayout, PlacedEdge, PlacedNode } from "./graph.ts";

/**
 * A part of the map drawn in an SVG of its own, so that drawing it again at a
 * new view lays out and restyles its elements alone. The layers stack in the
 * order `mapLayersOf` lists them, which is the order the parts are painted in.
 */
export type MapLayer =
  | { readonly kind: "edgeMargin"; readonly edges: readonly PlacedEdge[] }
  | { readonly kind: "edges"; readonly edges: readonly PlacedEdge[] }
  | { readonly kind: "nodes"; readonly nodes: readonly PlacedNode[] }
  | { readonly kind: "overlay" }
  | { readonly kind: "sectors" };

/** How many layers the map's lines in the band and its boxes are split into. */
interface MapLayerCounts {
  readonly edgeMargin: number;
  readonly nodes: number;
}

/** `items` split into `count` runs of about the same size, in their order. */
const runsOf = <A>(
  items: readonly A[],
  count: number
): readonly (readonly A[])[] =>
  Array.from({ length: count }, (_, run) =>
    items.slice(
      Math.floor((run * items.length) / count),
      Math.floor(((run + 1) * items.length) / count)
    )
  );

/**
 * The map's layers, bottom first: the categories' sectors, the lines in the
 * band past the area their ink filter covers, the lines inside it, the boxes,
 * and what is drawn over the boxes. The lines in the band and the boxes are
 * split into runs of about the same size, as many as `counts` says, in their
 * order in `layout`, which keeps the keyboard's order through the boxes. The
 * lines the filter covers stay in one layer, so the filter is drawn once.
 */
export const mapLayersOf = (
  layout: Pick<GraphLayout, "edges" | "nodes">,
  counts: MapLayerCounts
): readonly MapLayer[] => [
  { kind: "sectors" },
  ...runsOf(layout.edges, counts.edgeMargin).map((edges): MapLayer => ({
    edges,
    kind: "edgeMargin",
  })),
  { edges: layout.edges, kind: "edges" },
  ...runsOf(layout.nodes, counts.nodes).map((nodes): MapLayer => ({
    kind: "nodes",
    nodes,
  })),
  { kind: "overlay" },
];
