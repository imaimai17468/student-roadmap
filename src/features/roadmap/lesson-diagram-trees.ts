import { Option, Record } from "effect";
import type { LessonLines } from "./graph.ts";
import { diagramFileName } from "./lesson-diagram-file.ts";
import { classifyLine } from "./lesson.ts";

/**
 * An element of a diagram's SVG as React builds it: its tag, its attributes
 * named as React names them, its inline style as CSS properties, and what it
 * holds.
 */
export interface DiagramElement {
  readonly attributes: Readonly<Record<string, string>>;
  readonly children: readonly DiagramNode[];
  readonly kind: "element";
  readonly style: Readonly<Record<string, string>>;
  readonly tag: string;
}

/** A run of text inside an element of a diagram's SVG. */
export interface DiagramText {
  readonly kind: "text";
  readonly text: string;
}

/** A piece of a diagram's SVG: an element, or the text inside one. */
export type DiagramNode = DiagramElement | DiagramText;

/** The loaders of the drawings, by the path of each file. */
export type DiagramTreeLoaders = Readonly<
  Record<string, () => Promise<DiagramNode>>
>;

/**
 * The drawing of each lesson diagram, each loaded the first time a lesson
 * asks for it, so the page loads none of them up front.
 */
const DIAGRAM_TREES: DiagramTreeLoaders = import.meta.glob<DiagramNode>(
  "./*.diagram.json",
  { import: "default" }
);

/** What a drawing that failed to load draws: nothing, leaving its description. */
const NO_DRAWING: DiagramNode = { kind: "text", text: "" };

const loadingTrees = new Map<string, Promise<DiagramNode>>();

const loadOnce = (
  name: string,
  load: () => Promise<DiagramNode>
): Promise<DiagramNode> => {
  const loading = Option.getOrElse(
    Option.fromNullishOr(loadingTrees.get(name)),
    () =>
      load().catch(() => {
        loadingTrees.delete(name);
        return NO_DRAWING;
      })
  );
  loadingTrees.set(name, loading);
  return loading;
};

/**
 * Load the drawing of the diagram named `name` from `trees`, or `null` where
 * none of them carries that name. Every call for one name hands back the same
 * promise, so a component can read it with `use()` across renders. A load
 * that fails draws nothing, and the next call for that name tries again.
 */
export const loadDiagramTreeFrom = (trees: DiagramTreeLoaders, name: string) =>
  Option.getOrNull(
    Option.map(Record.get(trees, `./${diagramFileName(name)}`), (load) =>
      loadOnce(name, load)
    )
  );

/** Load the drawing of the lesson diagram named `name`, as `loadDiagramTreeFrom` does. */
export const loadDiagramTree = (name: string) =>
  loadDiagramTreeFrom(DIAGRAM_TREES, name);

/**
 * Start loading the drawing of every diagram among `lines`, so each is ready
 * by the time the reader steps to it, and hand back each one loading.
 */
export const loadLessonDiagrams = (lines: LessonLines) =>
  lines
    .map(classifyLine)
    .filter((bubble) => bubble.kind === "mermaid")
    .map(({ name }) => loadDiagramTree(name));
