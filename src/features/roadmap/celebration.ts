import { CELEBRATION_DURATIONS, GROW_OVERLAP } from "./celebration.tuning.ts";
import type { PlacedEdge, RoadmapEdge } from "./graph.ts";
import { lockOf } from "./lock.ts";
import type { Progress, Status } from "./progress.ts";
import { statusOf, withStatus } from "./progress.ts";

/**
 * Whether a celebration is held back while something else still moves, such
 * as the lesson closing, or is playing. A held one keeps the lines it grows
 * undrawn and the items it opens looking locked, so nothing shows before it
 * plays.
 */
export type CelebrationPhase = "waiting" | "playing";

/**
 * The completion animation the map plays: `nodeId` bursts, the lines in
 * `growingEdgeIds` grow from it towards the items it leaves open, and the
 * items in `unlockedIds`, which the completion opened, lose their locked look
 * as their line arrives.
 * `shownStatuses` holds the status an item is drawn with in place of its
 * saved one, which keeps `nodeId` looking as it did until it bursts.
 */
export type Celebration =
  | { readonly kind: "none" }
  | {
      readonly growingEdgeIds: ReadonlySet<string>;
      readonly kind: "burst";
      readonly nodeId: string;
      readonly phase: CelebrationPhase;
      readonly shownStatuses: ReadonlyMap<string, Status>;
      readonly unlockedIds: ReadonlySet<string>;
    };

export const NO_CELEBRATION: Celebration = { kind: "none" };

/**
 * The keys of the boxes the lines `celebration` grows lead to, among
 * `edges`, so the map can show them before the lines grow towards them.
 */
export const grownTowardsKeysOf = (
  celebration: Celebration,
  edges: readonly PlacedEdge[]
): readonly string[] => {
  if (celebration.kind === "none") {
    return [];
  }
  return edges
    .filter((edge) => celebration.growingEdgeIds.has(edge.id))
    .flatMap((edge) => edge.targetKeys);
};

export interface StatusChange {
  readonly id: string;
  /** The progress before the change. */
  readonly progress: Progress;
  readonly status: Status;
}

export interface CelebrationGraph {
  /** The lines as the map draws them. */
  readonly edges: readonly PlacedEdge[];
  /** The order of the items, which decides what is locked. */
  readonly links: readonly RoadmapEdge[];
}

/**
 * The animation a change of status plays, held until `playingCelebration`
 * starts it. Every change to done plays one, whether a lesson's finish or
 * the status picker made it and whether the item was done already, so
 * completing an item again plays it again, and whether a key or a pointer
 * made it, so every way of completing an item shows the same result.
 */
export const celebrationOf = (
  change: StatusChange,
  graph: CelebrationGraph
): Celebration => {
  const { id, progress, status } = change;
  if (status !== "done") {
    return NO_CELEBRATION;
  }
  const growing = graph.edges.filter((edge) => edge.sourceId === id);
  const after = withStatus(progress, id, status);
  const isOpenAfter = (targetId: string) =>
    lockOf(targetId, graph.links, after).kind === "open";
  const leftOpen = growing.filter(({ targetIds }) =>
    targetIds.some(isOpenAfter)
  );
  const unlockedIds = leftOpen.flatMap(({ targetIds }) =>
    targetIds.filter(
      (targetId) =>
        isOpenAfter(targetId) &&
        lockOf(targetId, graph.links, progress).kind !== "open"
    )
  );
  return {
    growingEdgeIds: new Set(leftOpen.map((edge) => edge.id)),
    kind: "burst",
    nodeId: id,
    phase: "waiting",
    shownStatuses: new Map([[id, statusOf(progress, id)]]),
    unlockedIds: new Set(unlockedIds),
  };
};

/** `celebration` started, or nothing where it plays nothing. */
export const playingCelebration = (celebration: Celebration): Celebration => {
  if (celebration.kind === "none") {
    return celebration;
  }
  return { ...celebration, phase: "playing", shownStatuses: new Map() };
};

/** What each role in a celebration shows in each phase. */
const ROLE_IN_PHASE = {
  playing: { burst: "burst", grow: "grow", unlock: "unlock" },
  waiting: { burst: "awaitBurst", grow: "awaitGrow", unlock: "awaitUnlock" },
} satisfies Record<
  CelebrationPhase,
  {
    readonly burst: NodeCelebration;
    readonly grow: EdgeCelebration;
    readonly unlock: NodeCelebration;
  }
>;

/**
 * The status an item is drawn with: the one `celebration` holds for it, or
 * its saved `status`.
 */
export const shownStatusOf = (
  celebration: Celebration,
  id: string,
  status: Status
): Status => {
  if (celebration.kind === "none") {
    return status;
  }
  return celebration.shownStatuses.get(id) ?? status;
};

/** The part an item plays in a celebration. */
export type NodeCelebration =
  | "burst"
  | "unlock"
  | "awaitBurst"
  | "awaitUnlock"
  | "none";

export const nodeCelebrationOf = (
  celebration: Celebration,
  id: string
): NodeCelebration => {
  if (celebration.kind === "none") {
    return "none";
  }
  const roles = ROLE_IN_PHASE[celebration.phase];
  if (celebration.nodeId === id) {
    return roles.burst;
  }
  if (celebration.unlockedIds.has(id)) {
    return roles.unlock;
  }
  return "none";
};

