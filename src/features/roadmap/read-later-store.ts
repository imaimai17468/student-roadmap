import type { ReadLater, SavedLessons } from "./read-later.ts";
import {
  decodeReadLater,
  EMPTY_READ_LATER,
  encodeReadLater,
} from "./read-later.ts";
import type { SavedStorage, SavedStore } from "./saved-store.ts";
import { createSavedStore } from "./saved-store.ts";

/**
 * The key the lessons to read later are saved under, apart from the progress
 * so that neither changes the other, and versioned so a new shape can move to
 * a new key.
 */
export const READ_LATER_STORAGE_KEY = "student-roadmap:read-later:v1";

/**
 * Keeps the lessons to read later in `storage`, for `useSyncExternalStore`,
 * in memory for the rest of the visit where storage refuses them.
 */
export const createReadLaterStore = (
  storage: SavedStorage,
  lessons: SavedLessons
): SavedStore<ReadLater> =>
  createSavedStore(storage, READ_LATER_STORAGE_KEY, EMPTY_READ_LATER, {
    decode: (text) => decodeReadLater(text, lessons),
    encode: encodeReadLater,
  });
