import { Array, Option, pipe, Record, Schema } from "effect";
import type { SectorToLabel } from "./category-label.ts";
import { labelHalfSize, placeCategoryLabels } from "./category-label.ts";
import type { Comb, CombItem, CombRows } from "./comb.ts";
import { combOf } from "./comb.ts";
import { drawHandLine } from "./hand-line.shape.ts";
import { cornersOf, isWithin, pointAt, shift } from "./map-geometry.ts";
import {
  BOUNDS_PADDING,
  ARC_SAMPLES,
  CATEGORY_GAP,
  CATEGORY_LABEL,
  COMB_ARCH,
  COMB_GROUP_GAP,
  COMB_UPRIGHT,
  LABEL_HALF_WIDTH,
  NODE_SIZE,
  PACKING_SEARCH,
  RINGS,
  SECTOR_RADII,
  SEPARATION_BOX,
  SEPARATION_HALF,
  SEPARATION_REACH,
  SEPARATION_ROUNDS,
  SMALLEST_SCREEN,
} from "./map.tuning.ts";
import type { PackBlock, PackLink, PackRun } from "./packing.ts";
import { pullsOf } from "./packing.ts";
import { separateBoxes } from "./separation.ts";
import { pixelsPerUnit } from "./viewport.ts";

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
  | "life";

export interface Track {
  readonly category: CategoryId;
  readonly id: TrackId;
  readonly label: string;
}

/**
 * How deep a node sits in its track: 0 is the hub every category starts
 * from, 1 the lesson that opens each track, and a larger tier one step
 * further in. A node no comb holds sits on the ring its tier names at the
 * least, further out where an item before it lies past that ring or its box
 * would not fit inside its angle there, and a node a comb holds sits where
 * the comb puts it.
 */
export type Tier = typeof TierSchema.Type;

const TierSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6]);

/** Every tier, from the hub outward, each one more than the last. */
export const TIERS = TierSchema.literals;

/** Whether `tier` is the hub's, the first of `TIERS`. */
const isHubTier = (tier: Tier): boolean => tier === TIERS[0];

/**
 * The least distance a node of `tier` sits from the hub, in graph units: the
 * hub on the centre, the first tier on the first ring, and each tier
 * after it one ring's step beyond the tier inside it.
 */
const ringRadiusOf = (tier: Tier): number => {
  if (isHubTier(tier)) {
    return 0;
  }
  return RINGS.first + (tier - 1) * RINGS.step;
};

/**
 * The part a node plays on the map: the hub, a lesson the guide speaks, or a
 * step whose status the student marks.
 */
export type NodeRole = "hub" | "lesson" | "step";

const ROLE_OF_MODE = {
  dialog: "lesson",
  progress: "step",
  reflection: "step",
} satisfies Record<NodeMode["kind"], NodeRole>;

export const nodeRoleOf = (node: {
  readonly mode: NodeMode;
  readonly tier: Tier;
}): NodeRole => {
  if (isHubTier(node.tier)) {
    return "hub";
  }
  return ROLE_OF_MODE[node.mode.kind];
};
/**
 * Items the guide sets out in one bubble, each on a line of its own, in the
 * order they are read.
 */
export interface LessonList {
  readonly items: Array.NonEmptyReadonlyArray<string>;
  readonly kind: "list";
}

/**
 * A diagram the guide shows in one bubble, written in Mermaid. `name` names
 * the SVG drawn from `source` that sits beside the lessons, and `description`
 * says in words what the diagram shows, for a reader who cannot see it.
 * `shown`, where given, lists the Mermaid ids of the nodes and subgraphs this
 * line shows, so lines that repeat one diagram build it up a step at a time;
 * an edge shows once both its ends do. Without it the whole diagram shows.
 * `note`, where given, is what the owner adds about the diagram, shown under
 * its description.
 */
export interface LessonDiagram {
  readonly description: string;
  readonly kind: "mermaid";
  readonly name: string;
  readonly note?: string;
  readonly shown?: Array.NonEmptyReadonlyArray<string>;
  readonly source: string;
}

/**
 * A paragraph the owner chose to set apart as a sentence to remember, shown
 * large in the middle of the card.
 */
export interface LessonStatement {
  readonly kind: "statement";
  readonly text: string;
}

/**
 * A paragraph that quotes someone, shown as a quotation with `source` naming
 * who said or wrote it.
 */
export interface LessonQuote {
  readonly kind: "quote";
  readonly source: string;
  readonly text: string;
}

/**
 * A paragraph the owner wrote as a concrete example of the point around it,
 * shown in a box of its own under a label saying it is an example.
 */
export interface LessonExample {
  readonly kind: "example";
  readonly text: string;
}

/** One of the things a comparison sets side by side: its name and what it says about it. */
interface LessonComparisonSide {
  readonly heading: string;
  readonly items: Array.NonEmptyReadonlyArray<string>;
}

/**
 * Two or more ideas or choices set side by side, each under its own heading,
 * in no order of rank, so the reader sees where they differ. `note`, where
 * given, says what holds across all of them, under the sides.
 */
export interface LessonComparison {
  readonly kind: "comparison";
  readonly note?: string;
  readonly sides: readonly [
    LessonComparisonSide,
    LessonComparisonSide,
    ...LessonComparisonSide[],
  ];
}

/**
 * A piece of code the guide shows, set in monospace as written, with
 * `description` saying in words what it does, and `language` naming what it
 * is written in.
 */
export interface LessonCode {
  readonly description: string;
  readonly kind: "code";
  readonly language: string;
  readonly source: string;
}

/**
 * A question the guide puts to the reader, with the owner's own thinking on
 * it, `answer`, a paragraph to a line, which the reader opens if they want
 * to. Nothing marks a reply right or wrong, and none is asked for.
 */
