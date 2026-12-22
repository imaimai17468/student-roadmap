import { Array } from "effect";
import type { Bounds, PlacedNode, Point } from "./graph.ts";
import { NODE_SIZE, TOUR_GEOMETRY } from "./map.tuning.ts";

const HUB: Point = { x: 0, y: 0 };

/**
 * The part of the map holding the boxes of the items `ids`, in graph units,
 * with room around them. Where none of them is on the map it is the box of an
 * item on the hub.
 */
export const litBoxOf = (
  nodes: readonly PlacedNode[],
  ids: readonly string[]
): Bounds => {
  const wanted = new Set(ids);
  const lit: readonly Point[] = nodes.filter((placed) =>
    wanted.has(placed.node.id)
  );
  const centers = Array.match(lit, {
    onEmpty: () => [HUB],
    onNonEmpty: (found) => found,
  });
  const xs = centers.map((point) => point.x);
  const ys = centers.map((point) => point.y);
  const halfWidth = NODE_SIZE.width / 2 + TOUR_GEOMETRY.holePadding;
  const halfHeight = NODE_SIZE.height / 2 + TOUR_GEOMETRY.holePadding;
  const left = Math.min(...xs) - halfWidth;
  const top = Math.min(...ys) - halfHeight;
  const right = Math.max(...xs) + halfWidth;
  const bottom = Math.max(...ys) + halfHeight;
  return { height: bottom - top, width: right - left, x: left, y: top };
};
