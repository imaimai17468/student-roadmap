import { Array, Option } from "effect";
import type { Bounds, CategorySector, PlacedEdge, Point } from "./graph.ts";
import { cornersOf, crossesBox, isWithin, pointAt } from "./map-geometry.ts";
import { CATEGORY_LABEL, NODE_SIZE } from "./map.tuning.ts";
import type { BoxSize } from "./separation.ts";
import type { MeasuredScreen, View } from "./viewport.ts";
import { graphUnitsPerPixel } from "./viewport.ts";

/** Half the box a category's name takes at its largest, judged from its length. */
export const labelHalfSize = (label: string): BoxSize => ({
  height: CATEGORY_LABEL.fontSize / 2,
  width:
    (label.length *
      CATEGORY_LABEL.fontSize *
      (1 + CATEGORY_LABEL.letterSpacing)) /
    2,
});

/** The box a category's name keeps clear: its own box and `clearance` round it. */
const clearBoxOf = (label: string): BoxSize => {
  const half = labelHalfSize(label);
  return {
    height: 2 * (half.height + CATEGORY_LABEL.clearance),
    width: 2 * (half.width + CATEGORY_LABEL.clearance),
  };
};

/** A box on the map: its centre and its size. */
type PlacedBox = Point & BoxSize;

const boxesOverlap = (
  centre: Point,
  size: BoxSize,
  other: PlacedBox
): boolean =>
  Math.abs(centre.x - other.x) < (size.width + other.width) / 2 &&
  Math.abs(centre.y - other.y) < (size.height + other.height) / 2;

/**
 * The square round the hub's ring, centred on the hub, the point no distance
 * from itself, which the name keeps out of.
 */
const hubSquareOf = (sector: CategorySector): PlacedBox => ({
  ...pointAt(0, sector.from),
  height: 2 * sector.inner,
  width: 2 * sector.inner,
});

/** What a category's name keeps clear of on the map. */
interface LabelObstacles {
  readonly boxes: readonly Point[];
  readonly lines: readonly Pick<PlacedEdge, "from" | "to">[];
}

/**
 * The centres a name is tried at, nearest the hub first: `rings` rings every
 * `ringStep` out from the sector's inner arc, and on each ring the middle of
 * the sector, then `sides - 1` more spots taking turns to either side, each
 * `sideShare` of the sector's angle further round than the last on its side.
 */
const candidatesIn = (sector: CategorySector): readonly Point[] => {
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

/**
 * The spot nearest the hub, close to the middle of `sector`'s angle, where its
 * name and the clearance round it lie within the sector's angle and the outer
 * edge of its shortest track, and touch no box, no line, no name in `placed`,
 * and nothing in the square round the hub's ring.
 */
const insideLabelSpot = (
  sector: CategorySector,
  obstacles: LabelObstacles,
  placed: readonly PlacedBox[]
): Option.Option<Point> => {
  const size = clearBoxOf(sector.label);
  const shortest = Math.min(...sector.steps.map((step) => step.outer));
  const others: readonly PlacedBox[] = [
    hubSquareOf(sector),
    ...obstacles.boxes.map(({ x, y }) => ({ ...NODE_SIZE, x, y })),
    ...placed,
  ];
  return Array.findFirst(
    candidatesIn(sector),
    (centre) =>
      cornersOf(centre, size).every(
        (corner) =>
          isWithin(sector, corner) && Math.hypot(corner.x, corner.y) <= shortest
      ) &&
      !others.some((other) => boxesOverlap(centre, size, other)) &&
      !obstacles.lines.some((line) =>
        crossesBox(line.from, line.to, centre, size)
      )
  );
};

/** The clear boxes of the names placed so far, and their sectors. */
interface LabelsPlaced {
  readonly placed: readonly PlacedBox[];
  readonly sectors: readonly CategorySector[];
}

const NO_LABELS_PLACED: LabelsPlaced = { placed: [], sectors: [] };

/**
 * Moves each sector's name to its spot inside the sector, in order, each
 * keeping clear of the names placed before it. A sector with no clear spot
 * keeps its name where it was.
 */
export const placeCategoryLabels = (
  sectors: readonly CategorySector[],
  obstacles: LabelObstacles
): readonly CategorySector[] =>
  Array.reduce(
    sectors,
    NO_LABELS_PLACED,
    (done: LabelsPlaced, sector): LabelsPlaced => {
      const labelAt = Option.getOrElse(
        insideLabelSpot(sector, obstacles, done.placed),
        () => sector.labelAt
      );
      return {
        placed: [...done.placed, { ...labelAt, ...clearBoxOf(sector.label) }],
        sectors: [...done.sectors, { ...sector, labelAt }],
      };
    }
  ).sectors;

/**
 * The size, in graph units, a category's name is drawn at where one CSS pixel
 * spans `unitsPerPixel` graph units: `screenSize` pixels, but never more than
 * the `fontSize` the layout keeps room for.
 */
export const categoryLabelSizeAt = (unitsPerPixel: number): number =>
  Math.min(CATEGORY_LABEL.fontSize, CATEGORY_LABEL.screenSize * unitsPerPixel);

/**
 * The size, in graph units, the categories' names are drawn at on `screen`,
 * the map's box on screen, under `view`, or at their largest while that box is
 * not measured yet.
 */
export const categoryLabelSizeOn = (
  screen: MeasuredScreen,
  view: View,
  viewBox: Bounds
): number =>
  screen.pipe(
    Option.map((measured) =>
      categoryLabelSizeAt(graphUnitsPerPixel(view, viewBox, measured))
    ),
    Option.getOrElse(() => CATEGORY_LABEL.fontSize)
  );
