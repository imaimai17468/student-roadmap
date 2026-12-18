import { Array, Option } from "effect";
import { drawHandLine } from "./hand-line.shape.ts";
import {
  BOUNDS_PADDING,
  ARC_SAMPLES,
  CATEGORY_GAP,
  CATEGORY_LABEL,
  LABEL_HALF_WIDTH,
  NODE_SIZE,
  RING_GAP,
  RING_RADII,
  SECTOR_RADII,
  SEPARATION_BOX,
  SEPARATION_ROUNDS,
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
  /**
   * How much of the ring the track takes beside the others, which take 1
   * each, so a track that branches wide gets the room its branches need.
   */
  readonly weight?: number;
}

/**
 * How far from the centre a node sits, counted in rings: 0 is the hub every
 * category starts from, 1 the lesson that opens each track, and a larger tier
 * a ring further out. Items that do not lead to one another may still sit on
 * different rings, where one ring has no room for all of them.
 */
export type Tier = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/**
 * The part a node plays on the map: the hub, a lesson the guide speaks, or a
 * step whose status the student marks.
 */
export type NodeRole = "hub" | "lesson" | "step";

const ROLE_OF_MODE = {
  dialog: "lesson",
  progress: "step",
} satisfies Record<NodeMode["kind"], NodeRole>;

export const nodeRoleOf = (node: {
  readonly mode: NodeMode;
  readonly tier: Tier;
}): NodeRole => {
  if (node.tier === 0) {
    return "hub";
  }
  return ROLE_OF_MODE[node.mode.kind];
};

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
  /** The outer edge of the furthest of `steps`, which the name sits beyond. */
  readonly outer: number;
  /**
   * The outer edge track by track, clockwise from `from` to `to`, each
   * reaching past the outermost ring its own track uses, so a track that
   * reaches far out does not widen the others' part of the sector.
   */
  readonly steps: Array.NonEmptyReadonlyArray<SectorStep>;
  readonly to: number;
}

/** One track's part of a sector's outer edge. */
export interface SectorStep extends Span {
  readonly outer: number;
}

export interface GraphLayout {
  readonly bounds: Bounds;
  readonly edges: readonly PlacedEdge[];
  readonly nodes: readonly PlacedNode[];
  readonly sectors: readonly CategorySector[];
}

/** An angle around the hub, clockwise from `from` to `to`. */
export interface Span {
  readonly from: number;
  readonly to: number;
}

/** The angle a track takes around the hub. */
interface TrackSpan extends Span {
  readonly track: Track;
}

const pointAt = (radius: number, angle: number): Point => ({
  x: radius * Math.cos(angle),
  y: radius * Math.sin(angle),
});

const sumOf = (values: readonly number[]): number =>
  values.reduce((sum, value) => sum + value, 0);

/**
 * Gives every track but the hub's an angle in proportion to its weight,
 * clockwise from the top in the order `tracks` lists them, with a gap of
 * `CATEGORY_GAP` wherever one category's tracks end and the next one's begin,
 * so each category holds one sector of its own. The gap at the top is split
 * across it.
 */
const trackSpansOf = (tracks: readonly Track[]): readonly TrackSpan[] => {
  const branches = tracks.filter((track) => track.id !== "start");
  const gapsBefore = Array.zipWith(
    branches,
    Array.rotate(branches, 1),
    (track, before) => Number(track.category !== before.category) * CATEGORY_GAP
  );
  const weights = branches.map((track) => track.weight ?? 1);
  const share = (2 * Math.PI - sumOf(gapsBefore)) / sumOf(weights);
  const gapAtTop = sumOf(gapsBefore.slice(0, 1));
  const [, spans] = Array.mapAccum(
    Array.zip(branches, Array.zip(gapsBefore, weights)),
    -Math.PI / 2 - gapAtTop / 2,
    (cursor, [track, [gapBefore, weight]]): readonly [number, TrackSpan] => {
      const from = cursor + gapBefore;
      const to = from + share * weight;
      return [to, { from, to, track }];
    }
  );
  return spans;
};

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

const HUB_SPAN: Span = { from: -Math.PI / 2, to: -Math.PI / 2 };

/** Where a node sits around the hub: the ring it is on and the angle it takes. */
interface NodePlace {
  readonly ring: number;
  readonly span: Span;
}

/** How far out the ring `ring` lies, the hub's a hair off the centre. */
export const ringRadius = (ring: number): number =>
  Math.max(Number.EPSILON, RING_RADII[1] + (ring - 1) * RING_GAP);

/**
 * How many rings siblings at the angles `centres` take turns over, starting
 * from `firstRing`: the fewest that leave each one's box clear of the next
 * one on its own ring.
 */
const ringTurnsOf = (centres: readonly number[], firstRing: number): number =>
  Option.getOrElse(
    Array.findFirst(
      Array.makeBy(centres.length, (turn) => turn + 1),
      (turns) =>
        centres
          .slice(turns)
          .every(
            (centre, index) =>
              (centre - (centres[index] ?? centre)) *
                ringRadius(firstRing + (index % turns)) >=
              SEPARATION_BOX.width
          )
    ),
    () => centres.length
  );

