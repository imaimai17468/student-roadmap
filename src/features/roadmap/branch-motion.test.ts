import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { BranchMotion } from "./branch-motion.ts";
import {
  boxRevealAttributesOf,
  boxRevealOf,
  branchMotionOf,
  drawnMapOf,
  edgeRevealAttributesOf,
  leavingOf,
  motionAmong,
  runningMotion,
  STILL_BRANCHES,
} from "./branch-motion.ts";
import type { PlacedEdge, PlacedNode } from "./graph.ts";
import type { ShownMap } from "./shown-map.ts";

const box = (key: string, ...parentKeys: string[]): PlacedNode => ({
  key,
  node: {
    category: "ability",
    id: key,
    mode: { kind: "progress" },
    summary: "",
    tier: 2,
    timing: "",
    title: key,
    track: "expertise",
  },
  parentId: Option.none(),
  parentKeys,
  track: "expertise",
  x: 0,
  y: 0,
});

const edge = (
  id: string,
  part: PlacedEdge["part"],
  sourceKey: string,
  ...targetKeys: [string, ...string[]]
): PlacedEdge => ({
  from: { x: 0, y: 0 },
  id,
  kind: "next",
  part,
  sourceId: sourceKey,
  sourceKey,
  targetIds: targetKeys,
  targetKeys,
  to: { x: 0, y: 0 },
});

/*
 * `root` hangs a comb of `a`, `b` and `c`, and `a` leads on to `a1`.
 */
const layout = {
  edges: [
    edge("trunk", "trunk", "root", "a", "b", "c"),
    edge("root->a", "branch", "root", "a"),
    edge("root->b", "branch", "root", "b"),
    edge("root->c", "branch", "root", "c"),
    edge("a->a1", "line", "a", "a1"),
    edge("c->far", "line", "c", "far"),
  ],
  nodes: [
    box("root"),
    box("a", "root"),
    box("b", "root"),
    box("c", "root"),
    box("a1", "a"),
    box("far", "c"),
  ],
};

const shownOf = (keys: readonly string[]): ShownMap => ({
  branches: new Map(),
  edges: layout.edges.filter(
    (line) =>
      keys.includes(line.sourceKey) &&
      line.targetKeys.some((key) => keys.includes(key))
  ),
  nodes: layout.nodes.filter((placed) => keys.includes(placed.key)),
});

const CLOSED = shownOf(["root"]);
const OPEN = shownOf(["root", "a", "b", "c", "a1"]);

/** `motion` with its steps as plain objects, so one comparison reads it whole. */
const plainOf = (motion: BranchMotion) => {
  if (motion.kind === "still") {
    return { boxes: {}, edges: {}, kind: motion.kind };
  }
  return {
    ...motion,
    boxes: Object.fromEntries(motion.boxes),
    edges: Object.fromEntries(motion.edges),
  };
};

