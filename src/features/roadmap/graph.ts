import { Array, Option } from "effect";
import { drawHandLine } from "./hand-line.shape.ts";
import {
  BOUNDS_PADDING,
  ARC_SAMPLES,
  CATEGORY_GAP,
  CATEGORY_LABEL,
  NODE_SIZE,
  RING_RADII,
  SECTOR_RADII,
  SEPARATION_BOX,
  SEPARATION_ROUNDS,
  SIBLING_GAP,
} from "./map.tuning.ts";
import { separateBoxes } from "./separation.ts";

/** The three fields the map covers, and the hub they all start from. */
export type CategoryId = "start" | "ability" | "society" | "self";

export interface Category {
  readonly id: CategoryId;
  readonly label: string;
}

/** A path inside one category, which the map draws as one branch. */
export type TrackId =
  | "start"
  | "expertise"
  | "collaboration"
  | "intellect"
  | "career"
  | "network"
  | "experience"
  | "values";

export interface Track {
  readonly category: CategoryId;
  readonly id: TrackId;
  readonly label: string;
}

/**
 * How far from the centre a node sits, counted in rings: 0 is the hub every
 * category starts from, 1 the lesson that opens each track, and a larger tier
 * is a step further along.
 */
export type Tier = 0 | 1 | 2 | 3 | 4;

/**
 * The part a node plays on the map, which its tier decides: the hub, the
 * head that opens a track, or a step along the track.
 */
export type NodeRole = "hub" | "head" | "step";

const ROLE_OF_TIER = {
  0: "hub",
  1: "head",
  2: "step",
  3: "step",
  4: "step",
} satisfies Record<Tier, NodeRole>;

export const nodeRoleOf = (tier: Tier): NodeRole => ROLE_OF_TIER[tier];

/** The lines of a lesson, which always has a first line to show. */
export type LessonLines = Array.NonEmptyReadonlyArray<string>;

/**
 * How an item is worked through. The student marks a progress item's status
 * themselves, and a dialog item is a short lesson whose lines the guide speaks
 * one at a time.
 */
export type NodeMode =
  | { readonly kind: "progress" }
  | { readonly kind: "dialog"; readonly lines: LessonLines };

export interface RoadmapNode {
  readonly category: CategoryId;
  readonly id: string;
  readonly mode: NodeMode;
  readonly summary: string;
  readonly tier: Tier;
  readonly timing: string;
  readonly title: string;
  readonly track: TrackId;
}

/** `next` is the order inside a path: an item leads on to the one it names. */
export type EdgeKind = "next";

export interface RoadmapEdge {
  readonly from: string;
  readonly kind: EdgeKind;
  readonly to: string;
}

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface PlacedNode extends Point {
  readonly node: RoadmapNode;
}

export interface PlacedEdge {
  readonly from: Point;
  readonly id: string;
  readonly kind: EdgeKind;
  readonly sourceId: string;
  readonly targetId: string;
  readonly to: Point;
}

export interface Bounds {
  readonly height: number;
  readonly width: number;
  readonly x: number;
  readonly y: number;
}

/**
 * The ring segment behind one category's tracks, from `inner` to `outer` and
 * clockwise from the angle `from` to `to` in radians, with the category's
 * name written at `labelAt`, outside it at its middle angle.
 */
export interface CategorySector {
  readonly category: CategoryId;
  readonly from: number;
  readonly inner: number;
  readonly label: string;
  readonly labelAt: Point;
  readonly outer: number;
  readonly to: number;
}

export interface GraphLayout {
  readonly bounds: Bounds;
  readonly edges: readonly PlacedEdge[];
  readonly nodes: readonly PlacedNode[];
  readonly sectors: readonly CategorySector[];
}

/** The angle a track takes around the hub, clockwise from `from` to `to`. */
interface TrackSpan {
  readonly from: number;
  readonly to: number;
  readonly track: Track;
}

const pointAt = (radius: number, angle: number): Point => ({
  x: radius * Math.cos(angle),
  y: radius * Math.sin(angle),
});

const sumOf = (values: readonly number[]): number =>
  values.reduce((sum, value) => sum + value, 0);

/**
 * Gives every track but the hub's an equal angle, clockwise from the top in
 * the order `tracks` lists them, with a gap of `CATEGORY_GAP` wherever one
 * category's tracks end and the next one's begin, so each category holds one
 * sector of its own. The gap at the top is split across it.
 */
