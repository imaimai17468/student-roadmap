import { CELEBRATION_DURATIONS, GROW_OVERLAP } from "./celebration.tuning.ts";
import type { PlacedEdge } from "./graph.ts";
import type { Progress, Status } from "./progress.ts";
import { statusOf } from "./progress.ts";

/**
 * Whether a celebration is held back while something else still moves, such
 * as the lesson closing, or is playing. A held one keeps the lines it grows
 * dashed, so nothing shows before it plays.
 */
export type CelebrationPhase = "waiting" | "playing";

/**
 * The completion animation the map plays: `nodeId` bursts, and the lines in
 * `growingEdgeIds` grow solid from it towards the items after it.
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
    };

export const NO_CELEBRATION: Celebration = { kind: "none" };

export interface StatusChange {
  readonly id: string;
  /** The progress before the change. */
  readonly progress: Progress;
  readonly status: Status;
}

/**
 * The animation a change of status plays, held until `playingCelebration`
 * starts it. Every change to done plays one, whether a lesson's finish or
 * the status picker made it and whether the item was done already, so
 * completing an item again plays it again, and whether a key or a pointer
 * made it, so every way of completing an item shows the same result.
 */
export const celebrationOf = (
  { id, progress, status }: StatusChange,
  edges: readonly PlacedEdge[]
): Celebration => {
  if (status !== "done") {
    return NO_CELEBRATION;
  }
  return {
    growingEdgeIds: new Set(
      edges.flatMap((edge) => {
        if (edge.sourceId === id) {
          return [edge.id];
        }
        return [];
      })
    ),
    kind: "burst",
    nodeId: id,
    phase: "waiting",
    shownStatuses: new Map([[id, statusOf(progress, id)]]),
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
  playing: { burst: "burst", grow: "grow" },
  waiting: { burst: "awaitBurst", grow: "awaitGrow" },
} satisfies Record<
  CelebrationPhase,
  {
    readonly burst: NodeCelebration;
    readonly grow: EdgeCelebration;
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
export type NodeCelebration = "burst" | "awaitBurst" | "none";

export const nodeCelebrationOf = (
  celebration: Celebration,
  id: string
): NodeCelebration => {
  if (celebration.kind === "none") {
    return "none";
  }
  const { burst } = ROLE_IN_PHASE[celebration.phase];
  if (celebration.nodeId === id) {
    return burst;
  }
  return "none";
};

/** The part a line plays in a celebration. */
export type EdgeCelebration = "grow" | "awaitGrow" | "none";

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

interface CelebrationDurations {
  readonly burst: number;
  readonly grow: number;
}

/** When each step starts and how long it plays, in milliseconds. */
interface CelebrationTimeline {
  readonly burst: { readonly delay: number; readonly duration: number };
  /** When the last step has finished. */
  readonly end: number;
  readonly grow: { readonly delay: number; readonly duration: number };
}

/**
 * Chains the steps: the lines start growing `overlap` before the burst ends.
 */
export const celebrationTimeline = (
  durations: CelebrationDurations,
  overlap: number
): CelebrationTimeline => {
  const growDelay = Math.max(0, durations.burst - overlap);
  return {
    burst: { delay: 0, duration: durations.burst },
    end: Math.max(durations.burst, growDelay + durations.grow),
    grow: { delay: growDelay, duration: durations.grow },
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
interface SparkStar {
  readonly inner: number;
  readonly outer: number;
  readonly points: number;
}

/** Where a spark comes to rest and the outline of its star around that point. */
interface Spark {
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
