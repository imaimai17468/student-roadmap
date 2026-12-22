import type { Array } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type {
  ItemLink,
  MarkedKind,
  RoadmapEdge,
  Tier,
  TrackId,
} from "./graph.ts";
import type { OutlineRoot } from "./outline.ts";
import { outlineGraph, withSharedEdges } from "./outline.ts";

const root: OutlineRoot = {
  category: "ability",
  id: "root",
  tier: 2,
  track: "expertise",
};

describe(outlineGraph, () => {
  it("should write each item a tier past its parent, a lesson where it has lines and a comb where items sit under it, when an outline nests", () => {
    expect(
      outlineGraph(root, [
        {
          id: "field",
          lines: ["話す"],
          summary: "分野",
          timing: "いつでも",
          title: "分野",
          under: [
            { id: "leaf", summary: "葉", timing: "あとで", title: "葉" },
            { also: "elsewhere" },
          ],
        },
      ])
    ).toStrictEqual({
      edges: [
        { from: "root", kind: "next", to: "field" },
        { from: "field", kind: "next", to: "leaf" },
        { from: "field", kind: "either", to: "elsewhere" },
      ],
      nodes: [
        {
          branches: "comb",
          category: "ability",
          id: "field",
          mode: { kind: "dialog", lines: ["話す"] },
          summary: "分野",
          tier: 3,
          timing: "いつでも",
          title: "分野",
          track: "expertise",
        },
        {
          category: "ability",
          id: "leaf",
          mode: { kind: "progress" },
          summary: "葉",
          tier: 4,
          timing: "あとで",
          title: "葉",
          track: "expertise",
        },
      ],
    });
  });

  it("should carry an item's links onto its node when the outline lists links for it", () => {
    const links: Array.NonEmptyReadonlyArray<ItemLink> = [
      { label: "読みもの", url: "https://example.com/" },
    ];

    expect(
      outlineGraph(root, [
        { id: "read", links, summary: "", timing: "", title: "" },
      ]).nodes.map((node) => node.links)
    ).toStrictEqual([links]);
  });

  it.each([
    ["start", "progress"],
    ["expertise", "progress"],
    ["collaboration", "progress"],
    ["intellect", "progress"],
    ["career", "progress"],
    ["network", "progress"],
    ["life", "reflection"],
  ] satisfies readonly (readonly [TrackId, MarkedKind])[])(
    "should write an item without lines in %s as a %s item when the outline hangs in that track",
    (track, kind) => {
      expect(
        outlineGraph({ ...root, track }, [
          { id: "leaf", summary: "", timing: "", title: "" },
        ]).nodes.map((node) => node.mode)
      ).toStrictEqual([{ kind }]);
    }
  );

  it.each([
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 6],
  ] satisfies readonly (readonly [Tier, Tier])[])(
    "should write an item one tier out, staying on the outermost, when its root sits on tier %i (giving %i)",
    (from, to) => {
      expect(
        outlineGraph({ ...root, tier: from }, [
          { id: "deep", summary: "", timing: "", title: "" },
        ]).nodes.map((node) => node.tier)
      ).toStrictEqual([to]);
    }
  );
});

describe(withSharedEdges, () => {
  it("should make every edge into an item listed again either, and leave the rest next, when an item has a second parent", () => {
    const edges: readonly RoadmapEdge[] = [
      { from: "a", kind: "next", to: "shared" },
      { from: "a", kind: "next", to: "own" },
      { from: "b", kind: "either", to: "shared" },
    ];

    expect(withSharedEdges(edges)).toStrictEqual([
      { from: "a", kind: "either", to: "shared" },
      { from: "a", kind: "next", to: "own" },
      { from: "b", kind: "either", to: "shared" },
    ]);
  });
});
