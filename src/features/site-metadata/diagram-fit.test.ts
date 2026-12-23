// @vitest-environment node

import { describe, expect, it } from "@effect/vitest";
import { Option } from "effect";
import type { DiagramElement, DiagramNode } from "@/shared/lib/diagram-tree.ts";
import { fitDiagram } from "./diagram-fit.ts";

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

/** A box 20 high as mermaid draws one, in a group moved to its centre. */
const boxAt = (x: number, width = 40, className = "node default") =>
  element("g", { className, transform: `translate(${x}, 50)` }, [
    element("rect", {
      height: "20",
      width: String(width),
      x: String(-width / 2),
      y: "-10",
    }),
    element("text", {}, [{ kind: "text", text: "箱" }]),
  ]);

const line = (d: string, className = "flowchart-link") =>
  element("path", { className: `edge ${className}`, d });

const drawingOf = (viewBox: string, ...parts: readonly DiagramNode[]) =>
  element("svg", { viewBox }, [element("g", { className: "root" }, parts)]);

/** A room in which a drawing 100 high is scaled by its width alone in one row. */
const SETTING = {
  gap: 10,
  labelSize: 10,
  leastLabelSize: 10,
  room: { height: 210, width: 200 },
};

const rowsOf = (...input: Parameters<typeof fitDiagram>) =>
  Option.getOrThrow(fitDiagram(...input)).rows.map(({ viewBox }) => viewBox);

/** Four boxes in a row 400 wide, with spaces around 100, 200 and 300. */
const ROW = [50, 150, 250, 350].map((x) => boxAt(x));

const WIDE = "0 0 400 100";

const WHOLE = [WIDE];

const HALVES = ["0 0 200 100", "200 0 200 100"];

describe("a diagram whose labels are large enough in one row", () => {
  it("should fill the width when the room is wider than it is high", () => {
    expect(
      Option.getOrThrow(fitDiagram(drawingOf("4 2 100 50", boxAt(50)), SETTING))
    ).toStrictEqual({
      height: 100,
      joins: [],
      rows: [{ height: 100, viewBox: "4 2 100 50", width: 200 }],
      width: 200,
    });
  });

  it("should fill the height when the diagram is tall", () => {
    expect(
      Option.getOrThrow(fitDiagram(drawingOf("0 0 50 105", boxAt(20)), SETTING))
    ).toMatchObject({ height: 210, width: 100 });
  });

  it.each([
    ["at the least size", 5],
    ["over the least size", 4],
  ])(
    "should stay in one row when its labels come out %s",
    (_label, leastLabelSize) => {
      expect(
        rowsOf(drawingOf(WIDE, ...ROW), { ...SETTING, leastLabelSize })
      ).toStrictEqual(WHOLE);
    }
  );
});

describe("a diagram too wide for its labels to be read", () => {
  it("should stand one half over the other when there is a space between the boxes in its middle", () => {
    expect(
      Option.getOrThrow(fitDiagram(drawingOf(WIDE, ...ROW), SETTING))
    ).toStrictEqual({
      height: 210,
      joins: [],
      rows: HALVES.map((viewBox) => ({ height: 100, viewBox, width: 200 })),
      width: 200,
    });
  });

  it("should be cut where its view box says when that does not start at the corner", () => {
    expect(rowsOf(drawingOf("4 2 396 100", ...ROW), SETTING)).toStrictEqual([
      "4 2 196 100",
      "200 2 200 100",
    ]);
  });

  it.each([
    ["a group of boxes", "cluster"],
    ["a label on a line", "edgeLabel"],
    ["a box", "node"],
  ])(
    "should not be cut through when %s stands in its middle",
    (_label, name) => {
      expect(
        rowsOf(drawingOf(WIDE, ...ROW, boxAt(200, 70, name)), SETTING)
      ).toStrictEqual(["0 0 100 100", "100 0 300 100"]);
    }
  );

  it("should not be cut through when a shape drawn by its corners stands in its middle", () => {
    const diamond = element(
      "g",
      { className: "node", transform: "translate(200, 50)" },
      [
        element("polygon", {
          points: "35,0 70,-35 35,-70 0,-35",
          transform: "translate(-35, 35)",
        }),
      ]
    );

    expect(rowsOf(drawingOf(WIDE, ...ROW, diamond), SETTING)).toStrictEqual([
      "0 0 100 100",
      "100 0 300 100",
    ]);
  });

  it("should be cut between the boxes when a group around them moves them", () => {
    const moved = element("g", { transform: "translate(100, 0)" }, [
      ...[-50, 50, 150, 250].map((x) => boxAt(x)),
      line("M170,50L230,50"),
    ]);

    expect(
      Option.getOrThrow(fitDiagram(drawingOf(WIDE, moved), SETTING))
    ).toMatchObject({
      joins: [],
      rows: HALVES.map((viewBox) => ({ viewBox })),
    });
  });

  it.each([
    ["it has one box", [boxAt(200)]],
    ["boxes stand over every place", [boxAt(180), boxAt(200), boxAt(220)]],
    ["one box ends where the next begins", [boxAt(180), boxAt(220)]],
    [
      "a box is a shape that is not measured",
      [...ROW, element("g", { className: "node" }, [element("path", {})])],
    ],
  ])("should stay whole when %s", (_label, parts) => {
    expect(rowsOf(drawingOf(WIDE, ...parts), SETTING)).toStrictEqual(WHOLE);
  });

  it("should stay whole when folding it would make it no larger", () => {
    expect(
      rowsOf(drawingOf(WIDE, ...ROW), {
        ...SETTING,
        room: { height: 110, width: 200 },
      })
    ).toStrictEqual(WHOLE);
  });
});