/**
 * Places nodes ring by ring from the centre. A node takes its track's span
 * where nothing before it in the track leads to it, else the angle its
 * predecessors in the track cover together. Nodes that share those
 * predecessors split that angle in the order `nodes` lists them, each in
 * proportion to the items it leads to in the end, and sit on the ring past
 * their predecessors'. Where that ring has no room for them side by side,
 * they take turns over as few rings as give each the room, so a line to an
 * outer one passes between the inner ones.
 */
const placesOf = (
  nodes: readonly RoadmapNode[],
  edges: readonly RoadmapEdge[],
  spans: readonly TrackSpan[]
): ReadonlyMap<string, NodePlace> => {
  const trackOf = new Map(nodes.map((node) => [node.id, node.track]));
  const inTrack = (node: RoadmapNode, ids: readonly string[]) =>
    ids.filter((id) => trackOf.get(id) === node.track);
  const predecessorsOf = (node: RoadmapNode): readonly string[] =>
    inTrack(node, previousOf(node.id, edges));
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const successorsOf = (node: RoadmapNode): readonly RoadmapNode[] =>
    inTrack(
      node,
      edges.filter((edge) => edge.from === node.id).map((edge) => edge.to)
    ).flatMap((id) => Option.toArray(Option.fromNullishOr(byId.get(id))));
  const weightOf = (node: RoadmapNode): number =>
    Array.match(successorsOf(node), {
      onEmpty: () => 1,
      onNonEmpty: (next) => sumOf(next.map(weightOf)),
    });
  const siblingKey = (node: RoadmapNode): string =>
    [node.track, ...predecessorsOf(node).toSorted()].join(" ");
  return Array.reduce(
    nodes.toSorted((left, right) => left.tier - right.tier),
    new Map<string, NodePlace>(),
    (placed, node) => {
      const parents = predecessorsOf(node).flatMap((id) =>
        Option.toArray(Option.fromNullishOr(placed.get(id)))
      );
      const room = Array.match(parents, {
        onEmpty: () =>
          Option.getOrElse(
            Option.fromNullishOr(
              spans.find((entry) => entry.track.id === node.track)
            ),
            () => HUB_SPAN
          ),
        onNonEmpty: (found): Span => ({
          from: Math.min(...found.map((place) => place.span.from)),
          to: Math.max(...found.map((place) => place.span.to)),
        }),
      });
      const firstRing = Array.match(parents, {
        onEmpty: () => node.tier,
        onNonEmpty: (found) =>
          Math.max(node.tier, ...found.map((place) => place.ring + 1)),
      });
      const key = siblingKey(node);
      const siblings = nodes.filter((other) => siblingKey(other) === key);
      const weights = siblings.map(weightOf);
      const unit = (room.to - room.from) / sumOf(weights);
      const centres = weights.map(
        (weight, index) =>
          room.from + unit * (sumOf(weights.slice(0, index)) + weight / 2)
      );
      const turns = ringTurnsOf(centres, firstRing);
      const index = siblings.indexOf(node);
      const from = room.from + unit * sumOf(weights.slice(0, index));
      return placed.set(node.id, {
        ring: firstRing + (index % turns),
        span: { from, to: from + unit * weightOf(node) },
      });
    }
  );
};

/**
 * Where a node sits: the hub on the centre and every other node on its tier's
 * ring, in the middle of the angle `span` gives it, so a track reads as one
 * branch growing outward ring by ring.
 */
