import { Option } from "effect";
import type { Bounds, Point } from "./graph.ts";
import {
  DETAIL_PANEL_WIDTH,
  DETAIL_SHEET_SHARE,
  KEY_ZOOM_STEP,
  MAX_SCALE,
  MIN_SCALE,
  PAN_STEP,
  READABLE_PIXELS_PER_UNIT,
  WHEEL_ZOOM_DISTANCE,
  WIDE_SCREEN,
} from "./map.tuning.ts";

/**
 * The pan and zoom applied inside the SVG's viewBox: a graph point `p` is
 * drawn at `p * scale + (x, y)` in viewBox units. The identity view shows the
 * whole graph, because the map's frame shows the graph's bounds.
 */
export interface View {
  readonly scale: number;
  readonly x: number;
  readonly y: number;
}

/** A change to the view, computed from the view on screen when it applies. */
export type ViewUpdate = (current: View) => View;

export interface Size {
  readonly height: number;
  readonly width: number;
}

export interface Rect extends Size {
  readonly left: number;
  readonly top: number;
}

export const FIT_VIEW: View = { scale: 1, x: 0, y: 0 };

/** `scale` held between the least and the most the map zooms to. */
export const clampScale = (scale: number): number =>
  Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));

/** Zooms by `factor` while keeping `anchor`, in viewBox units, in place. */
export const zoomAt = (view: View, factor: number, anchor: Point): View => {
  const scale = clampScale(view.scale * factor);
  const ratio = scale / view.scale;
  return {
    scale,
    x: anchor.x - (anchor.x - view.x) * ratio,
    y: anchor.y - (anchor.y - view.y) * ratio,
  };
};

export const panBy = (view: View, delta: Point): View => ({
  scale: view.scale,
  x: view.x + delta.x,
  y: view.y + delta.y,
});

/** The view at `scale` that draws the graph point `target` at `anchor`. */
export const centerOn = (
  scale: number,
  target: Point,
  anchor: Point
): View => ({
  scale,
  x: anchor.x - target.x * scale,
  y: anchor.y - target.y * scale,
});

/** The centre of `bounds`. */
export const centreOf = (bounds: Bounds): Point => ({
  x: bounds.x + bounds.width / 2,
  y: bounds.y + bounds.height / 2,
});

/** `bounds` grown `factor` times in width and height around its centre. */
export const grownAround = (bounds: Bounds, factor: number): Bounds => ({
  height: bounds.height * factor,
  width: bounds.width * factor,
  x: bounds.x - (bounds.width * (factor - 1)) / 2,
  y: bounds.y - (bounds.height * (factor - 1)) / 2,
});

/**
 * How many CSS pixels one viewBox unit takes when `viewBox` is fitted into
 * `rect` with `preserveAspectRatio="xMidYMid meet"`.
 */
export const pixelsPerUnit = (viewBox: Bounds, rect: Size): number =>
  Math.min(rect.width / viewBox.width, rect.height / viewBox.height);

/** Converts a client point to viewBox units for an SVG fitted with `meet`. */
export const clientToViewBox = (
  client: Point,
  viewBox: Bounds,
  rect: Rect
): Point => {
  const ratio = pixelsPerUnit(viewBox, rect);
  const offsetX = rect.left + (rect.width - viewBox.width * ratio) / 2;
  const offsetY = rect.top + (rect.height - viewBox.height * ratio) / 2;
  return {
    x: viewBox.x + (client.x - offsetX) / ratio,
    y: viewBox.y + (client.y - offsetY) / ratio,
  };
};

/**
 * The client point the graph point `point` is drawn at under `view`, for an
 * SVG whose viewBox is `viewBox` fitted into `rect` with `meet`.
 */
