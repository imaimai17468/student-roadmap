import { Array } from "effect";
import { describe, expect, it } from "vite-plus/test";
import {
  followPointers,
  IDLE_GESTURE,
  isDragging,
  isPressed,
  pointerMoveOf,
  pressPointer,
  releasePointer,
  trackPointer,
} from "./gesture.ts";
import type { Gesture } from "./gesture.ts";
import type { Point } from "./graph.ts";
import { MAX_SCALE } from "./map.tuning.ts";
import type { View } from "./viewport.ts";
import { FIT_VIEW } from "./viewport.ts";

const identity = (point: Point): Point => point;
const origin = { x: 0, y: 0 };
const double = (point: Point): Point => ({ x: point.x * 2, y: point.y * 2 });

describe(pressPointer, () => {
  it("should count travel from zero when the first pointer goes down after a drag", () => {
    const afterDrag = { pointers: new Map(), travel: 50 };

    expect(
      trackPointer(pressPointer(afterDrag, 1, { x: 10, y: 10 }), 1, {
        x: 13,
        y: 14,
      }).travel
    ).toBe(5);
  });

  it("should keep the travel when a second pointer joins", () => {
    const moved = trackPointer(pressPointer(IDLE_GESTURE, 1, origin), 1, {
      x: 3,
      y: 4,
    });

    expect(pressPointer(moved, 2, { x: 9, y: 9 }).travel).toBe(5);
  });
});

describe(trackPointer, () => {
  it("should change nothing when the pointer is not pressed", () => {
    expect(trackPointer(IDLE_GESTURE, 1, { x: 5, y: 5 })).toBe(IDLE_GESTURE);
  });
});

describe(isPressed, () => {
  it.each([
    ["no pointer is pressed when idle", IDLE_GESTURE, false],
    ["a pressed pointer counts", pressPointer(IDLE_GESTURE, 1, origin), true],
    [
      "a pointer released again leaves none pressed",
      releasePointer(pressPointer(IDLE_GESTURE, 1, origin), 1),
      false,
    ],
  ])("%s", (_label, gesture, pressed) => {
    expect(isPressed(gesture)).toBe(pressed);
  });
});

describe(isDragging, () => {
  it.each([
    ["a short wobble is a tap", 3, false],
    ["a move right at the limit is a tap", 6, false],
    ["a longer move is a drag", 7, true],
  ])("%s", (_label, distance, dragging) => {
    expect(
      isDragging(
        trackPointer(pressPointer(IDLE_GESTURE, 1, origin), 1, {
          x: distance,
          y: 0,
        })
      )
    ).toBe(dragging);
  });
});

describe(releasePointer, () => {
  it("should drop the pointer when it is released", () => {
    expect(
      releasePointer(pressPointer(IDLE_GESTURE, 1, origin), 1).pointers.size
    ).toBe(0);
  });

  it("should keep the travel for the click that follows when a drag ends", () => {
    const dragged = trackPointer(pressPointer(IDLE_GESTURE, 1, origin), 1, {
      x: 20,
      y: 0,
    });

    expect(isDragging(releasePointer(dragged, 1))).toBeTruthy();
  });
});

describe(followPointers, () => {
  it("should pan in viewBox units when one pointer moves", () => {
    const before = pressPointer(IDLE_GESTURE, 1, { x: 3, y: 5 });
    const after = trackPointer(before, 1, { x: 13, y: 9 });

    expect(followPointers(FIT_VIEW, before, after, double)).toStrictEqual({
      scale: 1,
      x: 20,
      y: 8,
    });
  });

  it("should pinch when two pointers move apart", () => {
    const before = pressPointer(pressPointer(IDLE_GESTURE, 1, origin), 2, {
      x: 10,
      y: 0,
    });
    const after = trackPointer(before, 2, { x: 20, y: 0 });

    expect(followPointers(FIT_VIEW, before, after, identity)).toStrictEqual({
      scale: 2,
      x: 0,
      y: 0,
    });
  });

  it("should leave the view alone when no pointer is pressed", () => {
    expect(followPointers(FIT_VIEW, IDLE_GESTURE, IDLE_GESTURE, identity)).toBe(
      FIT_VIEW
    );
  });
});

