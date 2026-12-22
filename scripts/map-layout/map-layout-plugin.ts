import path from "node:path";
import { runnerImport } from "vite-plus";
import type { Plugin } from "vite-plus";
import type * as MapLayoutModule from "../../src/features/roadmap/map-layout.ts";
import type * as PackedLayoutModule from "../../src/features/roadmap/packed-layout.ts";

export const MAP_LAYOUT_MODULE = "src/features/roadmap/map-layout.ts";

/** How a module of the app is loaded here: by the app's own import paths, and without the app's plugins. */
export const APP_MODULE_CONFIG = {
  configFile: false,
  resolve: { tsconfigPaths: true },
} as const;

/** The source of a module that exports `packed` as `map-layout.ts` exports the layout it works out. */
const mapLayoutSource = (packed: PackedLayoutModule.PackedLayout): string =>
  [
    'import { unpackLayout } from "./packed-layout.ts";',
    'import { NODES } from "./roadmap.content.ts";',
    // A string handed to `JSON.parse` is read faster than the same object
    // written as an expression.
    `export const MAP_LAYOUT = unpackLayout(JSON.parse(${JSON.stringify(JSON.stringify(packed))}), NODES);`,
  ].join("\n");

// `vite.config.ts` reads this module, and Vite restarts the dev server when a
// module its config imports changes, so the map is loaded by path instead.
const readPackedLayout = async (
  id: string
): Promise<PackedLayoutModule.PackedLayout> => {
  const [mapLayout, packedLayout] = await Promise.all([
    runnerImport<typeof MapLayoutModule>(id, APP_MODULE_CONFIG),
    runnerImport<typeof PackedLayoutModule>(
      path.join(path.dirname(id), "packed-layout.ts"),
      APP_MODULE_CONFIG
    ),
  ]);
  return packedLayout.module.packLayout(mapLayout.module.MAP_LAYOUT);
};

/** The source to build the module `id` from: the layout worked out, for the module that works it out, and nothing for any other. */
export const loadMapLayout = async (id: string): Promise<string | null> => {
  if (!id.endsWith(`/${MAP_LAYOUT_MODULE}`)) {
    return null;
  }
  return mapLayoutSource(await readPackedLayout(id));
};

/**
 * Works the map's layout out while the app is built, and puts the result in
 * place of the module that works it out, so neither the Worker nor a reader's
 * browser does it again. The dev server and the tests keep the module as it is
 * written.
 */
export const mapLayoutPlugin = (): Plugin => ({
  apply: "build",
  load: loadMapLayout,
  name: "map-layout",
});
