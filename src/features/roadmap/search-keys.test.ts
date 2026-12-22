import { describe, expect, it } from "vite-plus/test";
import type { SearchKeyAction } from "./search-keys.ts";
import { searchKeyActionFor } from "./search-keys.ts";

const pressed = (key: string) => ({ isComposing: false, key, keyCode: 13 });

describe(searchKeyActionFor, () => {
  it.each<readonly [string, string, number, SearchKeyAction]>([
    ["↓ is pressed", "ArrowDown", 0, { index: 1, kind: "activate" }],
    [
      "↓ is pressed on the last result",
      "ArrowDown",
      2,
      { index: 0, kind: "activate" },
    ],
    ["↑ is pressed", "ArrowUp", 2, { index: 1, kind: "activate" }],
    [
      "↑ is pressed on the first result",
      "ArrowUp",
      0,
      { index: 2, kind: "activate" },
    ],
    ["Enter is pressed", "Enter", 1, { index: 1, kind: "pick" }],
    ["a letter is typed", "a", 1, { kind: "leave" }],
  ])(
    "should pick what the key does among three results when %s",
    (_label, key, active, action) => {
      expect(searchKeyActionFor(pressed(key), active, 3)).toStrictEqual(action);
    }
  );

  it("should leave Enter to the input method when it confirms a conversion", () => {
    expect([
      searchKeyActionFor({ ...pressed("Enter"), isComposing: true }, 0, 3),
      searchKeyActionFor({ ...pressed("Enter"), keyCode: 229 }, 0, 3),
    ]).toStrictEqual([{ kind: "leave" }, { kind: "leave" }]);
  });

  it("should pick the only result when Enter is pressed", () => {
    expect(searchKeyActionFor(pressed("Enter"), 0, 1)).toStrictEqual({
      index: 0,
      kind: "pick",
    });
  });

  it("should leave the key alone when no result is listed", () => {
    expect(searchKeyActionFor(pressed("Enter"), 0, 0)).toStrictEqual({
      kind: "leave",
    });
  });
});