export interface LessonQuestion {
  readonly answer: Array.NonEmptyReadonlyArray<string>;
  readonly kind: "question";
  readonly question: string;
}

/**
 * The materials a lesson can hand the reader to work with, each one built
 * into the app: `contrast` lets the reader pick a text and a background
 * colour and see their contrast against the WCAG criteria, and `sharing`
 * lets them choose how far two forms are shared and see how far a change
 * to them reaches.
 */
export type InteractiveName = "contrast" | "sharing";

/**
 * A material the reader works with inside the lesson, named from the ones
 * built into the app, with `description` saying in words what it lets them
 * try. `note`, where given, is what the owner adds about the material, shown
 * under its description.
 */
export interface LessonInteractive {
  readonly description: string;
  readonly kind: "interactive";
  readonly name: InteractiveName;
  readonly note?: string;
}

/**
 * What one bubble of a lesson holds: a paragraph, a sentence set apart, a
 * quotation, an example, a list of items, a comparison, code, a question
 * with the owner's thinking on it, a material to work with, or a diagram.
 */
export type LessonLine =
  | string
  | LessonStatement
  | LessonQuote
  | LessonExample
  | LessonList
  | LessonComparison
  | LessonCode
  | LessonQuestion
  | LessonInteractive
  | LessonDiagram;

/** The lines of a lesson, which always has a first line to show. */
export type LessonLines = Array.NonEmptyReadonlyArray<LessonLine>;

/**
 * How an item is worked through. The student marks a progress item's status
 * themselves as they learn or practise it. A reflection item is a prompt for
 * experience or reflection, which the student marks as touched once they have
 * touched it or thought about it, and which is never done. A dialog item is a
 * short lesson whose lines the guide speaks one at a time.
 */
export type NodeMode =
  | { readonly kind: "progress" }
  | { readonly kind: "reflection" }
  | { readonly kind: "dialog"; readonly lines: LessonLines };

/** The kinds of item the student marks in the status picker. */
export type MarkedKind = Exclude<NodeMode["kind"], "dialog">;

/**
 * How a node lays out the items it leads to: on the next ring out, sharing
 * its angle around the hub, or hung on a comb just outside its own box, one
 * item a side in each row or, on a wide comb, two. An arch hangs them on one
 * row bent around the hub, over the branches beside it. The line to an arch
 * runs up the middle of the angle it shares with them, so two of them have to
 * part there, and its node must hang on no comb.
 */
type Branches = "ring" | "comb" | "wide-comb" | "arch";

/** How the rows of a comb stand, for each kind of branches that hangs one. */
const COMB_ROWS = {
  arch: Option.some({ ...COMB_ARCH, branchesFrom: "arch" }),
  comb: Option.some({ branchesFrom: "trunk", perSide: 1 }),
  ring: Option.none(),
  "wide-comb": Option.some({ branchesFrom: "bus", perSide: 2 }),
} satisfies Record<Branches, Option.Option<CombRows>>;

const combRowsOf = ({
  branches = "ring",
}: RoadmapNode): Option.Option<CombRows> => COMB_ROWS[branches];

/** Whether `node` hangs its items on an arch over the branches beside it. */
const isArch = (node: RoadmapNode): boolean => node.branches === "arch";

/** A page outside the app that the owner recommends reading for an item. */
export interface ItemLink {
  readonly label: string;
  readonly url: `https://${string}`;
}

export interface RoadmapNode {
  /** How the items this node leads to are laid out; on the next ring where left out. */
  readonly branches?: Branches;
  readonly category: CategoryId;
  readonly id: string;
  /** The reading the owner recommends for the item, listed in its detail card. */
  readonly links?: Array.NonEmptyReadonlyArray<ItemLink>;
  readonly mode: NodeMode;
  readonly summary: string;
  readonly tier: Tier;
  readonly timing: string;
  readonly title: string;
  readonly track: TrackId;
}

/**
 * How an edge joins two items. `next` leads on to the item recommended after
 * the one it leaves. `either` joins an item listed under more than one parent
 * to each of them, and lays the item out under each.
 */
type EdgeKind = "next" | "either";

export interface RoadmapEdge {
  readonly from: string;
  readonly kind: EdgeKind;
  readonly to: string;
}

export interface Point {
  readonly x: number;
  readonly y: number;
}

/**
 * One box of a node on the map. A node listed under several parents has a
 * box under each, told apart by `key`; `parentId` names the node whose comb
 * holds the box, where one does.
 */
export interface PlacedNode extends Point {
  readonly key: string;
  readonly node: RoadmapNode;
  readonly parentId: Option.Option<string>;
  /**
   * The keys of the boxes this box is laid out from: the box whose comb
   * holds it, or else each box of the items before it in its track, and none
   * for a box laid out from no other.
   */
  readonly parentKeys: readonly string[];
  /**
   * The track the box sits in: that of the comb it hangs on, which is
   * another track's where the item is shared with it, or its own item's
   * where it hangs on no comb.
   */
  readonly track: TrackId;
}

export interface PlacedEdge {
  readonly from: Point;
  readonly id: string;
  readonly kind: EdgeKind;
  readonly sourceId: string;
  /** The key of the box the line leaves, or whose comb it is part of. */
  readonly sourceKey: string;
  /**
   * The items the line leads to: the one it reaches, or, for a trunk, every
   * item hung on its comb.
   */
  readonly targetIds: Array.NonEmptyReadonlyArray<string>;
  /** The keys of the boxes of `targetIds` the line leads to, in their order. */
  readonly targetKeys: Array.NonEmptyReadonlyArray<string>;
  readonly to: Point;
  /** Which stroke the line is drawn as. */
  readonly part: EdgePart;
}

