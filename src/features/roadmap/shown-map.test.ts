import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { PlacedEdge, PlacedNode } from "./graph.ts";
import { shownMapOf } from "./shown-map.ts";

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

const openOnly =
  (...keys: string[]) =>
  (shown: PlacedNode) =>
    keys.includes(shown.key);

describe(shownMapOf, () => {
  it("should draw every box and line when every box is open", () => {
    const shown = shownMapOf(layout, () => true);
    expect([shown.nodes, shown.edges]).toStrictEqual([
      layout.nodes,
      layout.edges,
    ]);
  });

  it("should draw a box laid out from no other and nothing below it when no box is open", () => {
    const shown = shownMapOf(layout, () => false);
    expect([keysOf(shown.nodes), shown.edges]).toStrictEqual([["track"], []]);
  });

  it("should keep a shared item's box under the parent left open when its box under the other parent is hidden", () => {
    expect(
      keysOf(shownMapOf(layout, openOnly("track", "b")).nodes)
    ).toStrictEqual(["track", "a", "b", "shared@b", "leaf"]);
  });

  it("should draw a comb's trunk and drop the lines into hidden boxes when one comb's boxes show and another's are hidden", () => {
    expect(
      shownMapOf(layout, openOnly("track", "b")).edges.map(({ id }) => id)
    ).toStrictEqual(["track->a", "track->b", "b->trunk", "b->a"]);
  });

  it("should count every box hidden below a closed box at any depth when its branch is closed", () => {
    expect(
      shownMapOf(layout, openOnly("track", "b")).branches.get("a")
    ).toStrictEqual({ hidden: 2, kind: "closed" });
  });

  it("should mark an open box as open and give no mark to a box with nothing laid out from it when both are drawn", () => {
    const { branches } = shownMapOf(layout, openOnly("track", "b"));
    expect([branches.get("b"), branches.has("leaf")]).toStrictEqual([
      { kind: "open" },
      false,
    ]);
  });

  it("should hide a box below an open box when that open box is itself hidden", () => {
    expect(keysOf(shownMapOf(layout, openOnly("shared")).nodes)).toStrictEqual([
      "track",
    ]);
  });

  it("should give no mark to a box when it is not drawn", () => {
    expect(
      shownMapOf(layout, openOnly("track")).branches.has("shared")
    ).toBeFalsy();
  });

  it("should count a box once and draw it where one parent shows it when it sits below two parents", () => {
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
    const rightOpen = shownMapOf(meeting, openOnly("top", "right"));
    expect([
      shownMapOf(meeting, openOnly("top")).branches.get("left"),
      keysOf(rightOpen.nodes),
      rightOpen.branches.get("left"),
      rightOpen.edges.map(({ id }) => id),
    ]).toStrictEqual([
      { hidden: 3, kind: "closed" },
      ["top", "left", "right", "both"],
      { hidden: 1, kind: "closed" },
      ["right->bus"],
    ]);
  });

  it("should leave out a box when the layout does not hold its parent", () => {
    expect(
      keysOf(
        shownMapOf({ edges: [], nodes: [box("orphan", "gone")] }, () => true)
          .nodes
      )
    ).toStrictEqual([]);
  });
});
