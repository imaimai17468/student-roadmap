import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import { createBranchMotionStore } from "./branch-motion-store.ts";
import type { BranchMotion } from "./branch-motion.ts";
import {
  branchMotionOf,
  runningMotion,
  STILL_BRANCHES,
} from "./branch-motion.ts";
import type { PlacedNode } from "./graph.ts";
import type { FrameScheduler } from "./view-batch.ts";
import type { SettleTimer } from "./view-settle.ts";

const box = (key: string, ...parentKeys: string[]): PlacedNode => ({
  key,
  node: {
    category: "ability",
    id: key,
    mode: { kind: "progress" },
    summary: "",
    tier: 2,
    timing: "",
    title: key,
    track: "expertise",
  },
  parentId: Option.none(),
  parentKeys,
  track: "expertise",
  x: 0,
  y: 0,
});

const CLOSED = { edges: [], nodes: [box("root")] };
const OPEN = { edges: [], nodes: [box("root"), box("leaf", "root")] };

const OPENING = branchMotionOf(OPEN, CLOSED, OPEN, "move");
const CLOSING = branchMotionOf(OPEN, OPEN, CLOSED, "move");

/**
 * A frame scheduler and a timer whose callbacks run when the test calls
 * `runFrame` and `runTimers`, and the motions the clock showed.
 */
const manualClock = () => {
  const frames = new Map<number, () => void>();
  const timers = new Map<number, { callback: () => void; delayMs: number }>();
  const ids = { next: 1 };
  const nextId = () => {
    const id = ids.next;
    ids.next += 1;
    return id;
  };
  const scheduler: FrameScheduler = {
    cancel: (frameId) => {
      frames.delete(frameId);
    },
    request: (callback) => {
      const frameId = nextId();
      frames.set(frameId, callback);
      return frameId;
    },
  };
  const timer: SettleTimer = {
    clear: (timerId) => {
      timers.delete(timerId);
    },
    start: (callback, delayMs) => {
      const timerId = nextId();
      timers.set(timerId, { callback, delayMs });
      return timerId;
    },
  };
  const shown: BranchMotion[] = [];
  const clock = createBranchMotionStore(scheduler, timer);
  clock.subscribe(() => {
    shown.push(clock.getSnapshot());
  });
  const runFrame = () => {
    const due = [...frames.values()];
    frames.clear();
    due.map((callback) => {
      callback();
      return callback;
    });
  };
  const runTimers = () => {
    const due = [...timers.values()];
    timers.clear();
    due.map(({ callback }) => {
      callback();
      return callback;
    });
  };
  return { clock, frames, runFrame, runTimers, shown, timers };
};

describe(createBranchMotionStore, () => {
  it("should draw an opening where it starts and wait when one frame has passed since it played", () => {
    const { clock, runFrame, shown } = manualClock();

    clock.hold(OPENING);
    clock.play();
    runFrame();

    expect(shown).toStrictEqual([OPENING]);
  });

  it("should run an opening and wait as long as it lasts when two frames have passed since it played", () => {
    const { clock, runFrame, shown, timers } = manualClock();

    clock.hold(OPENING);
    clock.play();
    runFrame();
    runFrame();

    expect({
      shown,
      waits: [...timers.values()].map(({ delayMs }) => delayMs),
    }).toStrictEqual({
      shown: [OPENING, runningMotion(OPENING)],
      waits: [490],
    });
  });

  it("should draw the map at rest when the motion has lasted out", () => {
    const { clock, runFrame, runTimers, shown } = manualClock();

    clock.hold(OPENING);
    clock.play();
    runFrame();
    runFrame();
    runTimers();

    expect(shown.at(-1)).toBe(STILL_BRANCHES);
  });

  it("should drop the frames and the timer the motion playing waits on when another is held", () => {
    const { clock, frames, runFrame, shown, timers } = manualClock();

    clock.hold(CLOSING);
    clock.play();
    runFrame();
    runFrame();
    clock.hold(OPENING);
    clock.play();
    clock.hold(CLOSING);
    const waiting = frames.size + timers.size;
    runFrame();

    expect({ last: shown.at(-1), waiting }).toStrictEqual({
      last: CLOSING,
      waiting: 0,
    });
  });

  it.each([
    ["no motion is held", STILL_BRANCHES],
    ["the motion held is playing", runningMotion(CLOSING)],
  ])("should play nothing when %s", (_, held) => {
    const { clock, frames, timers } = manualClock();

    clock.hold(held);
    clock.play();

    expect({
      drawn: clock.getSnapshot(),
      waiting: frames.size + timers.size,
    }).toStrictEqual({ drawn: held, waiting: 0 });
  });

  it("should tell no listener when the motion held is the one drawn", () => {
    const { clock, shown } = manualClock();

    clock.hold(CLOSING);
    clock.hold(CLOSING);

    expect(shown).toStrictEqual([CLOSING]);
  });

  it("should draw the map at rest when nothing has been held", () => {
    const { clock } = manualClock();

    expect(clock.getSnapshot()).toBe(STILL_BRANCHES);
  });

  it("should run an opening once when it is played twice before it runs", () => {
    const { clock, runFrame, shown } = manualClock();

    clock.hold(OPENING);
    clock.play();
    clock.play();
    runFrame();
    runFrame();

    expect(shown).toStrictEqual([OPENING, runningMotion(OPENING)]);
  });

  it("should draw the map at rest at once and drop the frames it waits on when stopped", () => {
    const { clock, frames, shown } = manualClock();

    clock.hold(OPENING);
    clock.play();
    clock.stop();

    expect({ last: shown.at(-1), waiting: frames.size }).toStrictEqual({
      last: STILL_BRANCHES,
      waiting: 0,
    });
  });
});
