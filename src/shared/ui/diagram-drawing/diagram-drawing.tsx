import type { ReactNode } from "react";
import { createElement } from "react";
import type { DiagramNode } from "@/shared/lib/diagram-tree.ts";
import "./diagram-drawing.css";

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

interface DiagramDrawingProps {
  readonly tree: DiagramNode;
}

/**
 * A diagram's SVG, built as elements in the page, which the stylesheet beside
 * this colours inside an element that carries `data-diagram`.
 */
export const DiagramDrawing = ({ tree }: DiagramDrawingProps) =>
  buildNode(tree);
