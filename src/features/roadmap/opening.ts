import type { Panel } from "./panel.ts";
import { INITIAL_PANEL } from "./panel.ts";

/** What the address the reader came by opens: the map alone, an item, or a slide of an item's lesson, counted from 1. */
export type Opening = { readonly kind: "map" } | SharedOpening;

/** What a shared address opens. */
export type SharedOpening =
  | { readonly id: string; readonly kind: "item" }
  | { readonly id: string; readonly kind: "slide"; readonly place: number };

export const MAP_OPENING: Opening = { kind: "map" };

/** The panel as the page starts for `opening`, following the box `boxKeyOf` picks for its item. */
export const openedPanel = (
  opening: Opening,
  boxKeyOf: (id: string) => string
): Panel => {
  if (opening.kind === "map") {
    return INITIAL_PANEL;
  }
  const item: Panel = {
    ...INITIAL_PANEL,
    boxKey: boxKeyOf(opening.id),
    nodeId: opening.id,
    state: "open",
  };
  if (opening.kind === "item") {
    return { ...item, focusesHeading: true };
  }
  return {
    ...item,
    lessonArrival: { kind: "linked", place: opening.place },
    lessonId: opening.id,
    lessonStage: "open",
  };
};
