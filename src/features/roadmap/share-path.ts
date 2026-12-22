import { PAGE_COPY } from "./roadmap-ui.content.ts";

/** The address of the map with nothing open. */
export const MAP_PATH = "/";

/** The address that opens the item `id`. */
export const itemPath = (id: string): `/items/${string}` => `/items/${id}`;

/** The address that opens the lesson of the item `id` on its slide `place`, counted from 1. */
export const slidePath = (id: string, place: number): string =>
  `${itemPath(id)}/${place}`;

/** Where the picture shown for the shared address `path` is served. */
export const imagePathOf = (path: string): string => `/og${path}`;

/** How a slide is named beside others of its lesson. */
export const slideTitle = (title: string, at: number, total: number): string =>
  `${title}（${at} / ${total}）`;

/** The title of a browser tab showing what `title` names. */
export const pageTitle = (title: string): string =>
  `${title} | ${PAGE_COPY.title}`;
