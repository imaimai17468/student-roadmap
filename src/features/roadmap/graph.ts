import { Array, Option } from "effect";
import { drawHandLine } from "./hand-line.shape.ts";
import {
  BOUNDS_PADDING,
  NODE_SIZE,
  RING_RADII,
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

export interface GraphLayout {
  readonly bounds: Bounds;
  readonly edges: readonly PlacedEdge[];
  readonly nodes: readonly PlacedNode[];
}

const placeOnRing = (
  direction: number,
  tier: Tier,
  index: number,
  count: number
): Point => {
  const radius = RING_RADII[tier];
  const sideways = (index - (count - 1) / 2) * SIBLING_GAP;
  const angle = direction + sideways / radius;
  return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
};

/**
 * Places the hub on the centre and gives every other track a direction of its
 * own, clockwise from the top in the order `tracks` lists them, so a track
 * reads as one branch growing outward ring by ring. Nodes that share a track
 * and a tier spread sideways along their ring in the order `nodes` lists them.
 */
const placeNodes = (
  nodes: readonly RoadmapNode[],
  tracks: readonly Track[]
): readonly PlacedNode[] => {
  const branches = tracks.filter((track) => track.id !== "start");
  return nodes.map((node) => {
    const branch = branches.findIndex((track) => track.id === node.track);
    const direction = -Math.PI / 2 + (branch * 2 * Math.PI) / branches.length;
    const ring = nodes.filter(
      (other) => other.track === node.track && other.tier === node.tier
    );
    return {
      node,
      ...placeOnRing(direction, node.tier, ring.indexOf(node), ring.length),
    };
  });
};

const boundsOf = (points: readonly Point[]): Bounds => {
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const halfWidth = NODE_SIZE.width / 2 + BOUNDS_PADDING;
  const halfHeight = NODE_SIZE.height / 2 + BOUNDS_PADDING;
  const x = Math.min(...xs) - halfWidth;
  const y = Math.min(...ys) - halfHeight;
  return {
    height: Math.max(...ys) + halfHeight - y,
    width: Math.max(...xs) + halfWidth - x,
    x,
    y,
  };
};

/**
 * Lays the roadmap out as a radial map. An edge naming a node `nodes` does not
 * hold is left out rather than drawn to nowhere.
 */
export const layoutGraph = (
  nodes: readonly RoadmapNode[],
  edges: readonly RoadmapEdge[],
  tracks: readonly Track[]
): GraphLayout => {
  const placed = separateBoxes(
    placeNodes(nodes, tracks),
    SEPARATION_BOX,
    SEPARATION_ROUNDS
  );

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
  return { bounds: boundsOf(placed), edges: placedEdges, nodes: placed };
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