describe(branchMotionOf, () => {
  it("should grow the lines to a level before its boxes pop in one after another, and start the next level after half the last pop, when a toggle opens a branch", () => {
    expect(plainOf(branchMotionOf(layout, CLOSED, OPEN, "move"))).toStrictEqual(
      {
        boxes: {
          a: { delay: 240, duration: 250 },
          a1: { delay: 685, duration: 250 },
          b: { delay: 280, duration: 250 },
          c: { delay: 320, duration: 250 },
        },
        direction: "open",
        edges: {
          "a->a1": { delay: 445, duration: 240 },
          "root->a": { delay: 120, duration: 120 },
          "root->b": { delay: 120, duration: 120 },
          "root->c": { delay: 120, duration: 120 },
          trunk: { delay: 0, duration: 144 },
        },
        kind: "moving",
        lasts: 935,
        leaving: { edges: [], nodes: [] },
        look: "move",
        phase: "set",
      }
    );
  });

  it("should shrink the gap between siblings to fit the span when several pop in under one box", () => {
    const several = Array.from({ length: 8 }, (_, index) =>
      box(`kid${index}`, "root")
    );
    const wide = { edges: [], nodes: [box("root"), ...several] };

    expect(
      plainOf(
        branchMotionOf(wide, { edges: [], nodes: [box("root")] }, wide, "move")
      )
    ).toMatchObject({ boxes: { kid7: { delay: 480, duration: 250 } } });
  });

  it("should keep the least gap between siblings when many pop in under one box", () => {
    const many = Array.from({ length: 13 }, (_, index) =>
      box(`kid${index}`, "root")
    );
    const wide = { edges: [], nodes: [box("root"), ...many] };

    expect(
      plainOf(
        branchMotionOf(wide, { edges: [], nodes: [box("root")] }, wide, "move")
      )
    ).toMatchObject({
      boxes: { kid12: { delay: 240 + 12 * 30, duration: 250 } },
    });
  });

  it("should fade every added box and line in at once when the reader asked for reduced motion", () => {
    expect(plainOf(branchMotionOf(layout, CLOSED, OPEN, "fade"))).toMatchObject(
      {
        boxes: {
          a1: { delay: 0, duration: 200 },
          c: { delay: 0, duration: 200 },
        },
        direction: "open",
        edges: {
          "a->a1": { delay: 0, duration: 200 },
          trunk: { delay: 0, duration: 200 },
        },
        look: "fade",
      }
    );
  });

  it("should shrink the boxes first and draw the lines back afterwards, branches before the trunk, and keep what leaves, when a toggle closes a branch", () => {
    expect(plainOf(branchMotionOf(layout, OPEN, CLOSED, "move"))).toMatchObject(
      {
        boxes: { b: { delay: 0, duration: 150 } },
        direction: "close",
        edges: {
          "a->a1": { delay: 110, duration: 150 },
          "root->a": { delay: 110, duration: 75 },
          trunk: { delay: 170, duration: 90 },
        },
        lasts: 260,
        leaving: {
          edges: layout.edges.slice(0, 5),
          nodes: OPEN.nodes.slice(1),
        },
      }
    );
  });

  it("should fade what a closing branch hides out at once when the reader asked for reduced motion", () => {
    expect(plainOf(branchMotionOf(layout, OPEN, CLOSED, "fade"))).toMatchObject(
      {
        boxes: { a1: { delay: 0, duration: 150 } },
        edges: { trunk: { delay: 0, duration: 150 } },
      }
    );
  });

  it.each([
    ["the keyboard changed it", OPEN, CLOSED, "instant"],
    ["nothing is added or dropped", OPEN, OPEN, "move"],
  ] as const)("should move nothing when %s", (_, before, after, motion) => {
    expect(branchMotionOf(layout, before, after, motion)).toBe(STILL_BRANCHES);
  });

  it("should take a box as the first level and grow no line to it when it is laid out from no drawn box and its line leads to no added box", () => {
    const loose = {
      edges: [edge("z->root", "line", "z", "root")],
      nodes: [box("root"), box("z")],
    };

    expect(
      plainOf(
        branchMotionOf(
          loose,
          { edges: [], nodes: [box("root")] },
          loose,
          "move"
        )
      )
    ).toMatchObject({ boxes: { z: { delay: 240, duration: 250 } }, edges: {} });
  });
});

describe(runningMotion, () => {
  it("should draw a motion where it ends when it plays", () => {
    const motion = branchMotionOf(layout, CLOSED, OPEN, "move");

    expect(runningMotion(motion)).toStrictEqual({ ...motion, phase: "run" });
  });

  it("should leave the map still when nothing moves", () => {
    expect(runningMotion(STILL_BRANCHES)).toBe(STILL_BRANCHES);
  });
});

describe(drawnMapOf, () => {
  it("should keep drawing what a closing branch hides, in the layout's order, when a branch closes", () => {
    const closing = branchMotionOf(layout, OPEN, CLOSED, "move");

    expect(drawnMapOf(layout, CLOSED, leavingOf(closing))).toStrictEqual({
      branches: CLOSED.branches,
      edges: OPEN.edges,
      nodes: OPEN.nodes,
    });
  });

  it.each([
    ["nothing moves", STILL_BRANCHES],
    ["a branch opens", branchMotionOf(layout, CLOSED, OPEN, "move")],
  ])("should draw what is shown when %s", (_, motion) => {
    expect(drawnMapOf(layout, OPEN, leavingOf(motion))).toBe(OPEN);
  });
});

describe("drawnMapOf over what stays", () => {
  it("should draw what stays shown beside what leaves when a branch below a box still drawn closes", () => {
    const stays = shownOf(["root", "a"]);
    const closing = branchMotionOf(layout, OPEN, stays, "move");

    expect(drawnMapOf(layout, stays, leavingOf(closing))).toStrictEqual({
      branches: stays.branches,
      edges: OPEN.edges,
      nodes: OPEN.nodes,
    });
  });
});

