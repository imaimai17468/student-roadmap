import { Option } from "effect";
import { describe, expect, it, vi } from "vite-plus/test";
import type { ProgressStorage } from "./progress-store.ts";
import {
  createTourSeenStore,
  TOUR_SEEN_STORAGE_KEY,
} from "./tour-seen-store.ts";

const memoryStorage = () => {
  const items = new Map<string, string>();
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

describe(createTourSeenStore, () => {
  it("should count the tour as not seen when nothing is saved", () => {
    expect(
      createTourSeenStore(memoryStorage().storage).getSnapshot()
    ).toBeFalsy();
  });

  it("should count the tour as seen when an earlier visit saved it under the v1 key", () => {
    const storage: ProgressStorage = {
      getItem: (key) =>
        Option.getOrNull(
          Option.liftPredicate(
            "seen",
            () => key === "student-roadmap:tour-seen:v1"
          )
        ),
      setItem: () => {},
    };

    expect(createTourSeenStore(storage).getSnapshot()).toBeTruthy();
  });

  it("should save the tour as seen when it is marked seen", () => {
    const { items, storage } = memoryStorage();
    const store = createTourSeenStore(storage);
    store.markSeen();

    expect([
      items.get(TOUR_SEEN_STORAGE_KEY),
      store.getSnapshot(),
    ]).toStrictEqual(["seen", true]);
  });

  it("should tell the listeners when the tour is marked seen", () => {
    const store = createTourSeenStore(memoryStorage().storage);
    const listener = vi.fn<() => void>();
    store.subscribe(listener);
    store.markSeen();

    expect(listener).toHaveBeenCalledOnce();
  });

  it("should stop telling a listener when it unsubscribes", () => {
    const store = createTourSeenStore(memoryStorage().storage);
    const listener = vi.fn<() => void>();
    store.subscribe(listener)();
    store.markSeen();

    expect(listener).not.toHaveBeenCalled();
  });

  it("should count the tour as seen for the rest of the visit when storage refuses it", () => {
    const store = createTourSeenStore({
      getItem: refuse,
      setItem: (key) => {
        refuse(key);
      },
    });
    const before = store.getSnapshot();
    store.markSeen();

    expect([before, store.getSnapshot()]).toStrictEqual([false, true]);
  });
});
