import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import { boxTracksOf } from "./box-tracks.ts";
import type { PlacedNode, TrackId } from "./graph.ts";

const box = (
  key: string,
  id: string,
  track: TrackId,
  parentId: Option.Option<string>
): PlacedNode => ({
  key,
  node: {
    category: "ability",
    id,
    mode: { kind: "progress" },
    summary: "",
    tier: 2,
    timing: "",
    title: id,
    track,
  },
  parentId,
  x: 0,
  y: 0,
});

describe(boxTracksOf, () => {
  it("should place each box of an item shared with another track in the track of the comb it hangs on when the item is listed in both", () => {
    expect([
      ...boxTracksOf([
        box("math", "math", "expertise", Option.none()),
        box("quant", "quant", "intellect", Option.none()),
        box("stats", "stats", "expertise", Option.some("math")),
        box("stats@quant", "stats", "expertise", Option.some("quant")),
      ]),
    ]).toStrictEqual([
      ["math", "expertise"],
      ["quant", "intellect"],
      ["stats", "expertise"],
      ["stats@quant", "intellect"],
    ]);
  });

  it("should place a box in its own item's track when the item it hangs on has no box", () => {
    expect([
      ...boxTracksOf([
        box("stats", "stats", "expertise", Option.some("missing")),
      ]),
    ]).toStrictEqual([["stats", "expertise"]]);
  });
});
