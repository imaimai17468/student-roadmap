import { Array, Option } from "effect";
import type { Block } from "./blocks.ts";
import { partBlocks } from "./blocks.ts";
import type { Comb, CombItem } from "./comb.ts";
import { COMB_COLUMNS, combOf } from "./comb.ts";
import { drawHandLine } from "./hand-line.shape.ts";
import {
  BOUNDS_PADDING,
  ARC_SAMPLES,
  CATEGORY_GAP,
  CATEGORY_LABEL,
  COMB_UPRIGHT,
  LABEL_HALF_WIDTH,
  NODE_SIZE,
  RING_RADII,
  SECTOR_RADII,
  SEPARATION_BOX,
  SEPARATION_HALF,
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
 * How deep a node sits in its track: 0 is the hub every category starts
 * from, 1 the lesson that opens each track, and a larger tier one step
 * further in. A node no comb holds sits on the ring its tier names, and a
 * node a comb holds sits where the comb puts it.
 */
export type Tier = 0 | 1 | 2 | 3 | 4 | 5;

/**
 * The part a node plays on the map: the hub, a lesson the guide speaks, or a
 * step whose status the student marks.
 */
export type NodeRole = "hub" | "lesson" | "step";

/** Only the hub sits on tier 0, at the centre. */
const IS_HUB_TIER = {
  0: true,
  1: false,
  2: false,
  3: false,
  4: false,
  5: false,
} satisfies Record<Tier, boolean>;

const ROLE_OF_MODE = {
  dialog: "lesson",
  progress: "step",
} satisfies Record<NodeMode["kind"], NodeRole>;

export const nodeRoleOf = (node: {
  readonly mode: NodeMode;
  readonly tier: Tier;
}): NodeRole => {
  if (IS_HUB_TIER[node.tier]) {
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

/**
 * How a node lays out the items it leads to: on the next ring out, sharing
 * its angle around the hub, or hung on a comb just outside its own box.
 */
export type Branches = "ring" | "comb";

export interface RoadmapNode {
  /** How the items this node leads to are laid out; on the next ring where left out. */
  readonly branches?: Branches;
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
  /**
   * The items the line leads to: the one it reaches, or, for a trunk, every
   * item hung on its comb.
   */
  readonly targetIds: Array.NonEmptyReadonlyArray<string>;
  readonly to: Point;
  /** Which stroke the line is drawn as; one running along a trunk is not drawn on its own. */
  readonly part: EdgePart;
}

/**
 * How a line is drawn: on its own between two items, as the trunk a comb's
 * branches leave from, as one branch off a trunk, or along a trunk, which
 * draws it already.
 */
export type EdgePart = "line" | "trunk" | "branch" | "along";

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
   * reaching past its own track's node furthest from the hub, so a track that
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
 * clockwise in the order `tracks` lists them from the first, which is
 * centred on the top, with a gap of `CATEGORY_GAP` wherever one category's
 * tracks end and the next one's begin, so each category holds one sector of
 * its own.
 */
const trackSpansOf = (tracks: readonly Track[]): readonly TrackSpan[] => {
  const branches = tracks.filter((track) => track.id !== "start");
  const gapsBefore = Array.zipWith(
    branches,
    Array.rotate(branches, 1),
    (track, before) => Number(track.category !== before.category) * CATEGORY_GAP
  );
  const weights = branches.map((track) =>
    Option.getOrElse(Option.fromNullishOr(track.weight), () => 1)
  );
  const share = (2 * Math.PI - sumOf(gapsBefore)) / sumOf(weights);
  const gapAtTop = sumOf(gapsBefore.slice(0, 1));
  const [, spans] = Array.mapAccum(
    Array.zip(branches, Array.zip(gapsBefore, weights)),
    -Math.PI / 2 - gapAtTop - (share * sumOf(weights.slice(0, 1))) / 2,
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

/**
 * How a node hangs from `parent`, whose comb holds it: on a branch off the
 * trunk at `bend`, or, with no bend, on the trunk itself, which runs on
 * into it.
 */
interface Hang {
  readonly bend: Option.Option<Point>;
  readonly parent: string;
}

/**
 * Where a node sits, the angle around the hub its branches share, and the
 * direction a comb hung from it faces. A node on a comb also carries how it
 * hangs there, and a node with a comb of its own where that comb's trunk
 * ends. `root` is the node whose comb it hangs from at any depth, or the
 * node itself.
 */
interface NodePlace {
  readonly at: Point;
  readonly facing: number;
  readonly hang: Option.Option<Hang>;
  readonly root: string;
  readonly span: Span;
  readonly trunkEnd: Option.Option<Point>;
}

const CENTRE: Point = { x: 0, y: 0 };

/** Whether `left` and `right` hold the same ids, in any order. */
const isSameSet = (
  left: readonly string[],
  right: readonly string[]
): boolean =>
  left.every((id) => right.includes(id)) &&
  right.every((id) => left.includes(id));

/**
 * Places nodes from the centre outward, in the order of their tiers. A node
 * takes its track's span where nothing before it in the track leads to it,
 * else the angle its predecessors in the track cover together. Nodes that
 * share those predecessors split that angle in the order `nodes` lists them,
 * each in proportion to the room its branches take, and sit on their tier's
 * ring in the middle of their share. Where a predecessor hangs its branches
 * on a comb, they sit on that comb instead, facing away from the hub.
 */
const placesOf = (
  nodes: readonly RoadmapNode[],
  edges: readonly RoadmapEdge[],
  spans: readonly TrackSpan[]
): ReadonlyMap<string, NodePlace> => {
  const byId = new Map(
    nodes.map((node): readonly [string, RoadmapNode] => [node.id, node])
  );
  const inTrack = (
    node: RoadmapNode,
    ids: readonly string[]
  ): readonly RoadmapNode[] =>
    ids.flatMap((id) =>
      Option.toArray(
        Option.filter(
          Option.fromNullishOr(byId.get(id)),
          (other) => other.track === node.track
        )
      )
    );
  const predecessorsOf = (node: RoadmapNode): readonly RoadmapNode[] =>
    inTrack(node, previousOf(node.id, edges));
  const successorsOf = (node: RoadmapNode): readonly RoadmapNode[] =>
    inTrack(
      node,
      edges.filter((edge) => edge.from === node.id).map((edge) => edge.to)
    );
  const weightOf = (node: RoadmapNode): number =>
    Array.match(successorsOf(node), {
      onEmpty: () => 1,
      onNonEmpty: (next) => {
        if (node.branches === "comb") {
          return Math.min(COMB_COLUMNS, next.length);
        }
        return sumOf(next.map(weightOf));
      },
    });
  const combFor = (node: RoadmapNode, centre: Point, facing: number): Comb =>
    combOf(
      centre,
      facing,
      successorsOf(node).map((next): CombItem => ({
        ownReach: Option.map(
          Option.liftPredicate(
            next,
            (owner) =>
              owner.branches === "comb" &&
              Array.isReadonlyArrayNonEmpty(successorsOf(owner))
          ),
          (owner) => combFor(owner, CENTRE, facing).reach
        ),
      })),
      SEPARATION_BOX,
      COMB_UPRIGHT
    );
  const trunkEndOf = (node: RoadmapNode, at: Point, facing: number) =>
    Option.map(
      Option.liftPredicate(node, (owner) => owner.branches === "comb"),
      (owner) => combFor(owner, at, facing).trunkEnd
    );
  const ids = (list: readonly RoadmapNode[]) => list.map((entry) => entry.id);
  return Array.reduce(
    nodes.toSorted((left, right) => left.tier - right.tier),
    new Map<string, NodePlace>(),
    (placed, node) => {
      const parentNodes = predecessorsOf(node);
      const parents = parentNodes.flatMap((parent) =>
        Option.toArray(Option.fromNullishOr(placed.get(parent.id)))
      );
      const onComb = Option.flatMap(
        Array.findFirst(parentNodes, (parent) => parent.branches === "comb"),
        (parent) =>
          Option.flatMap(Option.fromNullishOr(placed.get(parent.id)), (place) =>
            Option.map(
              Array.findFirst(
                Array.zip(
                  successorsOf(parent),
                  combFor(parent, place.at, place.facing).places
                ),
                ([next]) => next === node
              ),
              ([, spot]): NodePlace => ({
                at: spot.at,
                facing: place.facing,
                hang: Option.some({ bend: spot.bend, parent: parent.id }),
                root: place.root,
                span: place.span,
                trunkEnd: trunkEndOf(node, spot.at, place.facing),
              })
            )
          )
      );
      return placed.set(
        node.id,
        Option.getOrElse(onComb, (): NodePlace => {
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
          const siblings = nodes.filter(
            (other) =>
              other.track === node.track &&
              isSameSet(ids(predecessorsOf(other)), ids(parentNodes))
          );
          const weights = siblings.map(weightOf);
          const unit = (room.to - room.from) / sumOf(weights);
          const index = siblings.indexOf(node);
          const from = room.from + unit * sumOf(weights.slice(0, index));
          const span = { from, to: from + unit * weightOf(node) };
          const angle = (span.from + span.to) / 2;
          const at = pointAt(RING_RADII[node.tier], angle);
          return {
            at,
            facing: angle,
            hang: Option.none(),
            root: node.id,
            span,
            trunkEnd: trunkEndOf(node, at, angle),
          };
        })
      );
    }
  );
};

const shift = (point: Point, by: Point): Point => ({
  x: point.x + by.x,
  y: point.y + by.y,
});

/** Where a node sits once its comb has moved, and how it hangs and ends its own comb there. */
interface PartedPlace {
  readonly at: Point;
  readonly hang: Option.Option<Hang>;
  readonly trunkEnd: Option.Option<Point>;
}

/**
 * Moves each comb, with everything hung on it, as one block until no block
 * overlaps another, so two neighbouring combs stand side by side.
 */
const partedPlaces = (
  places: ReadonlyMap<string, NodePlace>
): ReadonlyMap<string, PartedPlace> => {
  const combs = Object.entries(
    Array.groupBy([...places.values()], (place) => place.root)
  ).flatMap(([root, members]) =>
    Option.toArray(
      Option.map(
        Option.filter(Option.fromNullishOr(places.get(root)), (place) =>
          Option.isSome(place.trunkEnd)
        ),
        ({ span }) => ({ members, root, span })
      )
    )
  );
  const blocks = combs.map(({ members, span }): Block => ({
    bottom: Math.max(...members.map(({ at }) => at.y)) + SEPARATION_HALF.height,
    left: Math.min(...members.map(({ at }) => at.x)) - SEPARATION_HALF.width,
    order: Math.cos(span.from),
    right: Math.max(...members.map(({ at }) => at.x)) + SEPARATION_HALF.width,
    top: Math.min(...members.map(({ at }) => at.y)) - SEPARATION_HALF.height,
  }));
  const offsetOf = new Map(
    Array.zip(
      combs.map(({ root }) => root),
      partBlocks(blocks, SEPARATION_ROUNDS)
    )
  );
  return new Map(
    [...places].map(([id, place]): readonly [string, PartedPlace] => {
      const by = Option.getOrElse(
        Option.fromNullishOr(offsetOf.get(place.root)),
        () => CENTRE
      );
      return [
        id,
        {
          at: shift(place.at, by),
          hang: place.hang.pipe(
            Option.map((hang): Hang => ({
              ...hang,
              bend: hang.bend.pipe(Option.map((bend) => shift(bend, by))),
            }))
          ),
          trunkEnd: place.trunkEnd.pipe(Option.map((end) => shift(end, by))),
        },
      ];
    })
  );
};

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
 * How far out a sector reaches over `tracks`: past the node furthest from the
 * hub among those in them, where they hold one.
 */
const reachOver = (
  placed: readonly PlacedNode[],
  tracks: readonly TrackSpan[]
): Option.Option<number> =>
  Option.map(
    Array.head(
      placed
        .filter(({ node }) =>
          tracks.some((span) => span.track.id === node.track)
        )
        .map(({ x, y }) => Math.hypot(x, y))
        .toSorted((left, right) => right - left)
    ),
    (furthest) => furthest + SECTOR_RADII.beyondOutermost
  );

const sectorsOf = (
  spans: readonly TrackSpan[],
  placed: readonly PlacedNode[],
  categories: readonly Category[]
): readonly CategorySector[] =>
  categories.flatMap((category) => {
    const own = spans.filter((span) => span.track.category === category.id);
    return Option.toArray(
      Option.all({
        first: Array.head(own),
        last: Array.last(own),
        outer: reachOver(placed, own),
      })
    ).map(({ first, last, outer }): CategorySector => {
      const middle = (first.from + last.to) / 2;
      const half = labelHalfSize(category.label);
      // How far the label's box reaches back towards the hub from its centre.
      const reach =
        half.width * Math.abs(Math.cos(middle)) +
        half.height * Math.abs(Math.sin(middle));
      const stepOf = (span: TrackSpan): SectorStep => ({
        from: span.from,
        outer: Option.getOrElse(reachOver(placed, [span]), () => outer),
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
 * How the line `edge` is drawn from the item it leaves at `from`: as a
 * branch from where it leaves the trunk, along the trunk where the item it
 * reaches sits on that trunk, and on its own otherwise.
 */
const strokeOf = (
  edge: RoadmapEdge,
  from: Point,
  hang: Option.Option<Hang>
): { readonly from: Point; readonly part: EdgePart } =>
  Option.match(hang.pipe(Option.filter((hung) => hung.parent === edge.from)), {
    onNone: () => ({ from, part: "line" }),
    onSome: (hung) =>
      Option.match(hung.bend, {
        onNone: () => ({ from, part: "along" }),
        onSome: (bend) => ({ from: bend, part: "branch" }),
      }),
  });

/**
 * The trunk of each comb: one stroke from its node to where its last branch
 * leaves or its last item on the trunk sits, leading to every item hung on
 * the comb.
 */
const trunksOf = (
  edges: readonly RoadmapEdge[],
  places: ReadonlyMap<string, PartedPlace>
): readonly PlacedEdge[] =>
  [...places].flatMap(([id, place]) => {
    const hung = edges.filter(
      (edge) =>
        edge.from === id &&
        Option.exists(
          Option.flatMap(
            Option.fromNullishOr(places.get(edge.to)),
            ({ hang }) => hang
          ),
          (hang) => hang.parent === id
        )
    );
    return Option.toArray(
      Option.all({
        end: place.trunkEnd,
        first: Array.head(hung),
      })
    ).map(({ end, first }): PlacedEdge => ({
      from: place.at,
      id: `${id}->trunk`,
      kind: first.kind,
      part: "trunk",
      sourceId: id,
      targetIds: [first.to, ...hung.slice(1).map((edge) => edge.to)],
      to: end,
    }));
  });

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
  const places = partedPlaces(placesOf(nodes, edges, spans));
  const unseparated = nodes.flatMap((node) =>
    Option.toArray(
      Option.map(
        Option.fromNullishOr(places.get(node.id)),
        ({ at }): PlacedNode => ({ node, ...at })
      )
    )
  );
  const placed = separateBoxes(unseparated, SEPARATION_BOX, SEPARATION_ROUNDS);
  const sectors = sectorsOf(spans, unseparated, categories);

  const byId = new Map(placed.map((entry) => [entry.node.id, entry]));
  const placeOf = (id: string): Option.Option<PlacedNode> =>
    Option.fromNullishOr(byId.get(id));
  const placedEdges = edges.flatMap((edge) =>
    Option.toArray(
      Option.zipWith(
        placeOf(edge.from),
        placeOf(edge.to),
        (from, to): PlacedEdge => ({
          ...strokeOf(
            edge,
            { x: from.x, y: from.y },
            Option.flatMap(
              Option.fromNullishOr(places.get(edge.to)),
              (place) => place.hang
            )
          ),
          id: `${edge.from}->${edge.to}`,
          kind: edge.kind,
          sourceId: edge.from,
          targetIds: [edge.to],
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
    edges: [...trunksOf(edges, places), ...placedEdges],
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

/** The lines the map draws: every one but those a trunk already draws. */
export const drawnEdgesOf = (
  edges: readonly PlacedEdge[]
): readonly PlacedEdge[] => edges.filter((edge) => edge.part !== "along");

/**
 * Whether `edge` touches the item `id`: it leaves from it or leads to it, so
 * a trunk touches every item hung on it.
 */
export const touchesItem = (edge: PlacedEdge, id: string): boolean =>
  edge.sourceId === id || edge.targetIds.includes(id);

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
