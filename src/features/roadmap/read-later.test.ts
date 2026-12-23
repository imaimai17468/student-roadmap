import { describe, expect, it } from "vite-plus/test";
import type { SavedLessons } from "./read-later.ts";
import {
  allToggledReadLater,
  areAllSaved,
  decodeReadLater,
  encodeReadLater,
  listedReadLater,
  toggledReadLater,
} from "./read-later.ts";

const LESSONS: SavedLessons = {
  lessonIds: new Set(["a", "b", "c"]),
  mergedInto: new Map([
    ["old-b", "b"],
    ["old-gone", "gone"],
  ]),
};

describe(decodeReadLater, () => {
  it("should read back the lessons in the order they were saved when they were encoded", () => {
    expect(
      decodeReadLater(encodeReadLater(["c", "a", "b"]), LESSONS)
    ).toStrictEqual(["c", "a", "b"]);
  });

  it.each([
    ["is not JSON", "{", []],
    ["is not a list", '{"a":"done"}', []],
    ["holds values that are not ids", '[1,"a",null,["b"]]', ["a"]],
    ["names items that are no lesson on the map", '["x","a"]', ["a"]],
    ["names an item folded into a lesson", '["old-b","a"]', ["b", "a"]],
    ["names an item folded into no lesson", '["old-gone","a"]', ["a"]],
    [
      "names a lesson and an item folded into it",
      '["a","old-b","c","b"]',
      ["a", "b", "c"],
    ],
  ])(
    "should keep only the lessons, each once, when the text %s",
    (_name, text, ids) => {
      expect(decodeReadLater(text, LESSONS)).toStrictEqual(ids);
    }
  );
});

describe(listedReadLater, () => {
  it("should keep a lesson taken off in its place when it was saved as the list was opened", () => {
    expect(listedReadLater(["a", "c"], ["a", "b", "c"])).toStrictEqual([
      "a",
      "b",
      "c",
    ]);
  });

  it("should put a lesson first when it was saved after the list was opened", () => {
    expect(listedReadLater(["c", "a"], ["a", "b"])).toStrictEqual([
      "c",
      "a",
      "b",
    ]);
  });
});

describe(toggledReadLater, () => {
  it("should take a lesson off when it is saved", () => {
    expect(toggledReadLater(["a", "b"], "a", [])).toStrictEqual(["b"]);
  });

  it("should save a lesson first when no list shows it", () => {
    expect(toggledReadLater(["a", "b"], "c", [])).toStrictEqual([
      "c",
      "a",
      "b",
    ]);
  });

  it("should leave off the others taken off when one of them is put back", () => {
    expect(toggledReadLater(["a"], "c", ["a", "b", "c"])).toStrictEqual([
      "a",
      "c",
    ]);
  });

  it("should keep a lesson saved in another tab first when an older one is put back", () => {
    expect(toggledReadLater(["d", "a"], "b", ["a", "b"])).toStrictEqual([
      "d",
      "a",
      "b",
    ]);
  });

  it.each([
    ["first", "a", ["b", "c"]],
    ["between others", "b", ["a", "c"]],
    ["last", "c", ["a", "b"]],
  ])(
    "should put a lesson back when it was taken off %s in the list",
    (_name, id, saved) => {
      expect(toggledReadLater(saved, id, ["a", "b", "c"])).toStrictEqual([
        "a",
        "b",
        "c",
      ]);
    }
  );
});

describe(areAllSaved, () => {
  it.each([
    [true, ["b", "a", "c"]],
    [false, ["a", "c"]],
    [false, []],
  ])("should be %s when the lessons saved are %j", (isEvery, saved) => {
    expect(areAllSaved(saved, ["a", "b"])).toBe(isEvery);
  });
});

describe(allToggledReadLater, () => {
  it("should put the lessons not saved yet first, in their order, and leave the others in place when some are missing", () => {
    expect(allToggledReadLater(["x", "b"], ["a", "b", "c"])).toStrictEqual([
      "a",
      "c",
      "x",
      "b",
    ]);
  });

  it("should take the lessons off and keep the others when all of them are saved", () => {
    expect(
      allToggledReadLater(["a", "x", "c", "b"], ["a", "b", "c"])
    ).toStrictEqual(["x"]);
  });
});