describe(pointerMoveOf, () => {
  it("should leave the view to anything else moving it when no pointer is pressed", () => {
    expect(pointerMoveOf(IDLE_GESTURE, IDLE_GESTURE, identity)).toStrictEqual({
      kind: "none",
    });
  });

  it("should follow the pointers when a pressed pointer moves", () => {
    const before = pressPointer(IDLE_GESTURE, 1, { x: 3, y: 5 });
    const after = trackPointer(before, 1, { x: 13, y: 9 });
    const move = pointerMoveOf(before, after, double);

    expect(move.kind === "move" && move.update(FIT_VIEW)).toStrictEqual({
      scale: 1,
      x: 20,
      y: 8,
    });
  });
});

/** One thing a finger does on the map, in the order the browser reports it. */
type Touch =
  | { readonly kind: "down"; readonly id: number; readonly at: Point }
  | { readonly kind: "move"; readonly id: number; readonly at: Point }
  | { readonly kind: "up"; readonly id: number };

/** The fingers on the map and the view they have moved it to. */
interface TouchState {
  readonly gesture: Gesture;
  readonly view: View;
}

/** What one touch does to the gesture and the view, as the map's pointer handlers do. */
const playTouch = ({ gesture, view }: TouchState, touch: Touch): TouchState => {
  if (touch.kind === "down") {
    return { gesture: pressPointer(gesture, touch.id, touch.at), view };
  }
  if (touch.kind === "up") {
    return { gesture: releasePointer(gesture, touch.id), view };
  }
  const after = trackPointer(gesture, touch.id, touch.at);
  const move = pointerMoveOf(gesture, after, identity);
  if (move.kind === "move") {
    return { gesture: after, view: move.update(view) };
  }
  return { gesture: after, view };
};

/** Plays `touches` in order from the fitted view. */
const play = (touches: readonly Touch[]): View =>
  Array.reduce(
    touches,
    { gesture: IDLE_GESTURE, view: FIT_VIEW } satisfies TouchState,
    playTouch
  ).view;

describe("a touch gesture on the map", () => {
  it("should zoom about the midpoint of the fingers when they pinch apart", () => {
    expect(
      play([
        { at: { x: 10, y: 0 }, id: 1, kind: "down" },
        { at: { x: 20, y: 0 }, id: 2, kind: "down" },
        { at: { x: 5, y: 0 }, id: 1, kind: "move" },
        { at: { x: 25, y: 0 }, id: 2, kind: "move" },
      ])
    ).toStrictEqual({ scale: 2, x: -15, y: 0 });
  });

  it("should stop at the largest zoom when the fingers spread far apart", () => {
    expect(
      play([
        { at: { x: 0, y: 0 }, id: 1, kind: "down" },
        { at: { x: 1, y: 0 }, id: 2, kind: "down" },
        { at: { x: 1000, y: 0 }, id: 2, kind: "move" },
      ]).scale
    ).toBe(MAX_SCALE);
  });

  it("should not move the view when a second finger lands during a drag", () => {
    const dragged: readonly Touch[] = [
      { at: { x: 0, y: 0 }, id: 1, kind: "down" },
      { at: { x: 30, y: 0 }, id: 1, kind: "move" },
    ];

    expect(
      play([...dragged, { at: { x: 100, y: 0 }, id: 2, kind: "down" }])
    ).toStrictEqual(play(dragged));
  });

  it("should pinch from where the fingers are when a second finger joins a drag", () => {
    expect(
      play([
        { at: { x: 0, y: 0 }, id: 1, kind: "down" },
        { at: { x: 30, y: 0 }, id: 1, kind: "move" },
        { at: { x: 40, y: 0 }, id: 2, kind: "down" },
        { at: { x: 50, y: 0 }, id: 2, kind: "move" },
      ])
    ).toStrictEqual({ scale: 2, x: 30, y: 0 });
  });

  it("should pan from where the finger is when one of two fingers lifts", () => {
    expect(
      play([
        { at: { x: 0, y: 0 }, id: 1, kind: "down" },
        { at: { x: 10, y: 0 }, id: 2, kind: "down" },
        { id: 1, kind: "up" },
        { at: { x: 15, y: 4 }, id: 2, kind: "move" },
      ])
    ).toStrictEqual({ scale: 1, x: 5, y: 4 });
  });
});
