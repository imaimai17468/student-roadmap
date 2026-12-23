import { Array, Option } from "effect";
import type { DiagramElement, DiagramNode } from "@/shared/lib/diagram-tree.ts";
import type { LessonDiagram, LessonLine } from "./graph.ts";
import type { DiagramForm } from "./lesson-diagram-file.ts";
import { diagramSvgId } from "./lesson-diagram-file.ts";
import type { LessonPosition } from "./lesson.ts";
import { classifyLine } from "./lesson.ts";

/** Which nodes and subgraphs of a diagram a line shows: all of them, or some, by their Mermaid ids. */
type DiagramShown =
  | { readonly kind: "all" }
  | { readonly ids: ReadonlySet<string>; readonly kind: "some" };

/**
 * What the line before showed of the same diagram, or `none` where the line
 * before is not a step of it, so the diagram arrives whole.
 */
export type DiagramBefore = DiagramShown | { readonly kind: "none" };

/** What a line of a diagram shows. */
const readShown = (diagram: Pick<LessonDiagram, "shown">): DiagramShown =>
  Option.match(Option.fromNullishOr(diagram.shown), {
    onNone: () => ({ kind: "all" }),
    onSome: (ids) => ({ ids: new Set(ids), kind: "some" }),
  });

/**
 * What `before`, the line before a step of `diagram`, showed of that
 * diagram, and `none` where that line is no step of it.
 */
const readShownBefore = (
  diagram: LessonDiagram,
  before: Option.Option<LessonLine>
): DiagramBefore =>
  Option.match(
    before.pipe(
      Option.map(classifyLine),
      Option.filter(
        (bubble): bubble is LessonDiagram =>
          bubble.kind === "mermaid" && bubble.name === diagram.name
      )
    ),
    {
      onNone: () => ({ kind: "none" }),
      onSome: readShown,
    }
  );

/** Whether `shown` shows the node or subgraph `id`. */
const shows = (shown: DiagramShown, id: string): boolean =>
  shown.kind === "all" || shown.ids.has(id);

/** The counter mermaid ends an edge's id with, after its two ends. */
const EDGE_COUNTER = /^\d+$/u;

/**
 * Whether `shown` shows the edge mermaid names `edgeId`, `L_<from>_<to>_<n>`:
 * once both its ends show. Ids may hold underscores themselves, so the edge
 * is matched against each pair of shown ids, and a pair counts only where
 * the counter alone follows it, so `B` does not take the edge into `B_0`.
 * Two pairs of real ids can still spell one edge id, such as `A_B` to `C`
 * and `A` to `B_C`; a diagram whose ids overlap that way is not one this
 * tells apart.
 */
const showsEdge = (shown: DiagramShown, edgeId: string): boolean => {
  if (shown.kind === "all") {
    return true;
  }
  const ids = [...shown.ids];
  return ids.some((from) =>
    ids.some((to) => {
      const head = `L_${from}_${to}_`;
      return (
        edgeId.startsWith(head) && EDGE_COUNTER.test(edgeId.slice(head.length))
      );
    })
  );
};

/** How one part of a diagram stands in a step: hidden, newly shown, or as before. */
type PartStanding = "added" | "hidden" | "kept";

const pickStanding = (isShownNow: boolean, wasShown: boolean): PartStanding => {
  if (!isShownNow) {
    return "hidden";
  }
  if (wasShown) {
    return "kept";
  }
  return "added";
};

/**
 * Whether one shown test holds before a step: always where the line before
 * was no step of the diagram, which arrives whole, so nothing in it is new.
 */
const wasShownBefore = (
  before: DiagramBefore,
  test: (shown: DiagramShown) => boolean
): boolean => before.kind === "none" || test(before);

/** The id mermaid gives a node's group, `flowchart-<id>-<n>`, read for the node's own id. */
const MERMAID_NODE_ID = /^flowchart-(?<id>.+)-\d+$/u;

/** Whether a part of a diagram is an edge, or a node or subgraph. */
type PartKind = "edge" | "node";

