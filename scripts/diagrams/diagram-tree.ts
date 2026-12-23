import { createHash } from "node:crypto";
import { Option, Schema } from "effect";
import { findPart } from "../../src/features/roadmap/diagram-step.ts";
import type {
  LessonDiagram,
  RoadmapNode,
} from "../../src/features/roadmap/graph.ts";
import type { DiagramForm } from "../../src/features/roadmap/lesson-diagram-file.ts";
import {
  DIAGRAM_FORMS,
  diagramFileName,
  diagramSvgId,
} from "../../src/features/roadmap/lesson-diagram-file.ts";
import { classifyLine } from "../../src/features/roadmap/lesson.ts";
import type {
  DiagramElement,
  DiagramNode,
} from "../../src/shared/lib/diagram-tree.ts";

/** The directory each lesson diagram's drawing sits in, beside the lessons. */
export const DIAGRAM_DIRECTORY = "src/features/roadmap";

/**
 * How mermaid-cli draws a diagram in each form: labels as SVG text in
 * M PLUS 3, the app's face, at 16px, in mermaid's classic look, never wrapped
 * on their own, and with the strict security level. The narrow form packs its
 * boxes as closely as its lines stay apart, with mermaid's `layered` layout,
 * because its default one keeps its own wider spacing whatever is set here.
 */
const MERMAID_CONFIG = {
  narrow: {
    flowchart: {
      diagramPadding: 1,
      minNodeWidth: 0,
      nodeSpacing: 6,
      padding: 3,
      rankSpacing: 20,
      subGraphTitleMargin: { bottom: 8, top: 4 },
      wrappingWidth: 400,
    },
    htmlLabels: false,
    layout: "layered",
    look: "classic",
    securityLevel: "strict",
    themeVariables: { fontFamily: '"M PLUS 3"', fontSize: "16px" },
  },
  wide: {
    flowchart: { wrappingWidth: 400 },
    htmlLabels: false,
    look: "classic",
    securityLevel: "strict",
    themeVariables: { fontFamily: '"M PLUS 3"', fontSize: "16px" },
  },
} as const satisfies Record<DiagramForm, unknown>;

/**
 * The widest a narrow drawing may be, in pixels. The whole text of a lesson
 * leaves a diagram 231px on a 320px phone, the least room it gets, and a
 * drawing this wide shrunk to that keeps its 16px labels at 13px.
 */
export const NARROW_MAX_WIDTH = 284;

/**
 * The diagrams, by name, whose narrow form cannot be brought under
 * `NARROW_MAX_WIDTH` and may scroll sideways on a phone.
 */
export const DIAGRAMS_WIDER_THAN_A_PHONE: ReadonlySet<string> =
  new Set<string>();

/** The lesson diagrams among `nodes`, in the order the lessons and their lines run. */
export const collectLessonDiagrams = (
  nodes: readonly RoadmapNode[]
): readonly LessonDiagram[] => [
  ...new Map(
    nodes
      .flatMap((node) => {
        if (node.mode.kind !== "dialog") {
          return [];
        }
        return node.mode.lines
          .map(classifyLine)
          .filter(
            (bubble): bubble is LessonDiagram => bubble.kind === "mermaid"
          );
      })
      .map((diagram) => [diagram.name, diagram] as const)
  ).values(),
];

/** One drawing to make: a diagram in one form, with what it is drawn from and where it is kept. */
export interface DrawingPlan {
  readonly config: (typeof MERMAID_CONFIG)[DiagramForm];
  readonly file: string;
  readonly form: DiagramForm;
  /** The widest it may be, in pixels, or none where it may be any width. */
  readonly maxWidth: Option.Option<number>;
  readonly source: string;
  readonly svgId: string;
}

const pickMaxWidth = (
  name: string,
  form: DiagramForm,
  widerThanAPhone: ReadonlySet<string>
): Option.Option<number> =>
  form === "narrow" && !widerThanAPhone.has(name)
    ? Option.some(NARROW_MAX_WIDTH)
    : Option.none();

