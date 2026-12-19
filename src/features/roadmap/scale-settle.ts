import { Option } from "effect";
import type { ViewStore } from "./view-store.ts";

/** The timer `watchScaleSettle` waits with, which it takes as arguments. */
export interface SettleTimer {
  readonly clear: (timerId: number) => void;
  readonly start: (callback: () => void, delayMs: number) => number;
}

/** The scale last seen, and the wait started last since it changed. */
interface WatchedScale {
  scale: number;
  timerId: Option.Option<number>;
}

/**
 * Calls `onSettle` with the view's scale once it has stayed the same for
 * `delayMs` after changing: when a pinch, the wheel, a key or a glide stops
 * zooming. A pan leaves the scale alone and starts no wait. While `isHeld`
 * says a finger or a button is still down, as in a pinch held still, it waits
 * another `delayMs` instead, so the map is drawn again once the gesture ends
 * rather than in the middle of it. Returns the function that stops watching.
 */
export const watchScaleSettle = (
  store: ViewStore,
  onSettle: (scale: number) => void,
  timer: SettleTimer,
  delayMs: number,
  isHeld: () => boolean
): (() => void) => {
  const watched: WatchedScale = {
    scale: store.getSnapshot().scale,
    timerId: Option.none(),
  };
  const stopWaiting = () => {
    watched.timerId.pipe(Option.map(timer.clear));
  };
  const wait = (): void => {
    watched.timerId = Option.some(
      timer.start(() => {
        if (isHeld()) {
          wait();
          return;
        }
        onSettle(watched.scale);
      }, delayMs)
    );
  };
  const unsubscribe = store.subscribe(() => {
    const { scale } = store.getSnapshot();
    if (scale === watched.scale) {
      return;
    }
    watched.scale = scale;
    stopWaiting();
    wait();
  });
  return () => {
    unsubscribe();
    stopWaiting();
  };
};
