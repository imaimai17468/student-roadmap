import { describe, expect, it, vi } from "vite-plus/test";
import type { SettleTimer } from "./view-settle.ts";
import { watchViewSettle } from "./view-settle.ts";
import { createViewStore } from "./view-store.ts";
import type { View } from "./viewport.ts";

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
  const onSettle = vi.fn<(view: View) => void>();
  const pointer = { isDown: false };
  const stop = watchViewSettle(
    store,
    onSettle,
    timer,
    DELAY_MS,
    () => pointer.isDown
  );
  return { elapse, onSettle, pointer, stop, store, waits };
};

const ZOOMED = { scale: 2, x: 0, y: 0 };
const PANNED = { scale: 1, x: 40, y: -20 };

describe(watchViewSettle, () => {
  it("should call back with the new view when the view stayed the same for the delay after changing", () => {
    const { elapse, onSettle, store } = watch();
    store.show(ZOOMED);
    elapse(DELAY_MS);

    expect(onSettle.mock.calls).toStrictEqual([[ZOOMED]]);
  });

  it("should call back when only the pan changed", () => {
    const { elapse, onSettle, store } = watch();
    store.show(PANNED);
    elapse(DELAY_MS);

    expect(onSettle.mock.calls).toStrictEqual([[PANNED]]);
  });

  it("should not call back when less than the delay passed since the view changed", () => {
    const { elapse, onSettle, store } = watch();
    store.show(ZOOMED);
    elapse(DELAY_MS - 1);

    expect(onSettle).not.toHaveBeenCalled();
  });

  it("should wait again from the last change and call back once when the view changes before the delay ends", () => {
    const { elapse, onSettle, store } = watch();
    store.show(ZOOMED);
    elapse(DELAY_MS - 50);
    store.show(PANNED);
    elapse(DELAY_MS - 50);
    elapse(50);

    expect(onSettle.mock.calls).toStrictEqual([[PANNED]]);
  });

  it("should start no wait when the store shows the view it already shows", () => {
    const { onSettle, store, waits } = watch();
    store.show(store.getSnapshot());

    expect([waits.size, onSettle.mock.calls.length]).toStrictEqual([0, 0]);
  });

  it("should neither call back nor keep a wait when it was stopped during a wait", () => {
    const { elapse, onSettle, stop, store, waits } = watch();
    store.show(ZOOMED);
    stop();
    store.show(PANNED);
    elapse(DELAY_MS);

    expect([waits.size, onSettle.mock.calls.length]).toStrictEqual([0, 0]);
  });

  it("should start a new wait when the view changes again after a wait ended", () => {
    const { elapse, onSettle, store } = watch();
    store.show(ZOOMED);
    elapse(DELAY_MS);
    store.show(PANNED);
    elapse(DELAY_MS);

    expect(onSettle.mock.calls).toStrictEqual([[ZOOMED], [PANNED]]);
  });

  it("should not call back when the delay passed while a pointer is still down", () => {
    const { elapse, onSettle, pointer, store } = watch();
    pointer.isDown = true;
    store.show(ZOOMED);
    elapse(DELAY_MS * 3);

    expect(onSettle).not.toHaveBeenCalled();
  });

  it("should call back within one more delay when the pointer held after a move is released", () => {
    const { elapse, onSettle, pointer, store } = watch();
    pointer.isDown = true;
    store.show(PANNED);
    elapse(DELAY_MS * 2);
    pointer.isDown = false;
    elapse(DELAY_MS);

    expect(onSettle.mock.calls).toStrictEqual([[PANNED]]);
  });
});
