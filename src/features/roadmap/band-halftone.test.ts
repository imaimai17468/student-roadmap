import { describe, expect, it } from "vite-plus/test";
import type { Halftone } from "./band-halftone.ts";
import {
  BAND_HALFTONE_PATH,
  bandHalftonePath,
  circleRadius,
  circleRuns,
  fadeDepth,
  joinTouchingRuns,
} from "./band-halftone.ts";
import { BAND_HALFTONE } from "./band.tuning.ts";

/** A band one cell wide whose circles fade over 12px wherever they sit. */
const flat: Halftone = {
  cell: 12,
  depth: { min: 12, range: 0 },
  height: 82,
  minRadius: 0.4,
  pixel: 2,
  radiusScale: 1,
  solidHeight: 70,
  waves: [],
  width: 12,
};

/** The one circle `flat` draws with a radius scale of 1.1, a radius of 1.65 pixels. */
const smallCircle = "M4 72h4v2h-4zM2 74h8v2h-8zM2 76h8v2h-8zM4 78h4v2h-4z";

describe(fadeDepth, () => {
  it("should be the depth halfway through its range when no wave is summed", () => {
    expect(fadeDepth(40, { ...flat, depth: { min: 18, range: 28 } })).toBe(32);
  });

  it("should add each wave's weight times its sine at the position when waves are summed", () => {
    const halftone = {
      ...flat,
      depth: { min: 10, range: 20 },
      waves: [
        { phase: Math.PI / 2, wavelength: 4, weight: 0.5 },
        { phase: 0, wavelength: 1, weight: 0.25 },
      ],
    };

    expect(fadeDepth(Math.PI / 2, halftone)).toBeCloseTo(
      10 + (0.5 + 0.5 * Math.cos(Math.PI / 8) + 0.25) * 20
    );
  });
});

describe(circleRadius, () => {
  it("should be half a cell in pixels scaled, less the share faded at its centre, when the row is the first", () => {
    expect(circleRadius(70, 12, { ...flat, radiusScale: 1.5 })).toBe(
      4.5 * (1 - 6 / 12)
    );
  });

  it("should be nothing when the row's centre lies the fade depth below the solid part", () => {
    expect(circleRadius(82, 18, flat)).toBe(0);
  });
});

describe(circleRuns, () => {
  it("should fill every pixel of the cell when the radius reaches its corners", () => {
    expect(circleRuns(4, flat)).toStrictEqual(
      [0, 1, 2, 3, 4, 5].map((row) => ({ length: 6, row, start: 0 }))
    );
  });

  it("should cover only the pixels whose centres lie within the radius when the radius is small", () => {
    expect(circleRuns(1.6, flat)).toStrictEqual([
      { length: 2, row: 1, start: 2 },
      { length: 4, row: 2, start: 1 },
      { length: 4, row: 3, start: 1 },
      { length: 2, row: 4, start: 2 },
    ]);
  });

  it("should cover a pixel when its centre lies exactly on the circle", () => {
    expect(circleRuns(Math.sqrt(8.5), flat)).toStrictEqual([
      { length: 4, row: 0, start: 1 },
      { length: 6, row: 1, start: 0 },
      { length: 6, row: 2, start: 0 },
      { length: 6, row: 3, start: 0 },
      { length: 6, row: 4, start: 0 },
      { length: 4, row: 5, start: 1 },
    ]);
  });

  it("should cover nothing when the radius reaches no pixel's centre", () => {
    expect(circleRuns(0.5, flat)).toStrictEqual([]);
  });
});

