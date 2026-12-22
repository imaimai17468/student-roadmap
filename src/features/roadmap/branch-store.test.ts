import { Option } from "effect";
import { describe, expect, it, vi } from "vite-plus/test";
import { BRANCHES_STORAGE_KEY, createBranchStore } from "./branch-store.ts";
import type { BranchView } from "./branches.ts";
import { EXPANDED_BRANCHES, PROGRESS_BRANCHES } from "./branches.ts";
import type { SavedStorage } from "./saved-store.ts";

const memoryStorage = (saved: Option.Option<string>) => {
  const items = new Map(
    Option.toArray(saved).map((text) => [BRANCHES_STORAGE_KEY, text])
  );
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

const oneOpened: BranchView = {
  base: "progress",
  overrides: new Map([["tm-frontend", "open"]]),
};

describe(createBranchStore, () => {
  it("should start from the branches progress opens when nothing is saved", () => {
    expect(
      createBranchStore(memoryStorage(Option.none()).storage).getSnapshot()
    ).toBe(PROGRESS_BRANCHES);
  });

  it("should start from the branches saved under their own key apart from the progress when an earlier visit saved some", () => {
    const storage: SavedStorage = {
      getItem: (key) =>
        Option.getOrNull(
          Option.liftPredicate(
            '{"base":"expanded","open":[],"closed":[]}',
            () => key === "student-roadmap:map-branches:v1"
          )
        ),
      setItem: () => {},
    };

    expect(createBranchStore(storage).getSnapshot()).toStrictEqual(
      EXPANDED_BRANCHES
    );
  });

  it("should hand back the same snapshot when the saved text has not changed", () => {
    const store = createBranchStore(
      memoryStorage(Option.some('{"base":"expanded","open":[],"closed":[]}'))
        .storage
    );

    expect(store.getSnapshot()).toBe(store.getSnapshot());
  });

  it("should save the branches and tell a subscriber when they are shown", () => {
    const { items, storage } = memoryStorage(Option.none());
    const store = createBranchStore(storage);
    const listener = vi.fn<() => void>();
    store.subscribe(listener);
    store.save(oneOpened);

    expect([
      items.get(BRANCHES_STORAGE_KEY),
      listener.mock.calls.length,
    ]).toStrictEqual([
      '{"base":"progress","closed":[],"open":["tm-frontend"]}',
      1,
    ]);
  });

  it("should read the branches progress opens when storage refuses the read", () => {
    expect(
      createBranchStore({ getItem: refuse, setItem: () => {} }).getSnapshot()
    ).toBe(PROGRESS_BRANCHES);
  });

  it("should keep the branches saved this visit in memory when storage refuses the write", () => {
    const { storage } = memoryStorage(
      Option.some('{"base":"outline","open":[],"closed":[]}')
    );
    const store = createBranchStore({
      getItem: storage.getItem,
      setItem: (key) => {
        refuse(key);
      },
    });
    store.getSnapshot();
    store.save(oneOpened);

    expect(store.getSnapshot()).toBe(oneOpened);
  });
});
