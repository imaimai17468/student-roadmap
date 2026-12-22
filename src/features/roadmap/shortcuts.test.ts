import { describe, expect, it } from "vite-plus/test";
import { KEY_ZOOM_STEP } from "./map.tuning.ts";
import type { Shortcut, Surface } from "./shortcuts.ts";
import { shortcutFor } from "./shortcuts.ts";

describe(shortcutFor, () => {
  it.each<readonly [string, string, boolean, boolean, Surface, Shortcut]>([
    ["a modifier is held", "0", false, true, "map", { kind: "none" }],
    [
      "Escape is pressed while the tour is open",
      "Escape",
      false,
      false,
      "tour",
      { kind: "none" },
    ],
    [
      "a map key is pressed while the tour is open",
      "0",
      false,
      false,
      "tour",
      { kind: "none" },
    ],
    [
      "Escape is pressed in an open menu",
      "Escape",
      false,
      false,
      "menu",
      { kind: "none" },
    ],
    [
      "a map key is pressed in an open menu",
      "0",
      false,
      false,
      "menu",
      { kind: "none" },
    ],
    [
      "Escape is pressed while typing",
      "Escape",
      true,
      false,
      "map",
      { kind: "close" },
    ],
    [
      "another key is typed into a field",
      "0",
      true,
      false,
      "map",
      { kind: "none" },
    ],
    [
      "a key that moves the map is pressed",
      "+",
      false,
      false,
      "map",
      { command: { factor: KEY_ZOOM_STEP, kind: "zoom" }, kind: "map" },
    ],
    ["the search key is pressed", "/", false, false, "map", { kind: "search" }],
    [
      "the search key is typed into a field",
      "/",
      true,
      false,
      "map",
      { kind: "none" },
    ],
    [
      "a map key is pressed while the search is open",
      "0",
      false,
      false,
      "search",
      { kind: "none" },
    ],
    [
      "Escape is pressed while the search is open",
      "Escape",
      true,
      false,
      "search",
      { kind: "none" },
    ],
    ["the fit key is pressed", "0", false, false, "map", { kind: "fit" }],
    [
      "a key with no meaning is pressed",
      "x",
      false,
      false,
      "map",
      { kind: "none" },
    ],
    [
      "Escape is pressed in a lesson",
      "Escape",
      false,
      false,
      "lesson",
      { kind: "leaveLesson" },
    ],
    [
      "Escape is pressed with a modifier in a lesson",
      "Escape",
      false,
      true,
      "lesson",
      { kind: "none" },
    ],
    [
      "a map key is pressed in a lesson",
      "0",
      false,
      false,
      "lesson",
      { kind: "none" },
    ],
    [
      "→ is pressed in a lesson",
      "ArrowRight",
      false,
      false,
      "lesson",
      { kind: "stepLesson", step: "next" },
    ],
    [
      "← is pressed in a lesson",
      "ArrowLeft",
      false,
      false,
      "lesson",
      { kind: "stepLesson", step: "previous" },
    ],
    [
      "← is typed into a field in a lesson",
      "ArrowLeft",
      true,
      false,
      "lesson",
      { kind: "none" },
    ],
    [
      "→ is pressed with a modifier in a lesson",
      "ArrowRight",
      false,
      true,
      "lesson",
      { kind: "none" },
    ],
  ])(
    "should pick the shortcut when %s",
    (_label, key, isTyping, hasModifier, surface, shortcut) => {
      expect(shortcutFor(key, isTyping, hasModifier, surface)).toStrictEqual(
        shortcut
      );
    }
  );
});
