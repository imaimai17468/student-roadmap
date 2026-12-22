import { describe, expect, it } from "vite-plus/test";
import { RELATED_LINKS } from "./related-links.content.ts";
import { EDGES, NODES } from "./roadmap.content.ts";

const ids = new Set(NODES.map((node) => node.id));
const pairs = RELATED_LINKS.map(({ fromId, toId }) => `${fromId} ${toId}`);

describe("the related links", () => {
  it("should lead between items the map holds when each link is looked up", () => {
    expect(
      RELATED_LINKS.flatMap(({ fromId, toId }) => [fromId, toId]).filter(
        (id) => !ids.has(id)
      )
    ).toStrictEqual([]);
  });

  it("should lead away from its own item when a link is followed", () => {
    expect(
      RELATED_LINKS.filter(({ fromId, toId }) => fromId === toId)
    ).toStrictEqual([]);
  });

  it("should offer an item once when its links are listed", () => {
    expect(pairs).toStrictEqual([...new Set(pairs)]);
  });

  it("should offer at most three items when an item has links", () => {
    const counts = [
      ...Map.groupBy(RELATED_LINKS, ({ fromId }) => fromId).values(),
    ].map((links) => links.length);

    expect(Math.max(...counts)).toBeLessThanOrEqual(3);
  });

  it("should give a reason when an item is offered", () => {
    expect(
      RELATED_LINKS.filter(({ reason }) => !/^.+。$/u.test(reason))
    ).toStrictEqual([]);
  });

  it("should leave the map's own lines as they are when two items are related", () => {
    const lines = new Set(EDGES.map(({ from, to }) => `${from} ${to}`));

    expect(pairs.filter((pair) => lines.has(pair))).toStrictEqual([]);
  });
});
