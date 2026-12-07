import { describe, expect, it } from "vite-plus/test";
import type { RoadmapNode } from "./graph.ts";
import { linkedGroups } from "./linked-items.ts";

const node = (id: string): RoadmapNode => ({
  actions: [],
  category: "tech",
  id,
  summary: "",
  tier: 1,
  timing: "",
  title: id,
  track: "programming",
});

const summary = (groups: ReturnType<typeof linkedGroups>) =>
  groups.map((group) => [group.kind, group.items.map((item) => item.id)]);

describe(linkedGroups, () => {
  it("should order the groups next, related, previous when every kind has an item", () => {
    expect(
      summary(
        linkedGroups({ next: ["b"], previous: ["c"], related: ["d"] }, [
          node("b"),
          node("c"),
          node("d"),
        ])
      )
    ).toStrictEqual([
      ["next", ["b"]],
      ["related", ["d"]],
      ["previous", ["c"]],
    ]);
  });

  it("should skip an id and its empty group when the id names no node", () => {
    expect(
      summary(
        linkedGroups(
          { next: ["b", "missing"], previous: ["gone"], related: [] },
          [node("b")]
        )
      )
    ).toStrictEqual([["next", ["b"]]]);
  });
});
