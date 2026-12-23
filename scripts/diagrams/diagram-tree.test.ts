import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type {
  LessonDiagram,
  RoadmapNode,
} from "../../src/features/roadmap/graph.ts";
import { diagramSvgId } from "../../src/features/roadmap/lesson-diagram-file.ts";
import { NODES } from "../../src/features/roadmap/roadmap.content.ts";
import {
  DIAGRAMS_WIDER_THAN_A_PHONE,
  DIAGRAM_DIRECTORY,
  NARROW_MAX_WIDTH,
  collectLessonDiagrams,
  convertDiagramSvg,
  findDiagramProblems,
  findFormMismatches,
  findOrphanDiagramFiles,
  planDrawings,
} from "./diagram-tree.ts";

const SOURCE = "flowchart LR\n    a --> b";

const DIAGRAM: LessonDiagram = {
  description: "図の説明：a から b に進む。",
  kind: "mermaid",
  name: "a-to-b",
  narrowSource: "flowchart TB\n    a --> b",
  source: SOURCE,
};

const PLANS = planDrawings(DIAGRAM, new Set());

const parseSvg = (svg: string): Element =>
  new DOMParser().parseFromString(svg, "image/svg+xml").documentElement;

/** An SVG shaped as mermaid-cli draws one, cut down to one of each kind of part. */
const RENDERED = `<svg id="diagram-a-to-b" width="100%" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" class="flowchart" style="max-width: 604px;" viewBox="4 2 604 395.6" role="graphics-document document"><style>#diagram-a-to-b{fill:#333;}</style><defs><filter id="shadow"><feDropShadow dx="2"/></filter></defs><g class="root"><!-- a note --><marker id="diagram-a-to-b_pointEnd" class="marker"><path d="M 0 0 L 10 5 z"/></marker><marker id="diagram-a-to-b_crossEnd" class="marker cross"><path d="M 1,1 l 9,9"/></marker><path d="M0,0L10,0" class="flowchart-link" style="stroke-dasharray: 0 0 16 4; stroke-dashoffset: 0;;" data-points="W10=" marker-end="url(#diagram-a-to-b_pointEnd)"/><rect style="stroke:none" data-id="L:a"/><polygon style=""/><g class="label" transform="translate(0, -10)">
<text text-anchor="middle"><tspan font-weight="normal">料金 &amp; 計算</tspan></text></g></g></svg>`;

/** The drawing `RENDERED` turns into. */
const CONVERTED = {
  attributes: {
    "data-source-sha256":
      "a54c496353d7de192595ddad999d6ef5598db10d2d2e05556d59741ad378b0ba",
    viewBox: "4 2 604 395.6",
  },
  children: [
    {
      attributes: { className: "root" },
      children: [
        {
          attributes: { className: "marker", id: "diagram-a-to-b_pointEnd" },
          children: [
            {
              attributes: { d: "M 0 0 L 10 5 z" },
              children: [],
              kind: "element",
              style: {},
              tag: "path",
            },
          ],
          kind: "element",
          style: {},
          tag: "marker",
        },
        {
          attributes: {
            className: "flowchart-link",
            d: "M0,0L10,0",
            markerEnd: "url(#diagram-a-to-b_pointEnd)",
          },
          children: [],
          kind: "element",
          style: { strokeDasharray: "0 0 16 4", strokeDashoffset: "0" },
          tag: "path",
        },
        {
          attributes: { "data-id": "L:a" },
          children: [],
          kind: "element",
          style: { stroke: "none" },
          tag: "rect",
        },
        {
          attributes: {},
          children: [],
          kind: "element",
          style: {},
          tag: "polygon",
        },
        {
          attributes: { className: "label", transform: "translate(0, -10)" },
          children: [
            {
              attributes: { textAnchor: "middle" },
              children: [
                {
                  attributes: { fontWeight: "normal" },
                  children: [{ kind: "text", text: "料金 & 計算" }],
                  kind: "element",
                  style: {},
                  tag: "tspan",
                },
              ],
              kind: "element",
              style: {},
              tag: "text",
            },
          ],
          kind: "element",
          style: {},
          tag: "g",
        },
      ],
      kind: "element",
      style: {},
      tag: "g",
    },
  ],
  kind: "element",
  style: { "--diagram-width": "604px" },
  tag: "svg",
};

