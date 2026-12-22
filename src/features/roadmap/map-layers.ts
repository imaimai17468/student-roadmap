import { Match } from "effect";
import type { GraphLayout, PlacedEdge, PlacedNode } from "./graph.ts";

/**
 * A part of the map drawn in an SVG of its own, so that drawing it again at a
 * new view lays out and restyles its elements alone. The layers stack in the
 * order `mapLayersOf` lists them, which is the order the parts are painted in.
 */
export type MapLayer =
  | { readonly kind: "edges"; readonly edges: readonly PlacedEdge[] }
  | { readonly kind: "nodes"; readonly nodes: readonly PlacedNode[] }
  | { readonly kind: "overlay" }
  | { readonly kind: "sectors" };

/**
 * The GPU layer a map layer is painted into, so that a pan or a zoom moves the
 * pixels already painted. `base` holds the sectors and the lines, and `top`
 * holds the rest, so drawing again a layer of `top` leaves the sectors' and
 * the lines' pixels alone.
 */
export type MapPlane = "base" | "top";

/** The plane each kind of layer is painted into. */
export const PLANE_OF_LAYER = {
  edges: "base",
  nodes: "top",
  overlay: "top",
  sectors: "base",
} satisfies Record<MapLayer["kind"], MapPlane>;

/** How many layers the map's boxes are split into. */
interface MapLayerCounts {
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
 * The map's layers, bottom first: the categories' sectors, the lines, the
 * boxes, and what is drawn over the boxes. The boxes are split into runs of
 * about the same size, as many as `counts` says, in their order in `layout`,
 * which keeps the keyboard's order through the boxes.
 */
export const mapLayersOf = (
  layout: Pick<GraphLayout, "edges" | "nodes">,
  counts: MapLayerCounts
): readonly MapLayer[] => [
  { kind: "sectors" },
  { edges: layout.edges, kind: "edges" },
  ...runsOf(layout.nodes, counts.nodes).map((nodes): MapLayer => ({
    kind: "nodes",
    nodes,
  })),
  { kind: "overlay" },
];

/**
 * `layers` with what `shown` draws: each layer of boxes keeps those of its
 * boxes `shown` holds, so a box stays in the layer it takes on the whole map
 * however branches open or close, and the lines are those of `shown`.
 */
export const shownLayersOf = (
  layers: readonly MapLayer[],
  shown: Pick<GraphLayout, "edges" | "nodes">
): readonly MapLayer[] => {
  const drawn = new Set(shown.nodes.map((box) => box.key));
  return layers.map((layer) =>
    Match.value(layer).pipe(
      Match.when({ kind: "edges" }, (): MapLayer => ({
        edges: shown.edges,
        kind: "edges",
      })),
      Match.when({ kind: "nodes" }, (boxes): MapLayer => ({
        kind: "nodes",
        nodes: boxes.nodes.filter((box) => drawn.has(box.key)),
      })),
      Match.orElse((other): MapLayer => other)
    )
  );
};
