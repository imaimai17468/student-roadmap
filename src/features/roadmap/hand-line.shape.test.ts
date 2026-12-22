import { Array } from "effect";
import { describe, expect, it } from "vite-plus/test";
import { EDGE_WAVE } from "./edge.tuning.ts";
import type { LinePoint, LineRoughness } from "./hand-line.shape.ts";
import {
  drawHandLine,
  drawPolyline,
  sampleHandLine,
  sampleRoughLine,
} from "./hand-line.shape.ts";

const FROM = { x: 10, y: 20 };
const LONG_TO = { x: 610, y: 20 };
const KEYS = ["a->b", "b->c", "c->d", "d->e"];

/** The sideways offset of each point off the line from `from` to `to`, signed. */
const measureSidewaysOffsets = (
  points: readonly LinePoint[],
  from: LinePoint,
  to: LinePoint
): readonly number[] => {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  return points.map(
    (point) =>
      Math.round(
        (((point.x - from.x) * -(to.y - from.y) +
          (point.y - from.y) * (to.x - from.x)) /
          length) *
          1000
      ) /
        1000 +
      0
  );
};

const largestOffset = (offsets: readonly number[]): number =>
  Math.max(...offsets.map(Math.abs));

describe(sampleHandLine, () => {
  it("should start exactly on `from` and end exactly on `to` when the line has a length", () => {
    const points = sampleHandLine(FROM, LONG_TO, "a->b", EDGE_WAVE);

    expect([points.at(0), points.at(-1)]).toStrictEqual([FROM, LONG_TO]);
  });

  it("should space the points evenly along the line when the line has a length", () => {
    const points = sampleHandLine(FROM, LONG_TO, "a->b", EDGE_WAVE);
    const step = (LONG_TO.x - FROM.x) / EDGE_WAVE.segments;

    expect(
      points.map((point) => Math.round(point.x * 1000) / 1000)
    ).toStrictEqual(
      Array.makeBy(EDGE_WAVE.segments + 1, (index) => FROM.x + step * index)
    );
  });

  it("should bend by up to the largest offset and never past it when the lines are long", () => {
    const largest = KEYS.map((key) =>
      largestOffset(
        measureSidewaysOffsets(
          sampleHandLine(FROM, LONG_TO, key, EDGE_WAVE),
          FROM,
          LONG_TO
        )
      )
    );

    expect([
      Math.max(...largest) > EDGE_WAVE.maxOffset / 2,
      Math.max(...largest) <= EDGE_WAVE.maxOffset,
    ]).toStrictEqual([true, true]);
  });

  it("should cap the bend at its share of the length when the lines are short", () => {
    const shortLength = EDGE_WAVE.maxOffset / EDGE_WAVE.lengthShare / 4;
    const shortTo = { x: FROM.x + shortLength, y: FROM.y };
    const cap = shortLength * EDGE_WAVE.lengthShare;
    const largest = KEYS.map((key) =>
      largestOffset(
        measureSidewaysOffsets(
          sampleHandLine(FROM, shortTo, key, EDGE_WAVE),
          FROM,
          shortTo
        )
      )
    );

    expect([
      Math.max(...largest) > cap / 2,
      Math.max(...largest) <= cap,
    ]).toStrictEqual([true, true]);
  });

  it("should bend the same way across the line when the line runs another way", () => {
    const turned = { x: FROM.x, y: FROM.y + 600 };

    expect(
      measureSidewaysOffsets(
        sampleHandLine(FROM, turned, "a->b", EDGE_WAVE),
        FROM,
        turned
      )
    ).toStrictEqual(
      measureSidewaysOffsets(
        sampleHandLine(FROM, LONG_TO, "a->b", EDGE_WAVE),
        FROM,
        LONG_TO
      )
    );
  });

  it("should bend a different way when the key is another one", () => {
    expect(
      measureSidewaysOffsets(
        sampleHandLine(FROM, LONG_TO, "b->c", EDGE_WAVE),
        FROM,
        LONG_TO
      )
    ).not.toStrictEqual(
      measureSidewaysOffsets(
        sampleHandLine(FROM, LONG_TO, "a->b", EDGE_WAVE),
        FROM,
        LONG_TO
      )
    );
  });

  it("should keep every point on `from` when the line has no length", () => {
    expect(
      sampleHandLine(FROM, FROM, "a->a", EDGE_WAVE).every(
        (point) => point.x === FROM.x && point.y === FROM.y
      )
    ).toBeTruthy();
  });
});

