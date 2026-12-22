import type { Celebration, EdgeCelebration } from "./celebration.ts";
import { edgeCelebrationOf } from "./celebration.ts";

/**
 * The attributes of a stroke the map draws for a line. A solid stroke can grow,
 * so it measures itself along the line with `pathLength`; a dashed one does
 * not grow and leaves it out, so its dashes are measured in graph units.
 */
type EdgeStrokeAttributes =
  | { readonly "data-celebration": "none"; readonly "data-look": "dashed" }
  | {
      readonly "data-celebration": EdgeCelebration;
      readonly "data-look": "solid";
      readonly pathLength: 1;
    };

/** One stroke the map draws for a line. */
export interface EdgeStroke {
  readonly attributes: EdgeStrokeAttributes;
  readonly key: string;
}

interface StrokedEdge {
  readonly id: string;
  readonly sourceId: string;
}

const dashedStroke = (key: string): EdgeStroke => ({
  attributes: { "data-celebration": "none", "data-look": "dashed" },
  key,
});

const solidStroke = (key: string, growth: EdgeCelebration): EdgeStroke => ({
  attributes: {
    "data-celebration": growth,
    "data-look": "solid",
    pathLength: 1,
  },
  key,
});

/**
 * The strokes the map draws for `edge`, in drawing order. A line from an item
 * `doneIds` holds is one solid stroke, and any other line one dashed stroke. A
 * line the celebration grows keeps its dashed stroke while the celebration
 * lasts, with the solid one growing over it.
 */
export const edgeStrokesOf = (
  edge: StrokedEdge,
  celebration: Celebration,
  doneIds: ReadonlySet<string>
): readonly EdgeStroke[] => {
  if (!doneIds.has(edge.sourceId)) {
    return [dashedStroke(edge.id)];
  }
  const growth = edgeCelebrationOf(celebration, edge.id);
  if (growth === "none") {
    return [solidStroke(edge.id, growth)];
  }
  return [dashedStroke(edge.id), solidStroke(`${edge.id}:growth`, growth)];
};
