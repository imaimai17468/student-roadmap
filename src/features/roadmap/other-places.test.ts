import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { PlacedNode, RoadmapEdge, RoadmapNode } from "./graph.ts";
import { boxNotesOf, otherPlacesOf } from "./other-places.ts";

const item = (id: string): RoadmapNode => ({
  category: "ability",
  id,
  mode: { kind: "progress" },
  summary: "",
  tier: 4,
  timing: "",
  title: id,
  track: "expertise",
});

const box = (
  key: string,
  id: string,
  parentId: Option.Option<string>
): PlacedNode => ({
  key,
  node: item(id),
  parentId,
  parentKeys: [],
  track: "expertise",
  x: 0,
  y: 0,
});

const titles = new Map([
  ["backend", "バックエンド"],
  ["game", "ゲーム"],
  ["be-lang", "プログラミング言語"],
  ["ga-lang", "プログラミング言語"],
  ["ai", "AI・機械学習"],
  ["rust", "Rust"],
  ["python", "Python"],
  ["lone-lang", "プログラミング言語"],
]);

const edges: readonly RoadmapEdge[] = [
  { from: "game", kind: "next", to: "ai" },
  { from: "backend", kind: "next", to: "be-lang" },
  { from: "game", kind: "next", to: "ga-lang" },
];

describe(otherPlacesOf, () => {
  it("should name the item each other box hangs under when the item has boxes under several parents", () => {
    expect(
      otherPlacesOf(
        "python",
        [
          box("python", "python", Option.some("ai")),
          box("python@x", "python", Option.some("be-lang")),
          box("rust", "rust", Option.some("ga-lang")),
        ],
        titles,
        edges
      )
    ).toStrictEqual([
      {
        key: "python@x",
        parentName: "「バックエンド」の「プログラミング言語」",
      },
    ]);
  });

  it("should name a parent by its title alone when no other item shares that title", () => {
    expect(
      otherPlacesOf(
        "python@x",
        [
          box("python", "python", Option.some("ai")),
          box("python@x", "python", Option.some("be-lang")),
        ],
        titles,
        edges
      )
    ).toStrictEqual([{ key: "python", parentName: "「AI・機械学習」" }]);
  });

  it("should name a parent by its title alone when it shares the title but nothing leads to it", () => {
    expect(
      otherPlacesOf(
        "rust",
        [
          box("rust", "rust", Option.some("ga-lang")),
          box("rust@x", "rust", Option.some("lone-lang")),
        ],
        titles,
        edges
      )
    ).toStrictEqual([{ key: "rust@x", parentName: "「プログラミング言語」" }]);
  });

  it("should list nothing when the box is the item's only one, hangs under no item, or is not on the map", () => {
    expect([
      otherPlacesOf(
        "rust",
        [box("rust", "rust", Option.none())],
        titles,
        edges
      ),
      otherPlacesOf(
        "python",
        [
          box("python", "python", Option.some("ai")),
          box("python@x", "python", Option.none()),
        ],
        titles,
        edges
      ),
      otherPlacesOf(
        "gone",
        [box("rust", "rust", Option.none())],
        titles,
        edges
      ),
    ]).toStrictEqual([[], [], []]);
  });

  it("should skip a box whose parent has no title when the titles leave it out", () => {
    expect(
      otherPlacesOf(
        "python",
        [
          box("python", "python", Option.some("ai")),
          box("python@x", "python", Option.some("unknown")),
        ],
        titles,
        edges
      )
    ).toStrictEqual([]);
  });
});

describe(boxNotesOf, () => {
  it("should note the item each box hangs under and that it stands elsewhere too, leaving lone boxes out, when an item has several boxes", () => {
    expect([
      ...boxNotesOf(
        [
          box("python", "python", Option.some("ai")),
          box("python@x", "python", Option.none()),
          box("rust", "rust", Option.some("ga-lang")),
        ],
        titles,
        edges
      ),
    ]).toStrictEqual([
      ["python", ["「AI・機械学習」の下", "ほかの場所にもあります"]],
      ["python@x", ["ほかの場所にもあります"]],
    ]);
  });
});
