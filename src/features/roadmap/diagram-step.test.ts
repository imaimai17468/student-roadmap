import type { Array } from "effect";
import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { DiagramElement, DiagramNode } from "@/shared/lib/diagram-tree.ts";
import type { DiagramBefore } from "./diagram-step.ts";
import {
  pickDiagramArrival,
  readDiagramBeforeOnScreen,
  markDiagramStep,
} from "./diagram-step.ts";
import type { LessonDiagram } from "./graph.ts";

const element = (
  tag: string,
  attributes: DiagramElement["attributes"],
  children: readonly DiagramNode[] = []
): DiagramElement => ({
  attributes,
  children,
  kind: "element",
  style: {},
  tag,
});

/**
 * A drawing as mermaid draws `flowchart LR` with a subgraph G holding A and
 * B_1, an edge from A to B_1, and a labelled edge from B_1 to C, followed by
 * elements that look like a part in one way and not the other, and one with
 * text and no id, none of which is a part.
 */
const TREE = element("svg", { id: "diagram-steps" }, [
  element("g", { className: "cluster", id: "diagram-steps-G" }),
  element("path", { className: "flowchart-link", "data-id": "L_A_B_1_0" }),
  element("path", { className: "flowchart-link", "data-id": "L_B_1_C_0" }),
  element("g", { className: "edgeLabel" }, [
    element("g", { className: "label", "data-id": "L_B_1_C_0" }, [
      { kind: "text", text: "渡す" },
    ]),
  ]),
  element("g", {
    className: "node default",
    id: "diagram-steps-flowchart-A-0",
  }),
  element("g", {
    className: "node default",
    id: "diagram-steps-flowchart-B_1-1",
  }),
  element("g", {
    className: "node default",
    id: "diagram-steps-flowchart-C-2",
  }),
  element("g", { className: "node default", id: "elsewhere-flowchart-D-3" }),
  // Look like a part in one way and not the other, so none of them is one.
  element("g", {
    className: "node default",
    id: "x-diagram-steps-flowchart-C-4",
  }),
  element("g", {
    className: "node default",
    id: "diagram-steps-flowchart-C-x",
  }),
  element("g", { className: "label", id: "diagram-steps-flowchart-C-5" }),
  element("g", { className: "cluster", id: "elsewhere-G" }),
  element("g", { className: "label", id: "diagram-steps-G" }),
  element("g", {
    className: "node default",
    id: "diagram-steps-flowchart-C-4x",
  }),
  element("g", {
    className: "node default",
    id: "diagram-steps-x-flowchart-C-6",
  }),
  element("g", {}, [{ kind: "text", text: "注記" }]),
]);

/** The diagram drawn as `TREE`, shown whole. */
const WHOLE: LessonDiagram = {
  description: "図の説明",
  kind: "mermaid",
  name: "steps",
  narrowSource: "flowchart TB",
  source: "flowchart LR",
};

/** A step of the diagram drawn as `TREE`, showing the nodes and subgraphs `shown`. */
const diagramShowing = (
  shown: Array.NonEmptyReadonlyArray<string>
): LessonDiagram => ({ ...WHOLE, shown });

/** Each marked part of `tree` by the id or data-id that names it. */
const marks = (tree: DiagramNode): readonly (readonly [string, string])[] => {
  if (tree.kind === "text") {
    return [];
  }
  const name = tree.attributes["data-id"] ?? tree.attributes.id ?? "";
  const own = Option.match(
    Option.fromNullishOr(tree.attributes["data-diagram-part"]),
    {
      onNone: (): readonly (readonly [string, string])[] => [],
      onSome: (part): readonly (readonly [string, string])[] => [[name, part]],
    }
  );
  return [...own, ...tree.children.flatMap(marks)];
};

