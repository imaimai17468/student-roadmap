import { describe, expect, it } from "vite-plus/test";
import type {
  Celebration,
  CelebrationPhase,
  CelebrationGraph,
  StatusChange,
} from "./celebration.ts";
import {
  celebrationOf,
  grownTowardsKeysOf,
  celebrationTimeline,
  edgeCelebrationOf,
  NO_CELEBRATION,
  nodeCelebrationOf,
  playingCelebration,
  sparksAround,
  starOutline,
  CELEBRATION_TIMELINE,
  DROPPED_UPDATE,
  heldUpdate,
  playedUpdate,
  shownStatusOf,
} from "./celebration.ts";
import type { PlacedEdge, RoadmapEdge } from "./graph.ts";
import type { Progress, Status } from "./progress.ts";

const links: readonly RoadmapEdge[] = [
  { from: "start", kind: "next", to: "a" },
  { from: "start", kind: "next", to: "b" },
  { from: "a", kind: "next", to: "c" },
  { from: "x", kind: "next", to: "b" },
  { from: "start", kind: "next", to: "d" },
];

const placed = (link: RoadmapEdge): PlacedEdge => ({
  from: { x: 0, y: 0 },
  id: `${link.from}->${link.to}`,
  kind: link.kind,
  part: "line",
  sourceId: link.from,
  sourceKey: link.from,
  targetIds: [link.to],
  targetKeys: [link.to],
  to: { x: 1, y: 1 },
});

const graph: CelebrationGraph = { edges: links.map(placed), links };

const progressOf = (entries: Record<string, "doing" | "done">): Progress =>
  new Map(Object.entries(entries));

const change = (overrides: Partial<StatusChange> = {}): StatusChange => ({
  id: "start",
  progress: progressOf({ d: "doing", start: "doing" }),
  status: "done",
  ...overrides,
});

const burst = (
  nodeId: string,
  growing: readonly string[],
  unlocked: readonly string[],
  phase: CelebrationPhase = "waiting",
  shown?: Readonly<Record<string, Status>>
): Celebration => ({
  growingEdgeIds: new Set(growing),
  kind: "burst",
  nodeId,
  phase,
  shownStatuses: new Map(Object.entries(shown ?? { [nodeId]: "doing" })),
  unlockedIds: new Set(unlocked),
});

describe(celebrationOf, () => {
  it("should grow the lines to the items it leaves open and unlock only what nothing else still holds when the item becomes done", () => {
    expect(celebrationOf(change(), graph)).toStrictEqual(
      burst("start", ["start->a", "start->d"], ["a"])
    );
  });

  it("should grow a trunk and unlock the items hung on it that it opens when one of them is still held by another item", () => {
    const trunk: PlacedEdge = {
      ...placed({ from: "start", kind: "next", to: "b" }),
      id: "start->trunk",
      part: "trunk",
      targetIds: ["b", "a"],
    };

    expect(celebrationOf(change(), { edges: [trunk], links })).toStrictEqual(
      burst("start", ["start->trunk"], ["a"])
    );
  });

  it("should leave a trunk still when every item hung on it stays locked", () => {
    const trunk: PlacedEdge = {
      ...placed({ from: "start", kind: "next", to: "b" }),
      id: "start->trunk",
      part: "trunk",
      targetIds: ["b"],
    };

    expect(celebrationOf(change(), { edges: [trunk], links })).toStrictEqual(
      burst("start", [], [])
    );
  });

  it("should burst with no line when the item leads nowhere", () => {
    expect(
      celebrationOf(
        change({ id: "c", progress: progressOf({ a: "done" }) }),
        graph
      )
    ).toStrictEqual(burst("c", [], [], "waiting", { c: "todo" }));
  });

  it("should play nothing when the new status is not done", () => {
    expect(celebrationOf(change({ status: "doing" }), graph)).toBe(
      NO_CELEBRATION
    );
  });

  it("should play again, unlocking nothing new and keeping the done look until it bursts, when the item was already done", () => {
    expect(
      celebrationOf(
        change({ progress: progressOf({ a: "done", start: "done" }) }),
        graph
      )
    ).toStrictEqual(
      burst("start", ["start->a", "start->d"], [], "waiting", {
        start: "done",
      })
    );
  });
});

