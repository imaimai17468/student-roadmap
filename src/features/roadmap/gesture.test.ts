import { describe, expect, it } from "vite-plus/test";
import {
  followPointers,
  IDLE_GESTURE,
  isDragging,
  pointerMoveOf,
  pressPointer,
  releasePointer,
  trackPointer,
} from "./gesture.ts";
import type { Point } from "./graph.ts";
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
