import { Option } from "effect";
import { createChangeListeners } from "./change-listeners.ts";
import type { ProgressStorage } from "./progress-store.ts";

export interface TourSeenStore {
  readonly getSnapshot: () => boolean;
  readonly markSeen: () => void;
  readonly subscribe: (listener: () => void) => () => void;
}

/**
 * The key that records that this device has seen the map tour, beside the
 * progress, versioned so a new tour can move to a new key and show again.
 */
export const TOUR_SEEN_STORAGE_KEY = "student-roadmap:tour-seen:v1";

/**
 * Keeps whether the map tour was seen in `storage`, for `useSyncExternalStore`.
 * Where storage refuses a read or a write, the tour counts as seen once it
 * closed during this visit, so it does not open again until the next one.
 */
export const createTourSeenStore = (
  storage: ProgressStorage
): TourSeenStore => {
  const read = Option.liftThrowable(() =>
    Option.fromNullishOr(storage.getItem(TOUR_SEEN_STORAGE_KEY))
  );
  const write = Option.liftThrowable(() => {
    storage.setItem(TOUR_SEEN_STORAGE_KEY, "seen");
  });
  const changes = createChangeListeners(TOUR_SEEN_STORAGE_KEY);
  const state = { seenThisVisit: false };

  const getSnapshot = (): boolean =>
    state.seenThisVisit || Option.isSome(Option.flatten(read()));

  const markSeen = (): void => {
    state.seenThisVisit = true;
    write();
    changes.notify();
  };

  return { getSnapshot, markSeen, subscribe: changes.subscribe };
};