describe(leavingOf, () => {
  it("should keep what leaves as the same value when the motion runs", () => {
    const closing = branchMotionOf(layout, OPEN, CLOSED, "move");

    expect(leavingOf(runningMotion(closing))).toBe(leavingOf(closing));
  });
});

describe(boxRevealOf, () => {
  const opening = branchMotionOf(layout, CLOSED, OPEN, "move");
  const closing = branchMotionOf(layout, OPEN, CLOSED, "fade");

  it.each([
    ["an opening is set", opening, "hidden", false],
    ["an opening runs", runningMotion(opening), "shown", false],
    ["a closing is set", closing, "hidden", true],
    ["a closing runs", runningMotion(closing), "hidden", true],
  ] as const)(
    "should draw a moving box as it stands when %s",
    (_, motion, phase, isLeaving) => {
      expect(boxRevealOf(motion, "a")).toMatchObject({
        isLeaving,
        kind: "moving",
        phase,
      });
    }
  );

  it.each([
    ["nothing moves", STILL_BRANCHES],
    ["the motion leaves the box alone", opening],
  ])("should leave a box at rest when %s", (_, motion) => {
    expect(boxRevealOf(motion, "root")).toStrictEqual({ kind: "still" });
  });
});

describe(boxRevealAttributesOf, () => {
  it("should draw a box with no attributes of motion when it is at rest", () => {
    expect(boxRevealAttributesOf({ kind: "still" })).toStrictEqual({});
  });

  it("should time a box and say how it moves when it comes in", () => {
    expect(
      boxRevealAttributesOf(
        boxRevealOf(
          runningMotion(branchMotionOf(layout, CLOSED, OPEN, "move")),
          "b"
        )
      )
    ).toStrictEqual({
      "data-branch-look": "move",
      "data-branch-reveal": "shown",
      style: {
        "--branch-reveal-delay": "280ms",
        "--branch-reveal-duration": "250ms",
      },
    });
  });

  it("should take a box out of the keyboard's order and away from assistive technology when it goes away", () => {
    expect(
      boxRevealAttributesOf(
        boxRevealOf(
          runningMotion(branchMotionOf(layout, OPEN, CLOSED, "move")),
          "b"
        )
      )
    ).toMatchObject({
      "aria-hidden": true,
      "data-branch-reveal": "hidden",
      tabIndex: -1,
    });
  });
});

const line = (
  from: readonly [number, number],
  to: readonly [number, number]
) => ({
  from: { x: from[0], y: from[1] },
  id: "trunk",
  to: { x: to[0], y: to[1] },
});

describe(edgeRevealAttributesOf, () => {
  const opening = branchMotionOf(layout, CLOSED, OPEN, "move");

  it.each([
    ["down and to the right", [0, 0], [40, 30], "inset(0 100% 100% 0)"],
    ["up and to the left", [40, 30], [0, 0], "inset(100% 0 0 100%)"],
    ["straight down", [0, 0], [4, 60], "inset(0 0 100% 0)"],
    ["straight across", [0, 0], [-60, 4], "inset(0 0 0 100%)"],
    ["just far enough down and across", [0, 0], [8, 8], "inset(0 100% 100% 0)"],
  ] as const)(
    "should clip a line running %s to the end it leaves from when it is drawn out",
    (_, from, to, clip) => {
      expect(edgeRevealAttributesOf(opening, line(from, to))).toMatchObject({
        style: { "--branch-clip-from": clip },
      });
    }
  );

  it.each([
    ["is set", opening, "hidden"],
    ["runs", runningMotion(opening), "shown"],
  ] as const)(
    "should draw an opening line as it stands when an opening %s",
    (_, motion, phase) => {
      expect(
        edgeRevealAttributesOf(motion, line([0, 0], [0, 60]))
      ).toMatchObject({ "data-branch-reveal": phase });
    }
  );

  it.each([
    ["is set", branchMotionOf(layout, OPEN, CLOSED, "move"), "shown"],
    [
      "runs",
      runningMotion(branchMotionOf(layout, OPEN, CLOSED, "move")),
      "hidden",
    ],
  ] as const)(
    "should draw a closing line as it stands when a closing %s",
    (_, motion, phase) => {
      expect(
        edgeRevealAttributesOf(motion, line([0, 0], [0, 60]))
      ).toMatchObject({ "data-branch-reveal": phase });
    }
  );

  it("should draw a line with no attributes of motion when the motion leaves it alone", () => {
    expect(
      edgeRevealAttributesOf(opening, { ...line([0, 0], [1, 1]), id: "x" })
    ).toStrictEqual({});
  });
});

