import { Match, Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { PlacedEdge, PlacedNode } from "./graph.ts";
import type { MapLayer } from "./map-layers.ts";
import { mapLayersOf, PLANE_OF_LAYER, shownLayersOf } from "./map-layers.ts";

const nodeAt = (index: number): PlacedNode => ({
  key: `n${index}`,
  node: {
    category: "ability",
    id: `n${index}`,
    mode: { kind: "progress" },
    summary: "",
    tier: 2,
    timing: "",
    title: `n${index}`,
    track: "expertise",
  },
  parentId: Option.none(),
  parentKeys: [],
  track: "expertise",
  x: index,
  y: 0,
});

const edgeAt = (index: number): PlacedEdge => ({
  from: { x: index, y: 0 },
  id: `e${index}`,
  kind: "next",
  part: "line",
  sourceId: `n${index}`,
  sourceKey: `n${index}`,
  targetIds: [`n${index + 1}`],
  targetKeys: [`n${index + 1}`],
  to: { x: index + 1, y: 0 },
});

const nodes = Array.from({ length: 7 }, (_, index) => nodeAt(index));
const edges = Array.from({ length: 5 }, (_, index) => edgeAt(index));

const layers = mapLayersOf({ edges, nodes }, { nodes: 3 });

const nodeRunsOf = (layer: MapLayer): readonly (readonly PlacedNode[])[] =>
  Match.value(layer).pipe(
    Match.when({ kind: "nodes" }, (run) => [run.nodes]),
    Match.orElse(() => [])
  );

describe("the plane each layer is painted into", () => {
  it("should paint the sectors and the lines into the base plane and the rest into the top plane when the layers are listed", () => {
    expect(
      layers.map((layer) => [layer.kind, PLANE_OF_LAYER[layer.kind]])
    ).toStrictEqual([
      ["sectors", "base"],
      ["edges", "base"],
      ["nodes", "top"],
      ["nodes", "top"],
      ["nodes", "top"],
      ["overlay", "top"],
    ]);
  });
});

describe(mapLayersOf, () => {
  it("should stack the sectors, the lines, the boxes and the overlay, bottom first, when the layers are listed", () => {
    expect(layers.map((layer) => layer.kind)).toStrictEqual([
      "sectors",
      "edges",
      "nodes",
      "nodes",
      "nodes",
      "overlay",
    ]);
  });

  it("should split the boxes into runs of about the same size that keep their order when the boxes take several layers", () => {
    const runs = layers.flatMap(nodeRunsOf);

    expect({
      inOrder: runs.flat(),
      sizes: runs.map((run) => run.length),
    }).toStrictEqual({ inOrder: nodes, sizes: [2, 2, 3] });
  });

  it("should keep every line in one layer when the layers are listed", () => {
    expect(layers.filter((layer) => layer.kind === "edges")).toStrictEqual([
      { edges, kind: "edges" },
    ]);
  });
});

describe(shownLayersOf, () => {
  const shown = shownLayersOf(layers, {
    edges: [edgeAt(0)],
    nodes: [nodeAt(0), nodeAt(4)],
  });

  it("should keep each box drawn in the layer it takes on the whole map when the other boxes are hidden", () => {
    expect(shown.flatMap(nodeRunsOf)).toStrictEqual([
      [nodeAt(0)],
      [],
      [nodeAt(4)],
    ]);
  });

  it("should draw only the lines shown and keep the sectors and the overlay when boxes are hidden", () => {
    expect(shown.filter((layer) => layer.kind !== "nodes")).toStrictEqual([
      { kind: "sectors" },
      { edges: [edgeAt(0)], kind: "edges" },
      { kind: "overlay" },
    ]);
  });
});
