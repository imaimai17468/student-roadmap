// @vitest-environment node

import path from "node:path";
import { resolveConfig } from "vite-plus";
import { describe, expect, it } from "vite-plus/test";
import { MAP_LAYOUT } from "../../src/features/roadmap/map-layout.ts";
import { packLayout } from "../../src/features/roadmap/packed-layout.ts";
import {
  loadMapLayout,
  MAP_LAYOUT_MODULE,
  mapLayoutPlugin,
} from "./map-layout-plugin.ts";

/** What the plugin answers for the map's layout where the app runs as `command`, or nothing where it takes no part. */
const answersIn = async (command: "build" | "serve") => {
  const { plugins } = await resolveConfig(
    { configFile: false, plugins: [mapLayoutPlugin()] },
    command
  );
  return plugins
    .filter(({ name }) => name === "map-layout")
    .map(({ load }) => load);
};

describe("the build's map layout", () => {
  it("should take the place of the module in a build and leave the dev server to work it out when the app is configured", async () => {
    await expect(
      Promise.all([answersIn("build"), answersIn("serve")])
    ).resolves.toStrictEqual([[loadMapLayout], []]);
  });

  it("should hold the layout worked out, and none of the code that works it out, when the map's layout is loaded", async () => {
    const source = await loadMapLayout(path.resolve(MAP_LAYOUT_MODULE));
    const packed = JSON.stringify(JSON.stringify(packLayout(MAP_LAYOUT)));

    expect(source?.split("\n")).toStrictEqual([
      'import { unpackLayout } from "./packed-layout.ts";',
      'import { NODES } from "./roadmap.content.ts";',
      `export const MAP_LAYOUT = unpackLayout(JSON.parse(${packed}), NODES);`,
    ]);
  });

  it("should lose nothing of the layout when it is written as JSON and read back", () => {
    const packed = packLayout(MAP_LAYOUT);
    const written = JSON.stringify(packed);

    expect(JSON.parse(written)).toStrictEqual(packed);
  });

  it("should leave a module as it is written when it is not the map's layout", async () => {
    await expect(
      loadMapLayout(path.resolve("src/features/roadmap/graph.ts"))
    ).resolves.toBeNull();
  });
});
