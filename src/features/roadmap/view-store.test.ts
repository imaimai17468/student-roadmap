import { describe, expect, it, vi } from "vite-plus/test";
import { createViewStore } from "./view-store.ts";

describe(createViewStore, () => {
  it("should return the initial view when nothing was shown yet", () => {
    const store = createViewStore({ scale: 1, x: 0, y: 0 });

    expect(store.getSnapshot()).toStrictEqual({ scale: 1, x: 0, y: 0 });
  });

  it("should return the view shown last and tell each subscriber once when a view is shown", () => {
    const store = createViewStore({ scale: 1, x: 0, y: 0 });
    const listener = vi.fn<() => void>();
    store.subscribe(listener);
    store.show({ scale: 2, x: 10, y: -5 });

    expect([store.getSnapshot(), listener.mock.calls.length]).toStrictEqual([
      { scale: 2, x: 10, y: -5 },
      1,
    ]);
  });

  it("should stop telling a subscriber when it unsubscribed", () => {
    const store = createViewStore({ scale: 1, x: 0, y: 0 });
    const listener = vi.fn<() => void>();
    store.subscribe(listener)();
    store.show({ scale: 2, x: 0, y: 0 });

    expect(listener).not.toHaveBeenCalled();
  });
});
