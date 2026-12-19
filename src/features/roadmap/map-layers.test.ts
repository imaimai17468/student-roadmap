import { Match, Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { PlacedEdge, PlacedNode } from "./graph.ts";
import type { MapLayer } from "./map-layers.ts";
import { mapLayersOf } from "./map-layers.ts";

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
  targetIds: [`n${index + 1}`],
  to: { x: index + 1, y: 0 },
});

const nodes = Array.from({ length: 7 }, (_, index) => nodeAt(index));
const edges = Array.from({ length: 5 }, (_, index) => edgeAt(index));

const layers = mapLayersOf({ edges, nodes }, { edgeMargin: 2, nodes: 3 });

const nodeRunsOf = (layer: MapLayer): readonly (readonly PlacedNode[])[] =>
  Match.value(layer).pipe(
    Match.when({ kind: "nodes" }, (run) => [run.nodes]),
    Match.orElse(() => [])
  );

const marginRunsOf = (layer: MapLayer): readonly (readonly PlacedEdge[])[] =>
  Match.value(layer).pipe(
    Match.when({ kind: "edgeMargin" }, (run) => [run.edges]),
    Match.orElse(() => [])
  );

describe(mapLayersOf, () => {
  it("should stack the sectors, the lines past the filter, the filtered lines, the boxes and the overlay, bottom first, when the layers are listed", () => {
    expect(layers.map((layer) => layer.kind)).toStrictEqual([
      "sectors",
      "edgeMargin",
      "edgeMargin",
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

  it("should split the lines past the filter into runs and keep every filtered line in one layer when the lines take several layers", () => {
    const runs = layers.flatMap(marginRunsOf);
    expect({
      filtered: layers.find((layer) => layer.kind === "edges"),
      inOrder: runs.flat(),
      sizes: runs.map((run) => run.length),
    }).toStrictEqual({
      filtered: { edges, kind: "edges" },
      inOrder: edges,
      sizes: [2, 3],
    });
  });
});
