import { createChangeListeners } from "./change-listeners.ts";
import type { View } from "./viewport.ts";

/**
 * The map's view, for `useSyncExternalStore`. It lives outside React state so
 * that a drag or a glide re-renders the map that subscribes to it and not the
 * page around the map.
 */
export interface ViewStore {
  readonly getSnapshot: () => View;
  readonly show: (view: View) => void;
  readonly subscribe: (listener: () => void) => () => void;
}

export const createViewStore = (initial: View): ViewStore => {
  const changes = createChangeListeners();
  const state = { view: initial };
  return {
    getSnapshot: () => state.view,
    show: (view) => {
      state.view = view;
      changes.notify();
    },
    subscribe: changes.subscribe,
  };
};
