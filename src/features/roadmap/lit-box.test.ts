import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { PlacedNode, RoadmapNode } from "./graph.ts";
import { litBoxOf } from "./lit-box.ts";
import { NODE_SIZE, TOUR_GEOMETRY } from "./map.tuning.ts";

const node = (id: string): RoadmapNode => ({
  category: "ability",
  id,
  mode: { kind: "progress" },
  summary: "",
  tier: 2,
  timing: "",
  title: id,
  track: "expertise",
});

const placed = (id: string, x: number, y: number): PlacedNode => ({
  key: id,
  node: node(id),
  parentId: Option.none(),
  parentKeys: [],
  track: "expertise",
  x,
  y,
});

const halfWidth = NODE_SIZE.width / 2 + TOUR_GEOMETRY.holePadding;
const halfHeight = NODE_SIZE.height / 2 + TOUR_GEOMETRY.holePadding;

describe(litBoxOf, () => {
  const nodes = [
    placed("a", 100, 50),
    placed("b", -40, 300),
    placed("c", 0, 0),
  ];

  it("should cover the named items' boxes with room around them when several are named", () => {
    expect(litBoxOf(nodes, ["a", "b"])).toStrictEqual({
      height: 250 + halfHeight * 2,
      width: 140 + halfWidth * 2,
      x: -40 - halfWidth,
      y: 50 - halfHeight,
    });
  });

  it("should cover one item's box with room around it when one is named", () => {
    expect(litBoxOf(nodes, ["a"])).toStrictEqual({
      height: halfHeight * 2,
      width: halfWidth * 2,
      x: 100 - halfWidth,
      y: 50 - halfHeight,
    });
  });

  it("should fall back to an item's box on the hub when no named item is on the map", () => {
    expect(litBoxOf(nodes, ["gone"])).toStrictEqual({
      height: halfHeight * 2,
      width: halfWidth * 2,
      x: -halfWidth,
      y: -halfHeight,
    });
  });
});
