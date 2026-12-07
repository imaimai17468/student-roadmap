import { describe, expect, it } from "vite-plus/test";
import type { Point, RoadmapEdge, RoadmapNode, Track } from "./graph.ts";
import { connectionsOf, edgePath, labelLines, layoutGraph } from "./graph.ts";
import { NODE_SIZE, SEPARATION_BOX } from "./map.tuning.ts";
import { EDGES, NODES, TRACKS } from "./roadmap.content.ts";

const node = (
  id: string,
  track: RoadmapNode["track"],
  tier: RoadmapNode["tier"]
): RoadmapNode => ({
  actions: [],
  category: "tech",
  id,
  summary: "",
  tier,
  timing: "",
  title: id,
  track,
});

const tracks: readonly Track[] = [
  { category: "start", id: "start", label: "はじめに" },
  { category: "communication", id: "friends", label: "友達づくり" },
  { category: "tech", id: "programming", label: "プログラミング" },
];

/** Whether two boxes come closer than the gap the layout keeps, allowing for rounding. */
const overlaps = (left: Point, right: Point): boolean =>
  Math.abs(left.x - right.x) < SEPARATION_BOX.width - 0.5 &&
  Math.abs(left.y - right.y) < SEPARATION_BOX.height - 0.5;

const positions = (nodes: readonly RoadmapNode[]): readonly Point[] =>
  layoutGraph(nodes, [], tracks).nodes.map(({ x, y }) => ({
    x: Math.round(x) + 0,
    y: Math.round(y) + 0,
  }));

const overlappingPairs = (points: readonly Point[]) =>
  points.flatMap((left, index) =>
    points
      .slice(index + 1)
      .filter((right) => overlaps(left, right))
      .map((right) => [left, right])
  );

describe(layoutGraph, () => {
  it("should place the hub at the origin and the first category straight up when both are laid out", () => {
    expect(
      positions([node("hub", "start", 0), node("a", "friends", 1)])
    ).toStrictEqual([
      { x: 0, y: 0 },
      { x: 0, y: -300 },
    ]);
  });

  it("should send the second track the opposite way when there are two tracks", () => {
    expect(
      positions([node("a", "friends", 1), node("b", "programming", 1)])
    ).toStrictEqual([
      { x: 0, y: -300 },
      { x: 0, y: 300 },
    ]);
  });

  it("should place a node further out when its tier is later", () => {
    expect(
      positions([node("a", "friends", 1), node("b", "friends", 3)])
    ).toStrictEqual([
      { x: 0, y: -300 },
      { x: 0, y: -800 },
    ]);
  });

  it("should leave no two boxes overlapping when the real roadmap is laid out", () => {
    expect(
      overlappingPairs(layoutGraph(NODES, EDGES, TRACKS).nodes)
    ).toStrictEqual([]);
  });

  it("should spread siblings along their ring when a tier holds three", () => {
    expect(
      positions([
        node("a", "programming", 2),
        node("b", "programming", 2),
        node("c", "programming", 2),
      ])
    ).toStrictEqual([
      { x: 223, y: 503 },
      { x: 0, y: 550 },
      { x: -223, y: 503 },
    ]);
  });

  it("should keep a box on the centre when its tier is the hub's", () => {
    expect(positions([node("hub", "start", 0)])).toStrictEqual([
      { x: 0, y: 0 },
    ]);
  });

  it("should part two boxes when their places overlap", () => {
    expect(
      positions([node("a", "making", 1), node("b", "sharing", 1)])
    ).toStrictEqual([
      { x: 0, y: 258 },
      { x: 0, y: 342 },
    ]);
  });

  it("should keep only the edges whose ends exist when an edge names a missing node", () => {
    const edges: readonly RoadmapEdge[] = [
      { from: "a", kind: "next", to: "missing" },
      { from: "missing", kind: "next", to: "a" },
      { from: "a", kind: "related", to: "b" },
    ];
    expect(
      layoutGraph(
        [node("a", "friends", 1), node("b", "programming", 1)],
        edges,
        tracks
      ).edges.map((edge) => ({
        ...edge,
        from: { x: Math.round(edge.from.x), y: Math.round(edge.from.y) },
        to: { x: Math.round(edge.to.x), y: Math.round(edge.to.y) },
      }))
    ).toStrictEqual([
      {
        from: { x: 0, y: -300 },
        id: "a->b",
        kind: "related",
        sourceId: "a",
        targetId: "b",
        to: { x: 0, y: 300 },
      },
    ]);
  });

  it("should give bounds that hold every box with room around it when boxes spread both ways", () => {
    const { bounds } = layoutGraph(
      [
        node("a", "friends", 1),
        node("b", "programming", 2),
        node("c", "programming", 2),
        node("d", "programming", 2),
      ],
      [],
      tracks
    );
    const halfWidth = NODE_SIZE.width / 2 + 40;
    const halfHeight = NODE_SIZE.height / 2 + 40;
    expect({
      height: Math.round(bounds.height),
      width: Math.round(bounds.width),
      x: Math.round(bounds.x),
      y: Math.round(bounds.y),
    }).toStrictEqual({
      height: 300 + 550 + 2 * halfHeight,
      width: Math.round(2 * 223.4 + 2 * halfWidth),
      x: Math.round(-223.4 - halfWidth),
      y: -300 - halfHeight,
    });
  });
});

