import { describe, expect, it } from "@effect/vitest";
import { Effect, Option } from "effect";
import type { DiagramNode } from "@/shared/lib/diagram-tree.ts";
import type { DiagramTreeLoaders } from "./lesson-diagram-trees.ts";
import {
  loadDiagramTree,
  loadDiagramTreeFrom,
  loadLessonDiagrams,
} from "./lesson-diagram-trees.ts";

const NAME = "tm-be-layers-dip";

/** The drawing `loading` settles to, or nothing where nothing was loading. */
const settledRootOf = (loading: Option.Option<Promise<DiagramNode>>) =>
  Option.match(loading, {
    onNone: () => Effect.succeed(Option.none<DiagramNode>()),
    onSome: (tree) => Effect.promise(() => tree).pipe(Effect.map(Option.some)),
  });

describe(loadDiagramTree, () => {
  it.effect(
    "should hand back one loading SVG tree when the same name is loaded twice, so a component reading it does not load it again",
    () =>
      Effect.gen(function* () {
        const first = loadDiagramTree(NAME, "wide");
        const root = yield* settledRootOf(Option.fromNullishOr(first));

        expect([
          first === loadDiagramTree(NAME, "wide"),
          root.pipe(Option.map(({ kind }) => kind)),
        ]).toStrictEqual([true, Option.some("element")]);
      })
  );

  it("should hand back a drawing of its own for each form when both forms of a diagram load", () => {
    expect(loadDiagramTree(NAME, "narrow")).not.toBe(
      loadDiagramTree(NAME, "wide")
    );
  });

  it("should hand back nothing when no drawing carries the name", () => {
    expect(loadDiagramTree("no-such-diagram", "wide")).toBeNull();
  });
});

describe(loadDiagramTreeFrom, () => {
  it.effect(
    "should draw nothing and load again on the next call when a drawing fails to load",
    () =>
      Effect.gen(function* () {
        // Text that is not JSON makes `json()` reject, as a chunk that
        // cannot be fetched makes the import reject.
        const trees: DiagramTreeLoaders = {
          "./lost.diagram.json": () => new Response("{").json(),
        };
        const first = loadDiagramTreeFrom(trees, "lost", "wide");
        const root = yield* settledRootOf(Option.fromNullishOr(first));

        expect([
          root,
          first === loadDiagramTreeFrom(trees, "lost", "wide"),
        ]).toStrictEqual([Option.some({ kind: "text", text: "" }), false]);
      })
  );
});

describe(loadLessonDiagrams, () => {
  it("should start loading both forms of each diagram among the lines when a lesson opens, leaving the words alone", () => {
    expect(
      loadLessonDiagrams([
        "段落",
        { items: ["項目"], kind: "list" },
        {
          description: "図の説明",
          kind: "mermaid",
          name: "tm-fe-reactive",
          narrowSource: "flowchart TB",
          source: "flowchart LR",
        },
      ])
    ).toStrictEqual([
      loadDiagramTree("tm-fe-reactive", "wide"),
      loadDiagramTree("tm-fe-reactive", "narrow"),
    ]);
  });
});
