import { describe, expect, it } from "vite-plus/test";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";

const ids = new Set(NODES.map((node) => node.id));
const categoryOfTrack = new Map(
  TRACKS.map((track) => [track.id, track.category])
);
const categoryOfNode = new Map(NODES.map((node) => [node.id, node.category]));

describe("the roadmap content", () => {
  it("should split the map into ability, society and self when the categories are listed", () => {
    expect(CATEGORIES.map((category) => category.id)).toStrictEqual([
      "start",
      "ability",
      "society",
      "self",
    ]);
  });

  it("should give every node its track's category when the nodes are listed", () => {
    expect(
      NODES.filter((node) => categoryOfTrack.get(node.track) !== node.category)
    ).toStrictEqual([]);
  });

  it("should lead every step outward when the edges are listed, so no loop locks its items for good", () => {
    const tierOf = new Map(NODES.map((node) => [node.id, node.tier]));
    expect(
      EDGES.filter(
        (edge) => (tierOf.get(edge.from) ?? 0) >= (tierOf.get(edge.to) ?? 0)
      ).map((edge) => `${edge.from} -> ${edge.to}`)
    ).toStrictEqual([]);
  });

  it("should join only nodes that exist when the edges are listed", () => {
    expect(
      EDGES.filter((edge) => !ids.has(edge.from) || !ids.has(edge.to))
    ).toStrictEqual([]);
  });

  it("should give every node but the start a step before it when the nodes are listed", () => {
    expect(
      NODES.filter(
        (node) =>
          node.id !== "start" && !EDGES.some((edge) => edge.to === node.id)
      ).map((node) => node.id)
    ).toStrictEqual([]);
  });

  it("should keep each step inside one category when an edge leaves anywhere but the start", () => {
    expect(
      EDGES.filter(
        (edge) =>
          categoryOfNode.get(edge.from) !== "start" &&
          categoryOfNode.get(edge.from) !== categoryOfNode.get(edge.to)
      ).map((edge) => `${edge.from} -> ${edge.to}`)
    ).toStrictEqual([]);
  });

  it("should give every line of a lesson its own text when the dialog items are listed, so each bubble keeps its own key", () => {
    expect(
      NODES.flatMap((node) => {
        if (node.mode.kind !== "dialog") {
          return [];
        }
        const { lines } = node.mode;
        return lines.filter((line, index) => lines.indexOf(line) !== index);
      })
    ).toStrictEqual([]);
  });
});
