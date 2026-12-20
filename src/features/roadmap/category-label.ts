import { Array, Option, Order } from "effect";
import { findBoxesAcross, sortBoxRow } from "./box-row.ts";
import type { Bounds, CategorySector, PlacedEdge, Point } from "./graph.ts";
import {
  cornersOf,
  isWithin,
  filterLinesCrossing,
  pointAt,
} from "./map-geometry.ts";
import { CATEGORY_LABEL, NODE_SIZE } from "./map.tuning.ts";
import type { BoxSize } from "./separation.ts";
import type { MeasuredScreen, View } from "./viewport.ts";
import { graphUnitsPerPixel } from "./viewport.ts";

/** How wide a category's name is for each graph unit of its size. */
const measureWidthPerSize = (label: string): number =>
  label.length * (1 + CATEGORY_LABEL.letterSpacing);

/** Half the box a category's name takes when drawn `size` graph units tall, judged from its length. */
export const labelHalfSize = (label: string, size: number): BoxSize => ({
  height: size / 2,
  width: (measureWidthPerSize(label) * size) / 2,
});

/** The box a category's name of `size` keeps clear: its own box and `clearance` round it. */
const clearBoxOf = (label: string, size: number): BoxSize => {
  const half = labelHalfSize(label, size);
  return {
    height: 2 * (half.height + CATEGORY_LABEL.clearance),
    width: 2 * (half.width + CATEGORY_LABEL.clearance),
  };
};

/** A box on the map: its centre and its size. */
type PlacedBox = Point & BoxSize;

/**
 * The largest size a name centred on `centre` can take before its clear box
 * overlaps a box of `size` centred on `other`: the size at which it reaches
 * the box across, or the one at which it reaches it up or down, whichever is
 * larger, since a box past either edge is clear. It is below zero where the
 * clearance alone overlaps.
 */
const measureRoomBeside = (
  label: string,
  centre: Point,
  other: Point,
  size: BoxSize
): number =>
  Math.max(
    (2 *
      (Math.abs(centre.x - other.x) -
        size.width / 2 -
        CATEGORY_LABEL.clearance)) /
      measureWidthPerSize(label),
    2 *
      (Math.abs(centre.y - other.y) -
        size.height / 2 -
        CATEGORY_LABEL.clearance)
  );

/**
 * The square round the hub's ring, centred where the sector's two straight
 * edges meet, which the name keeps out of.
 */
const hubSquareOf = (sector: SectorToLabel): PlacedBox => ({
  ...pointAt(0, sector.from),
  height: 2 * sector.inner,
  width: 2 * sector.inner,
});

/** What a category's name keeps clear of on the map. */
interface LabelObstacles {
  readonly boxes: readonly Point[];
  readonly lines: readonly Pick<PlacedEdge, "from" | "to">[];
}

/** A sector whose name is not placed yet. */
export type SectorToLabel = Omit<CategorySector, "labelAt">;

/**
 * The centres a name is tried at, nearest the hub first: `rings` rings every
 * `ringStep` out from the sector's inner arc, and on each ring the middle of
 * the sector, then `sides - 1` more spots taking turns to either side, each
 * `sideShare` of the sector's angle further round than the last on its side.
 */
const candidatesIn = (sector: SectorToLabel): readonly Point[] => {
  const middle = (sector.from + sector.to) / 2;
  const sideStep = (sector.to - sector.from) * CATEGORY_LABEL.sideShare;
  return Array.makeBy(
    CATEGORY_LABEL.rings,
    (ring) => sector.inner + ring * CATEGORY_LABEL.ringStep
  ).flatMap((radius) =>
    Array.makeBy(
      CATEGORY_LABEL.sides,
      (turn) => (-1) ** turn * Math.ceil(turn / 2)
    ).map((side) => pointAt(radius, middle + side * sideStep))
  );
};

/** A spot for a name, and the largest size it can be drawn at there. */
interface LabelSpot {
  readonly at: Point;
  readonly room: number;
}

/**
 * The largest size from `clear` up to `blocked`, which is not clear, at
 * which `isClear` holds, after halving the range between them `times` times.
 */
const halveToClear = (
  clear: number,
  blocked: number,
  times: number,
  isClear: (size: number) => boolean
): number => {
  if (times < 1) {
    return clear;
  }
  const half = (clear + blocked) / 2;
  if (isClear(half)) {
    return halveToClear(half, blocked, times - 1, isClear);
  }
  return halveToClear(clear, half, times - 1, isClear);
};

/**
 * The largest size from `least`, which is clear, up to `most` at which
 * `isClear` holds: `most` itself where it is clear, and else found by halving
 * the range between them `sizeHalvings` times.
 */
const findLargestClear = (
  least: number,
  most: number,
  isClear: (size: number) => boolean
): number => {
  if (isClear(most)) {
    return most;
  }
  return halveToClear(least, most, CATEGORY_LABEL.sizeHalvings, isClear);
};

/** The least and the most size, in graph units, a name may be drawn at. */
interface SizeRange {
  readonly largest: number;
  readonly smallest: number;
}

/** Spots ordered by their room. */
const BY_ROOM = Order.mapInput(Order.Number, (spot: LabelSpot) => spot.room);

/**
 * The spot inside `sector` with the most room for its name: the largest size,
 * from `smallest` up to `largest`, at which the name and the clearance round
 * it lie within the sector's angle, each corner inside the outer edge of the
 * track whose angle holds it, and touch no box, no line, no edge between two
 * tracks that reach out differently and nothing in the square round the
 * hub's ring.
 * Of spots with the same room, the one tried first wins. None is found where
 * no spot holds the name even at `smallest`.
 */
