import { describe, expect, it, vi } from "vite-plus/test";
import type { SettleTimer } from "./scale-settle.ts";
import { watchScaleSettle } from "./scale-settle.ts";
import { createViewStore } from "./view-store.ts";

const DELAY_MS = 150;

/** A timer whose waits end when the test calls `elapse` with enough time. */
const manualTimer = () => {
  const waits = new Map<number, { callback: () => void; dueAt: number }>();
  const clock = { nextId: 1, now: 0 };
  const timer: SettleTimer = {
    clear: (timerId) => {
      waits.delete(timerId);
    },
    start: (callback, delayMs) => {
      const timerId = clock.nextId;
      clock.nextId += 1;
      waits.set(timerId, { callback, dueAt: clock.now + delayMs });
      return timerId;
    },
  };
  const elapse = (ms: number) => {
    clock.now += ms;
    const due = [...waits.entries()].filter(
      ([, wait]) => wait.dueAt <= clock.now
    );
    due.map(([timerId, wait]) => {
      waits.delete(timerId);
      wait.callback();
      return timerId;
    });
  };
  return { elapse, timer, waits };
};

const watch = () => {
  const store = createViewStore({ scale: 1, x: 0, y: 0 });
  const { elapse, timer, waits } = manualTimer();
  const onSettle = vi.fn<(scale: number) => void>();
  const pointer = { isDown: false };
  const stop = watchScaleSettle(
    store,
    onSettle,
    timer,
    DELAY_MS,
    () => pointer.isDown
  );
  return { elapse, onSettle, pointer, stop, store, waits };
};

describe(watchScaleSettle, () => {
  it("should call back with the new scale when the scale stayed the same for the delay after changing", () => {
    const { elapse, onSettle, store } = watch();
    store.show({ scale: 2, x: 0, y: 0 });
    elapse(DELAY_MS);
    expect(onSettle.mock.calls).toStrictEqual([[2]]);
  });

  it("should not call back when less than the delay passed since the scale changed", () => {
    const { elapse, onSettle, store } = watch();
    store.show({ scale: 2, x: 0, y: 0 });
    elapse(DELAY_MS - 1);
    expect(onSettle).not.toHaveBeenCalled();
  });

  it("should wait again from the last change and call back once when the scale changes before the delay ends", () => {
    const { elapse, onSettle, store } = watch();
    store.show({ scale: 2, x: 0, y: 0 });
    elapse(DELAY_MS - 50);
    store.show({ scale: 3, x: 0, y: 0 });
    elapse(DELAY_MS - 50);
    elapse(50);
    expect(onSettle.mock.calls).toStrictEqual([[3]]);
  });

  it("should start no wait when only the pan changes", () => {
    const { onSettle, store, waits } = watch();
    store.show({ scale: 1, x: 40, y: -20 });
    expect([waits.size, onSettle.mock.calls.length]).toStrictEqual([0, 0]);
  });

  it("should keep the running wait when a pan follows a zoom", () => {
    const { elapse, onSettle, store } = watch();
    store.show({ scale: 2, x: 0, y: 0 });
    elapse(DELAY_MS - 50);
    store.show({ scale: 2, x: 40, y: 0 });
    elapse(50);
    expect(onSettle.mock.calls).toStrictEqual([[2]]);
  });

  it("should neither call back nor keep a wait when it was stopped during a wait", () => {
    const { elapse, onSettle, stop, store, waits } = watch();
    store.show({ scale: 2, x: 0, y: 0 });
    stop();
    store.show({ scale: 3, x: 0, y: 0 });
    elapse(DELAY_MS);
    expect([waits.size, onSettle.mock.calls.length]).toStrictEqual([0, 0]);
  });

  it("should start a new wait when the scale changes again after a wait ended", () => {
    const { elapse, onSettle, store } = watch();
    store.show({ scale: 2, x: 0, y: 0 });
    elapse(DELAY_MS);
    store.show({ scale: 1, x: 0, y: 0 });
    elapse(DELAY_MS);
    expect(onSettle.mock.calls).toStrictEqual([[2], [1]]);
  });

  it("should not call back when the delay passed while a pointer is still down", () => {
    const { elapse, onSettle, pointer, store } = watch();
    pointer.isDown = true;
    store.show({ scale: 2, x: 0, y: 0 });
    elapse(DELAY_MS * 3);
    expect(onSettle).not.toHaveBeenCalled();
  });

  it("should call back within one more delay when the pointer held after a zoom is released", () => {
    const { elapse, onSettle, pointer, store } = watch();
    pointer.isDown = true;
    store.show({ scale: 2, x: 0, y: 0 });
    elapse(DELAY_MS * 2);
    pointer.isDown = false;
    elapse(DELAY_MS);
    expect(onSettle.mock.calls).toStrictEqual([[2]]);
  });
});
