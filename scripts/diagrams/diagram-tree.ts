import { createHash } from "node:crypto";
import { Option, Schema } from "effect";
import type {
  LessonDiagram,
  RoadmapNode,
} from "../../src/features/roadmap/graph.ts";
import { diagramFileName } from "../../src/features/roadmap/lesson-diagram-file.ts";
import type {
  DiagramElement,
  DiagramNode,
} from "../../src/features/roadmap/lesson-diagram-trees.ts";
import { classifyLine } from "../../src/features/roadmap/lesson.ts";

/** The directory each lesson diagram's drawing sits in, beside the lessons. */
export const DIAGRAM_DIRECTORY = "src/features/roadmap";

/**
 * How mermaid-cli draws every diagram: labels as SVG text in M PLUS 3, the
 * app's face, at 16px, in mermaid's classic look, never wrapped on their own,
 * and with the strict security level.
 */
export const DIAGRAM_MERMAID_CONFIG = {
  flowchart: { wrappingWidth: 400 },
  htmlLabels: false,
  look: "classic",
  securityLevel: "strict",
  themeVariables: { fontFamily: '"M PLUS 3"', fontSize: "16px" },
} as const;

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

/** The drawings among `files` that none of `diagrams` is drawn to. */
export const findOrphanDiagramFiles = (
  files: readonly string[],
  diagrams: readonly LessonDiagram[]
): readonly string[] => {
  const drawn = new Set(diagrams.map(({ name }) => diagramFileName(name)));
  return files.filter(
    (file) => file.endsWith(".diagram.json") && !drawn.has(file)
  );
};

/**
 * The hash a drawing records, naming the exact source and the settings it
 * was drawn with, so a change to either leaves the drawing stale.
 */
const hashDiagramSource = (source: string): string =>
  createHash("sha256")
    .update(`${JSON.stringify(DIAGRAM_MERMAID_CONFIG)}\n${source}`)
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
 * None runs code or loads anything, and `markerEnd`, the one that names
 * another element, is held to the drawing's own ids by `reachesOutside`.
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
  "markerUnits",
  "markerWidth",
  "orient",
  "points",
  "refX",
  "refY",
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

/** The CSS properties a drawing's inline styles may set, named as React names them. */
const DIAGRAM_STYLE_PROPERTIES: ReadonlySet<string> = new Set([
  "--diagram-width",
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

/**
 * Turn `svg`, the SVG root mermaid-cli drew from `source`, into the drawing
 * committed beside the lessons: the tree of elements React builds, with each
 * attribute named as React names it and each inline style as an object.
 * Mermaid's stylesheet goes, because the app's stylesheet colours the drawing
 * in its place. The root keeps only its view box, records the hash of
 * `source`, and carries the width it was drawn at, the view box's third
 * number, as `--diagram-width`, which the app's stylesheet sizes it from.
 */
export const convertDiagramSvg = (
  svg: Element,
  source: string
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
    attributes: { [SOURCE_HASH]: hashDiagramSource(source), viewBox },
    children: convertChildren(svg, usedMarkers),
    kind: "element",
    style: { "--diagram-width": `${width}px` },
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
  | { readonly kind: "tag"; readonly name: string };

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

/**
 * Find what is wrong with `json`, the text of the drawing committed for a
 * diagram whose source is `source`: missing where none was committed,
 * malformed where it is not an element tree in JSON, stale where it was
 * drawn from another source or with other settings, and, for each element, a
 * tag, an attribute, a class or a style property outside the ones a drawing
 * may hold, and a value that reaches outside the drawing. The app builds a
 * drawing's elements with each attribute as a prop, so a drawing with none of
 * these problems runs no code, loads nothing, and is styled by the app's
 * stylesheet alone.
 */
export const findDiagramProblems = (
  json: string | undefined,
  source: string
): readonly DiagramProblem[] => {
  if (json === undefined) {
    return [{ kind: "missing" }];
  }
  const decoded = Schema.decodeUnknownOption(
    Schema.fromJsonString(DiagramNodeSchema)
  )(json);
  return Option.match(decoded, {
    onNone: (): readonly DiagramProblem[] => [{ kind: "malformed" }],
    onSome: (root) => {
      const elements = elementsOf(root);
      const recordedHash = elements[0]?.attributes[SOURCE_HASH];
      return [
        ...[recordedHash]
          .filter((hash) => hash !== hashDiagramSource(source))
          .map((): DiagramProblem => ({ kind: "stale" })),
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
