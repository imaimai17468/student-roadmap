// @vitest-environment node

import path from "node:path";
import {
  loadConfigFromFile,
  normalizePath,
  resolveConfig,
  runnerImport,
} from "vite-plus";
import { describe, expect, it } from "vite-plus/test";
import type * as MapLayoutModule from "../../src/features/roadmap/map-layout.ts";
import { MAP_LAYOUT } from "../../src/features/roadmap/map-layout.ts";
import type * as RoadmapUiModule from "../../src/features/roadmap/roadmap-ui.content.ts";
import { PAGE_COPY } from "../../src/features/roadmap/roadmap-ui.content.ts";
import {
  APP_MODULE_CONFIG,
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

  it("should export the layout the module works out, without working it out, when the module is built from it", async () => {
    const id = path.resolve(MAP_LAYOUT_MODULE);
    const { module } = await runnerImport<typeof MapLayoutModule>(id, {
      ...APP_MODULE_CONFIG,
      plugins: [{ load: loadMapLayout, name: "answer" }],
    });

    const source = await loadMapLayout(id);

    expect([module.MAP_LAYOUT, source?.includes("layoutGraph")]).toStrictEqual([
      MAP_LAYOUT,
      false,
    ]);
  });

  it("should find what a module imports by the app's own paths when it is loaded for a build", async () => {
    const { module } = await runnerImport<typeof RoadmapUiModule>(
      path.resolve("src/features/roadmap/roadmap-ui.content.ts"),
      APP_MODULE_CONFIG
    );

    expect(module.PAGE_COPY).toStrictEqual(PAGE_COPY);
  });

  it("should leave a module as it is written when it is not the map's layout", async () => {
    await expect(
      loadMapLayout(path.resolve("src/features/roadmap/graph.ts"))
    ).resolves.toBeNull();
  });

  it("should keep the map out of what restarts the dev server when the app's config is read", async () => {
    const loaded = await loadConfigFromFile(
      { command: "serve", mode: "development" },
      path.resolve("vite.config.ts")
    );

    expect(
      loaded?.dependencies.filter((file) =>
        normalizePath(file).includes("src/features/")
      )
    ).toStrictEqual([]);
  });
});
