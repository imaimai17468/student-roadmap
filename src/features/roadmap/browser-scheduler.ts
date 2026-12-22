import type { FrameScheduler } from "./view-batch.ts";
import type { SettleTimer } from "./view-settle.ts";

/** The browser's own frames, which the map's moving parts wait on. */
export const BROWSER_FRAMES: FrameScheduler = {
  cancel: (frameId) => {
    cancelAnimationFrame(frameId);
  },
  request: (callback) => requestAnimationFrame(callback),
};

/** The browser's own timer, which the map's moving parts wait on. */
export const BROWSER_TIMER: SettleTimer = {
  clear: (timerId) => {
    window.clearTimeout(timerId);
  },
  start: (callback, delayMs) => window.setTimeout(callback, delayMs),
};
