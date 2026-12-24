import type { MapItems, Progress, Status } from "./progress.ts";
import {
  decodeProgress,
  EMPTY_PROGRESS,
  encodeProgress,
  withStatus,
} from "./progress.ts";
import { createSavedStore } from "./saved-store.ts";

/** The part of the Web Storage API the store reads and writes through. */
export interface ProgressStorage {
  readonly getItem: Storage["getItem"];
  readonly setItem: Storage["setItem"];
}

interface ProgressStore {
  readonly getSnapshot: () => Progress;
  /** Puts `progress` in place of every status kept, and answers whether storage took it. */
  readonly replace: (progress: Progress) => boolean;
  readonly setStatus: (id: string, status: Status) => void;
  readonly subscribe: (listener: () => void) => () => void;
}

/** The key the progress is saved under, versioned so a new shape can move to a new key. */
export const PROGRESS_STORAGE_KEY = "student-roadmap:progress:v1";

/**
 * Keeps each item's status in `storage`, for `useSyncExternalStore`, in
 * memory for the rest of the visit where storage refuses it.
 */
export const createProgressStore = (
  storage: ProgressStorage,
  items: MapItems
): ProgressStore => {
  const store = createSavedStore(
    storage,
    PROGRESS_STORAGE_KEY,
    EMPTY_PROGRESS,
    {
      decode: (text) => decodeProgress(text, items),
      encode: encodeProgress,
    }
  );
  return {
    getSnapshot: store.getSnapshot,
    replace: store.save,
    setStatus: (id, status) => {
      store.save(withStatus(store.getSnapshot(), id, status));
    },
    subscribe: store.subscribe,
  };
};
