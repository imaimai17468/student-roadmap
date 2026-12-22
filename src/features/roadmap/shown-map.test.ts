import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { PlacedEdge, PlacedNode } from "./graph.ts";
import type { MapScope } from "./shown-map.ts";
import { isLaidOutFromNone, shownMapOf, WHOLE_REACH } from "./shown-map.ts";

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

const whole = (isOpen: MapScope["isOpen"]): MapScope => ({
  isOpen,
  isStart: isLaidOutFromNone,
  reach: WHOLE_REACH,
});

/** Every box open, opened only `depth` levels deep and past it where `kept` names the box. */
const limited = (depth: number, ...kept: string[]): MapScope => ({
  isOpen: () => true,
  isStart: isLaidOutFromNone,
  reach: {
    depth,
    isKept: (shown) => kept.includes(shown.key),
    kind: "limited",
  },
});

describe(shownMapOf, () => {
  it("should draw every box and line when every box is open", () => {
    const shown = shownMapOf(
      layout,
      whole(() => true)
    );

    expect([shown.nodes, shown.edges]).toStrictEqual([
      layout.nodes,
      layout.edges,
    ]);
  });

  it("should draw a box laid out from no other and nothing below it when no box is open", () => {
    const shown = shownMapOf(
      layout,
      whole(() => false)
    );

    expect([keysOf(shown.nodes), shown.edges]).toStrictEqual([["track"], []]);
  });

  it("should keep a shared item's box under the parent left open when its box under the other parent is hidden", () => {
    expect(
      keysOf(shownMapOf(layout, whole(openOnly("track", "b"))).nodes)
    ).toStrictEqual(["track", "a", "b", "shared@b", "leaf"]);
  });

  it("should draw a comb's trunk and drop the lines into hidden boxes when one comb's boxes show and another's are hidden", () => {
    expect(
      shownMapOf(layout, whole(openOnly("track", "b"))).edges.map(
        ({ id }) => id
      )
    ).toStrictEqual(["track->a", "track->b", "b->trunk", "b->a"]);
  });

  it("should count every box hidden below a closed box at any depth when its branch is closed", () => {
    expect(
      shownMapOf(layout, whole(openOnly("track", "b"))).branches.get("a")
    ).toStrictEqual({ hidden: 2, kind: "closed" });
  });

  it("should mark an open box as open and give no mark to a box with nothing laid out from it when both are drawn", () => {
    const { branches } = shownMapOf(layout, whole(openOnly("track", "b")));

    expect([branches.get("b"), branches.has("leaf")]).toStrictEqual([
      { kind: "open" },
      false,
    ]);
  });

  it("should hide a box below an open box when that open box is itself hidden", () => {
    expect(
      keysOf(shownMapOf(layout, whole(openOnly("shared"))).nodes)
    ).toStrictEqual(["track"]);
  });

  it("should give no mark to a box when it is not drawn", () => {
    expect(
      shownMapOf(layout, whole(openOnly("track"))).branches.has("shared")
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
    const rightOpen = shownMapOf(meeting, whole(openOnly("top", "right")));

    expect([
      shownMapOf(meeting, whole(openOnly("top"))).branches.get("left"),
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
        shownMapOf(
          { edges: [], nodes: [box("orphan", "gone")] },
          whole(() => true)
        ).nodes
      )
    ).toStrictEqual([]);
  });

  it("should draw only the boxes below a start and the lines between them when the drawing starts below the top", () => {
    const shown = shownMapOf(layout, {
      isOpen: () => true,
      isStart: (start) => start.key === "b",
      reach: WHOLE_REACH,
    });

    expect([
      keysOf(shown.nodes),
      shown.edges.map(({ id }) => id),
    ]).toStrictEqual([["b", "shared@b", "leaf"], ["b->trunk"]]);
  });

  it("should draw the boxes only as deep as the reach and mark the open boxes it stops at as simplified when the reach is limited", () => {
    const shown = shownMapOf(layout, limited(1));

    expect([
      keysOf(shown.nodes),
      shown.branches.get("track"),
      shown.branches.get("a"),
      shown.branches.get("b"),
    ]).toStrictEqual([
      ["track", "a", "b"],
      { kind: "open" },
      { depth: 1, hidden: 2, kind: "simplified" },
      { depth: 1, hidden: 2, kind: "simplified" },
    ]);
  });

  it("should mark a closed box as closed rather than simplified when the reach stops at it", () => {
    expect(
      shownMapOf(layout, {
        ...limited(1),
        isOpen: openOnly("track"),
      }).branches.get("a")
    ).toStrictEqual({ hidden: 2, kind: "closed" });
  });

  it("should open a box past the reach and draw the boxes below it when the reach keeps that box", () => {
    const shown = shownMapOf(layout, limited(1, "a"));

    expect([keysOf(shown.nodes), shown.branches.get("shared")]).toStrictEqual([
      ["track", "a", "b", "shared"],
      { depth: 2, hidden: 1, kind: "simplified" },
    ]);
  });

  it("should count the levels from the start box when the drawing starts below the top", () => {
    expect(
      keysOf(
        shownMapOf(layout, {
          ...limited(1),
          isStart: (start) => start.key === "b",
        }).nodes
      )
    ).toStrictEqual(["b", "shared@b", "leaf"]);
  });

  it("should place a box at the depth of its nearest drawn parent when it sits below parents at different depths", () => {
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

    expect(shownMapOf(uneven, limited(3)).branches.get("under")).toStrictEqual({
      depth: 3,
      hidden: 1,
      kind: "simplified",
    });
  });
});