/**
 * The drawings `diagram` is kept as, one for each form. The narrow one may be
 * any width where `widerThanAPhone` names the diagram.
 */
export const planDrawings = (
  diagram: Pick<LessonDiagram, "name" | "narrowSource" | "source">,
  widerThanAPhone: ReadonlySet<string>
) => {
  const plan = (form: DiagramForm, source: string): DrawingPlan => ({
    config: MERMAID_CONFIG[form],
    file: diagramFileName(diagram.name, form),
    form,
    maxWidth: pickMaxWidth(diagram.name, form, widerThanAPhone),
    source,
    svgId: diagramSvgId(diagram.name, form),
  });
  return {
    narrow: plan("narrow", diagram.narrowSource),
    wide: plan("wide", diagram.source),
  } satisfies Record<DiagramForm, DrawingPlan>;
};

/** The drawings among `files` that none of `diagrams` is drawn to. */
export const findOrphanDiagramFiles = (
  files: readonly string[],
  diagrams: readonly LessonDiagram[]
): readonly string[] => {
  const drawn = new Set(
    diagrams.flatMap(({ name }) =>
      DIAGRAM_FORMS.map((form) => diagramFileName(name, form))
    )
  );
  return files.filter(
    (file) => file.endsWith(".diagram.json") && !drawn.has(file)
  );
};

/**
 * The hash a drawing records, naming the exact source and the settings it
 * was drawn with, so a change to either leaves the drawing stale.
 */
const hashDiagramSource = ({
  config,
  source,
}: Pick<DrawingPlan, "config" | "source">): string =>
  createHash("sha256")
    .update(`${JSON.stringify(config)}\n${source}`)
    .digest("hex");

const SOURCE_HASH = "data-source-sha256";

/** The attribute mermaid names each node, subgraph and edge by, as its source does. */
const MERMAID_ID = "data-id";

/**
 * The elements a drawing may hold: the ones mermaid draws these flowcharts
 * with. A diagram that needs another fails the drawings' test until it is
 * added here.
 */
const DIAGRAM_TAGS: ReadonlySet<string> = new Set([
  "g",
  "marker",
  "path",
  "polygon",
  "rect",
  "svg",
  "text",
  "tspan",
]);

/**
 * The attributes a drawing's elements may carry, named as React names them.
 * None runs code or loads anything, and `markerEnd` and `markerStart`, the
 * two that name another element, are held to the drawing's own ids by
 * `reachesOutside`.
 */
const DIAGRAM_ATTRIBUTES: ReadonlySet<string> = new Set([
  SOURCE_HASH,
  MERMAID_ID,
  "className",
  "d",
  "dy",
  "fontStyle",
  "fontWeight",
  "height",
  "id",
  "markerEnd",
  "markerHeight",
  "markerStart",
  "markerUnits",
  "markerWidth",
  "orient",
  "points",
  "refX",
  "refY",
  "rx",
  "ry",
  "textAnchor",
  "transform",
  "viewBox",
  "width",
  "x",
  "y",
]);

/**
 * The classes a drawing's elements may carry: the ones the app's stylesheet
 * styles these flowcharts by, or leaves to look as they are. A drawing that
 * carries another, such as a thick or dashed line, fails the drawings' test
 * until the stylesheet styles it and it is added here.
 */
const DIAGRAM_CLASSES: ReadonlySet<string> = new Set([
  "arrowMarkerPath",
  "background",
  "basic",
  "cluster",
  "cluster-label",
  "clusters",
  "default",
  "edge-pattern-dotted",
  "edge-pattern-solid",
  "edge-thickness-invisible",
  "edge-thickness-normal",
  "edgeLabel",
  "edgeLabels",
  "edgePaths",
  "edges",
  "flowchart-link",
  "flowchart-v2",
  "label",
  "label-container",
  "marker",
  "node",
  "nodes",
  "root",
  "row",
  "text-inner-tspan",
  "text-outer-tspan",
]);