export const graphToClient = (
  view: View,
  point: Point,
  viewBox: Bounds,
  rect: Rect
): Point => {
  const corner = clientToViewBox({ x: 0, y: 0 }, viewBox, rect);
  const ratio = pixelsPerUnit(viewBox, rect);
  return {
    x: (point.x * view.scale + view.x - corner.x) * ratio,
    y: (point.y * view.scale + view.y - corner.y) * ratio,
  };
};

/** The graph point drawn at the viewBox point `point` under `view`. */
export const viewBoxToGraph = (view: View, point: Point): Point => ({
  x: (point.x - view.x) / view.scale,
  y: (point.y - view.y) / view.scale,
});

/** The map's box on screen, or none while it is not measured yet. */
export type MeasuredScreen = Option.Option<Size>;

export const UNMEASURED_SCREEN: MeasuredScreen = Option.none();

export const measuredScreenOf = (size: Size): MeasuredScreen =>
  Option.some(size);

/** A measure of what `view` draws on `screen`, the map's box on screen. */
type ScreenMeasure<A> = (view: View, viewBox: Bounds, screen: Size) => A;

/** How many graph units one CSS pixel spans under `view` on `screen`. */
export const graphUnitsPerPixel: ScreenMeasure<number> = (
  view,
  viewBox,
  screen
) => 1 / (pixelsPerUnit(viewBox, screen) * view.scale);

/**
 * The part of the graph `view` shows on `screen`, in graph units. It runs past
 * the viewBox on the sides `meet` leaves room on.
 */
export const visibleGraphArea: ScreenMeasure<Bounds> = (
  view,
  viewBox,
  screen
) => {
  const rect: Rect = { left: 0, top: 0, ...screen };
  const topLeft = viewBoxToGraph(
    view,
    clientToViewBox({ x: 0, y: 0 }, viewBox, rect)
  );
  const bottomRight = viewBoxToGraph(
    view,
    clientToViewBox({ x: screen.width, y: screen.height }, viewBox, rect)
  );
  return {
    height: bottomRight.y - topLeft.y,
    width: bottomRight.x - topLeft.x,
    x: topLeft.x,
    y: topLeft.y,
  };
};

/**
 * The view a screen opens with. Where the whole graph already fits at a
 * readable size it is shown whole; on a narrower screen the view zooms in on
 * `focus`, the hub, so the first items are legible and the rest is a pan away.
 */
export const initialView = (
  viewBox: Bounds,
  rect: Size,
  focus: Point
): View => {
  const ratio = pixelsPerUnit(viewBox, rect);
  if (ratio >= READABLE_PIXELS_PER_UNIT) {
    return FIT_VIEW;
  }
  return centerOn(
    clampScale(READABLE_PIXELS_PER_UNIT / ratio),
    focus,
    centreOf(viewBox)
  );
};

/** The view the map opens with and 「表示をリセット」 returns to, zoomed in on the hub where it zooms. */
export const openingView = (viewBox: Bounds, rect: Size): View =>
  initialView(viewBox, rect, { x: 0, y: 0 });

export type KeyCommand =
  | { readonly kind: "pan"; readonly delta: Point }
  | { readonly kind: "zoom"; readonly factor: number }
  | { readonly kind: "fit" }
  | { readonly kind: "none" };

const KEY_COMMANDS: ReadonlyMap<string, KeyCommand> = new Map<
  string,
  KeyCommand
>([
  ["ArrowUp", { delta: { x: 0, y: PAN_STEP }, kind: "pan" }],
  ["ArrowDown", { delta: { x: 0, y: -PAN_STEP }, kind: "pan" }],
  ["ArrowLeft", { delta: { x: PAN_STEP, y: 0 }, kind: "pan" }],
  ["ArrowRight", { delta: { x: -PAN_STEP, y: 0 }, kind: "pan" }],
  ["+", { factor: KEY_ZOOM_STEP, kind: "zoom" }],
  ["=", { factor: KEY_ZOOM_STEP, kind: "zoom" }],
  ["-", { factor: 1 / KEY_ZOOM_STEP, kind: "zoom" }],
  ["0", { kind: "fit" }],
]);