describe(bandHalftonePath, () => {
  it("should draw the solid part and then the circle's pixel runs when the band is one cell", () => {
    expect(bandHalftonePath({ ...flat, radiusScale: 1.1 })).toBe(
      `M0 0H12V70H0z${smallCircle}`
    );
  });

  it("should draw a column for the cell the edge cuts when the width ends inside a cell", () => {
    expect(bandHalftonePath({ ...flat, radiusScale: 1.1, width: 13 })).toBe(
      "M0 0H13V70H0zM4 72h4v2h-4zM16 72h4v2h-4zM2 74h8v2h-8zM14 74h8v2h-8z" +
        "M2 76h8v2h-8zM14 76h8v2h-8zM4 78h4v2h-4zM16 78h4v2h-4z"
    );
  });

  it("should draw each row a cell below the last and none below the band when the band ends inside a row", () => {
    const twoRowsDeep = {
      ...flat,
      depth: { min: 120, range: 0 },
      height: 83,
      radiusScale: 0.5,
    };

    expect(bandHalftonePath(twoRowsDeep)).toBe(
      "M0 0H12V70H0zM4 74h4v2h-4zM4 76h4v2h-4zM4 86h4v2h-4zM4 88h4v2h-4z"
    );
  });

  it("should draw one run across neighbouring circles when their pixels touch", () => {
    const touching = { ...flat, radiusScale: 3, width: 24 };

    expect(bandHalftonePath(touching)).toBe(
      "M0 0H24V70H0zM0 70h24v2h-24zM0 72h24v2h-24zM0 74h24v2h-24z" +
        "M0 76h24v2h-24zM0 78h24v2h-24zM0 80h24v2h-24z"
    );
  });

  it("should leave out a circle when its radius is the smallest drawn", () => {
    expect(bandHalftonePath({ ...flat, minRadius: 1.5 })).toBe("M0 0H12V70H0z");
  });

  it("should leave out a circle when its radius is below the smallest drawn", () => {
    expect(bandHalftonePath({ ...flat, minRadius: 2 })).toBe("M0 0H12V70H0z");
  });

  it("should fade each column by the waves at its left edge when waves are summed", () => {
    const deeperSecondColumn = {
      ...flat,
      depth: { min: 6, range: 12 },
      radiusScale: 1.1,
      waves: [{ phase: 0, wavelength: 24 / Math.PI, weight: 0.5 }],
      width: 24,
    };

    expect(bandHalftonePath(deeperSecondColumn)).toBe(
      "M0 0H24V70H0zM4 72h4v2h-4zM14 72h8v2h-8zM2 74h8v2h-8zM14 74h8v2h-8z" +
        "M2 76h8v2h-8zM14 76h8v2h-8zM4 78h4v2h-4zM14 78h8v2h-8z"
    );
  });
});

describe(joinTouchingRuns, () => {
  it("should join a run onto the one before it when it starts where that one ends on the same row", () => {
    expect(
      joinTouchingRuns([
        { width: 4, x: 0, y: 2 },
        { width: 6, x: 4, y: 2 },
      ])
    ).toStrictEqual([{ width: 10, x: 0, y: 2 }]);
  });

  it("should keep runs apart when a gap lies between them on the same row", () => {
    expect(
      joinTouchingRuns([
        { width: 4, x: 0, y: 2 },
        { width: 6, x: 6, y: 2 },
      ])
    ).toStrictEqual([
      { width: 4, x: 0, y: 2 },
      { width: 6, x: 6, y: 2 },
    ]);
  });

  it("should keep runs apart when they lie on different rows", () => {
    expect(
      joinTouchingRuns([
        { width: 4, x: 0, y: 2 },
        { width: 6, x: 4, y: 4 },
      ])
    ).toStrictEqual([
      { width: 4, x: 0, y: 2 },
      { width: 6, x: 4, y: 4 },
    ]);
  });

  it("should order runs from the top and then from the left when they arrive out of order", () => {
    expect(
      joinTouchingRuns([
        { width: 2, x: 8, y: 4 },
        { width: 2, x: 0, y: 4 },
        { width: 2, x: 4, y: 0 },
      ])
    ).toStrictEqual([
      { width: 2, x: 4, y: 0 },
      { width: 2, x: 0, y: 4 },
      { width: 2, x: 8, y: 4 },
    ]);
  });
});

describe("the card's band", () => {
  it("should be the card's band drawn as wide as the widest card when the card draws it", () => {
    expect(BAND_HALFTONE_PATH).toBe(bandHalftonePath(BAND_HALFTONE));
  });
});
