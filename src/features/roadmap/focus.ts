import { Array, Equal, Match, Option } from "effect";
import type { BranchView } from "./branches.ts";
import {
  openedBranches,
  OUTLINE_BRANCHES,
  revealedBranches,
} from "./branches.ts";
import type {
  Bounds,
  Category,
  CategoryId,
  PlacedNode,
  Point,
  Track,
  TrackId,
} from "./graph.ts";
import {
  FOCUS_FRAME,
  NODE_SIZE,
  READABLE_PIXELS_PER_UNIT,
} from "./map.tuning.ts";
import { FOCUS_COPY } from "./roadmap-ui.content.ts";
import { isLaidOutFromNone } from "./shown-map.ts";
import type { Rect, Size, View } from "./viewport.ts";
import {
  centerOn,
  centreOf,
  clampScale,
  clientToViewBox,
  FIT_VIEW,
  fittingScale,
  frameView,
  pixelsPerUnit,
} from "./viewport.ts";

/** A part of the map the reader narrows the drawing to. */
type FocusScope =
  | { readonly kind: "category"; readonly category: CategoryId }
  /** A box and every box laid out below it. */
  | { readonly kind: "box"; readonly key: string };

/** The part of the map drawn: the whole map, or one scope of it. */
export type FocusTarget = { readonly kind: "whole" } | FocusScope;

export const WHOLE_TARGET: FocusTarget = { kind: "whole" };

/**
 * Whether the map is narrowed to a scope. A focused map keeps its own
 * branches, which start from the saved ones and are dropped on leaving it,
 * so the branches the reader opens inside it leave the saved ones alone, and
 * the view the map had before it was focused, which leaving it returns to.
 */
export type MapFocus =
  | { readonly kind: "whole" }
  | {
      readonly kind: "focused";
      readonly branches: BranchView;
      readonly returnView: View;
      readonly scope: FocusScope;
    };

export const WHOLE_MAP: MapFocus = { kind: "whole" };

/** The part of a box the focus reads. */
export type FocusBox = Pick<PlacedNode, "key" | "parentKeys" | "track"> & {
  readonly node: Pick<PlacedNode["node"], "title">;
};

/** What names the scopes of the map and finds the boxes in each. */
export interface FocusPlaces {
  readonly boxes: ReadonlyMap<string, FocusBox>;
  readonly categories: readonly Pick<Category, "id" | "label">[];
  readonly tracks: readonly Pick<Track, "category" | "id" | "label">[];
}

/** One step of the trail from the whole map to the scope drawn. */
interface FocusCrumb {
  readonly label: string;
  readonly target: FocusTarget;
}

/** What `read` takes from `focus` where it is focused, or `whole` where it is not. */
const whenFocused = <A>(
  focus: MapFocus,
  read: (focused: Extract<MapFocus, { kind: "focused" }>) => A,
  whole: A
): A => {
  if (focus.kind === "focused") {
    return read(focus);
  }
  return whole;
};

/** What the map draws under `focus`. */
export const targetOf = (focus: MapFocus): FocusTarget =>
  whenFocused<FocusTarget>(focus, ({ scope }) => scope, WHOLE_TARGET);

/** The branches the map shows under `focus`, where `saved` are the reader's own. */
export const branchesOf = (focus: MapFocus, saved: BranchView): BranchView =>
  whenFocused(focus, ({ branches }) => branches, saved);

const categoryOfTrack = (
  track: TrackId,
  places: FocusPlaces
): Option.Option<CategoryId> =>
  Option.map(
    Array.findFirst(places.tracks, (listed) => listed.id === track),
    (listed) => listed.category
  );

/**
 * Whether the drawing of `target` starts at `box`: each track's first box for
 * the whole map, those of the category's tracks for a category, and the box
 * itself for a box.
 */
export const startsTarget = (
  target: FocusTarget,
  places: FocusPlaces
): ((box: FocusBox) => boolean) =>
  Match.value(target).pipe(
    Match.discriminatorsExhaustive("kind")({
      box:
        ({ key }) =>
        (box: FocusBox) =>
          box.key === key,
      category:
        ({ category }) =>
        (box: FocusBox) =>
          isLaidOutFromNone(box) &&
          Option.contains(categoryOfTrack(box.track, places), category),
      whole: () => isLaidOutFromNone,
    })
  );

