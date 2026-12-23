import { Option } from "effect";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { html, raw } from "void/html";
import type { HtmlEscapedString } from "void/html";
import type { DiagramElement } from "@/shared/lib/diagram-tree.ts";
import { DiagramDrawing } from "@/shared/ui/diagram-drawing/diagram-drawing.tsx";
import { fitDiagram } from "./diagram-fit.ts";
import { DIAGRAM, DIAGRAM_DESCRIPTION } from "./shared-card.tuning.ts";
import { findFittedStyle, linesOf } from "./text-fit.ts";
import diagramStyles from "@/shared/ui/diagram-drawing/diagram-drawing.css?inline";

/** A diagram a slide shows. */
export interface SharedDiagram {
  /** What the diagram shows, in words. */
  readonly description: string;
  readonly drawing: DiagramElement;
}

type DiagramFit = Option.Option.Value<ReturnType<typeof fitDiagram>>;

type Markup = HtmlEscapedString | Promise<HtmlEscapedString>;

const drawTree = (tree: DiagramElement): Markup =>
  raw(renderToStaticMarkup(createElement(DiagramDrawing, { tree })));

/** The part of `drawing` that `viewBox` names. */
const drawPart = (drawing: DiagramElement, viewBox: string): Markup =>
  drawTree({ ...drawing, attributes: { viewBox } });

/** The lines that run on from one row of a diagram to the next, over the rows. */
const drawJoins = ({ height, joins, width }: DiagramFit): Markup =>
  html`<svg
    class="absolute inset-0 size-full overflow-visible"
    viewBox="0 0 ${width} ${height}"
  >
    ${joins.map(drawTree)}
  </svg>`;

/** The description under a diagram that takes `height`, or nothing where the room left does not hold it. */
const drawDescription = (description: string, height: number) =>
  findFittedStyle(
    {
      ...DIAGRAM_DESCRIPTION,
      room: {
        height: DIAGRAM.room.height - DIAGRAM.gap - height,
        width: DIAGRAM.room.width,
      },
    },
    (ems) => linesOf(description, Math.min(ems, DIAGRAM_DESCRIPTION.lineEms))
  ).pipe(
    Option.map(
      (style) =>
        html`<p
          class="text-muted-foreground"
          style="${style}; max-width: ${DIAGRAM_DESCRIPTION.lineEms}em"
        >
          ${description}
        </p>`
    ),
    Option.getOrElse(() => "")
  );

/**
 * A diagram as the lesson draws it, as large as the picture holds, with its
 * description under it where there is room left, or none for a drawing that
 * cannot be fitted. A label is set larger than the box behind it was drawn
 * for, so one that stands on a line is outlined in the card's colour.
 */
export const drawDiagram = ({
  description,
  drawing,
}: SharedDiagram): Option.Option<Markup> =>
  Option.map(
    fitDiagram(drawing, DIAGRAM),
    (fit) =>
      html`<style>
          ${raw(diagramStyles)}
        </style>
        <div
          class="flex min-h-0 flex-1 flex-col justify-center px-6 pt-12 pb-4 font-semibold"
          style="gap: ${DIAGRAM.gap}px"
        >
          <div
            class="relative mx-auto flex shrink-0 flex-col [&_.edgeLabel_text]:stroke-map-card [&_.edgeLabel_text]:stroke-8 [&_.edgeLabel_text]:[paint-order:stroke] [&_.edgeLabel_text]:[stroke-linejoin:round]"
            data-diagram
            style="gap: ${DIAGRAM.gap}px; font-size: ${DIAGRAM.labelSize}px"
          >
            ${fit.rows.map(
              ({ height, viewBox, width }) =>
                html`<div
                  class="*:size-full"
                  style="width: ${width}px; height: ${height}px"
                >
                  ${drawPart(drawing, viewBox)}
                </div>`
            )}
            ${drawJoins(fit)}
          </div>
          ${drawDescription(description, fit.height)}
        </div>`
  );
