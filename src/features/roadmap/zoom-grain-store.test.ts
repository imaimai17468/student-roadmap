import { describe, expect, it, vi } from "vite-plus/test";
import { createZoomGrainStore } from "./zoom-grain-store.ts";

const watched = (store: ReturnType<typeof createZoomGrainStore>) => {
  const listener = vi.fn<() => void>();
  store.subscribe(listener);
  return listener;
};

describe(createZoomGrainStore, () => {
  it("should hold no box at the grain it is given when nothing has moved it", () => {
    expect(createZoomGrainStore("detail").getSnapshot()).toStrictEqual({
      grain: "detail",
      heldKeys: [],
    });
  });

  it("should move to the new grain with the boxes held last and tell each subscriber once when the label crosses into another grain", () => {
    const store = createZoomGrainStore("detail");
    store.hold(["tm-frontend"]);
    const listener = watched(store);
    store.follow(0.5);

    expect([store.getSnapshot(), listener.mock.calls.length]).toStrictEqual([
      { grain: "overview", heldKeys: ["tm-frontend"] },
      1,
    ]);
  });

  it("should hold no box at the new grain when no box was held before the grain changed", () => {
    const store = createZoomGrainStore("detail");
    store.follow(0.5);

    expect(store.getSnapshot()).toStrictEqual({
      grain: "overview",
      heldKeys: [],
    });
  });

  it("should keep the same snapshot and tell no one when the label stays inside the grain", () => {
    const store = createZoomGrainStore("detail");
    const before = store.getSnapshot();
    const listener = watched(store);
    store.follow(9);

    expect([
      store.getSnapshot() === before,
      listener.mock.calls.length,
    ]).toStrictEqual([true, 0]);
  });

  it("should show the boxes held and tell each subscriber once when they change at a grain that hides boxes", () => {
    const store = createZoomGrainStore("overview");
    const listener = watched(store);
    store.hold(["a"]);
    store.hold(["a"]);

    expect([store.getSnapshot(), listener.mock.calls.length]).toStrictEqual([
      { grain: "overview", heldKeys: ["a"] },
      1,
    ]);
  });

  it("should tell no one when the boxes held change at a grain that hides none", () => {
    const store = createZoomGrainStore("detail");
    const listener = watched(store);
    store.hold(["a"]);

    expect([
      store.getSnapshot().heldKeys,
      listener.mock.calls.length,
    ]).toStrictEqual([[], 0]);
  });
});
