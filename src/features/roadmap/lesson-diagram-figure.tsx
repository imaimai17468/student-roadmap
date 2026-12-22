import { Suspense } from "react";
import type { DiagramBefore } from "./diagram-step.ts";
import { pickDiagramArrival } from "./diagram-step.ts";
import type { LessonDiagram } from "./graph.ts";
import { LessonDiagramDrawing } from "./lesson-diagram-drawing.tsx";
import { loadDiagramTree } from "./lesson-diagram-trees.ts";

export interface LessonDiagramFigureProps {
  /** What the line before showed of the same diagram, or `none` where it showed none of it. */
  readonly before: DiagramBefore;
  readonly diagram: LessonDiagram;
}

/**
 * A diagram in a lesson's bubble, with its description under it and the
 * owner's note on it, where it has one, under that. The
 * description is what assistive technology reads, so the drawing itself is
 * hidden from it, and it is what a reader sees where the drawing is missing.
 * A further step of the diagram on the line before is marked as one, so the
 * stylesheet brings in only its new parts rather than the whole figure.
 */
export const LessonDiagramFigure = ({
  before,
  diagram,
}: LessonDiagramFigureProps) => {
  const tree = loadDiagramTree(diagram.name);
  return (
    <figure
      className="grid gap-3"
      data-diagram-arrival={pickDiagramArrival(before)}
      data-lesson-figure=""
    >
      <div aria-hidden="true" data-lesson-diagram="">
        {tree !== null && (
          <Suspense fallback={null}>
            <LessonDiagramDrawing
              before={before}
              diagram={diagram}
              tree={tree}
            />
          </Suspense>
        )}
      </div>
      <figcaption className="grid gap-2 text-muted-foreground">
        <p>{diagram.description}</p>
        {diagram.note !== undefined && (
          <p data-lesson-figure-note="">{diagram.note}</p>
        )}
      </figcaption>
    </figure>
  );
};
