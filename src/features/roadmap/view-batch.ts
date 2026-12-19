import { Option } from "effect";
import type { ViewUpdate } from "./viewport.ts";

/** The browser's frame scheduler, which `createViewBatch` takes as arguments. */
export interface FrameScheduler {
  readonly cancel: (frameId: number) => void;
  readonly request: (callback: () => void) => number;
}

export interface ViewBatch {
  /** Drops the updates waiting for the next frame. */
  readonly cancel: () => void;
  /**
   * Applies the updates waiting now rather than on the next frame, and does
   * nothing when none are waiting.
   */
  readonly flush: () => void;
  /** Adds `update` after the ones waiting, to be applied on the next frame. */
  readonly queue: (update: ViewUpdate) => void;
}

const UNCHANGED: ViewUpdate = (view) => view;

/** The frame a batch asked for, and the updates it will apply on that frame as one. */
interface WaitingBatch {
  frameId: Option.Option<number>;
  update: ViewUpdate;
}

/**
 * Collects the view updates the reader's input makes between two frames and
 * hands them to `apply` once, as one update, on the next frame. A pinch moves
 * two pointers and a trackpad can send several wheel events in one frame, and
 * each would otherwise draw the map again.
 */
export const createViewBatch = (
  apply: (update: ViewUpdate) => void,
  frames: FrameScheduler
): ViewBatch => {
  const waiting: WaitingBatch = { frameId: Option.none(), update: UNCHANGED };
  const take = (): ViewUpdate => {
    const { update } = waiting;
    waiting.frameId = Option.none();
    waiting.update = UNCHANGED;
    return update;
  };
  const cancelFrame = () => {
    waiting.frameId.pipe(Option.map(frames.cancel));
  };
  return {
    cancel: () => {
      cancelFrame();
      take();
    },
    flush: () => {
      if (Option.isSome(waiting.frameId)) {
        cancelFrame();
        apply(take());
      }
    },
    queue: (next) => {
      const before = waiting.update;
      waiting.update = (view) => next(before(view));
      if (Option.isNone(waiting.frameId)) {
        waiting.frameId = Option.some(
          frames.request(() => {
            apply(take());
          })
        );
      }
    },
  };
};