const findRoomiestSpot = (
  sector: SectorToLabel,
  obstacles: LabelObstacles,
  sizes: SizeRange
): Option.Option<LabelSpot> => {
  const hubSquare = hubSquareOf(sector);
  const row = sortBoxRow(obstacles.boxes, NODE_SIZE);
  const clearBoxAt = (size: number) => clearBoxOf(sector.label, size);
  // A sector wider than half a turn is not convex, so a name with every
  // corner inside it can still reach across the gap beyond its two straight
  // edges. Reaching across crosses both edges, so the edge at `from` among
  // the lines keeps the name out of the gap. Where one track reaches out
  // further than the next, a name with every corner inside the two can still
  // cover the corner of the shorter one, so the edge joining their outer
  // edges is among the lines too.
  const lines = [
    ...obstacles.lines,
    {
      from: pointAt(sector.inner, sector.from),
      to: pointAt(sector.outer, sector.from),
    },
    ...Array.zipWith(
      sector.steps,
      Array.drop(sector.steps, 1),
      (left, right) => ({
        from: pointAt(left.outer, left.to),
        to: pointAt(right.outer, right.from),
      })
    ),
  ];
  const liesInSector = (centre: Point, size: number): boolean =>
    cornersOf(centre, clearBoxAt(size)).every((corner) =>
      sector.steps.some(
        (step) =>
          isWithin(step, corner) && Math.hypot(corner.x, corner.y) <= step.outer
      )
    );
  return Array.reduce(
    candidatesIn(sector),
    Option.none<LabelSpot>(),
    (best, at) => {
      const least = Option.match(best, {
        onNone: () => sizes.smallest,
        onSome: (spot) => spot.room,
      });
      if (!liesInSector(at, least)) {
        return best;
      }
      // The boxes not across from the name at its largest leave it room to
      // grow to its largest.
      const most = Math.min(
        sizes.largest,
        measureRoomBeside(sector.label, at, hubSquare, hubSquare),
        ...findBoxesAcross(row, at, clearBoxAt(sizes.largest)).map((box) =>
          measureRoomBeside(sector.label, at, box, NODE_SIZE)
        )
      );
      if (most < least) {
        return best;
      }
      // A line clear of the name at `most` is clear of it at every smaller size.
      const nearLines = filterLinesCrossing(lines, at, clearBoxAt(most));
      const isClearOfLines = (size: number) =>
        Array.isReadonlyArrayEmpty(
          filterLinesCrossing(nearLines, at, clearBoxAt(size))
        );
      if (!isClearOfLines(least)) {
        return best;
      }
      const room = findLargestClear(
        least,
        most,
        (size) => liesInSector(at, size) && isClearOfLines(size)
      );
      const spot: LabelSpot = { at, room };
      return Option.some(
        Option.match(best, {
          onNone: () => spot,
          onSome: (kept) => Order.max(BY_ROOM)(kept, spot),
        })
      );
    }
  );
};

/**
 * Where a name of `size` sits outside `sector`: `offset` beyond its outer
 * edge on its middle angle, clear of the edge by the reach of the name and
 * the clearance round it back towards the hub.
 */
const placeOutside = (sector: SectorToLabel, size: number): Point => {
  const middle = (sector.from + sector.to) / 2;
  const clear = clearBoxOf(sector.label, size);
  const reach =
    (clear.width / 2) * Math.abs(Math.cos(middle)) +
    (clear.height / 2) * Math.abs(Math.sin(middle));
  return pointAt(sector.outer + CATEGORY_LABEL.offset + reach, middle);
};

/** The categories' names placed on the map, and the size they share in graph units. */
export interface PlacedLabels {
  readonly sectors: readonly CategorySector[];
  readonly size: number;
}

/**
 * Sets each sector's name at the spot inside it with the most room, and
 * draws every name at one size: the least room any of those spots has, so
 * the names read as one level and each fits where it is. No name is drawn
 * smaller than `readableLeast` graph units, the size the whole map's view
 * needs for it to stay readable, nor than `smallest`, so a sector with no
 * spot holding the larger of the two has its name set outside it.
 */
export const placeCategoryLabels = (
  sectors: readonly SectorToLabel[],
  obstacles: LabelObstacles,
  readableLeast: number
): PlacedLabels => {
  const sizes: SizeRange = {
    largest: Math.max(CATEGORY_LABEL.largest, readableLeast),
    smallest: Math.max(CATEGORY_LABEL.smallest, readableLeast),
  };
  const spots = sectors.map((sector) =>
    findRoomiestSpot(sector, obstacles, sizes)
  );
  const size = Math.min(
    sizes.largest,
    ...Array.getSomes(spots).map((spot) => spot.room)
  );
  return {
    sectors: Array.zipWith(sectors, spots, (sector, spot) => ({
      ...sector,
      labelAt: Option.match(spot, {
        onNone: () => placeOutside(sector, size),
        onSome: ({ at }) => at,
      }),
    })),
    size,
  };
};

/**
 * The size, in graph units, the categories' names are drawn at where one CSS
 * pixel spans `unitsPerPixel` graph units: `screenSize` pixels, but never
 * more than `largest`, the size the layout keeps room for.
 */
export const categoryLabelSizeAt = (
  unitsPerPixel: number,
  largest: number
): number => Math.min(largest, CATEGORY_LABEL.screenSize * unitsPerPixel);

/**
 * The size, in graph units, the categories' names are drawn at on `screen`,
 * the map's box on screen, under `view`, or at `largest` while that box is
 * not measured yet.
 */
export const categoryLabelSizeOn = (
  screen: MeasuredScreen,
  view: View,
  viewBox: Bounds,
  largest: number
): number =>
  screen.pipe(
    Option.map((measured) =>
      categoryLabelSizeAt(graphUnitsPerPixel(view, viewBox, measured), largest)
    ),
    Option.getOrElse(() => largest)
  );
