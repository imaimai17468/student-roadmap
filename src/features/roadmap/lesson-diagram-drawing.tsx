import type { ReactNode } from "react";
import { createElement, use } from "react";
import type { DiagramBefore } from "./diagram-step.ts";
import { markDiagramStep } from "./diagram-step.ts";
import type { LessonDiagram } from "./graph.ts";
import type { DiagramNode } from "./lesson-diagram-trees.ts";

const buildNode = (node: DiagramNode): ReactNode => {
  if (node.kind === "text") {
    return node.text;
  }
  return createElement(
    node.tag,
    { ...node.attributes, style: node.style },
    ...node.children.map(buildNode)
  );
};

export interface LessonDiagramDrawingProps {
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
}: LessonDiagramDrawingProps) =>
  buildNode(markDiagramStep(use(tree), diagram, before));