const placeNode = (
  node: RoadmapNode,
  { ring, span: { from, to } }: NodePlace
): PlacedNode => ({
  node,
  ...pointAt(ringRadius(ring), (from + to) / 2),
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

/** The outermost ring any node of `tracks` sits on, where they hold one. */
const outermostTierOf = (
  nodes: readonly RoadmapNode[],
  tracks: readonly TrackSpan[]
): Option.Option<Tier> =>
  Array.head(
    nodes
      .filter((node) => tracks.some((span) => span.track.id === node.track))
      .map((node) => node.tier)
      .toSorted((left, right) => right - left)
  );

/** How far a sector reaches out past the ring `tier`. */
const reachOf = (tier: Tier): number =>
  RING_RADII[tier] + SECTOR_RADII.beyondOutermost;

const sectorsOf = (
  spans: readonly TrackSpan[],
  nodes: readonly RoadmapNode[],
  categories: readonly Category[]
): readonly CategorySector[] =>
  categories.flatMap((category) => {
    const own = spans.filter((span) => span.track.category === category.id);
    return Option.toArray(
      Option.all({
        first: Array.head(own),
        last: Array.last(own),
        tier: outermostTierOf(nodes, own),
      })
    ).map(({ first, last, tier }): CategorySector => {
      const outer = reachOf(tier);
      const middle = (first.from + last.to) / 2;
      const half = labelHalfSize(category.label);
      // How far the label's box reaches back towards the hub from its centre.
      const reach =
        half.width * Math.abs(Math.cos(middle)) +
        half.height * Math.abs(Math.sin(middle));
      const stepOf = (span: TrackSpan): SectorStep => ({
        from: span.from,
        outer: Option.match(outermostTierOf(nodes, [span]), {
          onNone: () => outer,
          onSome: reachOf,
        }),
        to: span.to,
      });
      return {
        category: category.id,
        from: first.from,
        inner: SECTOR_RADII.inner,
        label: category.label,
        labelAt: pointAt(outer + CATEGORY_LABEL.offset + reach, middle),
        outer,
        steps: [stepOf(first), ...own.slice(1).map(stepOf)],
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
  ...sector.steps.flatMap((part) =>
    Array.makeBy(ARC_SAMPLES + 1, (step) => ({
      halfHeight: 0,
      halfWidth: 0,
      ...pointAt(
        part.outer,
        part.from + ((part.to - part.from) * step) / ARC_SAMPLES
      ),
    }))
  ),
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
  const places = placesOf(nodes, edges, spans);
  const placed = separateBoxes(
    nodes.flatMap((node) =>
      Option.toArray(
        Option.map(Option.fromNullishOr(places.get(node.id)), (place) =>
          placeNode(node, place)
        )
      )
    ),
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
 * The SVG path of a sector: its outer edge clockwise, step by step with a
 * straight line between two steps that reach out differently, then its inner
 * arc back. Each arc is drawn in two halves split at its middle angle, so no
 * half turns further than half a ring, and a sector taking the whole ring,
 * whose ends meet, still draws.
 */
export const sectorPath = (sector: CategorySector): string => {
  const { from, inner, steps, to } = sector;
  // The sweep flag 1 turns clockwise on screen, and 0 turns back.
  const arcTo = (radius: number, angle: number, sweep: 0 | 1) =>
    `A ${radius} ${radius} 0 0 ${sweep} ${formatPoint(pointAt(radius, angle))}`;
  const [first] = steps;
  return [
    `M ${formatPoint(pointAt(first.outer, first.from))}`,
    ...steps.flatMap((step, index) => [
      ...Array.take(
        [`L ${formatPoint(pointAt(step.outer, step.from))}`],
        index
      ),
      arcTo(step.outer, (step.from + step.to) / 2, 1),
      arcTo(step.outer, step.to, 1),
    ]),
    `L ${formatPoint(pointAt(inner, to))}`,
    arcTo(inner, (from + to) / 2, 0),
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

const GRAPHEMES = new Intl.Segmenter("ja", { granularity: "grapheme" });

const WORDS = new Intl.Segmenter("ja", { granularity: "word" });

const BREAK_AFTER = new Set(["を", "に", "で", "や", "・", "、", "の"]);

/** Characters a line does not start with: the long vowel mark and small kana. */
const NO_LINE_START = new Set("ーァィゥェォッャュョヮぁぃぅぇぉっゃゅょゎ");

/** A printable ASCII character, which takes about half a Japanese character's width. */
const HALF_WIDTH = /[ -~]/u;

const widthOf = (char: string): number => {
  if (HALF_WIDTH.test(char)) {
    return LABEL_HALF_WIDTH;
  }
  return 1;
};

/**
 * Splits a title into at most two lines no wider than `maxChars` Japanese
 * characters for a node's box, counting a Latin letter, a digit or a space
 * as `LABEL_HALF_WIDTH` of one. The break goes after a particle or a
 * separator that also ends a word, picking the one that leaves the longer
 * line shortest, so a word is not cut in half; where none fits, it goes
 * between two words, a space among them; a title with neither is cut in the
 * middle, one character earlier where the second line would start with a long
 * vowel mark or a small kana.
 */
export const labelLines = (
  title: string,
  maxChars: number
): readonly string[] => {
  const chars = [...GRAPHEMES.segment(title)].map((segment) => segment.segment);
  const widths = chars.map(widthOf);
  const total = sumOf(widths);
  if (total <= maxChars) {
    return [title];
  }
  const widthBefore = (cut: number): number => sumOf(widths.slice(0, cut));
  const longerLine = (cut: number): number =>
    Math.max(widthBefore(cut), total - widthBefore(cut));
  const best = (cuts: readonly number[]) =>
    Array.head(
      cuts
        .filter((cut) => longerLine(cut) <= maxChars)
        .toSorted(
          (left, right) => longerLine(left) - longerLine(right) || right - left
        )
    );
  const wordEnds = [...WORDS.segment(title)].map(
    ({ index, segment }) =>
      [...GRAPHEMES.segment(title.slice(0, index + segment.length))].length
  );
  const afterBreaks = wordEnds.filter((cut) =>
    Option.exists(Array.get(chars, cut - 1), (char) => BREAK_AFTER.has(char))
  );
  const half = widths.filter(
    (_, index) => widthBefore(index) < total / 2
  ).length;
  const middle =
    half -
    Number(
      Option.exists(Array.get(chars, half), (char) => NO_LINE_START.has(char))
    );
  const cut = Option.getOrElse(
    Option.orElse(best(afterBreaks), () => best(wordEnds)),
    () => middle
  );
  return [
    chars.slice(0, cut).join("").trimEnd(),
    chars.slice(cut).join("").trimStart(),
  ];
};