/**
 * How a line is drawn: on its own between two items, as the trunk or a bus
 * a comb's branches leave from, or as one branch off a trunk or a bus.
 */
type EdgePart = "line" | "trunk" | "branch";

export interface Bounds {
  readonly height: number;
  readonly width: number;
  readonly x: number;
  readonly y: number;
}

/**
 * The ring segment behind one category's tracks, from `inner` to `outer` and
 * clockwise from the angle `from` to `to` in radians, with the category's
 * name written at `labelAt`: inside it at the clear spot with the most room
 * for the name, and else outside it at its middle angle.
 */
export interface CategorySector {
  readonly category: CategoryId;
  readonly from: number;
  readonly inner: number;
  readonly label: string;
  readonly labelAt: Point;
  /** The outer edge of the furthest of `steps`. */
  readonly outer: number;
  /**
   * The outer edge track by track, clockwise from `from` to `to`, each
   * reaching past the furthest of the category's boxes with a corner inside
   * that track's angle, so a block that spills across from a neighbouring
   * track raises this part too, while a track that reaches far out does not
   * widen the others'.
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
  /** The size, in graph units, every category's name is drawn at at most. */
  readonly categoryLabelSize: number;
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

const QUARTER_TURN = Math.PI / 2;

/** Straight up from the hub, where the first track is centred. */
const TOP = -QUARTER_TURN;

const sumOf = (values: readonly number[]): number =>
  values.reduce((sum, value) => sum + value, 0);

/**
 * Gives every track but the hub's an angle in proportion to the room
 * `weightOf` gives it, clockwise in the order `tracks` lists them from the
 * first, which is centred on the top, with a gap of `CATEGORY_GAP` wherever
 * one category's tracks end and the next one's begin, so each category holds
 * one sector of its own.
 */
const trackSpansOf = (
  tracks: readonly Track[],
  weightOf: (track: Track) => number
): readonly TrackSpan[] => {
  const branches = tracks.filter((track) => track.id !== "start");
  const gapsBefore = Array.zipWith(
    branches,
    Array.rotate(branches, 1),
    (track, before) => Number(track.category !== before.category) * CATEGORY_GAP
  );
  const weights = branches.map(weightOf);
  const share = (2 * Math.PI - sumOf(gapsBefore)) / sumOf(weights);
  const gapAtTop = sumOf(gapsBefore.slice(0, 1));
  const [, spans] = Array.mapAccum(
    Array.zip(branches, Array.zip(gapsBefore, weights)),
    TOP - gapAtTop - (share * sumOf(weights.slice(0, 1))) / 2,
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

const HUB_SPAN: Span = { from: TOP, to: TOP };

/** How a box hangs from the box keyed `parent`, whose comb holds it: on a branch that leaves the trunk or a bus at `bend`. */
interface Hang {
  readonly bend: Point;
  readonly parent: string;
  /** The id of the node whose box `parent` is. */
  readonly parentId: string;
}

/**
 * Where one box of a node sits, the angle around the hub its branches
 * share, and the direction a comb hung from it faces. A box on a comb also
 * carries how it hangs there, and a box with a comb of its own where that
 * comb's trunk ends and the buses across its rows. `root` is the box whose
 * comb it hangs from at any depth, or the box itself.
 */
interface NodePlace {
  readonly at: Point;
  readonly buses: readonly PlacedBus[];
  readonly facing: number;
  readonly hang: Option.Option<Hang>;
  readonly id: string;
  /** The keys of the boxes it is laid out from, as `PlacedNode` names them. */
  readonly parentKeys: readonly string[];
  readonly root: string;
  readonly span: Span;
  /** The track whose comb the box hangs on, or its own item's where it hangs on none. */
  readonly track: TrackId;
  readonly trunkEnd: Option.Option<Point>;
}

/** A bus across a comb's row, and the items hung on it. */
interface PlacedBus {
  readonly from: Point;
  readonly targetIds: readonly string[];
  readonly to: Point;
}

const CENTRE: Point = { x: 0, y: 0 };

/** Whether `left` and `right` hold the same ids, in any order. */
const isSameSet = (
  left: readonly string[],
  right: readonly string[]
): boolean =>
  left.every((id) => right.includes(id)) &&
  right.every((id) => left.includes(id));

/** How far `point` lies to the clockwise side of the line through the hub in the direction `unit`. */
const sideOf = (unit: Point, point: Point): number =>
  unit.x * point.y - unit.y * point.x;

/**
 * How far a box, with the gap kept round it, reaches across the line through
 * the hub in the direction `unit` from its centre.
 */
const reachAcross = (unit: Point): number =>
  Math.abs(unit.y) * SEPARATION_HALF.width +
  Math.abs(unit.x) * SEPARATION_HALF.height;

/**
 * How far a block whose boxes sit at `members` moves out from the hub along
 * the middle of `span` so that every box, with the gap kept round it, lies
 * inside `span` seen from the hub. A box's angle nears the middle as the
 * block moves out, so the distance is the least one at which the last box
 * comes inside; a block already inside stays where it is. A span wider than
 * a half turn is held to the half turn around its middle, and the hub's,
 * which has no width, moves nothing.
 */
const pushOutOf = (span: Span, members: readonly Point[]): Point => {
  if (span.to === span.from) {
    return CENTRE;
  }
  const middle = (span.from + span.to) / 2;
  const half = Math.min((span.to - span.from) / 2, QUARTER_TURN);
  const first = pointAt(1, middle - half);
  const last = pointAt(1, middle + half);
  // How far each edge's side of the wedge grows per unit the block moves out.
  const gain = Math.sin(half);
  const distance = Math.max(
    0,
    ...members.flatMap((at) => [
      (reachAcross(first) - sideOf(first, at)) / gain,
      (reachAcross(last) + sideOf(last, at)) / gain,
    ])
  );
  return pointAt(distance, middle);
};

/**
 * How the items of a roadmap lead on to each other on the map: the items each
 * one is laid out from and lays out, the comb it hangs them on, and the room
 * across that its branches take, counted in boxes.
 */
interface Tree {
  readonly combFor: (
    node: RoadmapNode,
    rows: CombRows,
    centre: Point,
    facing: number
  ) => Comb;
  readonly predecessorsOf: (node: RoadmapNode) => readonly RoadmapNode[];
  readonly successorsOf: (node: RoadmapNode) => readonly RoadmapNode[];
  readonly weightOf: (node: RoadmapNode) => number;
}

/** What `keyOf` reads off each `either` edge in `edges`, in their order. */
export const readEitherEdges = <A>(
  edges: readonly RoadmapEdge[],
  keyOf: (edge: RoadmapEdge) => A
): readonly A[] =>
  edges.flatMap((edge) =>
    Option.liftPredicate(edge, ({ kind }) => kind === "either").pipe(
      Option.map(keyOf),
      Option.toArray
    )
  );

/**
 * The tree `nodes` and `edges` lay out. A comb's room is measured with the
 * comb hung up from the hub, where its branches spread across the ring.
 */
const treeOf = (
  nodes: readonly RoadmapNode[],
  edges: readonly RoadmapEdge[]
): Tree => {
  const byId = new Map(
    nodes.map((node): readonly [string, RoadmapNode] => [node.id, node])
  );
  const nodesOf = (ids: readonly string[]): readonly RoadmapNode[] =>
    ids.flatMap((id) => Option.toArray(Option.fromNullishOr(byId.get(id))));
  const sharedListings = new Set(
    readEitherEdges(edges, (edge) => `${edge.from}->${edge.to}`)
  );
  /**
   * Whether `to` is laid out from `from`: in the same track, or on a comb
   * `from` hangs in another, where an `either` edge joins them, as it joins
   * every parent of an item listed under several.
   */
  const laysOut = (from: RoadmapNode, to: RoadmapNode): boolean =>
    from.track === to.track ||
    (Option.isSome(combRowsOf(from)) &&
      sharedListings.has(`${from.id}->${to.id}`));
  const edgesTo = Array.groupBy(edges, (edge) => edge.to);
  const edgesFrom = Array.groupBy(edges, (edge) => edge.from);
  const endsOf = (
    found: Option.Option<readonly RoadmapEdge[]>,
    end: (edge: RoadmapEdge) => string
  ): readonly string[] =>
    Option.toArray(found).flatMap((list) => list.map(end));
  const predecessorsOf = (node: RoadmapNode): readonly RoadmapNode[] =>
    nodesOf(endsOf(Record.get(edgesTo, node.id), (edge) => edge.from)).filter(
      (parent) => laysOut(parent, node)
    );
  const successorsOf = (node: RoadmapNode): readonly RoadmapNode[] =>
    nodesOf(endsOf(Record.get(edgesFrom, node.id), (edge) => edge.to)).filter(
      (next) => laysOut(node, next)
    );
  const combFor = (
    node: RoadmapNode,
    rows: CombRows,
    centre: Point,
    facing: number
  ): Comb => {
    /** The boxes on the comb of `item` at any depth, seen from its box's centre. */
    const boxesUnder = (item: RoadmapNode): readonly Point[] =>
      Option.toArray(combRowsOf(item)).flatMap((own) =>
        Array.zip(
          successorsOf(item),
          combFor(item, own, CENTRE, facing).places
        ).flatMap(([next, { at }]) => [
          at,
          ...boxesUnder(next).map((box) => shift(box, at)),
        ])
      );
    return combOf(
      centre,
      facing,
      successorsOf(node).map((next): CombItem => ({
        boxesUnder: () => boxesUnder(next),
        ownReach: combRowsOf(next).pipe(
          Option.flatMap((own) =>
            Option.liftPredicate(
              successorsOf(next),
              Array.isReadonlyArrayNonEmpty
            ).pipe(Option.map(() => combFor(next, own, CENTRE, facing).reach))
          )
        ),
      })),
      {
        box: SEPARATION_BOX,
        groupGap: COMB_GROUP_GAP,
        rows,
        upright: COMB_UPRIGHT,
      }
    );
  };
  const weightOf = (node: RoadmapNode): number =>
    Array.match(successorsOf(node), {
      onEmpty: () => 1,
      onNonEmpty: (next) =>
        Option.match(combRowsOf(node), {
          onNone: () =>
            // An arch stands over the branches beside it, so the two share one room.
            Math.max(
              ...[true, false].map((isArched) =>
                sumOf(
                  next.flatMap((branch) => {
                    if (isArch(branch) !== isArched) {
                      return [];
                    }
                    return [weightOf(branch)];
                  })
                )
              )
            ),
          onSome: (rows) => {
            const { left, right } = combFor(node, rows, CENTRE, TOP).reach;
            return (left + right) / SEPARATION_BOX.width;
          },
        }),
    });
  return { combFor, predecessorsOf, successorsOf, weightOf };
};

/**
 * Places the boxes of nodes from the centre outward, in the order of their
 * tiers, keyed by the node's id for its first box and by `${id}@${parent box
 * key}` for each further one. A node whose predecessors hang their branches
 * on combs, in its track or, where an `either` edge joins them, in another,
 * gets a box on the comb of every box of every such predecessor, facing away
 * from the hub, so an item listed under several parents appears under each of
 * them. Any other node gets one box: it takes its track's span where nothing
 * before it in the track leads to it, else the angle its predecessors' boxes
 * cover together. Nodes that share those predecessors split that angle,
 * arches among themselves and the others among themselves, so an arch stands
 * over the others, in the order `nodes` lists them, each in proportion to the
 * room its branches take across, counted in boxes, and sit in the middle of
 * their share on their tier's ring, or a ring's step past the furthest of
 * their predecessors where that lies further out, and further out still where
 * the box would not fit inside its share there.
 */
const placesOf = (
  nodes: readonly RoadmapNode[],
  { combFor, predecessorsOf, successorsOf, weightOf }: Tree,
  spans: readonly TrackSpan[]
): ReadonlyMap<string, NodePlace> => {
  const ids = (list: readonly RoadmapNode[]) => list.map((entry) => entry.id);
  return Array.reduce(
    nodes.toSorted((left, right) => left.tier - right.tier),
    new Map<string, NodePlace>(),
    (placed, node) => {
      const parentNodes = predecessorsOf(node);
      const boxesOf = (parent: RoadmapNode) =>
        [...placed].filter(([, place]) => place.id === parent.id);
      const placeAt = (
        at: Point,
        facing: number,
        rest: Pick<NodePlace, "hang" | "parentKeys" | "root" | "span" | "track">
      ): NodePlace => {
        const own = Option.map(combRowsOf(node), (rows) =>
          combFor(node, rows, at, facing)
        );
        const successors = successorsOf(node);
        return {
          ...rest,
          at,
          buses: own.pipe(
            Option.map((comb) =>
              comb.buses.map((bus): PlacedBus => ({
                from: bus.from,
                targetIds: bus.items.flatMap((item) =>
                  Option.toArray(
                    Array.get(successors, item).pipe(
                      Option.map((next) => next.id)
                    )
                  )
                ),
                to: bus.to,
              }))
            ),
            Option.getOrElse((): readonly PlacedBus[] => [])
          ),
          facing,
          id: node.id,
          trunkEnd: own.pipe(Option.map((comb) => comb.trunkEnd)),
        };
      };
      const onCombs = parentNodes.flatMap((parent) =>
        boxesOf(parent).flatMap(([parentKey, place]) =>
          Option.toArray(
            Option.flatMap(combRowsOf(parent), (rows) =>
              Option.map(
                Array.findFirst(
                  Array.zip(
                    successorsOf(parent),
                    combFor(parent, rows, place.at, place.facing).places
                  ),
                  ([next]) => next === node
                ),
                ([, spot]) => ({ parent: parent.id, parentKey, place, spot })
              )
            )
          )
        )
      );
      if (Array.isReadonlyArrayNonEmpty(onCombs)) {
        // The first box takes the node's id, and each further one adds the
        // key of the box it hangs from.
        const [first, ...rest] = onCombs;
        const entryOf = (
          key: string,
          spot: typeof first
        ): readonly [string, typeof first] => [key, spot];
        return Array.reduce(
          [
            entryOf(node.id, first),
            ...rest.map((spot) =>
              entryOf(`${node.id}@${spot.parentKey}`, spot)
            ),
          ],
          placed,
          (into, [key, { parent, parentKey, place, spot }]) =>
            into.set(
              key,
              placeAt(spot.at, place.facing, {
                hang: Option.some({
                  bend: spot.bend,
                  parent: parentKey,
                  parentId: parent,
                }),
                parentKeys: [parentKey],
                root: place.root,
                span: place.span,
                track: place.track,
              })
            )
        );
      }
      const parentBoxes = parentNodes.flatMap(boxesOf);
      const parents = parentBoxes.map(([, place]) => place);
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
          isArch(other) === isArch(node) &&
          isSameSet(ids(predecessorsOf(other)), ids(parentNodes))
      );
      const weights = siblings.map(weightOf);
      const unit = (room.to - room.from) / sumOf(weights);
      const index = siblings.indexOf(node);
      const from = room.from + unit * sumOf(weights.slice(0, index));
      const span = { from, to: from + unit * weightOf(node) };
      const angle = (span.from + span.to) / 2;
      const onRing = pointAt(
        Math.max(
          ringRadiusOf(node.tier),
          ...parents.map(({ at }) => Math.hypot(at.x, at.y) + RINGS.step)
        ),
        angle
      );
      return placed.set(
        node.id,
        placeAt(shift(onRing, pushOutOf(span, [onRing])), angle, {
          hang: Option.none(),
          parentKeys: parentBoxes.map(([key]) => key),
          root: node.id,
          span,
          track: node.track,
        })
      );
    }
  );
};

/**
 * Where a box sits once its block has moved, how it hangs and ends its own
 * comb there, and the index of the block it moves with.
 */
interface PushedPlace {
  readonly at: Point;
  readonly block: number;
  readonly buses: readonly PlacedBus[];
  readonly hang: Option.Option<Hang>;
  readonly id: string;
  readonly parentKeys: readonly string[];
  readonly track: TrackId;
  readonly trunkEnd: Option.Option<Point>;
}

/** One box of a block, its key, and where it came in the order the boxes were placed. */
interface BlockMember {
  readonly index: number;
  readonly key: string;
  readonly place: NodePlace;
}

/**
 * The boxes that move together: a comb's root, first, and everything hung on
 * it at any depth, and how far the block moves straight out from the hub to
 * lie inside the angle its root box takes around the hub, which lies inside
 * its track's part of its category's sector.
 */
interface Block {
  readonly members: Array.NonEmptyReadonlyArray<BlockMember>;
  readonly push: Point;
}

/**
 * Groups the boxes into blocks and moves each block out until it lies inside
 * its root's angle. Siblings split their predecessors' angle without overlap,
 * so their blocks, moved, do not overlap either, but an arch shares that angle
 * with the siblings beside it, and its block can still overlap theirs.
 */
const blocksOf = (places: ReadonlyMap<string, NodePlace>): readonly Block[] =>
  Object.values(
    Array.groupBy(
      [...places].map(([key, place], index): BlockMember => ({
        index,
        key,
        place,
      })),
      ({ place }) => place.root
    )
  ).map((members) => ({
    members,
    push: pushOutOf(
      Array.headNonEmpty(members).place.span,
      members.map(({ place }) => place.at)
    ),
  }));

/**
 * How far each block moves out from the hub before the packing. A block whose
 * root `isOver` picks stands over the other blocks of its track, so it starts
 * past the furthest of their boxes as they stand before any such move, clear
 * of every block `isOver` does not pick.
 */
const pushesOf = (
  blocks: readonly Block[],
  isOver: (id: string) => boolean
): readonly Point[] =>
  blocks.map((block) => {
    const root = Array.headNonEmpty(block.members).place;
    if (!isOver(root.id)) {
      return block.push;
    }
    const unit = pointAt(1, root.facing);
    const furthest = Math.max(
      0,
      ...blocks.flatMap((other) =>
        other.members.flatMap(({ place }) => {
          if (other === block || place.track !== root.track) {
            return [];
          }
          const at = shift(place.at, other.push);
          return [Math.hypot(at.x, at.y)];
        })
      )
    );
    const nearest = Math.min(
      ...block.members.map(({ place }) => {
        const at = shift(place.at, block.push);
        return at.x * unit.x + at.y * unit.y;
      })
    );
    return shift(
      block.push,
      pointAt(Math.max(0, furthest + SEPARATION_REACH - nearest), root.facing)
    );
  });

/**
 * Moves every box of each block by that block's offset in `offsets`, with
 * its trunk, buses and bends. The boxes keep the order they were placed in,
 * so a node's first box stays first.
 */
const shiftedPlaces = (
  blocks: readonly Block[],
  offsets: readonly Point[]
): ReadonlyMap<string, PushedPlace> =>
  new Map(
    Array.zip(blocks, offsets)
      .flatMap(([{ members }, by], block) =>
        members.map(({ index, key, place }) => ({
          entry: [
            key,
            {
              at: shift(place.at, by),
              block,
              buses: place.buses.map((bus): PlacedBus => ({
                ...bus,
                from: shift(bus.from, by),
                to: shift(bus.to, by),
              })),
              hang: place.hang.pipe(
                Option.map((hang): Hang => ({
                  ...hang,
                  bend: shift(hang.bend, by),
                }))
              ),
              id: place.id,
              parentKeys: place.parentKeys,
              track: place.track,
              trunkEnd: place.trunkEnd.pipe(
                Option.map((end) => shift(end, by))
              ),
            },
          ] satisfies readonly [string, PushedPlace],
          index,
        }))
      )
      .toSorted((left, right) => left.index - right.index)
      .map(({ entry }) => entry)
  );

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
        .flatMap(({ track, x, y }) => {
          if (!tracks.some((span) => span.track.id === track)) {
            return [];
          }
          return [Math.hypot(x, y)];
        })
        .toSorted((left, right) => right - left)
    ),
    (furthest) => furthest + SECTOR_RADII.beyondOutermost
  );