const trackSpansOf = (tracks: readonly Track[]): readonly TrackSpan[] => {
  const branches = tracks.filter((track) => track.id !== "start");
  const gapsBefore = Array.zipWith(
    branches,
    Array.rotate(branches, 1),
    (track, before) => Number(track.category !== before.category) * CATEGORY_GAP
  );
  const share = (2 * Math.PI - sumOf(gapsBefore)) / branches.length;
  const gapAtTop = sumOf(gapsBefore.slice(0, 1));
  const [, spans] = Array.mapAccum(
    Array.zip(branches, gapsBefore),
    -Math.PI / 2 - gapAtTop / 2,
    (cursor, [track, gapBefore]): readonly [number, TrackSpan] => {
      const from = cursor + gapBefore;
      return [from + share, { from, to: from + share, track }];
    }
  );
  return spans;
};

const placeOnRing = (
  direction: number,
  tier: Tier,
  index: number,
  count: number
): Point => {
  const radius = RING_RADII[tier];
  const sideways = (index - (count - 1) / 2) * SIBLING_GAP;
  return pointAt(radius, direction + sideways / radius);
};

/**
 * Places the hub on the centre and every other node along the middle of its
 * track's span, so a track reads as one branch growing outward ring by ring.
 * Nodes that share a track and a tier spread sideways along their ring in the
 * order `nodes` lists them.
 */
const placeNodes = (
  nodes: readonly RoadmapNode[],
  spans: readonly TrackSpan[]
): readonly PlacedNode[] =>
  nodes.map((node) => {
    const span = spans.find((entry) => entry.track.id === node.track);
    const direction = Option.match(Option.fromNullishOr(span), {
      onNone: () => -Math.PI / 2,
      onSome: ({ from, to }) => (from + to) / 2,
    });
    const ring = nodes.filter(
      (other) => other.track === node.track && other.tier === node.tier
    );
    return {
      node,
      ...placeOnRing(direction, node.tier, ring.indexOf(node), ring.length),
    };
  });

/** Half the box a category's name takes, judged from its length. */
const labelHalfSize = (label: string) => ({
  height: CATEGORY_LABEL.fontSize / 2,
  width:
    (label.length *
      CATEGORY_LABEL.fontSize *
      (1 + CATEGORY_LABEL.letterSpacing)) /
    2,
});

/**
 * One sector per category that has a node on the map, covering its tracks'
 * spans from near the hub to past its outermost ring.
 */
const sectorsOf = (
  spans: readonly TrackSpan[],
  nodes: readonly RoadmapNode[],
  categories: readonly Category[]
): readonly CategorySector[] =>
  categories.flatMap((category) => {
    const own = spans.filter((span) => span.track.category === category.id);
    const tiers = nodes
      .filter((node) => own.some((span) => span.track.id === node.track))
      .map((node) => node.tier);
    return Option.toArray(
      Option.all({
        first: Array.head(own),
        last: Array.last(own),
        tier: Array.head(tiers.toSorted((left, right) => right - left)),
      })
    ).map(({ first, last, tier }): CategorySector => {
      const outer = RING_RADII[tier] + SECTOR_RADII.beyondOutermost;
      const middle = (first.from + last.to) / 2;
      const half = labelHalfSize(category.label);
      // How far the label's box reaches back towards the hub from its centre.
      const reach =
        half.width * Math.abs(Math.cos(middle)) +
        half.height * Math.abs(Math.sin(middle));
      return {
        category: category.id,
        from: first.from,
        inner: SECTOR_RADII.inner,
        label: category.label,
        labelAt: pointAt(outer + CATEGORY_LABEL.offset + reach, middle),
        outer,
        to: last.to,
      };
    });
  });

/** A rectangle the bounds must hold, centred on `x`, `y`. */
interface Extent extends Point {
  readonly halfHeight: number;
  readonly halfWidth: number;
}

/** The extents a sector adds: points along its outer arc, and its label's box. */
const sectorExtents = (sector: CategorySector): readonly Extent[] => [
  ...Array.makeBy(ARC_SAMPLES + 1, (step) => ({
    halfHeight: 0,
    halfWidth: 0,
    ...pointAt(
      sector.outer,
      sector.from + ((sector.to - sector.from) * step) / ARC_SAMPLES
    ),
  })),
  {
    halfHeight: labelHalfSize(sector.label).height,
    halfWidth: labelHalfSize(sector.label).width,
    ...sector.labelAt,
  },
];

const boundsOf = (extents: readonly Extent[]): Bounds => {
  const x = Math.min(...extents.map((e) => e.x - e.halfWidth)) - BOUNDS_PADDING;
  const y =
    Math.min(...extents.map((e) => e.y - e.halfHeight)) - BOUNDS_PADDING;
  return {
    height:
      Math.max(...extents.map((e) => e.y + e.halfHeight)) + BOUNDS_PADDING - y,
    width:
      Math.max(...extents.map((e) => e.x + e.halfWidth)) + BOUNDS_PADDING - x,
    x,
    y,
  };
};

