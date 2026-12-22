import { createChangeListeners } from "./change-listeners.ts";
import type { ZoomGrain } from "./semantic-zoom.ts";
import { grainAfter, grainHides } from "./semantic-zoom.ts";

/**
 * The grain the map draws at, and the key of the box it keeps drawn at that
 * grain because keyboard focus is or was last on it on the map, so a zoom out
 * never takes the focused box off the map. The key is empty until a box is
 * held.
 */
interface GrainSnapshot {
  readonly grain: ZoomGrain;
  readonly heldKey: string;
}

/** The map's grain, for `useSyncExternalStore`. */
interface ZoomGrainStore {
  /** Moves the grain on as `grainAfter` does for a label now `labelPixels` tall. */
  readonly follow: (labelPixels: number) => void;
  readonly getSnapshot: () => GrainSnapshot;
  /** Keeps the box keyed `key` drawn, in place of the one held before. */
  readonly hold: (key: string) => void;
  readonly subscribe: (listener: () => void) => () => void;
}

interface GrainState {
  /** The key held last, which the snapshot shows once the grain hides boxes. */
  held: string;
  snapshot: GrainSnapshot;
}

/**
 * Keeps the map's grain, starting at `initial`, and the box it holds.
 * Subscribers are told when the grain changes, and when the box held changes
 * at a grain that hides boxes; at a grain that hides none, holding a box draws
 * nothing again, so moving keyboard focus through the map re-renders nothing.
 */
export const createZoomGrainStore = (initial: ZoomGrain): ZoomGrainStore => {
  const changes = createChangeListeners();
  const state: GrainState = {
    held: "",
    snapshot: { grain: initial, heldKey: "" },
  };
  const show = (snapshot: GrainSnapshot) => {
    state.snapshot = snapshot;
    changes.notify();
  };
  return {
    follow: (labelPixels) => {
      const grain = grainAfter(state.snapshot.grain, labelPixels);
      if (grain !== state.snapshot.grain) {
        show({ grain, heldKey: state.held });
      }
    },
    getSnapshot: () => state.snapshot,
    hold: (key) => {
      state.held = key;
      const { grain, heldKey } = state.snapshot;
      if (grainHides(grain) && key !== heldKey) {
        show({ grain, heldKey: key });
      }
    },
    subscribe: changes.subscribe,
  };
};
