import { Array, Option, Order } from "effect";
import type { Point } from "./graph.ts";
import type { BoxSize } from "./separation.ts";

/**
 * Boxes of one size, their centres sorted from left to right, so the ones
 * level with a spot across are found by reading only as far as the last.
 */
export interface BoxRow {
  readonly centres: readonly Point[];
  readonly size: BoxSize;
}

const BY_X = Order.mapInput(Order.Number, (centre: Point) => centre.x);

export const sortBoxRow = (
  centres: readonly Point[],
  size: BoxSize
): BoxRow => ({
  centres: Array.sort(centres, BY_X),
  size,
});

/**
 * The index of the first of `centres`, sorted from left to right, for which
 * `isPast` holds, or their count where it holds for none.
 */
const findFirstPast = (
  centres: readonly Point[],
  isPast: (centre: Point) => boolean
): number =>
  Option.getOrElse(Array.findFirstIndex(centres, isPast), () => centres.length);

/**
 * The centres of the boxes in `row` whose span across overlaps that of a box
 * of `size` centred on `centre`, a box whose edge only meets it left out.
 */
export const findBoxesAcross = (
  row: BoxRow,
  centre: Point,
  size: BoxSize
): readonly Point[] => {
  const reach = (size.width + row.size.width) / 2;
  return row.centres.slice(
    findFirstPast(row.centres, (box) => box.x > centre.x - reach),
    findFirstPast(row.centres, (box) => box.x >= centre.x + reach)
  );
};