describe(grownTowardsKeysOf, () => {
  it("should name the boxes the growing lines lead to when an item is completed", () => {
    const shown = celebrationOf(
      { id: "start", progress: new Map(), status: "done" },
      graph
    );

    expect(grownTowardsKeysOf(shown, graph.edges)).toStrictEqual(["a", "d"]);
  });

  it("should name no box when no celebration plays", () => {
    expect(grownTowardsKeysOf(NO_CELEBRATION, graph.edges)).toStrictEqual([]);
  });
});

describe(playingCelebration, () => {
  it("should start a held celebration when it plays something", () => {
    expect(
      playingCelebration(burst("start", ["start->a"], ["a"]))
    ).toStrictEqual(burst("start", ["start->a"], ["a"], "playing", {}));
  });

  it("should play nothing when given nothing", () => {
    expect(playingCelebration(NO_CELEBRATION)).toBe(NO_CELEBRATION);
  });
});

describe(nodeCelebrationOf, () => {
  it.each<readonly [string, CelebrationPhase, string]>([
    ["burst", "playing", "start"],
    ["unlock", "playing", "a"],
    ["none", "playing", "b"],
    ["awaitBurst", "waiting", "start"],
    ["awaitUnlock", "waiting", "a"],
    ["none", "waiting", "b"],
  ])(
    "should give %s when the phase is %s and the item is %s",
    (part, phase, id) => {
      expect(
        nodeCelebrationOf(burst("start", ["start->a"], ["a"], phase), id)
      ).toBe(part);
    }
  );

  it("should give nothing to an item when nothing plays", () => {
    expect(nodeCelebrationOf(NO_CELEBRATION, "start")).toBe("none");
  });
});

describe(edgeCelebrationOf, () => {
  it.each<readonly [string, CelebrationPhase, string]>([
    ["grow", "playing", "start->a"],
    ["none", "playing", "start->b"],
    ["awaitGrow", "waiting", "start->a"],
    ["none", "waiting", "start->b"],
  ])(
    "should give %s when the phase is %s and the line is %s",
    (part, phase, id) => {
      expect(
        edgeCelebrationOf(burst("start", ["start->a"], [], phase), id)
      ).toBe(part);
    }
  );

  it("should give nothing to any line when nothing plays", () => {
    expect(edgeCelebrationOf(NO_CELEBRATION, "start->a")).toBe("none");
  });
});

describe(celebrationTimeline, () => {
  it("should start the lines the overlap before the burst ends and unlock as they arrive when the burst is longer than the overlap", () => {
    expect(
      celebrationTimeline({ burst: 450, grow: 450, unlock: 200 }, 200)
    ).toStrictEqual({
      burst: { delay: 0, duration: 450 },
      end: 900,
      grow: { delay: 250, duration: 450 },
      unlock: { delay: 700, duration: 200 },
    });
  });

  it("should start the lines with the burst when the overlap is longer than the burst", () => {
    expect(
      celebrationTimeline({ burst: 100, grow: 300, unlock: 100 }, 200).grow
        .delay
    ).toBe(0);
  });

  it("should end with the burst when the burst outlasts the lines and the unlock", () => {
    expect(
      celebrationTimeline({ burst: 900, grow: 100, unlock: 100 }, 800).end
    ).toBe(900);
  });
});

