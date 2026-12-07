import { describe, expect, it } from "vite-plus/test";
import { shortcutFor } from "./shortcuts.ts";

describe(shortcutFor, () => {
  it.each([
    ["a modifier is held", "0", false, true, { kind: "none" }],
    [
      "Escape is pressed while typing",
      "Escape",
      true,
      false,
      { kind: "close" },
    ],
    ["another key is typed into a field", "0", true, false, { kind: "none" }],
    ["slash is pressed", "/", false, false, { kind: "search" }],
    [
      "a map key is pressed",
      "0",
      false,
      false,
      { command: { kind: "fit" }, kind: "map" },
    ],
    ["a key with no meaning is pressed", "x", false, false, { kind: "none" }],
  ])(
    "should pick the shortcut when %s",
    (_label, key, isTyping, hasModifier, shortcut) => {
      expect(shortcutFor(key, isTyping, hasModifier)).toStrictEqual(shortcut);
    }
  );
});
