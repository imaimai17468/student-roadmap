import { describe, expect, it } from "vite-plus/test";
import type {
  Celebration,
  CelebrationPhase,
  EdgeCelebration,
} from "./celebration.ts";
import { NO_CELEBRATION } from "./celebration.ts";
import type { EdgeStroke } from "./edge-stroke.ts";
import { edgeStrokesOf } from "./edge-stroke.ts";

const EDGE = { id: "start->a", sourceId: "start" };

const DASHED: EdgeStroke = {
  attributes: { "data-celebration": "none", "data-look": "dashed" },
  key: "start->a",
};

const solid = (key: string, growth: EdgeCelebration): EdgeStroke => ({
  attributes: {
    "data-celebration": growth,
    "data-look": "solid",
    pathLength: 1,
  },
  key,
});

const burst = (growingId: string, phase: CelebrationPhase): Celebration => ({
  growingEdgeIds: new Set([growingId]),
  kind: "burst",
  nodeId: "start",
  phase,
  shownStatuses: new Map(),
});

describe(edgeStrokesOf, () => {
  it("should draw one solid stroke that can grow when the item it leaves is done", () => {
    expect(
      edgeStrokesOf(EDGE, NO_CELEBRATION, new Set(["start"]))
    ).toStrictEqual([solid("start->a", "none")]);
  });

  it("should draw one dashed stroke without a path length when only the item it leads to is done", () => {
    expect(edgeStrokesOf(EDGE, NO_CELEBRATION, new Set(["a"]))).toStrictEqual([
      DASHED,
    ]);
  });

  it.each([
    ["waiting", "awaitGrow"],
    ["playing", "grow"],
  ] satisfies readonly (readonly [CelebrationPhase, EdgeCelebration])[])(
    "should draw the solid stroke over the dashed one when a %s completion grows the line",
    (phase, growth) => {
      expect(
        edgeStrokesOf(EDGE, burst("start->a", phase), new Set(["start"]))
      ).toStrictEqual([DASHED, solid("start->a:growth", growth)]);
    }
  );

  it("should keep one solid stroke when a completion grows another line", () => {
    expect(
      edgeStrokesOf(EDGE, burst("x->a", "playing"), new Set(["start"]))
    ).toStrictEqual([solid("start->a", "none")]);
  });

  it("should keep the dashed stroke alone when the item it leaves is taken back while its completion plays", () => {
    expect(
      edgeStrokesOf(EDGE, burst("start->a", "playing"), new Set())
    ).toStrictEqual([DASHED]);
  });
});