describe(shownStatusOf, () => {
  const waiting = burst("start", [], [], "waiting", { start: "doing" });

  it.each<readonly [Status, string, Celebration]>([
    ["doing", "start", waiting],
    ["done", "a", waiting],
    ["done", "start", playingCelebration(waiting)],
    ["done", "start", NO_CELEBRATION],
  ])(
    "should draw the item as %s when the item is %s and the celebration is %o",
    (shown, id, celebration) => {
      expect(shownStatusOf(celebration, id, "done")).toBe(shown);
    }
  );
});

describe(heldUpdate, () => {
  const playing = playingCelebration(burst("start", [], []));

  it("should show the celebration when it plays something", () => {
    const held = burst("start", [], []);

    expect(heldUpdate(playing, "start", held)).toStrictEqual({
      celebration: held,
      kind: "show",
    });
  });

  it.each<readonly [CelebrationPhase, Celebration]>([
    ["playing", playing],
    ["waiting", burst("start", [], [])],
  ])(
    "should take the celebration off the map when it is %s on the item that changed to something other than done",
    (_, shown) => {
      expect(heldUpdate(shown, "start", NO_CELEBRATION)).toBe(DROPPED_UPDATE);
    }
  );

  it.each<readonly [string, Celebration, string]>([
    ["another item changed", playing, "a"],
    ["nothing plays", NO_CELEBRATION, "start"],
  ])(
    "should keep what the map shows when the change plays nothing and %s",
    (_, shown, changedId) => {
      expect(heldUpdate(shown, changedId, NO_CELEBRATION)).toStrictEqual({
        kind: "keep",
      });
    }
  );
});

describe(playedUpdate, () => {
  const held = burst("start", [], []);

  it("should play the held celebration and clear it at the timeline's end when the map still holds it", () => {
    expect(playedUpdate(held, held, CELEBRATION_TIMELINE)).toStrictEqual({
      celebration: burst("start", [], [], "playing", {}),
      clearsAfter: CELEBRATION_TIMELINE.end,
      kind: "play",
    });
  });

  it("should keep what the map shows when another celebration replaced it", () => {
    expect(
      playedUpdate(burst("a", [], []), held, CELEBRATION_TIMELINE)
    ).toStrictEqual({ kind: "keep" });
  });

  it("should keep what the map shows when the change plays nothing", () => {
    expect(
      playedUpdate(NO_CELEBRATION, NO_CELEBRATION, CELEBRATION_TIMELINE)
    ).toStrictEqual({ kind: "keep" });
  });
});

describe("dropping a celebration", () => {
  it("should take the celebration off the map when a lesson starts", () => {
    expect(DROPPED_UPDATE).toStrictEqual({
      celebration: NO_CELEBRATION,
      kind: "show",
    });
  });
});

describe(sparksAround, () => {
  const star = { inner: 1, outer: 2, points: 2 };

  it("should space the sparks evenly on an ellipse past the box, the first straight above it, when given scales", () => {
    const rounded = sparksAround(
      [1, 1, 1, 1],
      { height: 20, width: 40 },
      5,
      star
    ).map((spark) => ({
      x: Math.round(spark.x) + 0,
      y: Math.round(spark.y) + 0,
    }));

    expect(rounded).toStrictEqual([
      { x: 0, y: -15 },
      { x: 25, y: 0 },
      { x: 0, y: 15 },
      { x: -25, y: 0 },
    ]);
  });

  it("should grow each spark's star by its own scale, tips and notches alike, when the scales differ", () => {
    expect(
      sparksAround([0.5, 2], { height: 0, width: 0 }, 0, star).map(
        (spark) => spark.outline
      )
    ).toStrictEqual([starOutline(2, 1, 0.5), starOutline(2, 4, 2)]);
  });
});

describe(starOutline, () => {
  it("should alternate tips and notches around the centre, the first tip straight above, when given a count", () => {
    expect(starOutline(2, 10, 4)).toBe(
      "M 0.00 -10.00 L 4.00 -0.00 L 0.00 10.00 L -4.00 0.00 Z"
    );
  });
});
