import { Array, Option, Order } from "effect";
import type { DiagramElement, DiagramNode } from "@/shared/lib/diagram-tree.ts";
import type { Room } from "./shared-card.tuning.ts";

interface Point {
  readonly x: number;
  readonly y: number;
}

/** Where something in a drawing begins and ends from left to right. */
interface Span {
  readonly from: number;
  readonly to: number;
}

/** A part of a drawing's area, as its view box names it. */
interface Box extends Point, Room {}

type Boxes = Array.NonEmptyReadonlyArray<Box>;

/** A line of a drawing, and the points it runs through. */
interface Line {
  readonly element: DiagramElement;
  readonly points: readonly Point[];
}

/** A line that a cut goes through, and how high it runs there. */
interface Crossing {
  readonly element: DiagramElement;
  readonly height: number;
}

/** A drawing cut into the boxes that stand one over the other, and the lines the cut goes through. */
interface Cut {
  readonly boxes: Boxes;
  readonly crossings: readonly Crossing[];
}

/** How a diagram is set in a picture. */
interface DiagramSetting {
  readonly gap: number;
  readonly labelSize: number;
  readonly leastLabelSize: number;
  readonly room: Room;
}

/** One row of a diagram in a picture: the part of the drawing it shows, and the pixels it takes. */
interface DiagramRow extends Room {
  readonly viewBox: string;
}

/** A diagram as it fits a picture: its rows, one over the other, the pixels they take, and the paths, in those pixels, that carry a line on from the end of one row to the start of the next. */
interface DiagramFit extends Room {
  readonly joins: readonly DiagramElement[];
  readonly rows: readonly DiagramRow[];
}

const NUMBER = /-?[\d.]+(?:e-\d+)?/gu;

const numbersIn = (text?: string): readonly number[] =>
  Option.toArray(Option.fromNullishOr(text)).flatMap((written) =>
    Array.fromIterable(written.matchAll(NUMBER)).map(([digits]) =>
      Number(digits)
    )
  );

const pointsIn = (text?: string): readonly Point[] =>
  Array.chunksOf(numbersIn(text), 2).map(([x, y = 0]) => ({ x, y }));

const ORIGIN: Point = { x: 0, y: 0 };

/** Where the origin of what `element` holds stands, its parents' standing at `origin`. Mermaid moves a group with a `translate` alone. */
const originIn = ({ attributes }: DiagramElement, origin: Point): Point => {
  const { x, y } = Option.getOrElse(
    Array.head(pointsIn(attributes.transform)),
    () => ORIGIN
  );
  return { x: origin.x + x, y: origin.y + y };
};

const viewBoxOf = ({ attributes }: DiagramElement): Option.Option<Box> => {
  const numbers = numbersIn(attributes.viewBox);
  return Option.all({
    height: Array.get(numbers, 3),
    width: Array.get(numbers, 2),
    x: Array.get(numbers, 0),
    y: Array.get(numbers, 1),
  });
};

/** What `pick` makes of each element in `node`, and of the ones inside it where it makes nothing. */
const collect = <A>(
  node: DiagramNode,
  origin: Point,
  pick: (element: DiagramElement, origin: Point) => Option.Option<A>
): readonly A[] => {
  if (node.kind === "text") {
    return [];
  }
  return Option.match(pick(node, origin), {
    onNone: () => {
      const own = originIn(node, origin);
      return node.children.flatMap((child) => collect(child, own, pick));
    },
    onSome: (picked) => [picked],
  });
};

/** The left and right edges of `element`, where it is a rectangle or a polygon. */
const edgesOf = (
  element: DiagramElement,
  origin: Point
): Option.Option<readonly number[]> => {
  const { points, width, x } = element.attributes;
  const own = originIn(element, origin).x;
  const edges = [
    ...Array.zipWith(numbersIn(x), numbersIn(width), (from, wide) => [
      own + from,
      own + from + wide,
    ]).flat(),
    ...pointsIn(points).map((point) => own + point.x),
  ];
  return Option.liftPredicate(edges, Array.isReadonlyArrayNonEmpty);
};

const hasClass = ({ attributes }: DiagramElement, name: string): boolean =>
  Option.exists(Option.fromNullishOr(attributes.className), (classes) =>
    classes.split(" ").includes(name)
  );

/** The classes of the groups mermaid draws a box, a group of boxes, and a label on a line in. */
const PART_CLASSES = ["cluster", "edgeLabel", "node"];

/** Where each box, group and label of a drawing stands, or none for one drawn as a shape that is not measured. */
const spanOf = (
  element: DiagramElement,
  origin: Point
): Option.Option<Option.Option<Span>> => {
  if (!PART_CLASSES.some((name) => hasClass(element, name))) {
    return Option.none();
  }
  const edges = collect(element, origin, edgesOf).flat();
  return Option.some(
    Option.map(
      Option.liftPredicate(edges, Array.isReadonlyArrayNonEmpty),
      (measured) => ({
        from: Math.min(...measured),
        to: Math.max(...measured),
      })
    )
  );
};

/** The line `element` draws, where it draws one that shows. */
const lineOf = (
  element: DiagramElement,
  origin: Point
): Option.Option<Line> => {
  if (!hasClass(element, "flowchart-link")) {
    return Option.none();
  }
  const own = originIn(element, origin);
  return Option.some({
    element,
    points: pointsIn(element.attributes.d).map(({ x, y }) => ({
      x: own.x + x,
      y: own.y + y,
    })),
  });
};

