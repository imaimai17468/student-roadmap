import type { KeyCommand } from "./viewport.ts";
import { keyCommand } from "./viewport.ts";

/** What fills the screen: the map with its panel, or a lesson over it. */
export type Surface = "map" | "lesson";

/** What a key pressed anywhere on the page does. */
export type Shortcut =
  | { readonly kind: "map"; readonly command: KeyCommand }
  | { readonly kind: "close" }
  | { readonly kind: "leaveLesson" }
  | { readonly kind: "none" };

/**
 * The shortcut `key` stands for on `surface`. A key typed into a field, or
 * pressed with Control, Meta or Alt held, is left to the field and the
 * browser, so typing a 0 into a text field or zooming the page with Command
 * and + still works. While a lesson is open, Escape leaves it and the map's
 * keys do nothing, because the map is hidden behind it.
 */
export const shortcutFor = (
  key: string,
  isTyping: boolean,
  hasModifier: boolean,
  surface: Surface
): Shortcut => {
  if (hasModifier) {
    return { kind: "none" };
  }
  if (surface === "lesson") {
    if (key === "Escape") {
      return { kind: "leaveLesson" };
    }
    return { kind: "none" };
  }
  if (key === "Escape") {
    return { kind: "close" };
  }
  if (isTyping) {
    return { kind: "none" };
  }
  const command = keyCommand(key);
  if (command.kind === "none") {
    return { kind: "none" };
  }
  return { command, kind: "map" };
};
