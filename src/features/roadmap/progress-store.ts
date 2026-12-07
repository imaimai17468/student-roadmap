import { Option } from "effect";
import type { Progress, Status } from "./progress.ts";
import {
  decodeProgress,
  EMPTY_PROGRESS,
  encodeProgress,
  withStatus,
} from "./progress.ts";

/** The part of the Web Storage API the store reads and writes through. */
export interface ProgressStorage {
  readonly getItem: Storage["getItem"];
  readonly setItem: Storage["setItem"];
}

export interface ProgressStore {
  readonly getSnapshot: () => Progress;
  readonly setStatus: (id: string, status: Status) => void;
  readonly subscribe: (listener: () => void) => () => void;
}

interface StoreState {
  current: Progress;
  /** The saved text `current` was last read from, if any. */
  saved: Option.Option<string>;
}

/** The key the progress is saved under, versioned so a new shape can move to a new key. */
export const PROGRESS_STORAGE_KEY = "student-roadmap:progress:v1";

/**
 * Keeps each item's status in `storage`, for `useSyncExternalStore`.
 *
 * Storage can refuse a read or a write (a private window, a full quota, site
 * data turned off). The store then keeps the progress in memory for the rest
 * of the visit rather than failing the page, and a snapshot is only rebuilt
 * when the saved text changes, so React sees the same object until then.
 */
export const createProgressStore = (
  storage: ProgressStorage,
  knownIds: ReadonlySet<string>
): ProgressStore => {
  const read = Option.liftThrowable(() =>
    Option.fromNullishOr(storage.getItem(PROGRESS_STORAGE_KEY))
  );
  const write = Option.liftThrowable((text: string) => {
    storage.setItem(PROGRESS_STORAGE_KEY, text);
  });
  const changes = new EventTarget();
  const state: StoreState = {
    current: EMPTY_PROGRESS,
    saved: Option.none(),
  };

  const getSnapshot = (): Progress => {
    Option.map(Option.flatten(read()), (text) => {
      if (!Option.contains(state.saved, text)) {
        state.saved = Option.some(text);
        state.current = decodeProgress(text, knownIds);
      }
    });
    return state.current;
  };

  const setStatus = (id: string, status: Status): void => {
    state.current = withStatus(getSnapshot(), id, status);
    write(encodeProgress(state.current));
    changes.dispatchEvent(new Event(PROGRESS_STORAGE_KEY));
  };

  const subscribe = (listener: () => void): (() => void) => {
    changes.addEventListener(PROGRESS_STORAGE_KEY, listener);
    return () => {
      changes.removeEventListener(PROGRESS_STORAGE_KEY, listener);
    };
  };

  return { getSnapshot, setStatus, subscribe };
};
