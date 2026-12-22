import { Array } from "effect";
import { describe, expect, it, vi } from "vite-plus/test";
import { BROWSER_FRAMES, BROWSER_TIMER } from "./browser-scheduler.ts";

/** Whether `wait`, handed a callback, has called it once `pass` has let time pass. */
const callsBack = (wait: (callback: () => void) => void, pass: () => void) => {
  vi.useFakeTimers();
  const called = vi.fn<() => void>();
  wait(called);
  pass();
  vi.useRealTimers();
  return Array.isReadonlyArrayNonEmpty(called.mock.calls);
};

describe("the browser's timer", () => {
  it("should call back when the delay has passed and it was not cleared", () => {
    expect(
      callsBack(
        (callback) => {
          BROWSER_TIMER.start(callback, 100);
        },
        () => {
          vi.advanceTimersByTime(100);
        }
      )
    ).toBeTruthy();
  });

  it("should not call back when it was cleared", () => {
    expect(
      callsBack(
        (callback) => {
          BROWSER_TIMER.clear(BROWSER_TIMER.start(callback, 100));
        },
        () => {
          vi.advanceTimersByTime(100);
        }
      )
    ).toBeFalsy();
  });
});

describe("the browser's frames", () => {
  it("should call back when the next frame comes and it was not cancelled", () => {
    expect(
      callsBack(
        (callback) => {
          BROWSER_FRAMES.request(callback);
        },
        () => {
          vi.advanceTimersToNextFrame();
        }
      )
    ).toBeTruthy();
  });

  it("should not call back when it was cancelled", () => {
    expect(
      callsBack(
        (callback) => {
          BROWSER_FRAMES.cancel(BROWSER_FRAMES.request(callback));
        },
        () => {
          vi.advanceTimersToNextFrame();
        }
      )
    ).toBeFalsy();
  });
});