/**
 * The keys from the first box of `key`'s track down to `key`, following the
 * first box each box is laid out from. A key the map does not hold has none.
 */
const pathTo = (
  key: string,
  boxes: ReadonlyMap<string, FocusBox>
): readonly FocusBox[] =>
  Option.match(Option.fromNullishOr(boxes.get(key)), {
    onNone: () => [],
    onSome: (box) =>
      Option.match(Array.head(box.parentKeys), {
        onNone: () => [box],
        onSome: (parentKey) => [...pathTo(parentKey, boxes), box],
      }),
  });

const labelOf = (
  listed: readonly { readonly id: string; readonly label: string }[],
  id: string
): string =>
  Option.getOrElse(
    Option.map(
      Array.findFirst(listed, (each) => each.id === id),
      (each) => each.label
    ),
    () => ""
  );

const categoryCrumbOf = (
  category: CategoryId,
  places: FocusPlaces
): FocusCrumb => ({
  label: labelOf(places.categories, category),
  target: { category, kind: "category" },
});

const WHOLE_CRUMB: FocusCrumb = {
  label: FOCUS_COPY.whole,
  target: WHOLE_TARGET,
};

/**
 * The trail from the whole map to `target`: the whole map, the category, the
 * track, named for its first box, and each box below that down to the box
 * focused. A box the map does not hold leaves the whole map alone.
 */
const crumbsOf = (
  target: FocusTarget,
  places: FocusPlaces
): Array.NonEmptyReadonlyArray<FocusCrumb> =>
  Match.value(target).pipe(
    Match.discriminatorsExhaustive("kind")({
      box: ({ key }) =>
        Array.match(pathTo(key, places.boxes), {
          onEmpty: (): Array.NonEmptyReadonlyArray<FocusCrumb> => [WHOLE_CRUMB],
          onNonEmpty: ([
            first,
            ...below
          ]): Array.NonEmptyReadonlyArray<FocusCrumb> => [
            WHOLE_CRUMB,
            ...Option.toArray(
              Option.map(categoryOfTrack(first.track, places), (category) =>
                categoryCrumbOf(category, places)
              )
            ),
            {
              label: labelOf(places.tracks, first.track),
              target: { key: first.key, kind: "box" },
            },
            ...below.map((box): FocusCrumb => ({
              label: box.node.title,
              target: { key: box.key, kind: "box" },
            })),
          ],
        }),
      category: ({ category }): Array.NonEmptyReadonlyArray<FocusCrumb> => [
        WHOLE_CRUMB,
        categoryCrumbOf(category, places),
      ],
      whole: (): Array.NonEmptyReadonlyArray<FocusCrumb> => [WHOLE_CRUMB],
    })
  );

/**
 * The trail drawn over a focused map: the parts between the whole map and
 * the part drawn, each of which the reader can draw instead, and the part
 * drawn itself. The whole map is left out, because the trail always opens
 * with the button that returns to it.
 */
export interface FocusTrailParts {
  readonly above: readonly FocusCrumb[];
  readonly current: FocusCrumb;
}

/** The trail over the map narrowed to `target`. */
export const trailOf = (
  target: FocusTarget,
  places: FocusPlaces
): FocusTrailParts => {
  const crumbs = crumbsOf(target, places);
  return {
    above: Array.initNonEmpty(crumbs).slice(1),
    current: Array.lastNonEmpty(crumbs),
  };
};

const isSameTarget = (one: FocusTarget, other: FocusTarget): boolean =>
  Equal.equals(one, other);

/**
 * The narrowest target that draws both what `target` draws and the box
 * keyed `key`: `target` itself where the box sits inside it, else the scope
 * the two trails last share, which is the whole map where they share no
 * category.
 */
