import { describe, expect, it } from "vite-plus/test";
import { NODES } from "./roadmap.content.ts";
import { SIDE_TRIP_IDS } from "./side-trip.content.ts";

const KINDS = new Map(NODES.map((node) => [node.id, node.mode.kind]));

describe("the lessons of a side trip", () => {
  it("should be lessons the map holds when any of them is drawn", () => {
    expect(
      SIDE_TRIP_IDS.filter((id) => KINDS.get(id) !== "dialog")
    ).toStrictEqual([]);
  });

  it("should be sixteen different lessons when they are listed", () => {
    expect([SIDE_TRIP_IDS.length, new Set(SIDE_TRIP_IDS).size]).toStrictEqual([
      16, 16,
    ]);
  });
});