describe(motionAmong, () => {
  const opening = branchMotionOf(layout, CLOSED, OPEN, "move");

  it("should hand the motion on when it moves one of the boxes", () => {
    expect(motionAmong(opening, [box("root"), box("b")])).toBe(opening);
  });

  it.each([
    ["it moves none of the boxes", opening],
    ["nothing moves", STILL_BRANCHES],
  ])("should hand the map at rest on when %s", (_, motion) => {
    expect(motionAmong(motion, [box("root")])).toBe(STILL_BRANCHES);
  });
});

describe("branchMotionOf on a box laid out from several", () => {
  /*
   * `y1` and `y2` hang from `a` and from `root`, `y2` from `b` too, and `a1`
   * from `a` and from `far`, which is not drawn. `z1` and `z2` hang from no
   * box, and `mixed` leads from `root` to `y1` and to `a1`.
   */
  const several = {
    edges: [edge("mixed", "trunk", "root", "y1", "a1")],
    nodes: [
      box("root"),
      box("a", "root"),
      box("b", "root"),
      box("y1", "a", "root"),
      box("y2", "a", "b", "root"),
      box("a1", "far", "a"),
      box("z1"),
      box("z2"),
    ],
  };
  const motion = plainOf(
    branchMotionOf(
      several,
      { edges: [], nodes: [box("root")] },
      several,
      "move"
    )
  );

  it("should time each box by its shallowest drawn parent and pop it in with the boxes that share its first drawn parent when it hangs from several", () => {
    expect(motion.boxes).toStrictEqual({
      a: { delay: 240, duration: 250 },
      a1: { delay: 645, duration: 250 },
      b: { delay: 280, duration: 250 },
      y1: { delay: 240, duration: 250 },
      y2: { delay: 280, duration: 250 },
      z1: { delay: 240, duration: 250 },
      z2: { delay: 240, duration: 250 },
    });
  });

  it("should grow a line with the shallowest box it leads to when it leads to boxes at several levels", () => {
    expect(motion.edges).toStrictEqual({ mixed: { delay: 0, duration: 144 } });
  });
});

describe("branchMotionOf over levels of different sizes", () => {
  it("should start the next level after the last pop of the level above alone when the level below has more boxes", () => {
    const narrow = {
      edges: [],
      nodes: [
        box("root"),
        box("p", "root"),
        box("p1", "p"),
        box("p2", "p"),
        box("p3", "p"),
      ],
    };

    expect(
      plainOf(
        branchMotionOf(
          narrow,
          { edges: [], nodes: [box("root")] },
          narrow,
          "move"
        )
      ).boxes
    ).toMatchObject({
      p1: { delay: 240 + 125 + 240 },
      p3: { delay: 240 + 125 + 240 + 80 },
    });
  });
});

describe("branchMotionOf with lines drawn before", () => {
  it("should leave a line drawn before alone when a branch below its box opens", () => {
    expect(
      plainOf(branchMotionOf(layout, shownOf(["root", "a"]), OPEN, "move"))
        .edges
    ).toStrictEqual({
      "a->a1": { delay: 0, duration: 240 },
      "root->b": { delay: 120, duration: 120 },
      "root->c": { delay: 120, duration: 120 },
    });
  });
});

describe("branchMotionOf over three levels", () => {
  it("should start each level after the last pop of the level just above when the levels above it differ in size", () => {
    const deep = {
      edges: [],
      nodes: [
        box("root"),
        box("a", "root"),
        box("b", "root"),
        box("c", "root"),
        box("a1", "a"),
        box("a2", "a1"),
      ],
    };

    expect(
      plainOf(
        branchMotionOf(deep, { edges: [], nodes: [box("root")] }, deep, "move")
      ).boxes
    ).toMatchObject({ a2: { delay: 445 + 240 + 125 + 240 } });
  });
});
