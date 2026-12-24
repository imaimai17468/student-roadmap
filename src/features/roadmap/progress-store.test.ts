import { Option } from "effect";
import { describe, expect, it, vi } from "vite-plus/test";
import type { NodeMode } from "./graph.ts";
import type { ProgressStorage } from "./progress-store.ts";
import { createProgressStore, PROGRESS_STORAGE_KEY } from "./progress-store.ts";

const memoryStorage = (saved: string) => {
  const items = new Map([[PROGRESS_STORAGE_KEY, saved]]);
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

const known = new Map<string, NodeMode["kind"]>([
  ["a", "progress"],
  ["b", "progress"],
]);

const onMap = { kinds: known, mergedInto: new Map<string, string>() };

describe(createProgressStore, () => {
  it("should start from the progress saved under the v1 key when an earlier visit saved some", () => {
    const storage: ProgressStorage = {
      getItem: (key) =>
        Option.getOrNull(
          Option.liftPredicate(
            '{"a":"done"}',
            () => key === "student-roadmap:progress:v1"
          )
        ),
      setItem: () => {},
    };

    expect(createProgressStore(storage, onMap).getSnapshot()).toStrictEqual(
      new Map([["a", "done"]])
    );
  });

  it("should start with no progress when nothing is saved", () => {
    const store = createProgressStore(
      { getItem: () => null, setItem: () => {} },
      onMap
    );

    expect(store.getSnapshot().size).toBe(0);
  });

  it("should hand back the same snapshot when the saved text has not changed", () => {
    const store = createProgressStore(
      memoryStorage('{"a":"done"}').storage,
      onMap
    );

    expect(store.getSnapshot()).toBe(store.getSnapshot());
  });

  it("should read the new progress when another tab changed the saved text", () => {
    const { items, storage } = memoryStorage('{"a":"done"}');
    const store = createProgressStore(storage, onMap);
    store.getSnapshot();
    items.set(PROGRESS_STORAGE_KEY, '{"b":"doing"}');

    expect(store.getSnapshot()).toStrictEqual(new Map([["b", "doing"]]));
  });

  it("should save the status when one is set", () => {
    const { items, storage } = memoryStorage("{}");
    createProgressStore(storage, onMap).setStatus("a", "doing");

    expect(items.get(PROGRESS_STORAGE_KEY)).toBe('{"a":"doing"}');
  });

  it("should save the statuses given in place of the ones kept when they are replaced", () => {
    const { items, storage } = memoryStorage('{"a":"done"}');
    createProgressStore(storage, onMap).replace(new Map([["b", "doing"]]));

    expect(items.get(PROGRESS_STORAGE_KEY)).toBe('{"b":"doing"}');
  });

  it("should tell a subscriber when a status is set", () => {
    const store = createProgressStore(memoryStorage("{}").storage, onMap);
    const listener = vi.fn<() => void>();
    store.subscribe(listener);
    store.setStatus("a", "doing");

    expect(listener).toHaveBeenCalledOnce();
  });

  it("should stop telling a subscriber when it has unsubscribed", () => {
    const store = createProgressStore(memoryStorage("{}").storage, onMap);
    const listener = vi.fn<() => void>();
    store.subscribe(listener)();
    store.setStatus("a", "doing");

    expect(listener).not.toHaveBeenCalled();
  });

  it("should keep the status set this visit when storage reads nothing back", () => {
    const store = createProgressStore(
      { getItem: () => null, setItem: () => {} },
      onMap
    );
    store.setStatus("a", "done");

    expect(store.getSnapshot()).toStrictEqual(new Map([["a", "done"]]));
  });

  it("should read no progress when storage refuses the read", () => {
    const store = createProgressStore(
      { getItem: refuse, setItem: () => {} },
      onMap
    );

    expect(store.getSnapshot().size).toBe(0);
  });

  it("should keep the progress in memory when storage refuses the write", () => {
    const { storage } = memoryStorage('{"b":"done"}');
    const store = createProgressStore(
      {
        getItem: storage.getItem,
        setItem: (key) => {
          refuse(key);
        },
      },
      onMap
    );
    store.setStatus("a", "doing");

    expect(store.getSnapshot()).toStrictEqual(
      new Map([
        ["b", "done"],
        ["a", "doing"],
      ])
    );
  });
});
