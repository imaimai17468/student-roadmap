import { Array, Option } from "effect";
import type { Point } from "./graph.ts";
import type { BoxSize } from "./separation.ts";

/** How many columns a comb's items stand in, one either side of the trunk. */
export const COMB_COLUMNS = 2;

/**
 * One item hung on a comb: how far its own comb reaches past it, or none
 * where it has no comb and hangs beside the trunk.
 */
export interface CombItem {
  readonly ownReach: Option.Option<number>;
}

/** Where an item on a comb sits, and where its branch leaves the trunk, where it has one. */
export interface CombPlace {
  readonly at: Point;
  readonly bend: Option.Option<Point>;
}

export interface Comb {
  /** Where each item sits, in the order the items were given. */
  readonly places: readonly CombPlace[];
  /** How far past its centre, along the trunk, the comb and every comb on it reach. */
  readonly reach: number;
  /** Where the trunk ends: at its last branch, or at its last item on the trunk. */
  readonly trunkEnd: Point;
}

/**
 * How far along a comb's trunk the items set on it reach so far, and how
 * many items beside it have been hung so far.
 */
interface CombCursor {
  readonly distance: number;
  readonly hungSoFar: number;
  readonly trunk: number;
}

/** How far a box of size `box` reaches from its centre in the direction `unit`. */
const extentAlong = (unit: Point, box: BoxSize): number =>
  (Math.abs(unit.x) * box.width + Math.abs(unit.y) * box.height) / 2;

const along = (from: Point, unit: Point, distance: number): Point => ({
  x: from.x + unit.x * distance,
  y: from.y + unit.y * distance,
});

/**
 * The direction along the screen's axes a comb facing `facing` hangs in:
 * straight up or down wherever `facing` leans that way by at least
 * `upright`, the sine of its angle off the horizontal, and across
 * otherwise. Boxes are wide and short, so a comb that hangs up or down
 * stacks them most tightly.
 */
const snapped = (facing: number, upright: number): Point => {
  const rise = Math.sin(facing);
  if (Math.abs(rise) >= upright) {
    return { x: 0, y: Math.sign(rise) };
  }
  return { x: Math.sign(Math.cos(facing)), y: 0 };
};

/**
 * Hangs `items` on a comb whose trunk leaves the box at `centre` in the
 * direction along the screen's axes `snapped` picks for `facing`, in
 * radians. Leaves sit in two columns, left and right of the trunk, row by
 * row in the order given, each on a branch off the trunk at its row. Items
 * with a comb of their own sit on the trunk after the rows, each past the
 * comb of the one before, so their combs carry the trunk on. Boxes of size
 * `box`, gaps included, stay clear of each other, of the trunk and of
 * `centre`'s box.
 */
export const combOf = (
  centre: Point,
  facing: number,
  items: readonly CombItem[],
  box: BoxSize,
  upright: number
): Comb => {
  const trunk = snapped(facing, upright);
  const across = { x: -trunk.y, y: trunk.x };
  const rowGap = 2 * extentAlong(trunk, box);
  const rows = Math.ceil(
    items.filter((item) => Option.isNone(item.ownReach)).length / COMB_COLUMNS
  );
  const lateral = extentAlong(across, box);
  const [end, places] = Array.mapAccum(
    items,
    { distance: rows * rowGap, hungSoFar: 0, trunk: rows * rowGap },
    (cursor: CombCursor, item): readonly [CombCursor, CombPlace] =>
      Option.match(item.ownReach, {
        onNone: () => {
          const bend = along(
            centre,
            trunk,
            rowGap * (Math.floor(cursor.hungSoFar / COMB_COLUMNS) + 1)
          );
          // The first of each row hangs left of the trunk, the second right.
          const side = (cursor.hungSoFar % COMB_COLUMNS) * 2 - 1;
          return [
            { ...cursor, hungSoFar: cursor.hungSoFar + 1 },
            {
              at: along(bend, across, side * lateral),
              bend: Option.some(bend),
            },
          ];
        },
        onSome: (reach) => {
          const distance = cursor.distance + rowGap;
          return [
            { ...cursor, distance: distance + reach, trunk: distance },
            { at: along(centre, trunk, distance), bend: Option.none() },
          ];
        },
      })
  );
  return {
    places,
    reach: end.distance + rowGap / 2,
    trunkEnd: along(centre, trunk, end.trunk),
  };
};