const ROUGH = {
  amplitude: 1,
  step: 3,
  waves: [
    { wavelength: 13, weight: 0.6 },
    { wavelength: 7, weight: 0.4 },
  ],
} satisfies LineRoughness;

/** How far each point of the rough line lies sideways off the bent line it roughens, signed. */
const measureRoughShifts = (
  to: LinePoint,
  key: string,
  rough: LineRoughness
): readonly number[] => {
  const points = sampleRoughLine(FROM, to, key, EDGE_WAVE, rough);
  const bent = sampleHandLine(FROM, to, key, {
    ...EDGE_WAVE,
    segments: points.length - 1,
  });
  return measureSidewaysOffsets(points, FROM, to).map(
    (offset, index) =>
      offset - (measureSidewaysOffsets(bent, FROM, to)[index] ?? Number.NaN)
  );
};

describe(sampleRoughLine, () => {
  it("should give the same points every time when the line and key are the same", () => {
    expect(
      sampleRoughLine(FROM, LONG_TO, "a->b", EDGE_WAVE, ROUGH)
    ).toStrictEqual(
      sampleRoughLine({ ...FROM }, { ...LONG_TO }, "a->b", EDGE_WAVE, ROUGH)
    );
  });

  it("should roughen a different way when the key is another one", () => {
    expect(measureRoughShifts(LONG_TO, "b->c", ROUGH)).not.toStrictEqual(
      measureRoughShifts(LONG_TO, "a->b", ROUGH)
    );
  });

  it("should start exactly on `from` and end exactly on `to` when the line has a length", () => {
    const points = sampleRoughLine(FROM, LONG_TO, "a->b", EDGE_WAVE, ROUGH);

    expect([points.at(0), points.at(-1)]).toStrictEqual([FROM, LONG_TO]);
  });

  it("should draw a long line through points a step apart when the line is longer than the bend's steps", () => {
    expect(
      sampleRoughLine(FROM, LONG_TO, "a->b", EDGE_WAVE, ROUGH)
    ).toHaveLength((LONG_TO.x - FROM.x) / ROUGH.step + 1);
  });

  it("should keep the bend's steps when the line is too short for steps of its own", () => {
    const shortTo = { x: FROM.x + ROUGH.step * 2, y: FROM.y };

    expect(
      sampleRoughLine(FROM, shortTo, "a->b", EDGE_WAVE, ROUGH)
    ).toHaveLength(EDGE_WAVE.segments + 1);
  });

  it("should shift the bent line sideways by up to the amplitude and never past it when the lines are long", () => {
    const largest = KEYS.map((key) =>
      largestOffset(measureRoughShifts(LONG_TO, key, ROUGH))
    );

    expect([
      Math.max(...largest) > ROUGH.amplitude * 0.7,
      Math.max(...largest) <= ROUGH.amplitude,
    ]).toStrictEqual([true, true]);
  });

  it("should sum the waves by their weights when the waves are given", () => {
    const one = { ...ROUGH, waves: [{ wavelength: 13, weight: 1 }] };
    const half = { ...ROUGH, waves: [{ wavelength: 13, weight: 0.5 }] };
    const whole = measureRoughShifts(LONG_TO, "a->b", one);
    const halved = measureRoughShifts(LONG_TO, "a->b", half);

    expect([
      largestOffset(whole) > 0.9,
      halved.every(
        (shift, index) =>
          Math.abs(shift - (whole[index] ?? Number.NaN) / 2) < 0.002
      ),
    ]).toStrictEqual([true, true]);
  });

  it("should repeat the shift once per wavelength when the line runs on", () => {
    const one = { ...ROUGH, step: 1, waves: [{ wavelength: 20, weight: 1 }] };
    const shifts = measureRoughShifts(LONG_TO, "a->b", one);

    expect(
      Math.abs((shifts[100] ?? Number.NaN) - (shifts[120] ?? Number.NaN))
    ).toBeLessThan(0.01);
  });

  it("should fade the shift in over the first step and out over the last when the line has a length", () => {
    const flat = { ...ROUGH, step: 4, waves: [{ wavelength: 1e9, weight: 1 }] };
    // 12 steps 2 units apart, the bend's least, so a rough step spans two.
    const shortTo = { x: FROM.x + 24, y: FROM.y };
    const shifts = measureRoughShifts(shortTo, "a->b", flat);
    const full = shifts[6] ?? Number.NaN;

    expect(
      shifts.map((shift) => Math.round((shift / full) * 100) / 100 + 0)
    ).toStrictEqual([0, 0.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.5, 0]);
  });

  it("should keep every point on `from` when the line has no length", () => {
    expect(
      sampleRoughLine(FROM, FROM, "a->a", EDGE_WAVE, ROUGH).every(
        (point) => point.x === FROM.x && point.y === FROM.y
      )
    ).toBeTruthy();
  });
});

