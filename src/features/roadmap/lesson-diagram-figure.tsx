import { Suspense } from "react";
import type { LessonDiagram } from "./graph.ts";
import { LessonDiagramDrawing } from "./lesson-diagram-drawing.tsx";
import { loadDiagramTree } from "./lesson-diagram-trees.ts";

export interface LessonDiagramFigureProps {
  readonly diagram: LessonDiagram;
}

/**
 * A diagram in a lesson's bubble, with its description under it. The
 * description is what assistive technology reads, so the drawing itself is
 * hidden from it, and it is what a reader sees where the drawing is missing.
 */
export const LessonDiagramFigure = ({ diagram }: LessonDiagramFigureProps) => {
  const tree = loadDiagramTree(diagram.name);
  return (
    <figure className="grid gap-3" data-lesson-figure="">
      <div aria-hidden="true" data-lesson-diagram="">
        {tree !== null && (
          <Suspense fallback={null}>
            <LessonDiagramDrawing tree={tree} />
          </Suspense>
        )}
      </div>
      <figcaption className="text-muted-foreground">
        {diagram.description}
      </figcaption>
    </figure>
  );
};