/** How each kind of part is tested against what a step shows. */
const SHOWS_PART = {
  edge: showsEdge,
  node: shows,
} satisfies Record<PartKind, (shown: DiagramShown, id: string) => boolean>;

/** The attributes a part takes as it stands in a step. */
const markPart = (
  attributes: DiagramElement["attributes"],
  part: PartStanding
): DiagramElement["attributes"] => {
  if (part === "kept") {
    return attributes;
  }
  return { ...attributes, "data-diagram-part": part };
};

/** A node, subgraph or edge of a diagram, by its Mermaid id. */
interface DiagramPart {
  readonly id: string;
  readonly kind: PartKind;
}

/** The node, subgraph or edge `element` draws in a drawing whose SVG has the id `prefix`. */
export const findPart = (
  element: DiagramElement,
  prefix: string
): Option.Option<DiagramPart> => {
  const dataId = Option.fromNullishOr(element.attributes["data-id"]);
  if (Option.isSome(dataId)) {
    return Option.some({ id: dataId.value, kind: "edge" });
  }
  const classes = Option.match(
    Option.fromNullishOr(element.attributes.className),
    {
      onNone: () => new Set<string>(),
      onSome: (className) => new Set(className.split(" ")),
    }
  );
  const ownId = Option.flatMap(
    Option.fromNullishOr(element.attributes.id),
    Option.liftPredicate((id: string) => id.startsWith(`${prefix}-`))
  ).pipe(Option.map((id) => id.slice(prefix.length + 1)));
  if (classes.has("node")) {
    return ownId.pipe(
      Option.flatMap((id) =>
        Option.fromNullishOr(MERMAID_NODE_ID.exec(id)?.groups?.id)
      ),
      Option.map((id) => ({ id, kind: "node" }))
    );
  }
  if (classes.has("cluster")) {
    return ownId.pipe(Option.map((id) => ({ id, kind: "node" })));
  }
  return Option.none();
};

/**
 * The drawing of `diagram` in `form` as a step shows it: each node, subgraph, edge and
 * edge label it does not show yet marked `hidden`, and each one it shows for
 * the first time since `before` marked `added`, through the
 * `data-diagram-part` attribute the stylesheet reads. The layout stays the
 * whole diagram's, so nothing moves from one step to the next.
 */
export const markDiagramStep = (
  tree: DiagramNode,
  diagram: Pick<LessonDiagram, "name" | "shown">,
  before: DiagramBefore,
  form: DiagramForm
): DiagramNode => {
  const shown = readShown(diagram);
  const prefix = diagramSvgId(diagram.name, form);
  const mark = (node: DiagramNode): DiagramNode => {
    if (node.kind === "text") {
      return node;
    }
    return Option.match(findPart(node, prefix), {
      onNone: () => ({ ...node, children: node.children.map(mark) }),
      onSome: ({ id, kind }) => {
        const test = (step: DiagramShown) => SHOWS_PART[kind](step, id);
        const part = pickStanding(test(shown), wasShownBefore(before, test));
        // Mermaid draws no part inside another, so a part's own children
        // are its shape and label, which take no mark of their own.
        return { ...node, attributes: markPart(node.attributes, part) };
      },
    });
  };
  return mark(tree);
};

/**
 * What the line before the one on screen showed of the diagram on screen,
 * and `none` where the line on screen is no diagram or the line before is no
 * step of it.
 */
export const readDiagramBeforeOnScreen = (
  position: LessonPosition
): DiagramBefore => {
  const onScreen = classifyLine(Array.lastNonEmpty(position.said));
  if (onScreen.kind !== "mermaid") {
    return { kind: "none" };
  }
  return readShownBefore(
    onScreen,
    Array.last(Array.initNonEmpty(position.said))
  );
};

/**
 * How a diagram arrives on its line: whole, as a figure that pops in, or as
 * a further step of the diagram on the line before, where only its new parts
 * come in.
 */
type DiagramArrival = "step" | "whole";

/** How a diagram arrives after `before`. */
export const pickDiagramArrival = (before: DiagramBefore): DiagramArrival => {
  if (before.kind === "none") {
    return "whole";
  }
  return "step";
};
