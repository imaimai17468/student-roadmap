import type { ReactNode } from "react";
import { createElement, use } from "react";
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
  /** The diagram's SVG as an element tree, loading. */
  readonly tree: Promise<DiagramNode>;
}

/**
 * A lesson diagram's SVG, built as elements in the page so the app's
 * stylesheet colours it.
 */
export const LessonDiagramDrawing = ({ tree }: LessonDiagramDrawingProps) =>
  buildNode(use(tree));
