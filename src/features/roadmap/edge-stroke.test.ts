import { describe, expect, it } from "vite-plus/test";
import type {
  Celebration,
  CelebrationPhase,
  EdgeCelebration,
} from "./celebration.ts";
import { NO_CELEBRATION } from "./celebration.ts";
import type { EdgeStroke } from "./edge-stroke.ts";
import { edgeStrokesOf } from "./edge-stroke.ts";

const EDGE = { id: "start->a", targetIds: ["a"] };

const LOCKED: EdgeStroke = {
  attributes: { "data-celebration": "none", "data-look": "locked" },
  key: "start->a",
};

const open = (key: string, growth: EdgeCelebration): EdgeStroke => ({
  attributes: {
    "data-celebration": growth,
    "data-look": "open",
    pathLength: 1,
  },
  key,
});

const burst = (
  growing: readonly string[],
  unlocked: readonly string[],
  phase: CelebrationPhase
): Celebration => ({
  growingEdgeIds: new Set(growing),
  kind: "burst",
  nodeId: "start",
  phase,
  shownStatuses: new Map(),
  unlockedIds: new Set(unlocked),
});

describe(edgeStrokesOf, () => {
  it("should draw one open stroke that can grow when the item it leads to is open", () => {
    expect(edgeStrokesOf(EDGE, NO_CELEBRATION, new Set(["b"]))).toStrictEqual([
      open("start->a", "none"),
    ]);
  });

  it("should draw one locked stroke without a path length when the item it leads to is locked", () => {
    expect(edgeStrokesOf(EDGE, NO_CELEBRATION, new Set(["a"]))).toStrictEqual([
      LOCKED,
    ]);
  });

  it("should draw an open stroke when a trunk leads to one open item among locked ones", () => {
    expect(
      edgeStrokesOf(
        { id: "start->a", targetIds: ["a", "b"] },
        NO_CELEBRATION,
        new Set(["a"])
      )
    ).toStrictEqual([open("start->a", "none")]);
  });

  it("should draw one locked stroke when every item a trunk leads to is locked", () => {
    expect(
      edgeStrokesOf(
        { id: "start->a", targetIds: ["a", "b"] },
        NO_CELEBRATION,
        new Set(["a", "b"])
      )
    ).toStrictEqual([LOCKED]);
  });

  it("should draw the open stroke over the locked one when the completion unlocks an item a trunk leads to that is not its first", () => {
    expect(
      edgeStrokesOf(
        { id: "start->a", targetIds: ["a", "b"] },
        burst(["start->a"], ["b"], "playing"),
        new Set()
      )
    ).toStrictEqual([LOCKED, open("start->a:growth", "grow")]);
  });

  it("should keep the locked stroke when an item the completion unlocks is locked again while it plays", () => {
    expect(
      edgeStrokesOf(EDGE, burst(["start->a"], ["a"], "playing"), new Set(["a"]))
    ).toStrictEqual([LOCKED]);
  });

  it("should draw the open stroke waiting over the locked one when a held completion will unlock the item", () => {
    expect(
      edgeStrokesOf(EDGE, burst(["start->a"], ["a"], "waiting"), new Set())
    ).toStrictEqual([LOCKED, open("start->a:growth", "awaitGrow")]);
  });

  it("should grow the open stroke over the locked one when a playing completion unlocks the item", () => {
    expect(
      edgeStrokesOf(EDGE, burst(["start->a"], ["a"], "playing"), new Set())
    ).toStrictEqual([LOCKED, open("start->a:growth", "grow")]);
  });

  it.each([
    ["waiting", "awaitUnlock"],
    ["playing", "unlock"],
  ] satisfies readonly (readonly [CelebrationPhase, EdgeCelebration])[])(
    "should fade the open stroke in over the locked one when a %s completion unlocks the item along another line",
    (phase, overlay) => {
      expect(
        edgeStrokesOf(EDGE, burst(["x->a"], ["a"], phase), new Set())
      ).toStrictEqual([LOCKED, open("start->a:growth", overlay)]);
    }
  );

  it("should grow the open stroke as before when a completion grows a line to an item already open", () => {
    expect(
      edgeStrokesOf(EDGE, burst(["start->a"], [], "playing"), new Set())
    ).toStrictEqual([open("start->a", "grow")]);
  });
});