/** The property the root carries the width it was drawn at in. */
const WIDTH_PROPERTY = "--diagram-width";

/** The CSS properties a drawing's inline styles may set, named as React names them. */
const DIAGRAM_STYLE_PROPERTIES: ReadonlySet<string> = new Set([
  WIDTH_PROPERTY,
  "stroke",
  "strokeDasharray",
  "strokeDashoffset",
  "strokeWidth",
]);

/**
 * What mermaid writes that a drawing leaves out: its stylesheet, which the
 * app's own replaces, and the shadow filters only its newer look uses.
 */
const DROPPED_TAGS: ReadonlySet<string> = new Set(["defs", "style"]);

const camelCase = (name: string): string =>
  name.replaceAll(/-(?<letter>.)/gu, (_match, letter: string) =>
    letter.toUpperCase()
  );

/** The SVG attributes React names otherwise than by camel-casing them. */
const RENAMED_ATTRIBUTES: ReadonlyMap<string, string> = new Map([
  ["class", "className"],
  [MERMAID_ID, MERMAID_ID],
]);

/** The name React gives the SVG attribute `attribute`. */
const propNameOf = (attribute: string): string =>
  Option.getOrElse(
    Option.fromNullishOr(RENAMED_ATTRIBUTES.get(attribute)),
    () => camelCase(attribute)
  );

/**
 * Whether an attribute of mermaid's becomes a prop: not the inline style,
 * which becomes the style object, and of the `data-` attributes mermaid
 * keeps for its own scripts only `data-id`, which names the node, the
 * subgraph or the edge an element draws, so a lesson can show a diagram a
 * step at a time.
 */
const becomesProp = (attribute: string): boolean =>
  attribute === MERMAID_ID ||
  (attribute !== "style" && !attribute.startsWith("data-"));

const attributesOf = (element: Element): Readonly<Record<string, string>> =>
  Object.fromEntries(
    [...element.attributes]
      .filter(({ name }) => becomesProp(name))
      .map(({ name, value }) => [propNameOf(name), value])
  );

/** The style object React takes for the inline style of `element`. */
const styleOf = (element: Element): Readonly<Record<string, string>> =>
  Object.fromEntries(
    [...element.attributes]
      .filter(({ name }) => name === "style")
      .flatMap(({ value }) => value.split(";"))
      .filter((declaration) => declaration.includes(":"))
      .map((declaration) => {
        const colon = declaration.indexOf(":");
        return [
          camelCase(declaration.slice(0, colon).trim()),
          declaration.slice(colon + 1).trim(),
        ];
      })
  );

const isElement = (node: Node): node is Element =>
  node.nodeType === node.ELEMENT_NODE;

const isText = (node: Node): node is Text => node.nodeType === node.TEXT_NODE;

/**
 * What each `url()` in `value` points at, as written: `#` and an id, or a
 * URL. Each piece after an opening `url(` runs to the bracket or quote that
 * closes it.
 */
