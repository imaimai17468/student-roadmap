import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { ProgressStorage } from "./progress-store.ts";
import {
  createReadingPlaceStore,
  READING_PLACE_STORAGE_KEY,
} from "./reading-place-store.ts";

const memoryStorage = (saved: Option.Option<string> = Option.none()) => {
  const items = new Map<string, string>(
    Option.toArray(
      saved.pipe(Option.map((text) => [READING_PLACE_STORAGE_KEY, text]))
    )
  );
  const storage: ProgressStorage = {
    getItem: (key) => Option.getOrNull(Option.fromNullishOr(items.get(key))),
    setItem: (key, value) => {
      items.set(key, value);
    },
  };
  return { items, storage };
};

/** Fails the way a browser that refuses storage does, by raising an error. */
const refuse = (key: string): string => decodeURIComponent(`%${key}`);

describe(createReadingPlaceStore, () => {
  it("should open a lesson on its first line when no place is kept for it", () => {
    expect(createReadingPlaceStore(memoryStorage().storage).placeOf("a")).toBe(
      1
    );
  });

  it("should keep each lesson's place under the v1 key and give it back when the reader moves through lessons", () => {
    const { items, storage } = memoryStorage();
    const store = createReadingPlaceStore(storage);

    store.keep("a", 3);
    store.keep("b", 2);

    expect([
      store.placeOf("a"),
      store.placeOf("b"),
      items.get("student-roadmap:reading-place:v1"),
    ]).toStrictEqual([3, 2, '{"a":3,"b":2}']);
  });

  it("should read the places an earlier visit saved when the store opens", () => {
    const store = createReadingPlaceStore(
      memoryStorage(Option.some('{"a":4}')).storage
    );

    expect([store.placeOf("a"), store.placeOf("b")]).toStrictEqual([4, 1]);
  });

  it.each(["not json", '{"a":"3"}', '{"a":2.5}', "[3]"])(
    "should read no places when the saved text is %s",
    (text) => {
      expect(
        createReadingPlaceStore(
          memoryStorage(Option.some(text)).storage
        ).placeOf("a")
      ).toBe(1);
    }
  );

  it("should drop a lesson's entry when the reader is back on its first line, before it, or the lesson is forgotten", () => {
    const { items, storage } = memoryStorage();
    const store = createReadingPlaceStore(storage);

    store.keep("a", 3);
    store.keep("b", 5);
    store.keep("c", 0);
    store.keep("a", 1);
    store.forget("b");

    expect([
      store.placeOf("a"),
      store.placeOf("b"),
      items.get(READING_PLACE_STORAGE_KEY),
    ]).toStrictEqual([1, 1, "{}"]);
  });

  it("should keep places in memory for the visit when storage refuses reads and writes", () => {
    const store = createReadingPlaceStore({
      getItem: refuse,
      setItem: (key) => {
        refuse(key);
      },
    });

    store.keep("a", 3);

    expect(store.placeOf("a")).toBe(3);
  });

  it("should keep the place this visit read when another tab writes storage later", () => {
    const { items, storage } = memoryStorage(Option.some('{"a":2}'));
    const store = createReadingPlaceStore(storage);

    const first = store.placeOf("a");
    items.set(READING_PLACE_STORAGE_KEY, '{"a":5}');

    expect([first, store.placeOf("a")]).toStrictEqual([2, 2]);
  });

  it("should keep the places another tab saved when this tab keeps a place after them", () => {
    const { items, storage } = memoryStorage();
    const store = createReadingPlaceStore(storage);
    store.placeOf("a");

    items.set(READING_PLACE_STORAGE_KEY, '{"b":5}');
    store.keep("a", 3);

    expect(items.get(READING_PLACE_STORAGE_KEY)).toBe('{"b":5,"a":3}');
  });

  it("should read storage once, and only when a place is first asked for, when the store is used", () => {
    const reads: string[] = [];
    const store = createReadingPlaceStore({
      getItem: (key) => {
        reads.push(key);
        return '{"a":2}';
      },
      setItem: () => {},
    });
    const beforeAsking = reads.length;

    store.placeOf("a");
    store.placeOf("b");

    expect([beforeAsking, reads.length]).toStrictEqual([0, 1]);
  });
});
