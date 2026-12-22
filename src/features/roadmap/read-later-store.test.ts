import { Option } from "effect";
import { describe, expect, it, vi } from "vite-plus/test";
import { createReadLaterStore } from "./read-later-store.ts";
import type { SavedLessons } from "./read-later.ts";
import type { SavedStorage } from "./saved-store.ts";

const LESSONS: SavedLessons = {
  lessonIds: new Set(["a", "b"]),
  mergedInto: new Map([["old", "b"]]),
};

const memoryStorage = (
  entries: readonly (readonly [string, string])[] = []
) => {
  const items = new Map(entries);
  const storage: SavedStorage = {
    getItem: (key) => Option.getOrNull(Option.fromNullishOr(items.get(key))),
    setItem: (key, value) => {
      items.set(key, value);
    },
  };
  return { items, storage };
};

/** Fails the way a browser that refuses storage does, by raising an error. */
const refuse = (key: string): string => decodeURIComponent(`%${key}`);

describe(createReadLaterStore, () => {
  it("should hold no lesson when nothing is saved", () => {
    expect(
      createReadLaterStore(memoryStorage().storage, LESSONS).getSnapshot()
    ).toStrictEqual([]);
  });

  it("should read the lessons an earlier visit saved under their own key when it opens", () => {
    const { storage } = memoryStorage([
      ["student-roadmap:read-later:v1", '["old","gone","a"]'],
    ]);

    expect(createReadLaterStore(storage, LESSONS).getSnapshot()).toStrictEqual([
      "b",
      "a",
    ]);
  });

  it("should save under its own key alone and tell a subscriber when the lessons are saved", () => {
    const { items, storage } = memoryStorage();
    const store = createReadLaterStore(storage, LESSONS);
    const listener = vi.fn<() => void>();
    store.subscribe(listener);
    store.save(["a"]);
    store.save(["b", "a"]);

    expect([[...items], listener.mock.calls.length]).toStrictEqual([
      [["student-roadmap:read-later:v1", '["b","a"]']],
      2,
    ]);
  });

  it("should keep the lessons for this visit when storage refuses every read and write", () => {
    const store = createReadLaterStore(
      {
        getItem: refuse,
        setItem: (key) => {
          refuse(key);
        },
      },
      LESSONS
    );
    store.save(["a"]);
    store.save(["b", "a"]);

    expect(store.getSnapshot()).toStrictEqual(["b", "a"]);
  });
});