const urlTargetsOf = (value: string): readonly string[] =>
  value
    .split(/url\(\s*["']?/iu)
    .slice(1)
    .map((rest) => rest.replace(/[)"'][\s\S]*/u, ""));

/**
 * Whether `element` is left out of the drawing: one of `DROPPED_TAGS`, or one
 * of the arrowheads mermaid defines for every diagram that no line of this
 * one ends in, which `usedMarkers`, the `#id`s the drawing points at, leave
 * out.
 */
const isDropped = (element: Element, usedMarkers: ReadonlySet<string>) =>
  DROPPED_TAGS.has(element.tagName) ||
  (element.tagName === "marker" && !usedMarkers.has(`#${element.id}`));

const convertChildren = (
  element: Element,
  usedMarkers: ReadonlySet<string>
): readonly DiagramNode[] =>
  [...element.childNodes].flatMap((child): readonly DiagramNode[] => {
    if (isElement(child)) {
      if (isDropped(child, usedMarkers)) {
        return [];
      }
      return [
        {
          attributes: attributesOf(child),
          children: convertChildren(child, usedMarkers),
          kind: "element",
          style: styleOf(child),
          tag: child.tagName,
        },
      ];
    }
    if (isText(child) && child.data.trim() !== "") {
      return [{ kind: "text", text: child.data }];
    }
    return [];
  });

const isEdgeLayer = (node: DiagramNode): boolean =>
  node.kind === "element" &&
  String(node.attributes.className).split(" ").includes("edgePaths");

/**
 * `nodes` with the lines before everything else, so they are painted under
 * the subgraphs' titles. A narrow diagram runs downwards, so a line into a
 * subgraph crosses its title, which the stylesheet then sets on the card.
 */
const paintLinesFirst = (
  nodes: readonly DiagramNode[]
): readonly DiagramNode[] => {
  const ordered = [
    ...nodes.filter(isEdgeLayer),
    ...nodes.filter((node) => !isEdgeLayer(node)),
  ];
  return ordered.map((node) =>
    node.kind === "text"
      ? node
      : { ...node, children: paintLinesFirst(node.children) }
  );
};

/** How the parts of a drawing are ordered, in each form. */
const ORDER_PARTS = {
  narrow: paintLinesFirst,
  wide: (nodes) => nodes,
} satisfies Record<
  DiagramForm,
  (nodes: readonly DiagramNode[]) => readonly DiagramNode[]
>;

/**
 * Turn `svg`, the SVG root mermaid-cli drew for `plan`, into the drawing
 * committed beside the lessons: the tree of elements React builds, with each
 * attribute named as React names it and each inline style as an object.
 * Mermaid's stylesheet goes, because the app's stylesheet colours the drawing
 * in its place. The root keeps only its view box, records the hash of
 * its source, and carries the width it was drawn at, the view box's third
 * number, as `--diagram-width`, which the app's stylesheet sizes it from.
 */
export const convertDiagramSvg = (
  svg: Element,
  plan: Pick<DrawingPlan, "config" | "form" | "source">
): DiagramElement => {
  // A root with no view box reads as "null", which has no third number.
  const viewBox = String(svg.getAttribute("viewBox"));
  const width = viewBox.split(" ").at(2);
  if (width === undefined) {
    throw new Error("mermaid-cli drew an SVG whose root has no view box");
  }
  const usedMarkers = new Set(
    [...svg.querySelectorAll("*")]
      .flatMap((element) => [...element.attributes])
      .flatMap(({ value }) => urlTargetsOf(value))
  );
  return {
    attributes: { [SOURCE_HASH]: hashDiagramSource(plan), viewBox },
    children: ORDER_PARTS[plan.form](convertChildren(svg, usedMarkers)),
    kind: "element",
    style: { [WIDTH_PROPERTY]: `${width}px` },
    tag: "svg",
  };
};

const StringRecord = Schema.Record(Schema.String, Schema.String);

const DiagramNodeSchema: Schema.Codec<DiagramNode> = Schema.Union([
  Schema.Struct({ kind: Schema.Literal("text"), text: Schema.String }),
  Schema.Struct({
    attributes: StringRecord,
    children: Schema.Array(
      Schema.suspend((): Schema.Codec<DiagramNode> => DiagramNodeSchema)
    ),
    kind: Schema.Literal("element"),
    style: StringRecord,
    tag: Schema.String,
  }),
]);

/** What is wrong with the drawing committed for a diagram, if anything. */
export type DiagramProblem =
  | { readonly kind: "attribute"; readonly name: string }
  | { readonly kind: "class"; readonly name: string }
  | { readonly kind: "malformed" }
  | { readonly kind: "missing" }
  | { readonly kind: "reference"; readonly value: string }
  | { readonly kind: "stale" }
  | { readonly kind: "style"; readonly name: string }
  | { readonly kind: "tag"; readonly name: string }
  | { readonly kind: "too-wide"; readonly width: number };

const elementsOf = (node: DiagramNode): readonly DiagramElement[] => {
  if (node.kind === "text") {
    return [];
  }
  return [node, ...node.children.flatMap(elementsOf)];
};

/**
 * Whether `value` reaches outside the drawing: a `url()` to anything but an
 * element of the drawing, whose ids `ids` holds as `#id`, or a backslash, which CSS
 * reads as an escape and could spell a `url()` the first test misses.
 */
const reachesOutside = (value: string, ids: ReadonlySet<string>): boolean =>
  value.includes("\\") ||
  urlTargetsOf(value).some((target) => !ids.has(target));

const findElementProblems =
  (ids: ReadonlySet<string>) =>
  (element: DiagramElement): readonly DiagramProblem[] => [
    ...[element.tag]
      .filter((name) => !DIAGRAM_TAGS.has(name))
      .map((name): DiagramProblem => ({ kind: "tag", name })),
    ...Object.keys(element.attributes)
      .filter((name) => !DIAGRAM_ATTRIBUTES.has(name))
      .map((name): DiagramProblem => ({ kind: "attribute", name })),
    ...Object.entries(element.attributes)
      .filter(([name]) => name === "className")
      .flatMap(([, value]) => value.split(" "))
      .filter((name) => !DIAGRAM_CLASSES.has(name))
      .map((name): DiagramProblem => ({ kind: "class", name })),
    ...Object.keys(element.style)
      .filter((name) => !DIAGRAM_STYLE_PROPERTIES.has(name))
      .map((name): DiagramProblem => ({ kind: "style", name })),
    ...[...Object.values(element.attributes), ...Object.values(element.style)]
      .filter((value) => reachesOutside(value, ids))
      .map((value): DiagramProblem => ({ kind: "reference", value })),
  ];

const decodeDrawing = (json: string): Option.Option<DiagramNode> =>
  Schema.decodeUnknownOption(Schema.fromJsonString(DiagramNodeSchema))(json);

/** The width `root` was drawn at, the third number of its view box, where that is over `maxWidth`. */
const findExcessWidth = (
  root: DiagramNode,
  maxWidth: Option.Option<number>
): readonly DiagramProblem[] => {
  if (root.kind === "text") {
    return [];
  }
  const width = Number(String(root.attributes.viewBox).split(" ").at(2));
  if (!Option.exists(maxWidth, (most) => width > most)) {
    return [];
  }
  return [{ kind: "too-wide", width }];
};

/**
 * Find what is wrong with `json`, the text of the drawing committed for
 * `plan`: missing where none was committed,
 * malformed where it is not an element tree in JSON, stale where it was
 * drawn from another source or with other settings, too wide where it is
 * wider than its form may be, and, for each element, a
 * tag, an attribute, a class or a style property outside the ones a drawing
 * may hold, and a value that reaches outside the drawing. The app builds a
 * drawing's elements with each attribute as a prop, so a drawing with none of
 * these problems runs no code, loads nothing, and is styled by the app's
 * stylesheet alone.
 */
export const findDiagramProblems = (
  json: string | undefined,
  plan: Pick<DrawingPlan, "config" | "maxWidth" | "source">
): readonly DiagramProblem[] => {
  if (json === undefined) {
    return [{ kind: "missing" }];
  }
  return Option.match(decodeDrawing(json), {
    onNone: (): readonly DiagramProblem[] => [{ kind: "malformed" }],
    onSome: (root) => {
      const elements = elementsOf(root);
      const recordedHash = elements[0]?.attributes[SOURCE_HASH];
      return [
        ...[recordedHash]
          .filter((hash) => hash !== hashDiagramSource(plan))
          .map((): DiagramProblem => ({ kind: "stale" })),
        ...findExcessWidth(root, plan.maxWidth),
        ...elements.flatMap(
          findElementProblems(
            new Set(
              elements
                .flatMap(({ attributes }) => Object.entries(attributes))
                .filter(([name]) => name === "id")
                .map(([, id]) => `#${id}`)
            )
          )
        ),
      ];
    },
  });
};

const textOf = (node: DiagramNode): string =>
  node.kind === "text" ? node.text : node.children.map(textOf).join("");

const classesOf = ({ attributes }: DiagramElement): readonly string[] =>
  String(attributes.className).split(" ");

/** The class mermaid gives a link written as `~~~`, which places boxes and draws no line. */
const INVISIBLE_LINK = "edge-thickness-invisible";

const isDrawn = (element: DiagramElement): boolean =>
  !classesOf(element).includes(INVISIBLE_LINK);

/** The attributes that say how a part looks: the heads at a line's two ends and the rounding of a box's corners. */
const LOOK_ATTRIBUTES: ReadonlySet<string> = new Set([
  "markerEnd",
  "markerStart",
  "rx",
]);

/**
 * What `element`, one of a part's, says of how the part looks: the pattern of
 * a line, the heads at its ends, and the shape of a box and its corners,
 * without `svgId`, which is the drawing's own.
 */
const readLook = (
  element: DiagramElement,
  svgId: string
): readonly string[] => {
  const classes = classesOf(element);
  return [
    ...classes.filter((name) => name.startsWith("edge-pattern-")),
    ...Object.entries(element.attributes)
      .filter(([name]) => LOOK_ATTRIBUTES.has(name))
      .map(([, value]) => value.replace(svgId, "")),
    ...classes
      .filter((name) => name === "label-container")
      .map(() => element.tag),
  ];
};

/**
 * Each node, subgraph and edge `json` draws, by its kind and Mermaid id: its
 * words, without the breaks between their lines, and then how it looks.
 */
const readParts = (
  json: string,
  svgId: string
): ReadonlyMap<string, string> => {
  const parts = Option.toArray(decodeDrawing(json))
    .flatMap(elementsOf)
    .filter(isDrawn)
    .flatMap((element) =>
      Option.toArray(findPart(element, svgId)).map(({ id, kind }) => ({
        look: elementsOf(element).flatMap((inner) => readLook(inner, svgId)),
        part: `${kind} ${id}`,
        words: textOf(element).replaceAll(/\s/gu, ""),
      }))
    );
  // An edge is a line and a label, two elements that carry one id.
  return new Map(
    [...Map.groupBy(parts, ({ part }) => part)].map(
      ([part, elements]) =>
        [
          part,
          [
            elements.map(({ words }) => words).join(""),
            ...elements.flatMap(({ look }) => look),
          ].join(" "),
        ] as const
    )
  );
};

/** A part whose words or look differ between a diagram's two forms, with none where a form leaves it out. */
export interface FormMismatch {
  readonly narrow: Option.Option<string>;
  readonly part: string;
  readonly wide: Option.Option<string>;
}

/**
 * The nodes, subgraphs and edges the two drawings of one diagram do not
 * share: a part only one of them holds, or one that differs in the other in
 * its words, its line's pattern or head, or its box's shape. Where words break
 * does not count, nor does a link written as `~~~`. Which subgraph a node
 * stands in is not compared, because a drawing holds the two side by side.
 */
export const findFormMismatches = (
  drawings: Readonly<Record<DiagramForm, string>>,
  plans: Readonly<Record<DiagramForm, Pick<DrawingPlan, "svgId">>>
): readonly FormMismatch[] => {
  const wide = readParts(drawings.wide, plans.wide.svgId);
  const narrow = readParts(drawings.narrow, plans.narrow.svgId);
  return [...new Set([...wide.keys(), ...narrow.keys()])]
    .filter((part) => wide.get(part) !== narrow.get(part))
    .map((part) => ({
      narrow: Option.fromNullishOr(narrow.get(part)),
      part,
      wide: Option.fromNullishOr(wide.get(part)),
    }));
};