describe(convertDiagramSvg, () => {
  it("should keep the elements, text and styles React draws, keep the data-id naming each part, record the source, and leave mermaid's stylesheet, filters, unused arrowheads and other data out when an SVG is drawn", () => {
    expect(convertDiagramSvg(parseSvg(RENDERED), PLANS.wide)).toStrictEqual(
      CONVERTED
    );
  });

  it("should refuse the SVG when its root has no view box, which leaves its width unknown", () => {
    expect(() =>
      convertDiagramSvg(
        parseSvg('<svg xmlns="http://www.w3.org/2000/svg"/>'),
        PLANS.wide
      )
    ).toThrow("no view box");
  });
});

/** The text of a drawing whose one element below the root holds `fields`. */
const drawingWith = (
  fields: Partial<{
    attributes: Record<string, string>;
    style: Record<string, string>;
    tag: string;
  }>
): string =>
  JSON.stringify({
    ...CONVERTED,
    children: [
      {
        attributes: {},
        children: [],
        kind: "element",
        style: {},
        tag: "g",
        ...fields,
      },
    ],
  });

const CONVERTED_JSON = JSON.stringify(CONVERTED);

/** The class of each element of `svg`'s root group, as `form` orders them. */
const paintedIn = (form: "narrow" | "wide", svg: string) => {
  const [root] = convertDiagramSvg(parseSvg(svg), PLANS[form]).children;
  return root?.kind === "element"
    ? root.children.map((node) =>
        node.kind === "text" ? node.text : node.attributes.className
      )
    : [];
};

describe("the order a drawing's parts are painted in", () => {
  const LAYERS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><g>a<g class="clusters"/><g class="edges edgePaths"/><g class="nodes"/></g></svg>`;

  it("should put the lines under the groups' titles they cross when the form is the narrow one", () => {
    expect(paintedIn("narrow", LAYERS)).toStrictEqual([
      "edges edgePaths",
      "a",
      "clusters",
      "nodes",
    ]);
  });

  it("should stay as mermaid drew it when the form is the wide one", () => {
    expect(paintedIn("wide", LAYERS)).toStrictEqual([
      "a",
      "clusters",
      "edges edgePaths",
      "nodes",
    ]);
  });
});

/** The text of a narrow drawing `width` wide, drawn from the narrow source. */
const narrowDrawingOf = (width: number): string =>
  JSON.stringify(
    convertDiagramSvg(
      parseSvg(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 9"/>`
      ),
      PLANS.narrow
    )
  );

describe("the width of a narrow drawing", () => {
  it("should keep 16px labels at 13px or more when the widest one allowed is shrunk to the 231px a 320px phone leaves it", () => {
    expect(
      [NARROW_MAX_WIDTH, NARROW_MAX_WIDTH + 1].map(
        (width) => (16 * 231) / width >= 13
      )
    ).toStrictEqual([true, false]);
  });

  it("should be no problem when it is as wide as a phone holds", () => {
    expect(
      findDiagramProblems(narrowDrawingOf(NARROW_MAX_WIDTH), PLANS.narrow)
    ).toStrictEqual([]);
  });

  it("should be a problem that names the width when it is wider than a phone holds", () => {
    expect(
      findDiagramProblems(narrowDrawingOf(NARROW_MAX_WIDTH + 1), PLANS.narrow)
    ).toStrictEqual([{ kind: "too-wide", width: NARROW_MAX_WIDTH + 1 }]);
  });

  it("should be no problem when the diagram is one named to scroll sideways on a phone", () => {
    expect(
      findDiagramProblems(
        narrowDrawingOf(NARROW_MAX_WIDTH + 1),
        planDrawings(DIAGRAM, new Set(["a-to-b"])).narrow
      )
    ).toStrictEqual([]);
  });
});

/** What stands in a drawing cut down to its nodes `a` and `b` and the line between them. */
interface DrawnParts {
  readonly a?: string;
  readonly extra?: string;
  readonly label?: string;
}