/** `line` each time it passes `place`. */
const crossingsAt = (
  { element, points }: Line,
  place: number
): readonly Crossing[] =>
  Array.zip(points, points.slice(1))
    .values()
    .filter(([start, end]) => start.x <= place !== end.x <= place)
    .map(([start, end]) => ({
      element,
      height:
        start.y + ((end.y - start.y) * (place - start.x)) / (end.x - start.x),
    }))
    .toArray();

/**
 * The middle of each space between `spans` that none of them reaches into, and
 * a place infinitely far after the last one, where no cut leaves a drawing larger.
 */
const spacesBetween = (spans: readonly Span[]): readonly number[] =>
  spans
    .values()
    .map(({ to }) => ({
      next: Math.min(
        ...spans
          .values()
          .filter((span) => span.to > to)
          .map(({ from }) => from)
      ),
      to,
    }))
    .filter(({ next, to }) => next > to)
    .map(({ next, to }) => (next + to) / 2)
    .toArray();

const widestOf = (boxes: readonly Room[]): number =>
  Math.max(...boxes.map(({ width }) => width));

const heightOf = (boxes: readonly Room[]): number =>
  boxes.reduce((total, { height }) => total + height, 0);

const BY_WIDEST = Order.mapInput(Order.Number, ({ boxes }: Cut) =>
  widestOf(boxes)
);

/**
 * `box` cut in two between the parts of `drawing`, where the wider half is
 * narrowest and no more than one line crosses, so the eye can follow it from
 * one row to the next. None where there is no such place.
 */
const foldBox = (drawing: DiagramElement, box: Box): Option.Option<Cut> => {
  const lines = collect(drawing, ORIGIN, lineOf);
  return Option.all(collect(drawing, ORIGIN, spanOf)).pipe(
    Option.map((spans) =>
      spacesBetween(spans)
        .map((place): Cut => ({
          boxes: [
            { ...box, width: place - box.x },
            { ...box, width: box.x + box.width - place, x: place },
          ],
          crossings: lines.flatMap((line) => crossingsAt(line, place)),
        }))
        .filter(({ crossings }) => crossings.length <= 1)
    ),
    Option.flatMap((cuts) => Array.head(Array.sort(cuts, BY_WIDEST)))
  );
};

/** How many pixels a unit of the drawing takes where `boxes` stand one over the other as large as the room holds them. */
const scaleOf = (boxes: Boxes, { gap, room }: DiagramSetting): number =>
  Math.min(
    room.width / widestOf(boxes),
    (room.height - gap * (boxes.length - 1)) / heightOf(boxes)
  );

/** `drawing` in one row where its labels are large enough to read, and otherwise folded where that makes it larger. */
const cutDrawing = (
  drawing: DiagramElement,
  box: Box,
  setting: DiagramSetting
): Cut => {
  const whole: Cut = { boxes: [box], crossings: [] };
  const scale = scaleOf(whole.boxes, setting);
  if (scale * setting.labelSize >= setting.leastLabelSize) {
    return whole;
  }
  return Option.getOrElse(
    Option.filter(
      foldBox(drawing, box),
      ({ boxes }) => scaleOf(boxes, setting) > scale
    ),
    () => whole
  );
};

/** The radius a line turns with, in pixels. */
const TURN = 8;

/** What a join takes from its line: what the stylesheet draws it by. */
const JOIN_ATTRIBUTES = new Set(["className", "data-diagram-part"]);

/** The path that carries a line that leaves the first row on to the same height in the next, through the space between them. */
const joinRows = (
  { element, height }: Crossing,
  row: Room,
  gap: number
): DiagramElement => {
  const between = row.height + gap / 2;
  const next = row.height + gap + height;
  const d = [
    `M ${row.width} ${height}`,
    `q ${TURN} 0 ${TURN} ${TURN}`,
    `V ${between - TURN}`,
    `q 0 ${TURN} ${-TURN} ${TURN}`,
    "H 0",
    `q ${-TURN} 0 ${-TURN} ${TURN}`,
    `V ${next - TURN}`,
    `q 0 ${TURN} ${TURN} ${TURN}`,
  ].join(" ");
  return {
    attributes: {
      ...Object.fromEntries(
        Object.entries(element.attributes).filter(([name]) =>
          JOIN_ATTRIBUTES.has(name)
        )
      ),
      d,
    },
    children: [],
    kind: "element",
    style: {},
    tag: "path",
  };
};

/**
 * How `drawing` fits the room `setting` gives it: as large as the room holds
 * it, in one row, or, where that would leave its labels too small to read,
 * folded as a line of text is, between two of its parts, into two. None where
 * the drawing does not say how large it is.
 */
export const fitDiagram = (
  drawing: DiagramElement,
  setting: DiagramSetting
): Option.Option<DiagramFit> =>
  viewBoxOf(drawing).pipe(
    Option.map((box) => {
      const { boxes, crossings } = cutDrawing(drawing, box, setting);
      const scale = scaleOf(boxes, setting);
      const scaled = (room: Room): Room => ({
        height: room.height * scale,
        width: room.width * scale,
      });
      const rows = boxes.map((part) => ({
        ...scaled(part),
        viewBox: `${part.x} ${part.y} ${part.width} ${part.height}`,
      }));
      return {
        height: heightOf(rows) + setting.gap * (rows.length - 1),
        joins: crossings.map(({ element, height }) =>
          joinRows(
            { element, height: (height - box.y) * scale },
            scaled(boxes[0]),
            setting.gap
          )
        ),
        rows,
        width: widestOf(rows),
      };
    })
  );
