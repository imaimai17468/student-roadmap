import { createChangeListeners } from "./change-listeners.ts";
import type { View } from "./viewport.ts";

/**
 * The map's view, for `useSyncExternalStore`. It lives outside React state so
 * that a drag or a glide re-renders the map that subscribes to it and not the
 * page around the map.
 */
export interface ViewStore {
  /** The view a glide in progress ends at, or the view itself while none plays. */
  readonly getHeading: () => View;
  readonly getSnapshot: () => View;
  /** Shows `view`, on the way to `heading` where a glide shows it. */
  readonly show: (view: View, heading?: View) => void;
  readonly subscribe: (listener: () => void) => () => void;
}

export const createViewStore = (initial: View): ViewStore => {
  const changes = createChangeListeners();
  const state = { heading: initial, view: initial };
  return {
    getHeading: () => state.heading,
    getSnapshot: () => state.view,
    show: (view, heading = view) => {
      state.heading = heading;
      state.view = view;
      changes.notify();
    },
    subscribe: changes.subscribe,
  };
};
