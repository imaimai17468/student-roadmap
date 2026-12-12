import { CELEBRATION_DURATIONS, GROW_OVERLAP } from "./celebration.tuning.ts";
import type { PlacedEdge, Point, RoadmapEdge } from "./graph.ts";
import { lockOf } from "./lock.ts";
import type { Motion } from "./motion.ts";
import type { Progress, Status } from "./progress.ts";
import { statusOf, withStatus } from "./progress.ts";

/** Where a change of status came from: a lesson's finish, or the status picker. */
export type CompletionSource = "lesson" | "statusPicker";

/**
 * The sources whose completion plays the animation. Finishing an item from
 * any other source changes the map at once.
 */
const CELEBRATING_SOURCES: ReadonlySet<CompletionSource> = new Set(["lesson"]);

/**
 * Whether a celebration is held back while something else still moves, such
 * as the lesson closing, or is playing. A held one keeps its lines undrawn and
 * the items it opens looking locked, so nothing shows before it plays.
 */
export type CelebrationPhase = "waiting" | "playing";

/**
 * The completion animation the map plays: `nodeId` bursts, the lines in
 * `growingEdgeIds` grow from it, and the items in `unlockedIds`, which the
 * completion opened, lose their locked look as their line arrives.
 */
export type Celebration =
  | { readonly kind: "none" }
  | {
      readonly growingEdgeIds: ReadonlySet<string>;
      readonly kind: "burst";
      readonly nodeId: string;
      readonly phase: CelebrationPhase;
      readonly unlockedIds: ReadonlySet<string>;
    };

export const NO_CELEBRATION: Celebration = { kind: "none" };

export interface StatusChange {
  readonly id: string;
  readonly motion: Motion;
  /** The progress before the change. */
  readonly progress: Progress;
  readonly source: CompletionSource;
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
 * starts it. Only an item newly done, from a source that celebrates, plays
 * one, and a change made from the keyboard changes the map at once.
 */
export const celebrationOf = (
  change: StatusChange,
  graph: CelebrationGraph
): Celebration => {
  const { id, motion, progress, source, status } = change;
  if (
    status !== "done" ||
    statusOf(progress, id) === "done" ||
    !CELEBRATING_SOURCES.has(source) ||
    motion === "instant"
  ) {
    return NO_CELEBRATION;
  }
  const growing = graph.edges.filter((edge) => edge.sourceId === id);
  const after = withStatus(progress, id, status);
  const unlockedIds = growing.flatMap(({ targetId }) => {
    if (
      lockOf(targetId, graph.links, progress).kind === "open" ||
      lockOf(targetId, graph.links, after).kind === "locked"
    ) {
      return [];
    }
    return [targetId];
  });
  return {
    growingEdgeIds: new Set(growing.map((edge) => edge.id)),
    kind: "burst",
    nodeId: id,
    phase: "waiting",
    unlockedIds: new Set(unlockedIds),
  };
};

/** `celebration` started, or nothing where it plays nothing. */
export const playingCelebration = (celebration: Celebration): Celebration => {
  if (celebration.kind === "none") {
    return celebration;
  }
  return { ...celebration, phase: "playing" };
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
 * The status an item is drawn with. While its own celebration waits it keeps
 * the in-progress look, the status a lesson gives an item when it starts, so
 * it takes the done look only when it bursts.
 */
export const shownStatusOf = (
  part: NodeCelebration,
  status: Status
): Status => {
  if (part === "awaitBurst") {
    return "doing";
  }
  return status;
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

/** Holding `next` shows it waiting, and a change that plays nothing keeps what the map shows. */
export const heldUpdate = (next: Celebration): CelebrationUpdate => {
  if (next.kind === "none") {
    return KEEP;
  }
  return { celebration: next, kind: "show" };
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

/** Dropping takes any celebration off the map. */
export const DROPPED_UPDATE: CelebrationUpdate = {
  celebration: NO_CELEBRATION,
  kind: "show",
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
 * Where `count` sparks come to rest, evenly spaced on an ellipse `reach` past
 * a box of `size` centred on the origin, starting straight above it.
 */
export const sparkPoints = (
  count: number,
  size: { readonly height: number; readonly width: number },
  reach: number
): readonly Point[] =>
  Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * 2 * Math.PI;
    return {
      x: Math.sin(angle) * (size.width / 2 + reach),
      y: -Math.cos(angle) * (size.height / 2 + reach),
    };
  });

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
