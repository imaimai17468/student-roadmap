import { use } from "react";
import type { DiagramNode } from "@/shared/lib/diagram-tree.ts";
import { DiagramDrawing } from "@/shared/ui/diagram-drawing/diagram-drawing.tsx";
import type { DiagramBefore } from "./diagram-step.ts";
import { markDiagramStep } from "./diagram-step.ts";
import type { LessonDiagram } from "./graph.ts";

interface LessonDiagramDrawingProps {
  /** What the line before showed of the same diagram, so the parts new in this step can be told apart. */
  readonly before: DiagramBefore;
  readonly diagram: Pick<LessonDiagram, "name" | "shown">;
  /** The diagram's SVG as an element tree, loading. */
  readonly tree: Promise<DiagramNode>;
}

/**
 * A lesson diagram's SVG, built as elements in the page so the app's
 * stylesheet colours it, with the parts this step does not show yet, and the
 * ones it shows for the first time, marked for the stylesheet.
 */
export const LessonDiagramDrawing = ({
  before,
  diagram,
  tree,
}: LessonDiagramDrawingProps) => (
  <DiagramDrawing tree={markDiagramStep(use(tree), diagram, before)} />
);
