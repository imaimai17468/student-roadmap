import { Array } from "effect";
import { BAND_HALFTONE } from "./band.tuning.ts";

/** How a band fades out in circles; `BAND_HALFTONE` holds the card's. */
export interface Halftone {
  readonly cell: number;
  readonly depth: { readonly min: number; readonly range: number };
  readonly height: number;
  readonly minRadius: number;
  readonly pixel: number;
  readonly radiusScale: number;
  readonly solidHeight: number;
  readonly waves: readonly {
    readonly phase: number;
    readonly wavelength: number;
    readonly weight: number;
  }[];
  readonly width: number;
}

/** One horizontal run of pixels in a circle's row: where it starts in the cell and how many pixels it spans. */
export interface PixelRun {
  readonly start: number;
  readonly length: number;
}

/** The offsets of a cell's pixel columns or rows from the cell's centre. */
const offsetsFromCentre = (pixelsPerSide: number): readonly number[] =>
  Array.makeBy(pixelsPerSide, (index) => index - (pixelsPerSide - 1) / 2);

/**
 * How far down the circles take to vanish at horizontal position `x`: the
 * waves summed around 0.5, scaled into the depth range.
 */
export const fadeDepth = (x: number, halftone: Halftone): number => {
  const wave = halftone.waves.reduce(
    (sum, { phase, wavelength, weight }) =>
      sum + weight * Math.sin(x / wavelength + phase),
    0.5
  );
  return halftone.depth.min + wave * halftone.depth.range;
};

/**
 * The radius, in pixels, of the circle in the row of cells starting at
 * `rowTop`, where the circles fade over `depth`. It is largest in the first
 * row and falls to zero at `depth` below the solid part.
 */
export const circleRadius = (
  rowTop: number,
  depth: number,
  halftone: Halftone
): number => {
  const fadedShare =
    (rowTop + halftone.cell / 2 - halftone.solidHeight) / depth;
  const fullRadius =
    (halftone.cell / halftone.pixel / 2) * halftone.radiusScale;
  return fullRadius * (1 - fadedShare);
};

/**
 * The pixels a circle of `radius` covers in its cell, one run per pixel row
 * from the top, leaving out the rows it does not reach.
 */
export const circleRuns = (
  radius: number,
  halftone: Halftone
): readonly (PixelRun & { readonly row: number })[] => {
  const offsets = offsetsFromCentre(halftone.cell / halftone.pixel);
  return offsets.flatMap((dy, row) => {
    const isCovered = (dx: number) => dx * dx + dy * dy <= radius * radius;
    const covered = offsets.filter(isCovered);
    if (!Array.isReadonlyArrayNonEmpty(covered)) {
      return [];
    }
    return [
      { length: covered.length, row, start: offsets.findIndex(isCovered) },
    ];
  });
};

/** The tops of the rows of cells below the solid part that the band still shows. */
const rowTops = (halftone: Halftone): readonly number[] =>
  Array.makeBy(
    Math.ceil((halftone.height - halftone.solidHeight) / halftone.cell),
    (index) => halftone.solidHeight + index * halftone.cell
  );

/**
 * The band as one SVG path, drawn from the card's left edge: the solid part
 * and, below it, every circle whose radius is above the smallest drawn.
 */
export const bandHalftonePath = (halftone: Halftone): string => {
  const solid = `M0 0H${halftone.width}V${halftone.solidHeight}H0z`;
  const columns = Array.makeBy(
    Math.ceil(halftone.width / halftone.cell),
    (index) => index * halftone.cell
  );
  const circles = columns.flatMap((left) => {
    const depth = fadeDepth(left, halftone);
    return rowTops(halftone)
      .map((top) => ({ radius: circleRadius(top, depth, halftone), top }))
      .filter(({ radius }) => radius > halftone.minRadius)
      .flatMap(({ radius, top }) =>
        circleRuns(radius, halftone).map(
          ({ length, row, start }) =>
            `M${left + start * halftone.pixel} ${top + row * halftone.pixel}h${length * halftone.pixel}v${halftone.pixel}h-${length * halftone.pixel}z`
        )
      );
  });
  return [solid, ...circles].join("");
};

/** The lesson card's band as the card draws it. */
export const BAND_HALFTONE_PATH = bandHalftonePath(BAND_HALFTONE);
