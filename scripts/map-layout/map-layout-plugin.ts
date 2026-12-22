import type { Plugin } from "vite-plus";
import type { PackedLayout } from "../../src/features/roadmap/packed-layout.ts";

export const MAP_LAYOUT_MODULE = "src/features/roadmap/map-layout.ts";

/** The source of a module that exports `packed` as `map-layout.ts` exports the layout it works out. */
const mapLayoutSource = (packed: PackedLayout): string =>
  [
    'import { unpackLayout } from "./packed-layout.ts";',
    'import { NODES } from "./roadmap.content.ts";',
    // A string handed to `JSON.parse` is read faster than the same object
    // written as an expression.
    `export const MAP_LAYOUT = unpackLayout(JSON.parse(${JSON.stringify(JSON.stringify(packed))}), NODES);`,
  ].join("\n");

const readPackedLayout = async (): Promise<PackedLayout> => {
  const [{ MAP_LAYOUT }, { packLayout }] = await Promise.all([
    import("../../src/features/roadmap/map-layout.ts"),
    import("../../src/features/roadmap/packed-layout.ts"),
  ]);
  return packLayout(MAP_LAYOUT);
};

/** The source to build the module `id` from: the layout worked out, for the module that works it out, and nothing for any other. */
export const loadMapLayout = async (id: string): Promise<string | null> => {
  if (!id.endsWith(`/${MAP_LAYOUT_MODULE}`)) {
    return null;
  }
  return mapLayoutSource(await readPackedLayout());
};

/**
 * Works the map's layout out once while the app is built, and puts the result
 * in place of the module that works it out, so neither the Worker nor a
 * reader's browser does it again. The dev server and the tests keep the
 * module as it is written.
 */
export const mapLayoutPlugin = (): Plugin => ({
  apply: "build",
  load: loadMapLayout,
  name: "map-layout",
});
