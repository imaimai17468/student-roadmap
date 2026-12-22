import { Array, Option } from "effect";
import type { GraphLayout, PlacedNode } from "./graph.ts";

/** The boxes and lines of the map that are drawn, out of the whole layout. */
export type ShownMap = Pick<GraphLayout, "edges" | "nodes">;

/**
 * How deep below the boxes it starts from the map is drawn. `whole` draws
 * every box. `limited` draws the boxes laid out from a box only where that
 * box sits fewer than `depth` levels below a start box, or where `keptKeys`
 * holds it, so the way down to a box that must stay drawn is drawn.
 */
export type MapReach =
  | { readonly kind: "whole" }
  | {
      readonly kind: "limited";
      readonly depth: number;
      readonly keptKeys: ReadonlySet<string>;
    };

export const WHOLE_REACH: MapReach = { kind: "whole" };

/**
 * The boxes and lines of `layout` drawn as deep as `reach` goes. A box laid
 * out from no other is where the drawing starts, and any other box is drawn
 * where one of the boxes it is laid out from is drawn and lets it show. A
 * line is drawn where the box it leaves and one of the boxes it leads to are
 * drawn, which drops a comb's trunk, buses and branches once nothing on the
 * comb is drawn.
 */
export const shownMapOf = (layout: ShownMap, reach: MapReach): ShownMap => {
  if (reach.kind === "whole") {
    return layout;
  }
  const byKey = new Map(layout.nodes.map((box) => [box.key, box]));
  // How many levels below the nearest start box `box` is drawn, or none where
  // it is not drawn.
  const depthOf = (box: PlacedNode): Option.Option<number> => {
    if (Array.isReadonlyArrayEmpty(box.parentKeys)) {
      return Option.some(0);
    }
    return Array.match(
      box.parentKeys.flatMap((parentKey) =>
        Option.fromNullishOr(byKey.get(parentKey)).pipe(
          Option.flatMap(depthOf),
          Option.filter(
            (depth) => depth < reach.depth || reach.keptKeys.has(parentKey)
          ),
          Option.map((depth) => depth + 1),
          Option.toArray
        )
      ),
      {
        onEmpty: () => Option.none(),
        onNonEmpty: (reached) => Option.some(Math.min(...reached)),
      }
    );
  };
  const nodes = layout.nodes.filter((box) => Option.isSome(depthOf(box)));
  const drawnKeys = new Set(nodes.map((box) => box.key));
  return {
    edges: layout.edges.filter(
      (edge) =>
        drawnKeys.has(edge.sourceKey) &&
        edge.targetKeys.some((key) => drawnKeys.has(key))
    ),
    nodes,
  };
};
