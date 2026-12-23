import { use } from "react";
import type { DiagramNode } from "@/shared/lib/diagram-tree.ts";
import { DiagramDrawing } from "@/shared/ui/diagram-drawing/diagram-drawing.tsx";
import type { DiagramBefore } from "./diagram-step.ts";
import { markDiagramStep } from "./diagram-step.ts";
import type { LessonDiagram } from "./graph.ts";
import type { DiagramForm } from "./lesson-diagram-file.ts";

interface LessonDiagramDrawingProps {
  /** What the line before showed of the same diagram, so the parts new in this step can be told apart. */
  readonly before: DiagramBefore;
  readonly diagram: Pick<LessonDiagram, "name" | "shown">;
  readonly form: DiagramForm;
  /** The diagram's SVG in `form` as an element tree, loading. */
  readonly tree: Promise<DiagramNode>;
}

/**
 * A lesson diagram's SVG in one of its forms, built as elements in the page so the app's
 * stylesheet colours it, with the parts this step does not show yet, and the
 * ones it shows for the first time, marked for the stylesheet.
 */
export const LessonDiagramDrawing = ({
  before,
  diagram,
  form,
  tree,
}: LessonDiagramDrawingProps) => (
  <div data-diagram-form={form}>
    <DiagramDrawing tree={markDiagramStep(use(tree), diagram, before, form)} />
  </div>
);