/** The sum of every other number in `numbers`, from the one at `first`. */
const sumEveryOther = (numbers: readonly number[], first: number): number =>
  numbers
    .filter((_, index) => index % 2 === first)
    .reduce((sum, value) => sum + value, 0);

/** Where a path `drawPolyline` drew ends, adding up its relative steps. */
const endOfPolyline = (path: string): LinePoint => {
  const [move = "", steps = ""] = path.slice(1).split("l");
  const [x = Number.NaN, y = Number.NaN] = move.split(" ").map(Number);
  const numbers = steps.split(" ").map(Number);
  return {
    x: x + sumEveryOther(numbers, 0),
    y: y + sumEveryOther(numbers, 1),
  };
};

describe(drawPolyline, () => {
  it("should move to the first point and step to each point after it when given points", () => {
    const points = [
      { x: 10, y: -2.5 },
      { x: 12.5, y: 0 },
      { x: 11, y: 4 },
    ] satisfies Array.NonEmptyReadonlyArray<LinePoint>;

    expect(drawPolyline(points)).toBe("M10 -2.5l2.5 2.5 -1.5 4");
  });

  it("should drop the leading zero of a length under one when the step is short", () => {
    expect(
      drawPolyline([
        { x: 0, y: 0 },
        { x: 0.3, y: -0.4 },
      ])
    ).toBe("M0 0l.3 -.4");
  });

  it("should end on the last point, rounded to a tenth, when every step is rounded", () => {
    const points = Array.makeBy(200, (index) => ({
      x: index * 1.04,
      y: index * -0.96,
    }));
    const drawn = endOfPolyline(drawPolyline(points));

    expect([
      Math.round(drawn.x * 10) / 10,
      Math.round(drawn.y * 10) / 10,
    ]).toStrictEqual(
      [206.96, -191.04].map((value) => Math.round(value * 10) / 10)
    );
  });

  it("should only move when given one point", () => {
    expect(drawPolyline([{ x: 1.25, y: 2 }])).toBe("M1.3 2");
  });
});

describe(drawHandLine, () => {
  it("should draw the same path every time when the line and key are the same", () => {
    expect(drawHandLine(FROM, LONG_TO, "a->b")).toBe(
      drawHandLine({ ...FROM }, { ...LONG_TO }, "a->b")
    );
  });
});