describe(markDiagramStep, () => {
  it("should mark nothing when a line shows the whole diagram arriving whole", () => {
    expect(
      marks(markDiagramStep(TREE, WHOLE, { kind: "none" }, "wide"))
    ).toStrictEqual([]);
  });

  it("should hide what a first step leaves out, edges with an end left out and their labels included, and mark nothing as new when the step arrives whole", () => {
    expect(
      marks(
        markDiagramStep(
          TREE,
          diagramShowing(["G", "A", "B_1"]),
          {
            kind: "none",
          },
          "wide"
        )
      )
    ).toStrictEqual([
      ["L_B_1_C_0", "hidden"],
      ["L_B_1_C_0", "hidden"],
      ["diagram-steps-flowchart-C-2", "hidden"],
    ]);
  });

  it("should mark as added what a step shows that the step before did not, edges and labels included, when a step follows one", () => {
    const before: DiagramBefore = { ids: new Set(["A", "B_1"]), kind: "some" };

    expect(
      marks(
        markDiagramStep(
          TREE,
          diagramShowing(["G", "A", "B_1", "C"]),
          before,
          "wide"
        )
      )
    ).toStrictEqual([
      ["diagram-steps-G", "added"],
      ["L_B_1_C_0", "added"],
      ["L_B_1_C_0", "added"],
      ["diagram-steps-flowchart-C-2", "added"],
    ]);
  });

  it("should hide and bring in the same parts when the drawing is the narrow form, whose ids start otherwise", () => {
    const narrow = element("svg", { id: "narrow-diagram-steps" }, [
      element("g", { className: "cluster", id: "narrow-diagram-steps-G" }),
      element("path", { "data-id": "L_A_C_0" }),
      element("g", {
        className: "node default",
        id: "narrow-diagram-steps-flowchart-A-0",
      }),
      element("g", {
        className: "node default",
        id: "narrow-diagram-steps-flowchart-C-1",
      }),
    ]);

    expect(
      marks(
        markDiagramStep(
          narrow,
          diagramShowing(["G", "A"]),
          { ids: new Set(["A"]), kind: "some" },
          "narrow"
        )
      )
    ).toStrictEqual([
      ["narrow-diagram-steps-G", "added"],
      ["L_A_C_0", "hidden"],
      ["narrow-diagram-steps-flowchart-C-1", "hidden"],
    ]);
  });

  it("should mark nothing as added when the step before showed the whole diagram", () => {
    expect(
      marks(markDiagramStep(TREE, WHOLE, { kind: "all" }, "wide"))
    ).toStrictEqual([]);
  });
});

describe(readDiagramBeforeOnScreen, () => {
  const first = diagramShowing(["A"]);
  const second = diagramShowing(["A", "B_1"]);

  it.each<
    readonly [
      string,
      DiagramBefore,
      Parameters<typeof readDiagramBeforeOnScreen>[0],
    ]
  >([
    [
      "should give nothing when the line on screen is a paragraph",
      { kind: "none" },
      { said: [first, "段落"], unsaid: [] },
    ],
    [
      "should give nothing when the diagram is the first line",
      { kind: "none" },
      { said: [second], unsaid: [] },
    ],
    [
      "should give nothing when the line before is a paragraph",
      { kind: "none" },
      { said: ["段落", second], unsaid: [] },
    ],
    [
      "should give nothing when the line on screen is a list",
      { kind: "none" },
      { said: [first, { items: ["一"], kind: "list" }], unsaid: [] },
    ],
    [
      "should give nothing when the line before is a list",
      { kind: "none" },
      { said: [{ items: ["一"], kind: "list" }, second], unsaid: [] },
    ],
    [
      "should give nothing when the line on screen is a material named as the diagram before is",
      { kind: "none" },
      {
        said: [
          { ...first, name: "contrast" },
          { description: "色", kind: "interactive", name: "contrast" },
        ],
        unsaid: [],
      },
    ],
    [
      "should give nothing when the line before is a material named as the diagram is",
      { kind: "none" },
      {
        said: [
          { description: "色", kind: "interactive", name: "contrast" },
          { ...second, name: "contrast" },
        ],
        unsaid: [],
      },
    ],
    [
      "should give nothing when the line before is another diagram",
      { kind: "none" },
      { said: [{ ...first, name: "other" }, second], unsaid: [] },
    ],
    [
      "should give what the step before showed when the line before is a step of the same diagram",
      { ids: new Set(["A"]), kind: "some" },
      { said: [first, second], unsaid: [] },
    ],
  ])("%s", (_, before, position) => {
    expect(readDiagramBeforeOnScreen(position)).toStrictEqual(before);
  });
});

describe(pickDiagramArrival, () => {
  it.each<readonly [DiagramBefore, string]>([
    [{ kind: "none" }, "whole"],
    [{ kind: "all" }, "step"],
    [{ ids: new Set(["A"]), kind: "some" }, "step"],
  ])(
    "should arrive as a whole or a step when the step before is %o, giving %s",
    (before, arrival) => {
      expect(pickDiagramArrival(before)).toBe(arrival);
    }
  );
});

describe("an edge into an id that another id is a prefix of", () => {
  it("should hide the edge into B_0 when a step shows A and B alone", () => {
    const tree = element("svg", { id: "diagram-steps" }, [
      element("path", { "data-id": "L_A_B_0" }),
      element("path", { "data-id": "L_A_B_0_0" }),
    ]);

    expect(
      marks(
        markDiagramStep(
          tree,
          diagramShowing(["A", "B"]),
          { kind: "none" },
          "wide"
        )
      )
    ).toStrictEqual([["L_A_B_0_0", "hidden"]]);
  });
});