/** The part a line plays in a celebration. */
export type EdgeCelebration =
  | "grow"
  | "awaitGrow"
  | "unlock"
  | "awaitUnlock"
  | "none";

export const edgeCelebrationOf = (
  celebration: Celebration,
  edgeId: string
): EdgeCelebration => {
  if (celebration.kind === "burst" && celebration.growingEdgeIds.has(edgeId)) {
    return ROLE_IN_PHASE[celebration.phase].grow;
  }
  return "none";
};

/**
 * What the map does with a celebration: keeps the one it shows, shows a new
 * one, or plays a new one and clears it `clearsAfter` milliseconds later.
 */
export type CelebrationUpdate =
  | { readonly kind: "keep" }
  | { readonly celebration: Celebration; readonly kind: "show" }
  | {
      readonly celebration: Celebration;
      readonly clearsAfter: number;
      readonly kind: "play";
    };

const KEEP: CelebrationUpdate = { kind: "keep" };

/** Dropping takes any celebration off the map. */
export const DROPPED_UPDATE: CelebrationUpdate = {
  celebration: NO_CELEBRATION,
  kind: "show",
};

/**
 * Holding `next` shows it waiting. A change to `changedId` that plays nothing
 * takes off the map a celebration still waiting or playing on that item,
 * which is no longer done, and keeps one on any other item.
 */
export const heldUpdate = (
  shown: Celebration,
  changedId: string,
  next: Celebration
): CelebrationUpdate => {
  if (next.kind === "burst") {
    return { celebration: next, kind: "show" };
  }
  const part = nodeCelebrationOf(shown, changedId);
  if (part === "burst" || part === "awaitBurst") {
    return DROPPED_UPDATE;
  }
  return KEEP;
};

/**
 * Playing `next` starts it while the map still holds it, and keeps what the
 * map shows once something else replaced it or dropped it.
 */
export const playedUpdate = (
  shown: Celebration,
  next: Celebration,
  timeline: CelebrationTimeline
): CelebrationUpdate => {
  if (next.kind === "none" || shown !== next) {
    return KEEP;
  }
  return {
    celebration: playingCelebration(next),
    clearsAfter: timeline.end,
    kind: "play",
  };
};

export interface CelebrationDurations {
  readonly burst: number;
  readonly grow: number;
  readonly unlock: number;
}

/** When each step starts and how long it plays, in milliseconds. */
export interface CelebrationTimeline {
  readonly burst: { readonly delay: number; readonly duration: number };
  /** When the last step has finished. */
  readonly end: number;
  readonly grow: { readonly delay: number; readonly duration: number };
  readonly unlock: { readonly delay: number; readonly duration: number };
}

/**
 * Chains the steps: the lines start growing `overlap` before the burst ends,
 * and an item unlocks the moment its line arrives.
 */
export const celebrationTimeline = (
  durations: CelebrationDurations,
  overlap: number
): CelebrationTimeline => {
  const growDelay = Math.max(0, durations.burst - overlap);
  const unlockDelay = growDelay + durations.grow;
  return {
    burst: { delay: 0, duration: durations.burst },
    end: Math.max(durations.burst, unlockDelay + durations.unlock),
    grow: { delay: growDelay, duration: durations.grow },
    unlock: { delay: unlockDelay, duration: durations.unlock },
  };
};

/** The timeline the map plays. */
export const CELEBRATION_TIMELINE = celebrationTimeline(
  CELEBRATION_DURATIONS,
  GROW_OVERLAP
);

/**
 * The outline of a star with `count` points centred on the origin, its tips
 * `outer` from the centre and the notches between them `inner`, the first tip
 * straight above.
 */
export const starOutline = (
  count: number,
  outer: number,
  inner: number
): string => {
  const corner = (step: number, radius: number): string => {
    const angle = (step / (count * 2)) * 2 * Math.PI;
    return `${(Math.sin(angle) * radius).toFixed(2)} ${(-Math.cos(angle) * radius).toFixed(2)}`;
  };
  const corners = Array.from({ length: count }, (_, point) => [
    corner(point * 2, outer),
    corner(point * 2 + 1, inner),
  ]).flat();
  return `M ${corners.join(" L ")} Z`;
};

/** The star a spark is drawn as at a scale of 1. */
export interface SparkStar {
  readonly inner: number;
  readonly outer: number;
  readonly points: number;
}

/** Where a spark comes to rest and the outline of its star around that point. */
export interface Spark {
  readonly outline: string;
  readonly x: number;
  readonly y: number;
}

/**
 * One spark for each of `scales`, evenly spaced on an ellipse `reach` past a
 * box of `size` centred on the origin, starting straight above it, each drawn
 * as `star` grown by its scale. The scale goes into the outline rather than a
 * transform, so the outline's stroke keeps one width on every star.
 */
export const sparksAround = (
  scales: readonly number[],
  size: { readonly height: number; readonly width: number },
  reach: number,
  star: SparkStar
): readonly Spark[] =>
  scales.map((scale, index) => {
    const angle = (index / scales.length) * 2 * Math.PI;
    return {
      outline: starOutline(star.points, star.outer * scale, star.inner * scale),
      x: Math.sin(angle) * (size.width / 2 + reach),
      y: -Math.cos(angle) * (size.height / 2 + reach),
    };
  });
