import { describe, expect, it } from "vite-plus/test";
import { createSavedStore } from "./saved-store.ts";

const AS_TEXT = {
  decode: (text: string) => text,
  encode: (value: string) => value,
};

/** Fails the way a browser that refuses storage does, by raising an error. */
const refuse = (key: string) => {
  decodeURIComponent(`%${key}`);
};

/** Saves a value in a storage whose writes `setItem` takes. */
const saveThrough = (setItem: (key: string, text: string) => void) =>
  createSavedStore({ getItem: () => "", setItem }, "key", "", AS_TEXT).save(
    "value"
  );

describe(createSavedStore, () => {
  it("should answer whether storage took the write when a value is saved", () => {
    expect([saveThrough(() => {}), saveThrough(refuse)]).toStrictEqual([
      true,
      false,
    ]);
  });
});
