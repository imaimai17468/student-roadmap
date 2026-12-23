import { Option, Record } from "effect";
import type { DiagramNode } from "@/shared/lib/diagram-tree.ts";
import type { LessonLines } from "./graph.ts";
import type { DiagramForm } from "./lesson-diagram-file.ts";
import { DIAGRAM_FORMS, diagramFileName } from "./lesson-diagram-file.ts";
import { classifyLine } from "./lesson.ts";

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
  file: string,
  load: () => Promise<DiagramNode>
): Promise<DiagramNode> => {
  const loading = Option.getOrElse(
    Option.fromNullishOr(loadingTrees.get(file)),
    () =>
      load().catch(() => {
        loadingTrees.delete(file);
        return NO_DRAWING;
      })
  );
  loadingTrees.set(file, loading);
  return loading;
};

/**
 * Load the drawing of the diagram named `name` in `form` from `trees`, or
 * `null` where none of them carries that name. Every call for one drawing
 * hands back the same promise, so a component can read it with `use()` across
 * renders. A load that fails draws nothing, and the next call for that
 * drawing tries again.
 */
export const loadDiagramTreeFrom = (
  trees: DiagramTreeLoaders,
  name: string,
  form: DiagramForm
) => {
  const file = diagramFileName(name, form);
  return Option.getOrNull(
    Option.map(Record.get(trees, `./${file}`), (load) => loadOnce(file, load))
  );
};

/** Load the drawing of the lesson diagram named `name` in `form`, as `loadDiagramTreeFrom` does. */
export const loadDiagramTree = (name: string, form: DiagramForm) =>
  loadDiagramTreeFrom(DIAGRAM_TREES, name, form);

/**
 * Start loading both drawings of every diagram among `lines`, so each is ready
 * by the time the reader steps to it, and hand back each one loading.
 */
export const loadLessonDiagrams = (lines: LessonLines) =>
  lines
    .map(classifyLine)
    .filter((bubble) => bubble.kind === "mermaid")
    .flatMap(({ name }) =>
      DIAGRAM_FORMS.map((form) => loadDiagramTree(name, form))
    );