/**
 * The map command a key pressed on the map stands for. An arrow moves the
 * view the way the arrow points, so the graph slides the opposite way.
 */
export const keyCommand = (key: string): KeyCommand =>
  KEY_COMMANDS.get(key) ?? { kind: "none" };

/** The zoom factor a wheel event's `deltaY` stands for. */
export const wheelFactor = (deltaY: number): number =>
  Math.exp(-deltaY / WHEEL_ZOOM_DISTANCE);

export interface Pinch {
  readonly center: Point;
  readonly distance: number;
}

export const pinchOf = (first: Point, second: Point): Pinch => ({
  center: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
  distance: Math.hypot(second.x - first.x, second.y - first.y),
});

/**
 * Applies a two-finger gesture moving from `before` to `after`, both in
 * viewBox units: it zooms by the change in distance around the earlier
 * centre, then follows the centre's movement.
 */
export const applyPinch = (view: View, before: Pinch, after: Pinch): View => {
  const zoomed = zoomAt(
    view,
    after.distance / Math.max(before.distance, 1),
    before.center
  );
  return panBy(zoomed, {
    x: after.center.x - before.center.x,
    y: after.center.y - before.center.y,
  });
};

/**
 * Where on screen a selected item is brought to: the middle of the part of
 * the map the detail panel leaves uncovered. From `WIDE_SCREEN` up the panel
 * sits on the right; below it, it rises from the bottom.
 */
export const detailAnchor = (rect: Rect): Point => {
  if (rect.width >= WIDE_SCREEN) {
    return {
      x: rect.left + (rect.width - DETAIL_PANEL_WIDTH) / 2,
      y: rect.top + rect.height / 2,
    };
  }
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + (rect.height * (1 - DETAIL_SHEET_SHARE)) / 2,
  };
};

/**
 * Brings the graph point `target` to the client point `anchor`, zooming in
 * first where the view is too far out for its label to be read.
 */
export const focusView = (
  view: View,
  target: Point,
  anchor: Point,
  viewBox: Bounds,
  rect: Rect
): View => {
  const scale = clampScale(
    Math.max(
      view.scale,
      READABLE_PIXELS_PER_UNIT / pixelsPerUnit(viewBox, rect)
    )
  );
  return centerOn(scale, target, clientToViewBox(anchor, viewBox, rect));
};

/**
 * The scale that fits the graph box `box` into `room`, in CSS pixels, where a
 * graph unit takes `ratio` CSS pixels at scale 1.
 */
export const fittingScale = (box: Bounds, room: Size, ratio: number): number =>
  Math.min(
    room.width / (box.width * ratio),
    room.height / (box.height * ratio)
  );

/**
 * Brings the graph box `box` to the client point `anchor`, at the scale
 * `focusView` would pick, zoomed out where that leaves the box larger than
 * `room`, in CSS pixels.
 */
export const frameView = (
  view: View,
  box: Bounds,
  anchor: Point,
  room: Size,
  viewBox: Bounds,
  rect: Rect
): View => {
  const ratio = pixelsPerUnit(viewBox, rect);
  const readable = Math.max(view.scale, READABLE_PIXELS_PER_UNIT / ratio);
  const fitting = fittingScale(box, room, ratio);
  return centerOn(
    clampScale(Math.min(readable, fitting)),
    { x: box.x + box.width / 2, y: box.y + box.height / 2 },
    clientToViewBox(anchor, viewBox, rect)
  );
};

/** A key command that moves the view from where it is. */
export type MoveCommand = Extract<KeyCommand, { kind: "pan" | "zoom" }>;

/** The view after `command`, zooming around `center` in viewBox units. */
export const applyKeyCommand = (
  view: View,
  command: MoveCommand,
  center: Point
): View => {
  if (command.kind === "pan") {
    return panBy(view, command.delta);
  }
  return zoomAt(view, command.factor, center);
};
