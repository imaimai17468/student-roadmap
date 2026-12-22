import type { BranchView } from "./branches.ts";
import {
  decodeBranches,
  encodeBranches,
  PROGRESS_BRANCHES,
} from "./branches.ts";
import type { SavedStorage, SavedStore } from "./saved-store.ts";
import { createSavedStore } from "./saved-store.ts";

/**
 * The key the branches the reader opened and closed are saved under, apart
 * from the progress so that clearing one leaves the other, and versioned so
 * a new shape can move to a new key.
 */
export const BRANCHES_STORAGE_KEY = "student-roadmap:map-branches:v1";

/**
 * Keeps which branches of the map are open in `storage`, for
 * `useSyncExternalStore`, in memory for the rest of the visit where storage
 * refuses it.
 */
export const createBranchStore = (
  storage: SavedStorage
): SavedStore<BranchView> =>
  createSavedStore(storage, BRANCHES_STORAGE_KEY, PROGRESS_BRANCHES, {
    decode: decodeBranches,
    encode: encodeBranches,
  });