/** Whether some corner of the box centred on `centre` lies inside `span` seen from the hub. */
const reachesInto = (span: Span, centre: Point): boolean =>
  cornersOf(centre, NODE_SIZE).some((corner) => isWithin(span, corner));

const sectorsOf = (
  spans: readonly TrackSpan[],
  placed: readonly PlacedNode[],
  categories: readonly Category[]
): readonly SectorToLabel[] =>
  categories.flatMap((category) => {
    const own = spans.filter((span) => span.track.category === category.id);
    return Option.toArray(
      Option.all({
        first: Array.head(own),
        last: Array.last(own),
        outer: reachOver(placed, own),
      })
    ).map(({ first, last, outer }): SectorToLabel => {
      const stepOf = (span: TrackSpan): SectorStep => ({
        from: span.from,
        outer: Option.getOrElse(
          reachOver(
            placed.filter((box) => reachesInto(span, box)),
            own
          ),
          () => outer
        ),
        to: span.to,
      });
      return {
        category: category.id,
        from: first.from,
        inner: SECTOR_RADII.inner,
        label: category.label,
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

/** Points along a sector's outer arc, which the bounds must hold. */
const arcExtents = (sector: SectorToLabel): readonly Extent[] =>
  sector.steps.flatMap((part) =>
    Array.makeBy(ARC_SAMPLES + 1, (step) => ({
      halfHeight: 0,
      halfWidth: 0,
      ...pointAt(
        part.outer,
        part.from + ((part.to - part.from) * step) / ARC_SAMPLES
      ),
    }))
  );

/** The extents a sector adds: points along its outer arc, and its label's box. */
const sectorExtents = (
  sector: CategorySector,
  labelSize: number
): readonly Extent[] => [
  ...arcExtents(sector),
  {
    halfHeight: labelHalfSize(sector.label, labelSize).height,
    halfWidth: labelHalfSize(sector.label, labelSize).width,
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

/** A trunk or bus, and the block that carries it. */
interface Trunk {
  readonly block: number;
  readonly edge: PlacedEdge;
}

/**
 * A line between two boxes, branch or line on its own as `part` names it,
 * and the blocks that carry its two ends.
 */
interface Stroke {
  readonly edge: PlacedEdge;
  readonly fromBlock: number;
  readonly part: Exclude<EdgePart, "trunk">;
  readonly toBlock: number;
}

/** A box hung on a comb: its item's id and its own key. */
interface HungBox {
  readonly id: string;
  readonly key: string;
}

/** A box, and the block it moves with. */
interface BlockBox extends PlacedNode {
  readonly block: number;
}

/**
 * The trunk of each box's comb, one stroke from the box to where its last
 * row hangs, and each bus across a row, each leading to every item hung on
 * it.
 */
const trunksOf = (
  places: ReadonlyMap<string, PushedPlace>
): readonly Trunk[] => {
  const hungFrom = Array.groupBy(
    [...places].flatMap(([hungKey, place]) =>
      Option.toArray(place.hang).map(
        (hang): HungBox & { readonly parent: string } => ({
          id: place.id,
          key: hungKey,
          parent: hang.parent,
        })
      )
    ),
    ({ parent }) => parent
  );
  return [...places].flatMap(([key, place]) => {
    const hung = Option.getOrElse(
      Record.get(hungFrom, key),
      (): readonly HungBox[] => []
    );
    const strokeTo = (
      id: string,
      from: Point,
      to: Point,
      targets: readonly HungBox[]
    ): readonly Trunk[] =>
      Option.toArray(
        Option.liftPredicate(targets, Array.isReadonlyArrayNonEmpty)
      ).map((found): Trunk => ({
        block: place.block,
        edge: {
          from,
          id,
          kind: "next",
          part: "trunk",
          sourceId: place.id,
          sourceKey: key,
          targetIds: pipe(
            found,
            Array.map((target) => target.id)
          ),
          targetKeys: pipe(
            found,
            Array.map((target) => target.key)
          ),
          to,
        },
      }));
    return Option.toArray(place.trunkEnd).flatMap((end) => [
      ...strokeTo(`${key}->trunk`, place.at, end, hung),
      ...place.buses.flatMap((bus, index) =>
        strokeTo(
          `${key}->bus-${index}`,
          bus.from,
          bus.to,
          bus.targetIds.flatMap((id) =>
            Option.toArray(Array.findFirst(hung, (other) => other.id === id))
          )
        )
      ),
    ]);
  });
};

/**
 * The line of each edge into each box of the item it leads to: a branch from
 * the bend on its comb where the edge's first item hangs it there, and else
 * a line on its own from each box of the first item that holds no box of the
 * target on a comb of its own, since one that does leads to that box
 * instead. `boxes` gives where each box is drawn.
 */
const linesOf = (
  edges: readonly RoadmapEdge[],
  places: ReadonlyMap<string, PushedPlace>,
  boxes: readonly BlockBox[]
): readonly Stroke[] => {
  const boxesOf = (id: string) => boxes.filter((box) => box.node.id === id);
  // Each item hung on a comb, with the key of the box whose comb holds it.
  const hangings = new Set(
    [...places.values()].flatMap((place) =>
      Option.toArray(place.hang).map((hang) => `${place.id}->${hang.parent}`)
    )
  );
  return edges.flatMap((edge) =>
    boxesOf(edge.to).flatMap((target): readonly Stroke[] => {
      const line = (
        from: Point,
        fromBlock: number,
        sourceKey: string,
        part: Stroke["part"]
      ): Stroke => ({
        edge: {
          from,
          id: `${sourceKey}->${target.key}`,
          kind: edge.kind,
          part,
          sourceId: edge.from,
          sourceKey,
          targetIds: [edge.to],
          targetKeys: [target.key],
          to: { x: target.x, y: target.y },
        },
        fromBlock,
        part,
        toBlock: target.block,
      });
      const fromEachBox = (): readonly Stroke[] =>
        boxesOf(edge.from)
          .filter((source) => !hangings.has(`${edge.to}->${source.key}`))
          .map((source) =>
            line({ x: source.x, y: source.y }, source.block, source.key, "line")
          );
      return Option.match(
        Option.flatMap(
          Option.fromNullishOr(places.get(target.key)),
          (place) => place.hang
        ),
        {
          onNone: fromEachBox,
          onSome: (hang) => {
            if (hang.parentId === edge.from) {
              return [line(hang.bend, target.block, hang.parent, "branch")];
            }
            return fromEachBox();
          },
        }
      );
    })
  );
};

/** The boxes of `places` in the order `nodes` lists their items. */
const blockBoxesOf = (
  nodes: readonly RoadmapNode[],
  places: ReadonlyMap<string, PushedPlace>
): readonly BlockBox[] =>
  nodes.flatMap((node) =>
    [...places].flatMap(
      ([key, { at, block, hang, id, parentKeys, track }]): BlockBox[] => {
        if (id !== node.id) {
          return [];
        }
        return [
          {
            block,
            key,
            node,
            parentId: hang.pipe(Option.map((hung) => hung.parentId)),
            parentKeys,
            track,
            ...at,
          },
        ];
      }
    )
  );

/**
 * The angle of each category's sector: from where its first track starts to
 * where its last one ends.
 */
const categorySpansOf = (
  spans: readonly TrackSpan[]
): ReadonlyMap<CategoryId, Span> =>
  new Map(
    Object.values(Array.groupBy(spans, (span) => span.track.category)).map(
      (own): readonly [CategoryId, Span] => [
        Array.headNonEmpty(own).track.category,
        {
          from: Array.headNonEmpty(own).from,
          to: Array.lastNonEmpty(own).to,
        },
      ]
    )
  );

/** The items a stroke joins, whose boxes it may run into. */
const joinsOf = ({
  edge,
}: {
  readonly edge: PlacedEdge;
}): readonly string[] => [edge.sourceId, ...edge.targetIds];

/**
 * What a stroke between two boxes adds to the packing: a line on its own is
 * a link between the blocks of its ends, and a branch nothing, since it runs
 * from its comb's trunk or bus, which the packing keeps clear of other
 * blocks' boxes as a run, to its own box across the gap kept round that box.
 * The longer branch of an item lifted off an arch lies inside the rectangle
 * its slanted bus spans together with the room round its own box.
 */
const LINKS_OF = {
  branch: (): readonly PackLink[] => [],
  line: (stroke: Stroke): readonly PackLink[] => [
    {
      from: stroke.edge.from,
      fromBlock: stroke.fromBlock,
      joins: joinsOf(stroke),
      to: stroke.edge.to,
      toBlock: stroke.toBlock,
    },
  ],
} satisfies Record<Stroke["part"], (stroke: Stroke) => readonly PackLink[]>;

/**
 * Lays the roadmap out as a radial map, with a sector behind each category's
 * tracks. Each comb's block, moved out until it lies inside its root's
 * angle, and an arch's on past the other blocks of its track, then moves back
 * towards the hub as far as its category's sector and the other blocks leave
 * room. An edge naming a node `nodes` does not hold is
 * left out rather than drawn to nowhere. An item listed under several parents
 * gets a box under each, and each parent's line leads to the box under it.
 */
export const layoutGraph = (
  nodes: readonly RoadmapNode[],
  edges: readonly RoadmapEdge[],
  tracks: readonly Track[],
  categories: readonly Category[]
): GraphLayout => {
  const tree = treeOf(nodes, edges);
  // A track takes the room its first items' branches take, and one item's
  // room where it holds none.
  const spans = trackSpansOf(tracks, (track) =>
    Array.match(
      nodes.filter(
        (node) =>
          node.track === track.id &&
          !Array.isReadonlyArrayNonEmpty(tree.predecessorsOf(node))
      ),
      {
        onEmpty: () => 1,
        onNonEmpty: (roots) => sumOf(roots.map(tree.weightOf)),
      }
    )
  );
  const blocks = blocksOf(placesOf(nodes, tree, spans));
  const pushes = pushesOf(blocks, (id) =>
    nodes.some((node) => node.id === id && isArch(node))
  );
  const pushed = shiftedPlaces(blocks, pushes);
  const runsBy = Array.groupBy(
    trunksOf(pushed).map((trunk): PackRun & { readonly block: number } => ({
      block: trunk.block,
      from: trunk.edge.from,
      joins: joinsOf(trunk),
      to: trunk.edge.to,
    })),
    (run) => String(run.block)
  );
  const categorySpans = categorySpansOf(spans);
  const pulls = pullsOf(
    Array.zip(blocks, pushes).map(([block, push], index): PackBlock => {
      const root = Array.headNonEmpty(block.members).place;
      return {
        boxes: block.members.map(({ place }) => ({
          id: place.id,
          ...shift(place.at, push),
        })),
        least: Math.hypot(root.at.x, root.at.y),
        range: Option.flatMap(
          Option.fromNullishOr(tracks.find((track) => track.id === root.track)),
          (track) => Option.fromNullishOr(categorySpans.get(track.category))
        ),
        root: shift(root.at, push),
        runs: Option.getOrElse(
          Record.get(runsBy, String(index)),
          (): readonly PackRun[] => []
        ),
      };
    }),
    linesOf(edges, pushed, blockBoxesOf(nodes, pushed)).flatMap((stroke) =>
      LINKS_OF[stroke.part](stroke)
    ),
    {
      box: SEPARATION_BOX,
      inner: SECTOR_RADII.inner,
      node: NODE_SIZE,
      search: PACKING_SEARCH,
    }
  );
  const places = shiftedPlaces(blocks, Array.zipWith(pushes, pulls, shift));
  const unseparated = blockBoxesOf(nodes, places);
  const separated = separateBoxes(
    unseparated,
    SEPARATION_BOX,
    SEPARATION_ROUNDS
  );
  const strokes = [...trunksOf(places), ...linesOf(edges, places, separated)];
  const nodeExtents = separated.map(({ x, y }): Extent => ({
    halfHeight: NODE_SIZE.height / 2,
    halfWidth: NODE_SIZE.width / 2,
    x,
    y,
  }));
  const sectorsToLabel = sectorsOf(spans, unseparated, categories);
  // Where a name goes depends on its size, so the size it needs is judged
  // from the sectors alone, which reach past every box, as the whole map's
  // view on the smallest screen shows them.
  const labels = placeCategoryLabels(
    sectorsToLabel,
    {
      boxes: separated,
      lines: strokes.map(({ edge }) => edge),
    },
    CATEGORY_LABEL.readableSize /
      pixelsPerUnit(
        boundsOf(sectorsToLabel.flatMap(arcExtents)),
        SMALLEST_SCREEN
      )
  );
  return {
    bounds: boundsOf([
      ...nodeExtents,
      ...labels.sectors.flatMap((sector) => sectorExtents(sector, labels.size)),
    ]),
    categoryLabelSize: labels.size,
    edges: strokes.map(({ edge }) => edge),
    nodes: separated.map(
      ({ key, node, parentId, parentKeys, track, x, y }): PlacedNode => ({
        key,
        node,
        parentId,
        parentKeys,
        track,
        x,
        y,
      })
    ),
    sectors: labels.sectors,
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

/** The ids of the items that have more than one box, under more than one parent. */
export const sharedIdsOf = (
  nodes: readonly PlacedNode[]
): ReadonlySet<string> =>
  new Set(
    Object.entries(
      Array.groupBy(
        nodes.map((placed) => placed.node.id),
        (id) => id
      )
    )
      .filter(([, boxes]) => Array.isReadonlyArrayNonEmpty(boxes.slice(1)))
      .map(([id]) => id)
  );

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