/**
 * Lays the roadmap out as a radial map, with a sector behind each category's
 * tracks. An edge naming a node `nodes` does not hold is left out rather than
 * drawn to nowhere.
 */
export const layoutGraph = (
  nodes: readonly RoadmapNode[],
  edges: readonly RoadmapEdge[],
  tracks: readonly Track[],
  categories: readonly Category[]
): GraphLayout => {
  const spans = trackSpansOf(tracks);
  const placed = separateBoxes(
    placeNodes(nodes, spans),
    SEPARATION_BOX,
    SEPARATION_ROUNDS
  );
  const sectors = sectorsOf(spans, nodes, categories);

  const byId = new Map(placed.map((entry) => [entry.node.id, entry]));
  const placeOf = (id: string): Option.Option<PlacedNode> =>
    Option.fromNullishOr(byId.get(id));
  const placedEdges = edges.flatMap((edge) =>
    Option.toArray(
      Option.zipWith(
        placeOf(edge.from),
        placeOf(edge.to),
        (from, to): PlacedEdge => ({
          from: { x: from.x, y: from.y },
          id: `${edge.from}->${edge.to}`,
          kind: edge.kind,
          sourceId: edge.from,
          targetId: edge.to,
          to: { x: to.x, y: to.y },
        })
      )
    )
  );
  const nodeExtents = placed.map(({ x, y }): Extent => ({
    halfHeight: NODE_SIZE.height / 2,
    halfWidth: NODE_SIZE.width / 2,
    x,
    y,
  }));
  return {
    bounds: boundsOf([...nodeExtents, ...sectors.flatMap(sectorExtents)]),
    edges: placedEdges,
    nodes: placed,
    sectors,
  };
};

const formatPoint = ({ x, y }: Point): string =>
  `${x.toFixed(1)} ${y.toFixed(1)}`;

/**
 * The SVG path of a sector: its outer arc clockwise, then its inner arc back.
 * Each arc is drawn in two halves split at the middle angle, so no half turns
 * further than half a ring, and a sector taking the whole ring, whose ends
 * meet, still draws.
 */
export const sectorPath = (sector: CategorySector): string => {
  const { from, inner, outer, to } = sector;
  const middle = (from + to) / 2;
  // The sweep flag 1 turns clockwise on screen, and 0 turns back.
  const arcTo = (radius: number, angle: number, sweep: 0 | 1) =>
    `A ${radius} ${radius} 0 0 ${sweep} ${formatPoint(pointAt(radius, angle))}`;
  return [
    `M ${formatPoint(pointAt(outer, from))}`,
    arcTo(outer, middle, 1),
    arcTo(outer, to, 1),
    `L ${formatPoint(pointAt(inner, to))}`,
    arcTo(inner, middle, 0),
    arcTo(inner, from, 0),
    "Z",
  ].join(" ");
};

/**
 * The SVG path of an edge: a line drawn by hand from its first item's centre
 * to the second's, the same for the same edge every time.
 */
export const edgePath = (edge: PlacedEdge): string =>
  drawHandLine(edge.from, edge.to, edge.id);

/** The items that lead to `id`, the steps before it. */
export const previousOf = (
  id: string,
  edges: readonly RoadmapEdge[]
): readonly string[] =>
  edges.flatMap((edge) => {
    if (edge.to !== id) {
      return [];
    }
    return [edge.from];
  });

const GRAPHEMES = new Intl.Segmenter("ja", { granularity: "grapheme" });

const BREAK_AFTER = new Set(["を", "に", "で", "や", "・", "、", "の"]);

/**
 * Splits a title into at most two lines of `maxChars` characters for a node's
 * box. The break goes after a particle or a separator, picking the one that
 * leaves the longer line shortest, so a word is not cut in half; a title with
 * no such place is cut in the middle.
 */
export const labelLines = (
  title: string,
  maxChars: number
): readonly string[] => {
  const chars = [...GRAPHEMES.segment(title)].map((segment) => segment.segment);
  if (chars.length <= maxChars) {
    return [title];
  }
  const longerLine = (cut: number): number => Math.max(cut, chars.length - cut);
  const isBreak = chars.map((char) => BREAK_AFTER.has(char));
  const cuts = Array.makeBy(chars.length, (position) => position + 1)
    .filter(
      (cut) => isBreak.at(cut - 1) === true && longerLine(cut) <= maxChars
    )
    .toSorted(
      (left, right) => longerLine(left) - longerLine(right) || right - left
    );
  const cut = Option.getOrElse(Array.head(cuts), () =>
    Math.ceil(chars.length / 2)
  );
  return [
    chars.slice(0, cut).join("").trimEnd(),
    chars.slice(cut).join("").trimStart(),
  ];
};