export const sharedTargetOf = (
  target: FocusTarget,
  key: string,
  places: FocusPlaces
): FocusTarget => {
  const towardsBox = crumbsOf({ key, kind: "box" }, places);
  const [, ...below] = crumbsOf(target, places);
  const shared = Array.takeWhile(below, (crumb) =>
    towardsBox.some((step) => isSameTarget(step.target, crumb.target))
  );
  return Array.lastNonEmpty([WHOLE_CRUMB, ...shared]).target;
};

/**
 * The map narrowed to `target`, with the boxes its drawing starts at open so
 * the scope shows what lies below them. The branches and the view to return
 * to are kept from `focus` where it is focused already, and taken from
 * `saved` and `view` where it is not. The whole map drops the focus.
 */
export const focusedOn = (
  focus: MapFocus,
  target: FocusTarget,
  saved: BranchView,
  view: View,
  places: FocusPlaces
): MapFocus => {
  if (target.kind === "whole") {
    return WHOLE_MAP;
  }
  const current = branchesOf(focus, saved);
  const branches = openedBranches(
    current,
    [...places.boxes.values()].filter(startsTarget(target, places))
  );
  if (branches === current && isSameTarget(targetOf(focus), target)) {
    return focus;
  }
  return {
    branches,
    kind: "focused",
    returnView: whenFocused(focus, ({ returnView }) => returnView, view),
    scope: target,
  };
};

/** The focus and the reader's saved branches, which together decide what the map draws. */
export interface MapShown {
  readonly focus: MapFocus;
  readonly saved: BranchView;
}

/**
 * `shown` with the branches it draws changed to `branches`: a focused map
 * keeps them for as long as it stays focused, and the whole map saves them.
 */
export const withShownBranches = (
  shown: MapShown,
  branches: BranchView
): MapShown => {
  if (branchesOf(shown.focus, shown.saved) === branches) {
    return shown;
  }
  if (shown.focus.kind === "focused") {
    return { focus: { ...shown.focus, branches }, saved: shown.saved };
  }
  return { focus: shown.focus, saved: branches };
};

/**
 * `shown` with every box above each of `keys` open both in the saved
 * branches and in the focus, so a box that must be seen shows now and after
 * the reader leaves the focus.
 */
export const revealedEverywhere = (
  shown: MapShown,
  keys: readonly string[],
  boxes: ReadonlyMap<string, FocusBox>
): MapShown => {
  const saved = revealedBranches(shown.saved, keys, boxes);
  return withShownBranches(
    { focus: shown.focus, saved },
    revealedBranches(branchesOf(shown.focus, saved), keys, boxes)
  );
};

/**
 * The branches 「すべて折り畳む」 leaves under `target`: the outline, with
 * the boxes the target's drawing starts at open so its first level shows.
 */
export const collapsedFor = (
  target: FocusTarget,
  places: FocusPlaces
): BranchView =>
  openedBranches(
    OUTLINE_BRANCHES,
    [...places.boxes.values()].filter(startsTarget(target, places))
  );

/**
 * Whether the reader can narrow the map to the box keyed `key`: a box with
 * boxes laid out below it, that the map is not narrowed to already.
 */
export const canFocusOn = (
  focus: MapFocus,
  key: string,
  places: FocusPlaces
): boolean =>
  [...places.boxes.values()].some((box) => box.parentKeys.includes(key)) &&
  !isSameTarget(targetOf(focus), { key, kind: "box" });

/**
 * `focus` widened, where the box keyed `key` sits outside it, to the
 * narrowest target that also holds that box, so moving to the box keeps it on
 * the map. Widening to the whole map drops the focus.
 */
export const widenedTowards = (
  focus: MapFocus,
  key: string,
  saved: BranchView,
  view: View,
  places: FocusPlaces
): MapFocus => {
  if (focus.kind === "whole") {
    return focus;
  }
  return focusedOn(
    focus,
    sharedTargetOf(focus.scope, key, places),
    saved,
    view,
    places
  );
};

/**
 * The bounds of the boxes centred on `centres`, with `FOCUS_FRAME.padding`
 * graph units round them, or `fallback` where there are none.
 */
