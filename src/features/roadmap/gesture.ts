import { Array, Iterable, Option } from "effect";
import type { Point } from "./graph.ts";
import { TAP_SLOP } from "./map.tuning.ts";
import type { View, ViewUpdate } from "./viewport.ts";
import { applyPinch, panBy, pinchOf } from "./viewport.ts";

/**
 * The pointers pressed on the map, in client pixels, and how far they have
 * travelled since the first went down, which decides whether releasing them
 * was a tap or the end of a drag.
 */
export interface Gesture {
  readonly pointers: ReadonlyMap<number, Point>;
  readonly travel: number;
}

export const IDLE_GESTURE: Gesture = { pointers: new Map(), travel: 0 };

const withPointer = (
  pointers: ReadonlyMap<number, Point>,
  pointerId: number,
  point: Point
): ReadonlyMap<number, Point> => new Map(pointers).set(pointerId, point);

/** A change to the gesture when pointer `pointerId` reports `point`. */
type PointerUpdate = (
  gesture: Gesture,
  pointerId: number,
  point: Point
) => Gesture;

export const pressPointer: PointerUpdate = (gesture, pointerId, point) => {
  const pointers = withPointer(gesture.pointers, pointerId, point);
  if (Iterable.isEmpty(gesture.pointers)) {
    return { pointers, travel: IDLE_GESTURE.travel };
  }
  return { pointers, travel: gesture.travel };
};

export const releasePointer = (
  gesture: Gesture,
  pointerId: number
): Gesture => {
  const pointers = new Map(gesture.pointers);
  pointers.delete(pointerId);
  return { pointers, travel: gesture.travel };
};

/** Whether any pointer is pressed on the map. */
export const isPressed = (gesture: Gesture): boolean =>
  !Iterable.isEmpty(gesture.pointers);

/** Whether the pointers moved far enough that a release is not a tap. */
export const isDragging = (gesture: Gesture): boolean =>
  gesture.travel > TAP_SLOP;

/**
 * Records that a pressed pointer moved to `point`. A pointer that is not
 * pressed, such as a mouse moving with no button down, changes nothing.
 */
export const trackPointer: PointerUpdate = (gesture, pointerId, point) =>
  Option.match(Option.fromNullishOr(gesture.pointers.get(pointerId)), {
    onNone: () => gesture,
    onSome: (previous) => ({
      pointers: withPointer(gesture.pointers, pointerId, point),
      travel:
        gesture.travel + Math.hypot(point.x - previous.x, point.y - previous.y),
    }),
  });

/**
 * The view after the pointers moved from `before` to `after`. One pointer
 * pans the view, and two or more pinch it around the first two pressed.
 * `toViewBox` converts a client point into the SVG's viewBox units.
 */
export const followPointers = (
  view: View,
  before: Gesture,
  after: Gesture,
  toViewBox: (client: Point) => Point
): View => {
  const from = [...before.pointers.values()].map(toViewBox);
  const to = [...after.pointers.values()].map(toViewBox);
  const pinch = Option.all([
    Array.get(from, 0),
    Array.get(from, 1),
    Array.get(to, 0),
    Array.get(to, 1),
  ]);
  return Option.match(pinch, {
    onNone: () =>
      Option.match(Option.all([Array.get(from, 0), Array.get(to, 0)]), {
        onNone: () => view,
        onSome: ([start, end]) =>
          panBy(view, { x: end.x - start.x, y: end.y - start.y }),
      }),
    onSome: ([firstBefore, secondBefore, firstAfter, secondAfter]) =>
      applyPinch(
        view,
        pinchOf(firstBefore, secondBefore),
        pinchOf(firstAfter, secondAfter)
      ),
  });
};

/**
 * What a pointer moving does to the view: nothing while no pointer is
 * pressed, such as a mouse moving with no button down, and otherwise the
 * change `followPointers` makes.
 */
export type PointerMove =
  | { readonly kind: "none" }
  | { readonly kind: "move"; readonly update: ViewUpdate };

export const pointerMoveOf = (
  before: Gesture,
  after: Gesture,
  toViewBox: (client: Point) => Point
): PointerMove => {
  if (Iterable.isEmpty(after.pointers)) {
    return { kind: "none" };
  }
  return {
    kind: "move",
    update: (view) => followPointers(view, before, after, toViewBox),
  };
};
