import { Suspense } from "react";
import type { DiagramBefore } from "./diagram-step.ts";
import { pickDiagramArrival } from "./diagram-step.ts";
import type { LessonDiagram } from "./graph.ts";
import { LessonDiagramDrawing } from "./lesson-diagram-drawing.tsx";
import { DIAGRAM_FORMS } from "./lesson-diagram-file.ts";
import { loadDiagramTree } from "./lesson-diagram-trees.ts";
import { LessonFigureCaption } from "./lesson-figure-caption.tsx";

interface LessonDiagramFigureProps {
  /** What the line before showed of the same diagram, or `none` where it showed none of it. */
  readonly before: DiagramBefore;
  readonly diagram: LessonDiagram;
}

/**
 * A diagram in a lesson's bubble, with its description under it and the
 * owner's note on it, where it has one, under that. The
 * description is what assistive technology reads, so the drawing itself is
 * hidden from it, and it is what a reader sees where the drawing is missing.
 * Both forms of the drawing are in the page, and the stylesheet shows the one
 * that fits the card, so a change of the card's width switches them without a
 * script.
 * A further step of the diagram on the line before is marked as one, so the
 * stylesheet brings in only its new parts rather than the whole figure.
 */
export const LessonDiagramFigure = ({
  before,
  diagram,
}: LessonDiagramFigureProps) => {
  const drawings = DIAGRAM_FORMS.map((form) => ({
    form,
    tree: loadDiagramTree(diagram.name, form),
  }));
  return (
    <figure
      className="grid gap-3"
      data-diagram-arrival={pickDiagramArrival(before)}
      data-lesson-figure=""
    >
      <div aria-hidden="true" data-diagram="" data-lesson-diagram="">
        <Suspense fallback={null}>
          {drawings.map(
            ({ form, tree }) =>
              tree !== null && (
                <LessonDiagramDrawing
                  before={before}
                  diagram={diagram}
                  form={form}
                  key={form}
                  tree={tree}
                />
              )
          )}
        </Suspense>
      </div>
      <LessonFigureCaption
        description={diagram.description}
        note={diagram.note}
      />
    </figure>
  );
};