/** The text of a drawing of `DIAGRAM` in `form`, holding `parts`. */
const drawnIn = (
  form: "narrow" | "wide",
  { a = "", extra = "", label = "" }: DrawnParts
): string => {
  const id = PLANS[form].svgId;
  return JSON.stringify(
    convertDiagramSvg(
      parseSvg(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><g class="cluster" id="${id}-G"><text>枠</text></g><path class="flowchart-link" data-id="L_a_b_0"/><g class="label" data-id="L_a_b_0"><text>${label}</text></g><g class="node" id="${id}-flowchart-a-0"><text>${a}</text></g>${extra}</svg>`
      ),
      PLANS[form]
    )
  );
};

const mismatchesOf = (wide: DrawnParts, narrow: DrawnParts) =>
  findFormMismatches(
    { narrow: drawnIn("narrow", narrow), wide: drawnIn("wide", wide) },
    PLANS
  );

describe(findFormMismatches, () => {
  it("should find nothing when the two forms differ only in where their words break and in links that draw no line", () => {
    expect(
      mismatchesOf(
        { a: "<tspan>通信が切れた</tspan>", label: "はい" },
        {
          a: "<tspan>通信が</tspan> <tspan>切れた</tspan>",
          extra: '<path class="edge-thickness-invisible" data-id="L_b_c_0"/>',
          label: "はい",
        }
      )
    ).toStrictEqual([]);
  });

  it("should name the box and the line, with what each form says, when the narrow one is worded otherwise", () => {
    expect(
      mismatchesOf({ a: "通 信", label: "はい" }, { a: "接 続", label: "" })
    ).toStrictEqual([
      {
        narrow: Option.some(""),
        part: "edge L_a_b_0",
        wide: Option.some("はい"),
      },
      {
        narrow: Option.some("接続"),
        part: "node a",
        wide: Option.some("通信"),
      },
    ]);
  });

  it.each<
    readonly [string, (id: string) => string, (id: string) => string, string]
  >([
    [
      "a line lost its head",
      (id) =>
        `<marker id="${id}_pointEnd"/><path data-id="L_b_a_0" marker-end="url(#${id}_pointEnd)"/>`,
      () => '<path data-id="L_b_a_0"/>',
      "edge L_b_a_0",
    ],
    [
      "a line lost the head at its start",
      (id) =>
        `<marker id="${id}_pointStart"/><path data-id="L_b_a_0" marker-start="url(#${id}_pointStart)"/>`,
      () => '<path data-id="L_b_a_0"/>',
      "edge L_b_a_0",
    ],
    [
      "a dotted line turned solid",
      () => '<path class="edge-pattern-dotted" data-id="L_b_a_0"/>',
      () => '<path class="edge-pattern-solid" data-id="L_b_a_0"/>',
      "edge L_b_a_0",
    ],
    [
      "a box changed its shape",
      (id) =>
        `<g class="node" id="${id}-flowchart-b-1"><polygon class="label-container"/></g>`,
      (id) =>
        `<g class="node" id="${id}-flowchart-b-1"><rect class="label-container"/></g>`,
      "node b",
    ],
    [
      "a rounded box turned square",
      (id) =>
        `<g class="node" id="${id}-flowchart-b-1"><rect class="label-container" rx="5" ry="5"/></g>`,
      (id) =>
        `<g class="node" id="${id}-flowchart-b-1"><rect class="label-container"/></g>`,
      "node b",
    ],
  ])(
    "should name the part when %s in the narrow form",
    (_change, wide, narrow, part) => {
      const same = mismatchesOf(
        { extra: wide(PLANS.wide.svgId) },
        { extra: wide(PLANS.narrow.svgId) }
      );
      const changed = mismatchesOf(
        { extra: wide(PLANS.wide.svgId) },
        { extra: narrow(PLANS.narrow.svgId) }
      );

      expect([same, changed.map((mismatch) => mismatch.part)]).toStrictEqual([
        [],
        [part],
      ]);
    }
  );

  it("should say the words on a line and the head it ends in, without the form's own id, when the narrow form leaves it out", () => {
    const id = PLANS.wide.svgId;

    expect(
      mismatchesOf(
        {
          extra: `<marker id="${id}_pointEnd"/><path data-id="L_b_a_0" marker-end="url(#${id}_pointEnd)"/><g data-id="L_b_a_0"><text>戻る</text></g>`,
        },
        {}
      )
    ).toStrictEqual([
      {
        narrow: Option.none(),
        part: "edge L_b_a_0",
        wide: Option.some("戻る url(#_pointEnd)"),
      },
    ]);
  });

  it("should name a line when only one of the forms draws it", () => {
    const line = '<path class="flowchart-link" data-id="L_b_a_0"/>';

    expect([
      mismatchesOf({ extra: line }, {}),
      mismatchesOf({}, { extra: line }),
    ]).toStrictEqual([
      [
        {
          narrow: Option.none(),
          part: "edge L_b_a_0",
          wide: Option.some(""),
        },
      ],
      [
        {
          narrow: Option.some(""),
          part: "edge L_b_a_0",
          wide: Option.none(),
        },
      ],
    ]);
  });
});

describe(findDiagramProblems, () => {
  it("should find nothing when the drawing was drawn from the source and holds only what a drawing may", () => {
    expect(findDiagramProblems(CONVERTED_JSON, PLANS.wide)).toStrictEqual([]);
  });

  it("should find nothing when a quoted url() in capitals points at an element of the drawing", () => {
    expect(
      findDiagramProblems(
        drawingWith({ attributes: { id: "m", markerEnd: "URL( '#m')" } }),
        PLANS.wide
      )
    ).toStrictEqual([]);
  });

  it("should find it missing when no drawing was committed", () => {
    expect(findDiagramProblems(undefined, PLANS.wide)).toStrictEqual([
      { kind: "missing" },
    ]);
  });

  it("should find it malformed when the file is not an element tree", () => {
    expect(findDiagramProblems('{"tag":"svg"}', PLANS.wide)).toStrictEqual([
      { kind: "malformed" },
    ]);
  });

  it("should find it stale when it was drawn from another source", () => {
    expect(
      findDiagramProblems(CONVERTED_JSON, {
        ...PLANS.wide,
        source: `${SOURCE}\n    b --> c`,
      })
    ).toStrictEqual([{ kind: "stale" }]);
  });

  it("should find it malformed when a run of text carries no text", () => {
    expect(findDiagramProblems('{"kind":"text"}', PLANS.wide)).toStrictEqual([
      { kind: "malformed" },
    ]);
  });

  it("should find it stale when its root is text rather than an element", () => {
    expect(
      findDiagramProblems('{"kind":"text","text":"a"}', PLANS.wide)
    ).toStrictEqual([{ kind: "stale" }]);
  });

  it.each<readonly [string, string, unknown]>([
    [
      "a script",
      drawingWith({ tag: "script" }),
      { kind: "tag", name: "script" },
    ],
    [
      "a foreignObject",
      drawingWith({ tag: "foreignObject" }),
      { kind: "tag", name: "foreignObject" },
    ],
    [
      "an event handler",
      drawingWith({ attributes: { onClick: "alert(1)" } }),
      { kind: "attribute", name: "onClick" },
    ],
    [
      "a link",
      drawingWith({ attributes: { href: "#a" } }),
      { kind: "attribute", name: "href" },
    ],
    [
      "inner HTML",
      drawingWith({ attributes: { dangerouslySetInnerHTML: "<b>" } }),
      { kind: "attribute", name: "dangerouslySetInnerHTML" },
    ],
    [
      "a style property outside the ones a drawing sets",
      drawingWith({ style: { backgroundImage: "none" } }),
      { kind: "style", name: "backgroundImage" },
    ],
    [
      "a url() outside the drawing",
      drawingWith({
        attributes: { markerEnd: "url(https://example.com/a.svg#m)" },
      }),
      { kind: "reference", value: "url(https://example.com/a.svg#m)" },
    ],
    [
      "a class the app's stylesheet does not style",
      drawingWith({ attributes: { className: "root edge-thickness-thick" } }),
      { kind: "class", name: "edge-thickness-thick" },
    ],
    [
      "a url() written in capitals outside the drawing",
      drawingWith({ attributes: { markerEnd: "URL(https://example.com/m)" } }),
      { kind: "reference", value: "URL(https://example.com/m)" },
    ],
    [
      "a url() to an id no element of the drawing carries",
      drawingWith({ attributes: { markerEnd: "url(#lesson-title)" } }),
      { kind: "reference", value: "url(#lesson-title)" },
    ],
    [
      "a url() to a class rather than an id",
      drawingWith({
        attributes: { className: "root", markerEnd: "url(#root)" },
      }),
      { kind: "reference", value: "url(#root)" },
    ],
    [
      "a backslash, which CSS reads as an escape",
      drawingWith({ style: { stroke: String.raw`u\72l(a)` } }),
      { kind: "reference", value: String.raw`u\72l(a)` },
    ],
    [
      "a quoted url() outside the drawing in a style",
      drawingWith({ style: { stroke: "url('data:image/svg+xml,a')" } }),
      { kind: "reference", value: "url('data:image/svg+xml,a')" },
    ],
  ])("should refuse the drawing when it holds %s", (_part, tree, problem) => {
    expect(findDiagramProblems(tree, PLANS.wide)).toStrictEqual([problem]);
  });
});

const nodeOf = (id: string, mode: RoadmapNode["mode"]): RoadmapNode => ({
  category: "start",
  id,
  mode,
  summary: "",
  tier: 0,
  timing: "いつでも",
  title: id,
  track: "start",
});

describe(collectLessonDiagrams, () => {
  it("should find the diagrams among the lessons' lines when some items have no lesson", () => {
    const nodes = [
      nodeOf("marked", { kind: "progress" }),
      nodeOf("lesson", {
        kind: "dialog",
        lines: ["a", { items: ["b"], kind: "list" }, DIAGRAM],
      }),
    ];

    expect(collectLessonDiagrams(nodes)).toStrictEqual([DIAGRAM]);
  });

  it("should list a diagram once when lines show it a step at a time, so it is drawn once", () => {
    const nodes = [
      nodeOf("lesson", {
        kind: "dialog",
        lines: [
          { ...DIAGRAM, shown: ["a"] },
          { ...DIAGRAM, shown: ["a", "b"] },
        ],
      }),
    ];

    expect(collectLessonDiagrams(nodes).map(({ name }) => name)).toStrictEqual([
      "a-to-b",
    ]);
  });
});

describe(findOrphanDiagramFiles, () => {
  it("should find the drawings of either form no diagram is drawn to when other files sit beside them", () => {
    expect(
      findOrphanDiagramFiles(
        [
          "a-to-b.diagram.json",
          "a-to-b.narrow.diagram.json",
          "gone.diagram.json",
          "gone.narrow.diagram.json",
          "lesson.ts",
        ],
        [DIAGRAM]
      )
    ).toStrictEqual(["gone.diagram.json", "gone.narrow.diagram.json"]);
  });
});

describe(diagramSvgId, () => {
  it("should prefix the diagram's name by its form when it names the SVG, so the ids inside two drawings in one page never meet", () => {
    expect([
      diagramSvgId("a-to-b", "wide"),
      diagramSvgId("a-to-b", "narrow"),
    ]).toStrictEqual(["diagram-a-to-b", "narrow-diagram-a-to-b"]);
  });
});

describe("the drawings committed beside the lessons", () => {
  const directory = path.resolve(
    import.meta.dirname,
    "../..",
    DIAGRAM_DIRECTORY
  );
  const diagrams = collectLessonDiagrams(NODES);
  const readDrawing = (fileName: string): string | undefined => {
    const file = path.join(directory, fileName);
    return existsSync(file) ? readFileSync(file, "utf-8") : undefined;
  };

  it("should hold a drawing in each form for every diagram, drawn from its source, no wider than its form may be and holding only what a drawing may, when `bun run diagrams` has run since the sources last changed", () => {
    const plans = diagrams.flatMap((diagram) =>
      Object.values(planDrawings(diagram, DIAGRAMS_WIDER_THAN_A_PHONE))
    );

    expect(
      plans.map((plan) => ({
        file: plan.file,
        problems: findDiagramProblems(readDrawing(plan.file), plan),
      }))
    ).toStrictEqual(plans.map(({ file }) => ({ file, problems: [] })));
  });

  it("should show the same boxes, lines and words, drawn alike, in both forms when a diagram is written for each", () => {
    expect(
      diagrams.map((diagram) => {
        const plans = planDrawings(diagram, DIAGRAMS_WIDER_THAN_A_PHONE);
        return {
          mismatches: findFormMismatches(
            {
              narrow: String(readDrawing(plans.narrow.file)),
              wide: String(readDrawing(plans.wide.file)),
            },
            plans
          ),
          name: diagram.name,
        };
      })
    ).toStrictEqual(diagrams.map(({ name }) => ({ mismatches: [], name })));
  });

  it("should hold no drawing when no diagram names it", () => {
    expect(
      findOrphanDiagramFiles(readdirSync(directory), diagrams)
    ).toStrictEqual([]);
  });
});