describe("a line across the fold of a diagram", () => {
  it("should run on from the end of one row to the start of the next when one crosses", () => {
    const { joins } = Option.getOrThrow(
      fitDiagram(
        drawingOf(
          "0 10 400 100",
          ...[50, 150, 350].map((x) => boxAt(x)),
          line("M170,50L190,50L330,50")
        ),
        { ...SETTING, leastLabelSize: 20, room: { height: 410, width: 500 } }
      )
    );

    expect(joins).toStrictEqual([
      element("path", {
        className: "edge flowchart-link",
        d: "M 500 80 q 8 0 8 8 V 197 q 0 8 -8 8 H 0 q -8 0 -8 8 V 282 q 0 8 8 8",
      }),
    ]);
  });

  it.each([
    ["to the right", "translate(100)", "40"],
    ["to the right and down", "translate(100, 5)", "45"],
  ])(
    "should be found where it is drawn when a group moves it %s",
    (_label, transform, height) => {
      const { joins } = Option.getOrThrow(
        fitDiagram(
          drawingOf(
            WIDE,
            ...ROW,
            element("g", { transform }, [line("M70,40L130,40")])
          ),
          SETTING
        )
      );

      expect(
        joins.map(({ attributes }) => attributes.d?.split(" ").slice(0, 3))
      ).toStrictEqual([["M", "200", height]]);
    }
  );

  it("should look as its line does, without the line's arrowhead and name, when it runs on", () => {
    const hidden = element("path", {
      className: "flowchart-link edge-pattern-dotted",
      d: "M170,50L230,50",
      "data-diagram-part": "hidden",
      "data-id": "L_A_B_0",
      id: "line",
      markerEnd: "url(#end)",
    });

    expect(
      Option.getOrThrow(
        fitDiagram(drawingOf(WIDE, ...ROW, hidden), SETTING)
      ).joins.map(({ attributes }) => ({ ...attributes, d: "" }))
    ).toStrictEqual([
      {
        className: "flowchart-link edge-pattern-dotted",
        d: "",
        "data-diagram-part": "hidden",
      },
    ]);
  });

  it("should be found when one of the line's numbers is written with an exponent", () => {
    expect(
      Option.getOrThrow(
        fitDiagram(
          drawingOf(WIDE, ...ROW, line("M170,1.4e-14L230,1.4e-14")),
          SETTING
        )
      ).joins
    ).toHaveLength(1);
  });

  it("should cross once when it bends at the fold", () => {
    const { joins, rows } = Option.getOrThrow(
      fitDiagram(
        drawingOf(WIDE, ...ROW, line("M170,50L200,50L230,50")),
        SETTING
      )
    );

    expect([joins.length, rows.map(({ viewBox }) => viewBox)]).toStrictEqual([
      1,
      HALVES,
    ]);
  });

  it("should leave the row where the line passes the fold when the line slopes", () => {
    const { joins } = Option.getOrThrow(
      fitDiagram(drawingOf(WIDE, ...ROW, line("M160,20L240,60")), SETTING)
    );

    expect(
      joins.map(({ attributes }) => attributes.d?.split(" ").slice(0, 3))
    ).toStrictEqual([["M", "200", "40"]]);
  });

  it("should be where only one line crosses when two cross the middle", () => {
    expect(
      rowsOf(
        drawingOf(WIDE, ...ROW, line("M170,40L230,40"), line("M170,60L230,60")),
        SETTING
      )
    ).toStrictEqual(["0 0 100 100", "100 0 300 100"]);
  });

  it("should not be drawn on when the line only places two groups", () => {
    expect(
      Option.getOrThrow(
        fitDiagram(
          drawingOf(
            WIDE,
            ...ROW,
            line("M170,50L230,50", "edge-thickness-invisible")
          ),
          SETTING
        )
      ).joins
    ).toStrictEqual([]);
  });
});

describe("a diagram that does not say how large it is", () => {
  it.each([[{}], [{ viewBox: "0 0 100" }]])(
    "should not be fitted when its attributes are %j",
    (attributes) => {
      expect(fitDiagram(element("svg", attributes), SETTING)).toStrictEqual(
        Option.none()
      );
    }
  );
});