describe(edgePath, () => {
  const base = {
    from: { x: 10, y: 20 },
    id: "a->b",
    sourceId: "a",
    targetId: "b",
    to: { x: 30, y: 40 },
  };

  it("should draw a straight segment when the edge is a next step", () => {
    expect(edgePath({ ...base, kind: "next" })).toBe("M 10.0 20.0 L 30.0 40.0");
  });

  it("should bow toward the centre when the edge is a relation", () => {
    expect(edgePath({ ...base, kind: "related" })).toBe(
      "M 10.0 20.0 Q 11.0 16.5 30.0 40.0"
    );
  });
});

describe(connectionsOf, () => {
  it("should split the edges into next, previous and related when they touch the item", () => {
    const edges: readonly RoadmapEdge[] = [
      { from: "a", kind: "next", to: "b" },
      { from: "c", kind: "next", to: "a" },
      { from: "a", kind: "related", to: "d" },
      { from: "e", kind: "related", to: "a" },
      { from: "b", kind: "related", to: "c" },
    ];
    expect(connectionsOf("a", edges)).toStrictEqual({
      next: ["b"],
      previous: ["c"],
      related: ["d", "e"],
    });
  });
});

describe(labelLines, () => {
  it.each([
    ["a title shorter than the limit keeps one line", "あい", 5, ["あい"]],
    [
      "a title as long as the limit keeps one line",
      "あいうえお",
      5,
      ["あいうえお"],
    ],
    [
      "a break after を splits the title early",
      "あをいうえお",
      5,
      ["あを", "いうえお"],
    ],
    [
      "a break after に splits the title early",
      "あにいうえお",
      5,
      ["あに", "いうえお"],
    ],
    [
      "a break after で splits the title early",
      "あでいうえお",
      5,
      ["あで", "いうえお"],
    ],
    [
      "a break after や splits the title early",
      "あやいうえお",
      5,
      ["あや", "いうえお"],
    ],
    [
      "a break after ・ splits the title early",
      "あ・いうえお",
      5,
      ["あ・", "いうえお"],
    ],
    [
      "a break after 、 splits the title early",
      "あ、いうえお",
      5,
      ["あ、", "いうえお"],
    ],
    [
      "a break after の splits the title early",
      "あのいうえお",
      5,
      ["あの", "いうえお"],
    ],

    [
      "a break in the last place splits off one character",
      "あいうえおか、き",
      7,
      ["あいうえおか、", "き"],
    ],
    [
      "the better balanced break wins over a later one",
      "あいうをえにおか",
      6,
      ["あいうを", "えにおか"],
    ],
    [
      "a break after the first character is used",
      "をあいうえおか",
      6,
      ["を", "あいうえおか"],
    ],
    [
      "a space before the cut is dropped from the first line",
      "あいうえおか きくけこさし",
      10,
      ["あいうえおか", "きくけこさし"],
    ],
    [
      "a space after the cut is dropped from the second line",
      "あいうえおかき くけこさし",
      10,
      ["あいうえおかき", "くけこさし"],
    ],
    [
      "a word ending in と is not split after it",
      "あいうとえおかきくけ",
      5,
      ["あいうとえ", "おかきくけ"],
    ],
    [
      "the later break wins a tie",
      "あいをうにえおか",
      5,
      ["あいをうに", "えおか"],
    ],
    [
      "a break that would leave a line too long is passed over",
      "あをいうえおかきく",
      5,
      ["あをいうえ", "おかきく"],
    ],
    [
      "an odd-length title without a break is cut past the middle",
      "あいうえおかき",
      5,
      ["あいうえ", "おかき"],
    ],
  ])("%s", (_label, title, maxChars, lines) => {
    expect(labelLines(title, maxChars)).toStrictEqual(lines);
  });
});
