import { Array, Equivalence } from "effect";
import { createChangeListeners } from "./change-listeners.ts";
import type { ZoomGrain } from "./semantic-zoom.ts";
import { grainAfter, grainHides } from "./semantic-zoom.ts";

/**
 * The grain the map draws at, and the boxes it keeps drawn at that grain
 * because keyboard focus is or was last on them on the map, so a zoom out
 * never takes the focused box off the map.
 */
export interface GrainSnapshot {
  readonly grain: ZoomGrain;
  readonly heldKeys: readonly string[];
}

/** The map's grain, for `useSyncExternalStore`. */
export interface ZoomGrainStore {
  /** Moves the grain on as `grainAfter` does for a label now `labelPixels` tall. */
  readonly follow: (labelPixels: number) => void;
  readonly getSnapshot: () => GrainSnapshot;
  /** Keeps the boxes keyed `keys` drawn, in place of those held before. */
  readonly hold: (keys: readonly string[]) => void;
  readonly subscribe: (listener: () => void) => () => void;
}

interface GrainState {
  /** The boxes held last, which the snapshot shows once the grain hides boxes. */
  held: readonly string[];
  snapshot: GrainSnapshot;
}

const sameKeys = Array.makeEquivalence(Equivalence.String);

/**
 * Keeps the map's grain, starting at `initial`, and the boxes it holds.
 * Subscribers are told when the grain changes, and when the boxes held change
 * at a grain that hides boxes; at a grain that hides none, holding a box draws
 * nothing again, so moving keyboard focus through the map re-renders nothing.
 */
export const createZoomGrainStore = (initial: ZoomGrain): ZoomGrainStore => {
  const changes = createChangeListeners();
  const state: GrainState = {
    held: [],
    snapshot: { grain: initial, heldKeys: [] },
  };
  const show = (snapshot: GrainSnapshot) => {
    state.snapshot = snapshot;
    changes.notify();
  };
  return {
    follow: (labelPixels) => {
      const grain = grainAfter(state.snapshot.grain, labelPixels);
      if (grain !== state.snapshot.grain) {
        show({ grain, heldKeys: state.held });
      }
    },
    getSnapshot: () => state.snapshot,
    hold: (keys) => {
      state.held = keys;
      const { grain, heldKeys } = state.snapshot;
      if (grainHides(grain) && !sameKeys(keys, heldKeys)) {
        show({ grain, heldKeys: keys });
      }
    },
    subscribe: changes.subscribe,
  };
};
