import { describe, expect, it, vi } from "vite-plus/test";
import type { FrameScheduler } from "./view-batch.ts";
import { createViewBatch } from "./view-batch.ts";
import type { View, ViewUpdate } from "./viewport.ts";

const START: View = { scale: 1, x: 0, y: 0 };

const idle = (): void => {};

/**
 * A frame scheduler whose waiting frame runs when the test calls `runFrame`.
 * It holds one frame at a time, as many as a batch asks for.
 */
const manualFrames = () => {
  const state = { waiting: idle };
  const frames: FrameScheduler = {
    cancel: () => {
      state.waiting = idle;
    },
    request: (callback) => {
      state.waiting = callback;
      return 1;
    },
  };
  const runFrame = () => {
    const { waiting } = state;
    state.waiting = idle;
    waiting();
  };
  return { frames, runFrame };
};

const moveRight: ViewUpdate = (view) => ({ ...view, x: view.x + 10 });
const double: ViewUpdate = (view) => ({ ...view, scale: view.scale * 2 });

/** What the updates `apply` was handed make of `START`, in the order handed. */
const recordApplied = () => {
  const applied: ViewUpdate[] = [];
  const apply = (update: ViewUpdate) => {
    applied.push(update);
  };
  const views = () => applied.map((update) => update(START));
  return { apply, views };
};

describe(createViewBatch, () => {
  it("should apply nothing when no frame has run yet", () => {
    const { frames } = manualFrames();
    const apply = vi.fn<(update: ViewUpdate) => void>();
    createViewBatch(apply, frames).queue(moveRight);

    expect(apply).not.toHaveBeenCalled();
  });

  it("should ask for one frame when several updates are queued before it runs", () => {
    const { frames } = manualFrames();
    const request = vi.spyOn(frames, "request");
    const batch = createViewBatch(() => {}, frames);
    batch.queue(moveRight);
    batch.queue(double);

    expect(request).toHaveBeenCalledOnce();
  });

  it("should apply the updates queued before a frame once, in the order queued, when the frame runs", () => {
    const { frames, runFrame } = manualFrames();
    const { apply, views } = recordApplied();
    const batch = createViewBatch(apply, frames);
    batch.queue(moveRight);
    batch.queue(double);
    batch.queue(moveRight);
    runFrame();

    expect(views()).toStrictEqual([{ scale: 2, x: 20, y: 0 }]);
  });

  it("should apply the updates queued after a frame ran on the next frame when that frame runs", () => {
    const { frames, runFrame } = manualFrames();
    const { apply, views } = recordApplied();
    const batch = createViewBatch(apply, frames);
    batch.queue(moveRight);
    runFrame();
    batch.queue(double);
    runFrame();

    expect(views()).toStrictEqual([
      { scale: 1, x: 10, y: 0 },
      { scale: 2, x: 0, y: 0 },
    ]);
  });

  it("should apply nothing when the batch was cancelled before its frame ran", () => {
    const { frames, runFrame } = manualFrames();
    const apply = vi.fn<(update: ViewUpdate) => void>();
    const batch = createViewBatch(apply, frames);
    batch.queue(moveRight);
    batch.cancel();
    runFrame();

    expect(apply).not.toHaveBeenCalled();
  });

  it("should drop the cancelled updates when updates are queued after a cancel", () => {
    const { frames, runFrame } = manualFrames();
    const { apply, views } = recordApplied();
    const batch = createViewBatch(apply, frames);
    batch.queue(moveRight);
    batch.cancel();
    batch.queue(double);
    runFrame();

    expect(views()).toStrictEqual([{ scale: 2, x: 0, y: 0 }]);
  });

  it("should apply the waiting updates at once and none on the frame when flushed", () => {
    const { frames, runFrame } = manualFrames();
    const { apply, views } = recordApplied();
    const batch = createViewBatch(apply, frames);
    batch.queue(moveRight);
    batch.flush();
    const atFlush = views();
    runFrame();

    expect([atFlush, views()]).toStrictEqual([
      [{ scale: 1, x: 10, y: 0 }],
      [{ scale: 1, x: 10, y: 0 }],
    ]);
  });

  it("should apply nothing when flushed with nothing waiting", () => {
    const { frames } = manualFrames();
    const apply = vi.fn<(update: ViewUpdate) => void>();
    createViewBatch(apply, frames).flush();

    expect(apply).not.toHaveBeenCalled();
  });
});
