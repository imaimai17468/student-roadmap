import { describe, expect, it, vi } from "vite-plus/test";
import { createChangeListeners } from "./change-listeners.ts";

describe(createChangeListeners, () => {
  it("should tell each subscribed listener when a change is notified", () => {
    const listeners = createChangeListeners("key");
    const first = vi.fn<() => void>();
    const second = vi.fn<() => void>();
    listeners.subscribe(first);
    listeners.subscribe(second);
    listeners.notify();
    expect([first.mock.calls.length, second.mock.calls.length]).toStrictEqual([
      1, 1,
    ]);
  });

  it("should stop telling a listener when it unsubscribes", () => {
    const listeners = createChangeListeners("key");
    const listener = vi.fn<() => void>();
    listeners.subscribe(listener)();
    listeners.notify();
    expect(listener).not.toHaveBeenCalled();
  });
});
