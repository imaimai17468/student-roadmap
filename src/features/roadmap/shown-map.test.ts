import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { PlacedEdge, PlacedNode } from "./graph.ts";
import type { MapReach } from "./shown-map.ts";
import { shownMapOf, WHOLE_REACH } from "./shown-map.ts";

const box = (key: string, ...parentKeys: string[]): PlacedNode => ({
  key,
  node: {
    category: "ability",
    id: key.split("@")[0] ?? key,
    mode: { kind: "progress" },
    summary: "",
    tier: 2,
    timing: "",
    title: key,
    track: "expertise",
  },
  parentId: Option.none(),
  parentKeys,
  track: "expertise",
  x: 0,
  y: 0,
});

const edge = (
  id: string,
  sourceKey: string,
  ...targetKeys: [string, ...string[]]
): PlacedEdge => ({
  from: { x: 0, y: 0 },
  id,
  kind: "next",
  part: "line",
  sourceId: sourceKey,
  sourceKey,
  targetIds: targetKeys,
  targetKeys,
  to: { x: 0, y: 0 },
});

/*
 * Two areas under one track's first item, each hanging a comb, with the item
 * `shared` listed under both; `deep` hangs under `shared`'s first box.
 */
const layout = {
  edges: [
    edge("track->a", "track", "a"),
    edge("track->b", "track", "b"),
    edge("a->trunk", "a", "shared"),
    edge("b->trunk", "b", "shared@b", "leaf"),
    edge("shared->deep", "shared", "deep"),
    edge("b->a", "b", "a"),
    edge("deep->b", "deep", "b"),
  ],
  nodes: [
    box("track"),
    box("a", "track"),
    box("b", "track"),
    box("shared", "a"),
    box("shared@b", "b"),
    box("leaf", "b"),
    box("deep", "shared"),
  ],
};

const keysOf = (boxes: readonly PlacedNode[]) => boxes.map(({ key }) => key);

const idsOf = (edges: readonly PlacedEdge[]) => edges.map(({ id }) => id);

/** The map drawn `depth` levels deep, and past it below each box of `kept`. */
const limited = (depth: number, ...kept: string[]): MapReach => ({
  depth,
  keptKeys: new Set(kept),
  kind: "limited",
});

describe(shownMapOf, () => {
  it("should draw every box and line when the reach is whole", () => {
    expect(shownMapOf(layout, WHOLE_REACH)).toStrictEqual(layout);
  });

  it("should draw every box and line when the reach goes past the deepest box", () => {
    expect(shownMapOf(layout, limited(3))).toStrictEqual(layout);
  });

  it("should draw the boxes only as deep as the reach, and the lines between them alone, when the reach is limited", () => {
    const shown = shownMapOf(layout, limited(1));

    expect([keysOf(shown.nodes), idsOf(shown.edges)]).toStrictEqual([
      ["track", "a", "b"],
      ["track->a", "track->b", "b->a"],
    ]);
  });

  it("should draw the boxes below a box past the reach, and the comb that leads to them, when the reach keeps that box", () => {
    const shown = shownMapOf(layout, limited(1, "b"));

    expect([keysOf(shown.nodes), idsOf(shown.edges)]).toStrictEqual([
      ["track", "a", "b", "shared@b", "leaf"],
      ["track->a", "track->b", "b->trunk", "b->a"],
    ]);
  });

  it("should draw nothing below a kept box when that box is itself left out", () => {
    expect(
      keysOf(shownMapOf(layout, limited(1, "shared")).nodes)
    ).toStrictEqual(["track", "a", "b"]);
  });

  it("should draw a comb's bus when only some of the boxes it leads to are drawn", () => {
    const meeting = {
      edges: [edge("right->bus", "right", "both", "beside")],
      nodes: [
        box("top"),
        box("left", "top"),
        box("right", "top"),
        box("both", "left", "right"),
        box("under", "both"),
        box("beside", "left"),
      ],
    };
    const shown = shownMapOf(meeting, limited(1, "right"));

    expect([keysOf(shown.nodes), idsOf(shown.edges)]).toStrictEqual([
      ["top", "left", "right", "both"],
      ["right->bus"],
    ]);
  });

  it("should leave out a box when the layout does not hold its parent", () => {
    expect(
      keysOf(
        shownMapOf({ edges: [], nodes: [box("orphan", "gone")] }, limited(1))
          .nodes
      )
    ).toStrictEqual([]);
  });

  it("should place a box one level below its nearest drawn parent when it sits below parents at different depths", () => {
    const uneven = {
      edges: [],
      nodes: [
        box("top"),
        box("left", "top"),
        box("mid", "left"),
        box("low", "mid", "left"),
        box("under", "low"),
        box("deepest", "under"),
      ],
    };

    expect(keysOf(shownMapOf(uneven, limited(3)).nodes)).toStrictEqual([
      "top",
      "left",
      "mid",
      "low",
      "under",
    ]);
  });
});
