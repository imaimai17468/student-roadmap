import { Option } from "effect";
import type { BranchMotion } from "./branch-motion.ts";
import { runningMotion, STILL_BRANCHES } from "./branch-motion.ts";
import { createChangeListeners } from "./change-listeners.ts";
import type { FrameScheduler } from "./view-batch.ts";
import type { SettleTimer } from "./view-settle.ts";

/** The motion held or playing, and the frame and the timer it waits on. */
interface PlayingMotion {
  frameId: Option.Option<number>;
  motion: BranchMotion;
  timerId: Option.Option<number>;
}

/**
 * Plays the motions of branches opening and closing on the map, and holds the
 * motion drawn now for `useSyncExternalStore`.
 */
export interface BranchMotionStore {
  readonly getSnapshot: () => BranchMotion;
  /**
   * Draws `motion` where it starts, in place of any motion held or playing,
   * which the map then leaves where it stands for `motion` to move on from.
   */
  readonly hold: (motion: BranchMotion) => void;
  /**
   * Plays the motion held two frames later, so the browser has drawn its
   * boxes and lines where they start and each transition has that value to
   * leave from, and draws the map at rest once it ends. A motion already
   * playing, or none held, is left as it is.
   */
  readonly play: () => void;
  /** Draws the map at rest at once, dropping any motion held or playing. */
  readonly stop: () => void;
  readonly subscribe: (listener: () => void) => () => void;
}

export const createBranchMotionStore = (
  frames: FrameScheduler,
  timer: SettleTimer
): BranchMotionStore => {
  const changes = createChangeListeners();
  const playing: PlayingMotion = {
    frameId: Option.none(),
    motion: STILL_BRANCHES,
    timerId: Option.none(),
  };
  const cancel = () => {
    playing.frameId.pipe(Option.map(frames.cancel));
    playing.timerId.pipe(Option.map(timer.clear));
  };
  const settle = (motion: BranchMotion) => {
    cancel();
    if (motion !== playing.motion) {
      playing.motion = motion;
      changes.notify();
    }
  };
  const run = (motion: Extract<BranchMotion, { kind: "moving" }>) => {
    settle(runningMotion(motion));
    playing.timerId = Option.some(
      timer.start(() => {
        settle(STILL_BRANCHES);
      }, motion.lasts)
    );
  };
  return {
    getSnapshot: () => playing.motion,
    hold: settle,
    play: () => {
      const { motion } = playing;
      if (motion.kind === "still" || motion.phase === "run") {
        return;
      }
      cancel();
      playing.frameId = Option.some(
        frames.request(() => {
          playing.frameId = Option.some(
            frames.request(() => {
              run(motion);
            })
          );
        })
      );
    },
    stop: () => {
      settle(STILL_BRANCHES);
    },
    subscribe: changes.subscribe,
  };
};
