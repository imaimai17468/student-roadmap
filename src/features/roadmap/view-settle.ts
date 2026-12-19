import { Option } from "effect";
import type { ViewStore } from "./view-store.ts";
import type { View } from "./viewport.ts";

/** The timer `watchViewSettle` waits with, which it takes as arguments. */
export interface SettleTimer {
  readonly clear: (timerId: number) => void;
  readonly start: (callback: () => void, delayMs: number) => number;
}

/** The view last seen, and the wait started last since it changed. */
interface WatchedView {
  timerId: Option.Option<number>;
  view: View;
}

/**
 * Calls `onSettle` with the view once it has stayed the same for `delayMs`
 * after changing: when a drag, a pinch, the wheel, a key or a glide stops
 * moving it. While `isHeld` says a finger or a button is still down, as in a
 * pinch held still, it waits another `delayMs` instead, so the map is drawn
 * again once the gesture ends rather than in the middle of it. Returns the
 * function that stops watching.
 */
export const watchViewSettle = (
  store: ViewStore,
  onSettle: (view: View) => void,
  timer: SettleTimer,
  delayMs: number,
  isHeld: () => boolean
): (() => void) => {
  const watched: WatchedView = {
    timerId: Option.none(),
    view: store.getSnapshot(),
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
        onSettle(watched.view);
      }, delayMs)
    );
  };
  const unsubscribe = store.subscribe(() => {
    const view = store.getSnapshot();
    if (view === watched.view) {
      return;
    }
    watched.view = view;
    stopWaiting();
    wait();
  });
  return () => {
    unsubscribe();
    stopWaiting();
  };
};
