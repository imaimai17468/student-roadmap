import { Array, Option } from "effect";
import {
  BOUNDS_PADDING,
  NODE_SIZE,
  RING_RADII,
  SEPARATION_BOX,
  SEPARATION_ROUNDS,
  SIBLING_GAP,
} from "./map.tuning.ts";
import { separateBoxes } from "./separation.ts";

/** The two fields the map covers, and the hub they both start from. */
export type CategoryId = "start" | "tech" | "communication";

export interface Category {
  readonly id: CategoryId;
  readonly label: string;
}

/** A path inside one category, which the map draws as one branch. */
export type TrackId =
  | "start"
  | "programming"
  | "making"
  | "sharing"
  | "team"
  | "talk"
  | "friends"
  | "community";

export interface Track {
  readonly category: CategoryId;
  readonly id: TrackId;
  readonly label: string;
}

/**
 * How far from the centre a node sits, counted in rings: 0 is the hub every
 * category starts from, and a larger tier is a step further along.
 */
export type Tier = 0 | 1 | 2 | 3 | 4;

export interface RoadmapNode {
  readonly actions: readonly string[];
  readonly category: CategoryId;
  readonly id: string;
  readonly summary: string;
  readonly tier: Tier;
  readonly timing: string;
  readonly title: string;
  readonly track: TrackId;
}

/**
 * `next` is a suggested order inside a path, drawn as a solid arrow, and
 * `related` joins two items that help each other, often across categories.
 */
export type EdgeKind = "next" | "related";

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
 * The SVG path of an edge. A `next` edge is a straight segment, and a
 * `related` edge bows toward the centre of the map so a link between two
 * categories stays clear of the branches it crosses.
 */
export const edgePath = (edge: PlacedEdge): string => {
  const start = `M ${edge.from.x.toFixed(1)} ${edge.from.y.toFixed(1)}`;
  const end = `${edge.to.x.toFixed(1)} ${edge.to.y.toFixed(1)}`;
  if (edge.kind === "next") {
    return `${start} L ${end}`;
  }
  const pull = 0.55;
  const controlX = ((edge.from.x + edge.to.x) / 2) * pull;
  const controlY = ((edge.from.y + edge.to.y) / 2) * pull;
  return `${start} Q ${controlX.toFixed(1)} ${controlY.toFixed(1)} ${end}`;
};

export interface Connections {
  /** Items this one leads to, the suggested next steps. */
  readonly next: readonly string[];
  /** Items that lead to this one. */
  readonly previous: readonly string[];
  /** Items joined by a `related` edge in either direction. */
  readonly related: readonly string[];
}

/** `end` in a list when the edge touches the item that way, else nothing. */
const endWhere = (isTouching: boolean, end: string): readonly string[] => {
  if (isTouching) {
    return [end];
  }
  return [];
};

export const connectionsOf = (
  id: string,
  edges: readonly RoadmapEdge[]
): Connections => {
  const steps = edges.filter((edge) => edge.kind === "next");
  const links = edges.filter((edge) => edge.kind === "related");
  return {
    next: steps.flatMap((edge) => endWhere(edge.from === id, edge.to)),
    previous: steps.flatMap((edge) => endWhere(edge.to === id, edge.from)),
    related: links.flatMap((edge) => [
      ...endWhere(edge.from === id, edge.to),
      ...endWhere(edge.to === id, edge.from),
    ]),
  };
};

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
