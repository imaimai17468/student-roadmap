import { Array, Number, Option } from "effect";

/** The width of each part of the breadcrumb drawn whole, in CSS pixels. */
interface BreadcrumbWidths {
  /** The steps between the whole map and the open box, from the top down. */
  readonly above: readonly number[];
  readonly current: number;
  /** The button standing in for the steps left out. */
  readonly more: number;
  readonly whole: number;
}

/**
 * How many steps, counted from the top of `widths.above`, the breadcrumb
 * leaves out to fit in `available`: none where all of them fit, and otherwise
 * the fewest that make room for the rest and for the button standing in for
 * them. The steps nearest the open box stay longest, and where the open box
 * alone is too wide every step is left out.
 */
export const foldedCountOf = (
  { above, current, more, whole }: BreadcrumbWidths,
  available: number
): number => {
  const ends = whole + current;
  if (ends + Number.sumAll(above) <= available) {
    return 0;
  }
  return Array.findFirstIndex(
    above,
    (_, index) =>
      ends + more + Number.sumAll(Array.drop(above, index + 1)) <= available
  ).pipe(
    Option.map((index) => index + 1),
    Option.getOrElse(() => above.length)
  );
};
