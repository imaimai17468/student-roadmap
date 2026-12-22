import { describe, expect, it } from "vite-plus/test";
import { MAP_LAYOUT } from "./map-layout.ts";
import { packLayout, unpackLayout } from "./packed-layout.ts";
import { NODES } from "./roadmap.content.ts";

describe("a packed layout", () => {
  it("should give back the layout it was made from when it is unpacked", () => {
    expect(unpackLayout(packLayout(MAP_LAYOUT), NODES)).toStrictEqual(
      MAP_LAYOUT
    );
  });

  it("should leave a box out when its item is not on the map", () => {
    const { nodes } = unpackLayout(
      packLayout(MAP_LAYOUT),
      NODES.filter(({ id }) => id !== "start")
    );

    expect(nodes.map(({ key }) => key)).toStrictEqual(
      MAP_LAYOUT.nodes.map(({ key }) => key).filter((key) => key !== "start")
    );
  });
});
