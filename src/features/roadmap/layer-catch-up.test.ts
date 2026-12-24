import { describe, expect, it } from "vite-plus/test";
import { createLayerCatchUp, withLayerView } from "./layer-catch-up.ts";
import type { FrameScheduler } from "./view-batch.ts";
import type { View } from "./viewport.ts";

const START: View = { scale: 1, x: 0, y: 0 };
const SETTLED: View = { scale: 2, x: 10, y: -5 };
const LATER: View = { scale: 3, x: 0, y: 0 };

/** A frame scheduler whose waiting frames run when the test calls `runFrame`. */
const manualFrames = () => {
  const waiting = new Map<number, () => void>();
  const clock = { nextId: 1 };
  const frames: FrameScheduler = {
    cancel: (frameId) => {
      waiting.delete(frameId);
    },
    request: (callback) => {
      const frameId = clock.nextId;
      clock.nextId += 1;
      waiting.set(frameId, callback);
      return frameId;
    },
  };
  const runFrame = () => {
    const due = [...waiting.entries()];
    waiting.clear();
    due.map(([, callback]) => {
      callback();
      return callback;
    });
  };
  return { frames, runFrame, waiting };
};

/** A catch-up over three layers that records each layer it draws and the view. */
const catchUpOverThree = (isCurrent: (view: View) => boolean) => {
  const { frames, runFrame, waiting } = manualFrames();
  const drawn: [number, View][] = [];
  const catchUp = createLayerCatchUp(
    [0, 1, 2],
    frames,
    isCurrent,
    (layer, view) => {
      drawn.push([layer, view]);
    }
  );
  return { catchUp, drawn, runFrame, waiting };
};

describe(withLayerView, () => {
  it("should draw only the layer at the index at the view when one layer catches up", () => {
    expect(withLayerView([START, START, START], 1, SETTLED)).toStrictEqual([
      START,
      SETTLED,
      START,
    ]);
  });

  it("should leave every layer as it was when no layer sits at the index", () => {
    const layerViews = [START, START];

    expect(withLayerView(layerViews, 2, SETTLED)).toBe(layerViews);
  });

  it("should leave every layer as it was when the layer is drawn at the view already", () => {
    const layerViews = [START, SETTLED];

    expect(withLayerView(layerViews, 1, SETTLED)).toBe(layerViews);
  });
});

describe(createLayerCatchUp, () => {
  it("should draw one layer per frame, bottom first, and ask for no frame after the last when the view stays put", () => {
    const { catchUp, drawn, runFrame, waiting } = catchUpOverThree(() => true);
    catchUp.start(SETTLED);
    const beforeFrame = [...drawn];
    runFrame();
    const afterOneFrame = [...drawn];
    runFrame();
    runFrame();

    expect({
      afterOneFrame,
      afterThreeFrames: drawn,
      beforeFrame,
      waitingFrames: waiting.size,
    }).toStrictEqual({
      afterOneFrame: [[0, SETTLED]],
      afterThreeFrames: [
        [0, SETTLED],
        [1, SETTLED],
        [2, SETTLED],
      ],
      beforeFrame: [],
      waitingFrames: 0,
    });
  });

  it("should ask for no frame when there is no layer to draw", () => {
    const { frames, waiting } = manualFrames();
    createLayerCatchUp(
      [],
      frames,
      () => true,
      () => {}
    ).start(SETTLED);

    expect(waiting.size).toBe(0);
  });

  it("should draw no more layers when the view has moved on from the one it catches up to", () => {
    const current = { view: SETTLED };
    const { catchUp, drawn, runFrame, waiting } = catchUpOverThree(
      (view) => view === current.view
    );
    catchUp.start(SETTLED);
    runFrame();
    current.view = LATER;
    runFrame();

    expect({ drawn, waitingFrames: waiting.size }).toStrictEqual({
      drawn: [[0, SETTLED]],
      waitingFrames: 0,
    });
  });

  it("should start again from the bottom layer at the new view when started while catching up", () => {
    const { catchUp, drawn, runFrame, waiting } = catchUpOverThree(() => true);
    catchUp.start(SETTLED);
    runFrame();
    catchUp.start(LATER);
    const waitingFrames = waiting.size;
    runFrame();

    expect({ drawn, waitingFrames }).toStrictEqual({
      drawn: [
        [0, SETTLED],
        [0, LATER],
      ],
      waitingFrames: 1,
    });
  });

  it("should draw no more layers when stopped while catching up", () => {
    const { catchUp, drawn, runFrame, waiting } = catchUpOverThree(() => true);
    catchUp.start(SETTLED);
    runFrame();
    catchUp.stop();
    runFrame();

    expect({ drawn, waitingFrames: waiting.size }).toStrictEqual({
      drawn: [[0, SETTLED]],
      waitingFrames: 0,
    });
  });
});