export const boxBoundsOf = (
  centres: readonly Point[],
  fallback: Bounds
): Bounds =>
  Array.match(centres, {
    onEmpty: () => fallback,
    onNonEmpty: (found) => {
      const halfWidth = NODE_SIZE.width / 2 + FOCUS_FRAME.padding;
      const halfHeight = NODE_SIZE.height / 2 + FOCUS_FRAME.padding;
      const xs = found.map((point) => point.x);
      const ys = found.map((point) => point.y);
      const left = Math.min(...xs) - halfWidth;
      const top = Math.min(...ys) - halfHeight;
      return {
        height: Math.max(...ys) + halfHeight - top,
        width: Math.max(...xs) + halfWidth - left,
        x: left,
        y: top,
      };
    },
  });

/** Where on screen a part of the map is brought, and the room it is fitted into. */
export interface FocusFrame {
  readonly anchor: Point;
  readonly room: Size;
}

/**
 * Where on screen a focused part of the map is brought, and the room it is
 * fitted into: the map's box on screen, `rect`, less `topClearance` CSS
 * pixels at its top, where the trail sits, and a margin on every side.
 */
export const focusFrame = (rect: Rect, topClearance: number): FocusFrame => {
  const { screenMargin } = FOCUS_FRAME;
  const room = {
    height: Math.max(rect.height - topClearance - screenMargin, 1),
    width: Math.max(rect.width - screenMargin * 2, 1),
  };
  return {
    anchor: {
      x: rect.left + rect.width / 2,
      y: rect.top + topClearance + room.height / 2,
    },
    room,
  };
};

/**
 * How a focused part of the map is brought into view: `readable` fits it
 * where it fits at `leastReadableShare` of the scale a label is readable at,
 * and otherwise shows it at that share round the boxes its drawing starts
 * at; `whole` fits all of it however far that zooms out.
 */
export type ScopeFraming = "readable" | "whole";

/**
 * The view of a focused part of the map whose boxes span `scope`, in graph
 * units, and whose drawing starts at the boxes spanning `start`, brought into
 * `frame`'s room on `rect` as `framing` says. Fitting zooms in no further
 * than a label is readable at or the whole map fills the screen at.
 */
export const scopeViewOf = (
  scope: Bounds,
  start: Bounds,
  framing: ScopeFraming,
  frame: FocusFrame,
  viewBox: Bounds,
  rect: Rect
): View => {
  const anchor = clientToViewBox(frame.anchor, viewBox, rect);
  const ratio = pixelsPerUnit(viewBox, rect);
  const least =
    (READABLE_PIXELS_PER_UNIT / ratio) * FOCUS_FRAME.leastReadableShare;
  if (
    framing === "readable" &&
    fittingScale(scope, frame.room, ratio) < least
  ) {
    return centerOn(clampScale(least), centreOf(start), anchor);
  }
  return frameView(FIT_VIEW, scope, frame.anchor, frame.room, viewBox, rect);
};

/**
 * The view 「全体を表示」 and 「範囲全体を表示」 bring: the whole map's, or
 * `scopeView` where the map is focused, which fits the part drawn.
 */
export const fitViewOf = (focus: MapFocus, scopeView: () => View): View =>
  whenFocused(focus, scopeView, FIT_VIEW);

/**
 * The box keyboard focus returns to on leaving `scope` for the whole map:
 * the deepest box on the trail to `scope` that `isDrawn` says the whole map
 * draws, or else the first box the scope's drawing starts at that it draws.
 * None where the whole map draws none of them.
 */
export const returnFocusKeysOf = (
  scope: FocusScope,
  isDrawn: (key: string) => boolean,
  places: FocusPlaces
): readonly string[] =>
  [
    ...Match.value(scope).pipe(
      Match.discriminatorsExhaustive("kind")({
        box: ({ key }) => pathTo(key, places.boxes).toReversed(),
        category: () => [],
      })
    ),
    ...[...places.boxes.values()].filter(startsTarget(scope, places)),
  ]
    .flatMap(({ key }) => {
      if (!isDrawn(key)) {
        return [];
      }
      return [key];
    })
    .slice(0, 1);
