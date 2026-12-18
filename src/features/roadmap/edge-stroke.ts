import type {
  Celebration,
  CelebrationPhase,
  EdgeCelebration,
} from "./celebration.ts";
import { edgeCelebrationOf } from "./celebration.ts";

/**
 * The attributes of a stroke the map draws for a line. An open stroke can grow,
 * so it measures itself along the line with `pathLength`; a locked one does
 * not grow and leaves it out, so its dashes are measured in graph units.
 */
export type EdgeStrokeAttributes =
  | { readonly "data-celebration": "none"; readonly "data-look": "locked" }
  | {
      readonly "data-celebration": EdgeCelebration;
      readonly "data-look": "open";
      readonly pathLength: 1;
    };

/** One stroke the map draws for a line. */
export interface EdgeStroke {
  readonly attributes: EdgeStrokeAttributes;
  readonly key: string;
}

export interface StrokedEdge {
  readonly id: string;
  readonly targetIds: readonly string[];
}

const lockedStroke = (edge: StrokedEdge): EdgeStroke => ({
  attributes: { "data-celebration": "none", "data-look": "locked" },
  key: edge.id,
});

const openStroke = (key: string, growth: EdgeCelebration): EdgeStroke => ({
  attributes: {
    "data-celebration": growth,
    "data-look": "open",
    pathLength: 1,
  },
  key,
});

/**
 * How a line into an item a completion opens along another line turns solid:
 * held while the completion waits, and fading in with the item's unlock.
 */
const UNLOCK_IN_PHASE = {
  playing: "unlock",
  waiting: "awaitUnlock",
} satisfies Record<CelebrationPhase, EdgeCelebration>;

/**
 * The strokes the map draws for `edge`, in drawing order. A line to an item
 * `locked` holds is one locked stroke. A line into an item the celebration
 * unlocks keeps its locked stroke while the celebration lasts, with an open
 * stroke drawn over it: the one growing from the completed item along this
 * line, or, for a line from an item done earlier, one that fades in as the
 * item loses its locked look. The line then stays solid once the celebration
 * ends. Every other line is one open stroke that grows as the celebration
 * says.
 */
export const edgeStrokesOf = (
  edge: StrokedEdge,
  celebration: Celebration,
  locked: ReadonlySet<string>
): readonly EdgeStroke[] => {
  const growth = edgeCelebrationOf(celebration, edge.id);
  if (edge.targetIds.every((id) => locked.has(id))) {
    return [lockedStroke(edge)];
  }
  if (
    celebration.kind === "burst" &&
    edge.targetIds.some((id) => celebration.unlockedIds.has(id))
  ) {
    const overlayKey = `${edge.id}:growth`;
    if (growth === "none") {
      return [
        lockedStroke(edge),
        openStroke(overlayKey, UNLOCK_IN_PHASE[celebration.phase]),
      ];
    }
    return [lockedStroke(edge), openStroke(overlayKey, growth)];
  }
  return [openStroke(edge.id, growth)];
};
