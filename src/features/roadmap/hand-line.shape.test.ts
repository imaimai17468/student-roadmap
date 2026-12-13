import { Array } from "effect";
import { describe, expect, it } from "vite-plus/test";
import { EDGE_WAVE } from "./edge.tuning.ts";
import type { LinePoint } from "./hand-line.shape.ts";
import {
  drawHandLine,
  drawSmoothPath,
  sampleHandLine,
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

interface Curve {
  readonly control: LinePoint;
  readonly end: LinePoint;
  readonly returning: LinePoint;
}

const toPoint = ([
  x = Number.NaN,
  y = Number.NaN,
]: readonly number[]): LinePoint => ({ x, y });

/** Parses the cubic curves of a path `drawSmoothPath` drew. */
const parseCurves = (path: string): readonly Curve[] =>
  path
    .split(" C ")
    .slice(1)
    .map((curve) => {
      const numbers = curve.split(" ").map(Number);
      return {
        control: toPoint(numbers.slice(0, 2)),
        end: toPoint(numbers.slice(4)),
        returning: toPoint(numbers.slice(2, 4)),
      };
    });

/** The cross product of `a - origin` and `b - origin`, zero when the three points are in line. */
const crossAround = (origin: LinePoint, a: LinePoint, b: LinePoint): number =>
  (a.x - origin.x) * (b.y - origin.y) - (a.y - origin.y) * (b.x - origin.x);

describe(drawSmoothPath, () => {
  const first = { x: 0, y: 0 };
  const second = { x: 60, y: 30 };
  const third = { x: 120, y: -12 };
  const last = { x: 180, y: 6 };
  const points = [
    first,
    second,
    third,
    last,
  ] satisfies Array.NonEmptyReadonlyArray<LinePoint>;

  it("should move to the first point and draw one curve to each point after it when given points", () => {
    const path = drawSmoothPath(points);
    expect([
      path.startsWith("M 0.0 0.0 C "),
      parseCurves(path).map(({ end }) => end),
    ]).toStrictEqual([true, points.slice(1)]);
  });

  it("should join neighbouring curves without a corner when given points", () => {
    const curves = parseCurves(drawSmoothPath(points));
    const joins = curves.slice(0, -1).map((curve, index) => {
      const next = curves[index + 1]?.control ?? curve.end;
      return [
        curve.end.x - curve.returning.x - (next.x - curve.end.x),
        curve.end.y - curve.returning.y - (next.y - curve.end.y),
      ];
    });
    expect(joins.flat().every((gap) => Math.abs(gap) <= 0.15)).toBeTruthy();
  });

  it("should leave the first and last curves heading toward their neighbours when the ends have none beyond them", () => {
    const curves = parseCurves(drawSmoothPath(points));
    const [head] = curves;
    const tail = curves.at(-1);
    expect([
      Math.abs(crossAround(first, head?.control ?? first, second)) < 4,
      Math.abs(crossAround(last, tail?.returning ?? last, third)) < 4,
      (head?.control.x ?? 0) > first.x,
      (tail?.returning.x ?? last.x) < last.x,
    ]).toStrictEqual([true, true, true, true]);
  });
});

describe(drawHandLine, () => {
  it("should draw the same path every time when the line and key are the same", () => {
    expect(drawHandLine(FROM, LONG_TO, "a->b")).toBe(
      drawHandLine({ ...FROM }, { ...LONG_TO }, "a->b")
    );
  });
});
