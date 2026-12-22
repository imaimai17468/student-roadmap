import type { LineStep } from "./lesson.ts";
import type { MoveCommand } from "./viewport.ts";
import { keyCommand } from "./viewport.ts";

/**
 * What takes the keys: the map with its panel, a lesson over it, or the map
 * tour, the search or an open menu, which handle their own keys.
 */
export type Surface = "map" | "lesson" | "menu" | "search" | "tour";

/** What a key pressed anywhere on the page does. */
export type Shortcut =
  | { readonly kind: "map"; readonly command: MoveCommand }
  /** Fits what the map draws into the screen. */
  | { readonly kind: "fit" }
  | { readonly kind: "close" }
  /** Opens the search over the map. */
  | { readonly kind: "search" }
  | { readonly kind: "leaveLesson" }
  | { readonly kind: "stepLesson"; readonly step: LineStep }
  | { readonly kind: "none" };

/** The keys that step through a lesson's lines, as 「前へ」 and 「次へ」 do. */
const LESSON_STEP_KEYS: ReadonlyMap<string, Shortcut> = new Map<
  string,
  Shortcut
>([
  ["ArrowLeft", { kind: "stepLesson", step: "previous" }],
  ["ArrowRight", { kind: "stepLesson", step: "next" }],
]);

const SEARCH_KEY = "/";

/** The surfaces whose own keys move them alone, so no key reaches the page. */
const OWN_KEY_SURFACES: ReadonlySet<Surface> = new Set<Surface>([
  "menu",
  "search",
  "tour",
]);

/**
 * The shortcut `key` stands for on `surface`. A key that `isTaken`, by the
 * field it is typed into or by the control it is pressed on, is left to that
 * field or control unless it is Escape, and one pressed with Control, Meta or
 * Alt held is left to the browser, so typing a 0 into a text field or zooming
 * the page with Command and + still works. While a lesson is open, Escape leaves it, ← and → step
 * to the line before and the next one, and the map's keys do nothing,
 * because the map is hidden behind it. While the tour, the
 * search or a menu is open no key reaches the page.
 */
export const shortcutFor = (
  key: string,
  isTaken: boolean,
  hasModifier: boolean,
  surface: Surface
): Shortcut => {
  if (hasModifier || OWN_KEY_SURFACES.has(surface)) {
    return { kind: "none" };
  }
  if (surface === "lesson") {
    if (key === "Escape") {
      return { kind: "leaveLesson" };
    }
    if (isTaken) {
      return { kind: "none" };
    }
    return LESSON_STEP_KEYS.get(key) ?? { kind: "none" };
  }
  if (key === "Escape") {
    return { kind: "close" };
  }
  if (isTaken) {
    return { kind: "none" };
  }
  if (key === SEARCH_KEY) {
    return { kind: "search" };
  }
  const command = keyCommand(key);
  if (command.kind === "none" || command.kind === "fit") {
    return { kind: command.kind };
  }
  return { command, kind: "map" };
};
