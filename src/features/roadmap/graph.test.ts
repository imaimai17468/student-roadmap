import { describe, expect, it } from "vite-plus/test";
import type {
  Category,
  CategorySector,
  NodeMode,
  NodeRole,
  Point,
  RoadmapEdge,
  RoadmapNode,
  Tier,
  Track,
} from "./graph.ts";
import {
  edgePath,
  labelLines,
  layoutGraph,
  nodeRoleOf,
  previousOf,
  sectorPath,
} from "./graph.ts";
import {
  CATEGORY_GAP,
  CATEGORY_LABEL,
  NODE_SIZE,
  RING_RADII,
  SECTOR_RADII,
  SEPARATION_BOX,
} from "./map.tuning.ts";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";

const node = (
  id: string,
  track: RoadmapNode["track"],
  tier: RoadmapNode["tier"]
): RoadmapNode => ({
  category: "ability",
  id,
  mode: { kind: "progress" },
  summary: "",
  tier,
  timing: "",
  title: id,
  track,
});

const tracks: readonly Track[] = [
  { category: "start", id: "start", label: "はじめに" },
  { category: "society", id: "network", label: "人脈・社会的資産" },
  { category: "ability", id: "expertise", label: "技術・専門性" },
];

const categories: readonly Category[] = [
  { id: "start", label: "スタート" },
  { id: "ability", label: "能力形成" },
  { id: "society", label: "社会接続" },
];

/**
 * Where the first of three siblings on tier 2 with nothing before them lands,
 * across and aside from its track's direction: each takes a third of the
 * track's half of the ring, less the gaps between the two categories.
 */
const siblingAngle = (Math.PI - CATEGORY_GAP) / 3;
const siblingAcross = Math.round(RING_RADII[2] * Math.cos(siblingAngle));
const siblingAside = Math.round(RING_RADII[2] * Math.sin(siblingAngle));

/** Whether two boxes come closer than the gap the layout keeps, allowing for rounding. */
const overlaps = (left: Point, right: Point): boolean =>
  Math.abs(left.x - right.x) < SEPARATION_BOX.width - 0.5 &&
  Math.abs(left.y - right.y) < SEPARATION_BOX.height - 0.5;

const positions = (
  nodes: readonly RoadmapNode[],
  edges: readonly RoadmapEdge[] = []
): readonly Point[] =>
  layoutGraph(nodes, edges, tracks, categories).nodes.map(({ x, y }) => ({
    x: Math.round(x) + 0,
    y: Math.round(y) + 0,
  }));

/**
 * The part of a line, as fractions of its length from 0 to 1, whose position
 * along one axis lies between `min` and `max`.
 */
const axisRange = (
  start: number,
  delta: number,
  min: number,
  max: number
): readonly [number, number] => {
  if (delta === 0) {
    if (start < min || start > max) {
      return [1, 0];
    }
    return [0, 1];
  }
  const first = (min - start) / delta;
  const second = (max - start) / delta;
  return [Math.min(first, second), Math.max(first, second)];
};

/**
 * Whether the straight line from `from` to `to` passes through the box of a
 * node at `center`: some part of it lies inside the box on both axes at once.
 */
const crossesBox = (from: Point, to: Point, center: Point): boolean => {
  const halfWidth = NODE_SIZE.width / 2;
  const halfHeight = NODE_SIZE.height / 2;
  const [xLow, xHigh] = axisRange(
    from.x,
    to.x - from.x,
    center.x - halfWidth,
    center.x + halfWidth
  );
  const [yLow, yHigh] = axisRange(
    from.y,
    to.y - from.y,
    center.y - halfHeight,
    center.y + halfHeight
  );
  return Math.max(0, xLow, yLow) <= Math.min(1, xHigh, yHigh);
};

/** An angle to six places, with a negative zero read as zero. */
const roundedAngle = (angle: number): number =>
  Math.round(angle * 1e6) / 1e6 + 0;

const overlappingPairs = (points: readonly Point[]) =>
  points.flatMap((left, index) =>
    points
      .slice(index + 1)
      .filter((right) => overlaps(left, right))
      .map((right) => [left, right])
  );

describe(layoutGraph, () => {
  it("should place the hub at the origin and the first track in the half clockwise of the top when both are laid out", () => {
    expect(
      positions([node("hub", "start", 0), node("a", "network", 1)])
    ).toStrictEqual([
      { x: 0, y: 0 },
      { x: RING_RADII[1], y: 0 },
    ]);
  });

  it("should send the second track the opposite way when there are two tracks", () => {
    expect(
      positions([node("a", "network", 1), node("b", "expertise", 1)])
    ).toStrictEqual([
      { x: RING_RADII[1], y: 0 },
      { x: -RING_RADII[1], y: 0 },
    ]);
  });

  it("should place a node further out when its tier is later", () => {
    expect(
      positions(
        [node("a", "network", 1), node("b", "network", 3)],
        [{ from: "a", kind: "next", to: "b" }]
      )
    ).toStrictEqual([
      { x: RING_RADII[1], y: 0 },
      { x: RING_RADII[3], y: 0 },
    ]);
  });

  it("should give a track a share of the ring in proportion to its weight when one weighs more", () => {
    const [heavy, light] = layoutGraph(
      [node("a", "network", 1), node("b", "expertise", 1)],
      [],
      [
        { category: "society", id: "network", label: "人脈", weight: 3 },
        { category: "ability", id: "expertise", label: "技術" },
      ],
      categories
    ).nodes.map(({ x, y }) => Math.atan2(y, x).toFixed(6));
    const share = (2 * Math.PI - 2 * CATEGORY_GAP) / 4;
    const start = -Math.PI / 2 + CATEGORY_GAP / 2;
    expect([heavy, light]).toStrictEqual([
      (start + 1.5 * share).toFixed(6),
      (start + 3 * share + CATEGORY_GAP + share / 2 - 2 * Math.PI).toFixed(6),
    ]);
  });

  it("should split a node's angle among its branches in proportion to the branches each leads on to when they branch unevenly", () => {
    const angles = layoutGraph(
      [
        node("a", "network", 1),
        node("b", "network", 2),
        node("c", "network", 2),
        node("d", "network", 3),
        node("e", "network", 4),
        node("f", "network", 3),
        node("g", "network", 4),
      ],
      [
        { from: "a", kind: "next", to: "b" },
        { from: "a", kind: "next", to: "c" },
        { from: "b", kind: "next", to: "d" },
        { from: "b", kind: "next", to: "e" },
        { from: "b", kind: "next", to: "f" },
        { from: "c", kind: "next", to: "g" },
      ],
      tracks,
      categories
    ).nodes.map(({ x, y }) => roundedAngle(Math.atan2(y, x)));
    const width = Math.PI - CATEGORY_GAP;
    const from = -width / 2;
    expect(angles).toStrictEqual(
      [
        0,
        from + (3 / 8) * width,
        from + (7 / 8) * width,
        ...[1, 3, 5].map((eighth) => from + (eighth / 8) * width),
        from + (7 / 8) * width,
      ].map(roundedAngle)
    );
  });

  it("should place a node that two branches lead to between them when the branches meet again", () => {
    expect(
      positions(
        [
          node("a", "network", 1),
          node("b", "network", 2),
          node("c", "network", 2),
          node("d", "network", 3),
        ],
        [
          { from: "a", kind: "next", to: "b" },
          { from: "a", kind: "next", to: "c" },
          { from: "b", kind: "next", to: "d" },
          { from: "c", kind: "next", to: "d" },
        ]
      ).at(-1)
    ).toStrictEqual({ x: RING_RADII[3], y: 0 });
  });

  it("should run no line across a box it does not join when the real roadmap is laid out", () => {
    const layout = layoutGraph(NODES, EDGES, TRACKS, CATEGORIES);
    expect(
      layout.edges.flatMap((edge) =>
        layout.nodes
          .filter(
            ({ node: crossed }) =>
              crossed.id !== edge.sourceId && crossed.id !== edge.targetId
          )
          .filter((box) => crossesBox(edge.from, edge.to, box))
          .map(({ node: crossed }) => `${edge.id} ${crossed.id}`)
      )
    ).toStrictEqual([]);
  });

  it("should leave no two boxes overlapping when the real roadmap is laid out", () => {
    expect(
      overlappingPairs(layoutGraph(NODES, EDGES, TRACKS, CATEGORIES).nodes)
    ).toStrictEqual([]);
  });

  it("should spread siblings along their ring when a tier holds three", () => {
    expect(
      positions([
        node("a", "expertise", 2),
        node("b", "expertise", 2),
        node("c", "expertise", 2),
      ])
    ).toStrictEqual([
      { x: -siblingAcross, y: siblingAside },
      { x: -RING_RADII[2], y: 0 },
      { x: -siblingAcross, y: -siblingAside },
    ]);
  });

  it("should keep a box on the centre when its tier is the hub's", () => {
    expect(positions([node("hub", "start", 0)])).toStrictEqual([
      { x: 0, y: 0 },
    ]);
  });

  it("should part two boxes when their places overlap", () => {
    expect(
      positions([node("a", "intellect", 1), node("b", "career", 1)])
    ).toStrictEqual([
      { x: 0, y: -RING_RADII[1] - 42 },
      { x: 0, y: -RING_RADII[1] + 42 },
    ]);
  });

  it("should keep only the edges whose ends exist when an edge names a missing node", () => {
    const edges: readonly RoadmapEdge[] = [
      { from: "a", kind: "next", to: "missing" },
      { from: "missing", kind: "next", to: "a" },
      { from: "a", kind: "next", to: "b" },
    ];
    expect(
      layoutGraph(
        [node("a", "network", 1), node("b", "expertise", 1)],
        edges,
        tracks,
        categories
      ).edges.map((edge) => ({
        ...edge,
        from: { x: Math.round(edge.from.x), y: Math.round(edge.from.y) + 0 },
        to: { x: Math.round(edge.to.x), y: Math.round(edge.to.y) + 0 },
      }))
    ).toStrictEqual([
      {
        from: { x: RING_RADII[1], y: 0 },
        id: "a->b",
        kind: "next",
        sourceId: "a",
        targetId: "b",
        to: { x: -RING_RADII[1], y: 0 },
      },
    ]);
  });

  it("should give bounds that hold every box with room around it when no category draws a sector", () => {
    const { bounds } = layoutGraph(
      [
        node("a", "network", 1),
        node("b", "expertise", 2),
        node("c", "expertise", 2),
        node("d", "expertise", 2),
      ],
      [],
      tracks,
      []
    );
    const halfWidth = NODE_SIZE.width / 2 + 40;
    const halfHeight = NODE_SIZE.height / 2 + 40;
    expect({
      height: Math.round(bounds.height),
      width: Math.round(bounds.width),
      x: Math.round(bounds.x),
      y: Math.round(bounds.y),
    }).toStrictEqual({
      height: 2 * siblingAside + 2 * halfHeight,
      width: RING_RADII[1] + RING_RADII[2] + 2 * halfWidth,
      x: -RING_RADII[2] - halfWidth,
      y: -siblingAside - halfHeight,
    });
  });

  it("should set a category's name clear of its sector and inside the bounds when the sector is drawn", () => {
    const { bounds, sectors } = layoutGraph(
      [node("a", "network", 1), node("b", "network", 3)],
      [],
      tracks,
      categories
    );
    const outer = RING_RADII[3] + SECTOR_RADII.beyondOutermost;
    const halfWidth =
      2 * CATEGORY_LABEL.fontSize * (1 + CATEGORY_LABEL.letterSpacing);
    expect({
      labelAt: sectors.map(({ labelAt }) => ({
        x: Math.round(labelAt.x),
        y: Math.round(labelAt.y) + 0,
      })),
      right: Math.round(bounds.x + bounds.width),
    }).toStrictEqual({
      labelAt: [
        { x: Math.round(outer + CATEGORY_LABEL.offset + halfWidth), y: 0 },
      ],
      right: Math.round(outer + CATEGORY_LABEL.offset + 2 * halfWidth + 40),
    });
  });

  it("should give each category a sector of its own tracks, parted from the next by the gap, when its tracks hold nodes", () => {
    const { sectors } = layoutGraph(
      [node("a", "network", 3), node("b", "expertise", 2)],
      [],
      tracks,
      categories
    );
    const quarter = Math.PI / 2;
    expect(
      sectors.map(({ category, from, inner, label, outer, to }) => ({
        category,
        from: from.toFixed(6),
        inner,
        label,
        outer,
        to: to.toFixed(6),
      }))
    ).toStrictEqual([
      {
        category: "ability",
        from: (quarter + CATEGORY_GAP / 2).toFixed(6),
        inner: SECTOR_RADII.inner,
        label: "能力形成",
        outer: RING_RADII[2] + SECTOR_RADII.beyondOutermost,
        to: (3 * quarter - CATEGORY_GAP / 2).toFixed(6),
      },
      {
        category: "society",
        from: (-quarter + CATEGORY_GAP / 2).toFixed(6),
        inner: SECTOR_RADII.inner,
        label: "社会接続",
        outer: RING_RADII[3] + SECTOR_RADII.beyondOutermost,
        to: (quarter - CATEGORY_GAP / 2).toFixed(6),
      },
    ]);
  });

  it("should draw no sector for a category when none of its tracks holds a node", () => {
    expect(
      layoutGraph(
        [node("a", "network", 1)],
        [],
        tracks,
        categories
      ).sectors.map((sector) => sector.category)
    ).toStrictEqual(["society"]);
  });

  it("should share the whole ring among the tracks with no gap when they all belong to one category", () => {
    expect(
      layoutGraph(
        [node("a", "network", 1), node("b", "expertise", 1)],
        [],
        [
          { category: "society", id: "network", label: "人脈・社会的資産" },
          { category: "society", id: "expertise", label: "技術・専門性" },
        ],
        categories
      ).nodes.map(({ x, y }) => ({ x: Math.round(x), y: Math.round(y) + 0 }))
    ).toStrictEqual([
      { x: RING_RADII[1], y: 0 },
      { x: -RING_RADII[1], y: 0 },
    ]);
  });
});

describe("layoutGraph's sectors", () => {
  const twoInOne: readonly Track[] = [
    { category: "start", id: "start", label: "はじめに" },
    { category: "society", id: "network", label: "人脈・社会的資産" },
    { category: "society", id: "career", label: "キャリア・社会理解" },
    { category: "ability", id: "expertise", label: "技術・専門性" },
  ];

  it("should leave no gap between two tracks of one category and size the sector by the outermost of them when they sit side by side", () => {
    const society = layoutGraph(
      [
        node("a", "network", 1),
        node("b", "career", 3),
        node("c", "expertise", 1),
      ],
      [],
      twoInOne,
      categories
    ).sectors.find((sector) => sector.category === "society");
    const share = (2 * Math.PI - 2 * CATEGORY_GAP) / 3;
    expect({
      from: society?.from.toFixed(6),
      outer: society?.outer,
      to: society?.to.toFixed(6),
    }).toStrictEqual({
      from: (-Math.PI / 2 + CATEGORY_GAP / 2).toFixed(6),
      outer: RING_RADII[3] + SECTOR_RADII.beyondOutermost,
      to: (-Math.PI / 2 + CATEGORY_GAP / 2 + 2 * share).toFixed(6),
    });
  });

  it("should step each track's part of the outer edge out past its own outermost ring when the tracks reach out differently", () => {
    const society = layoutGraph(
      [node("a", "network", 1), node("b", "career", 3)],
      [],
      twoInOne,
      categories
    ).sectors.find((sector) => sector.category === "society");
    expect(society?.steps.map((step) => step.outer)).toStrictEqual([
      RING_RADII[1] + SECTOR_RADII.beyondOutermost,
      RING_RADII[3] + SECTOR_RADII.beyondOutermost,
    ]);
  });

  it("should reach a track with no node out as far as the sector's outermost one when its category holds nodes elsewhere", () => {
    const society = layoutGraph(
      [node("b", "career", 3)],
      [],
      twoInOne,
      categories
    ).sectors.find((sector) => sector.category === "society");
    expect(society?.steps.map((step) => step.outer)).toStrictEqual([
      RING_RADII[3] + SECTOR_RADII.beyondOutermost,
      RING_RADII[3] + SECTOR_RADII.beyondOutermost,
    ]);
  });

  it("should reach the bounds to the ends of the sector's outer arc when the arc is the outermost part", () => {
    const { bounds } = layoutGraph(
      [node("a", "network", 3)],
      [],
      tracks,
      categories
    );
    const outer = RING_RADII[3] + SECTOR_RADII.beyondOutermost;
    const end = Math.cos(CATEGORY_GAP / 2) * outer;
    expect({
      height: Math.round(bounds.height),
      x: Math.round(bounds.x),
      y: Math.round(bounds.y),
    }).toStrictEqual({
      height: Math.round(2 * end + 80),
      x: Math.round(Math.sin(CATEGORY_GAP / 2) * outer - 40),
      y: Math.round(-end - 40),
    });
  });

  it("should set the name below a sector centred on the bottom and hold it in the bounds when one category takes the whole ring", () => {
    const { bounds, sectors } = layoutGraph(
      [node("a", "network", 1)],
      [],
      [
        { category: "start", id: "start", label: "はじめに" },
        { category: "society", id: "network", label: "人脈・社会的資産" },
      ],
      categories
    );
    const outer = RING_RADII[1] + SECTOR_RADII.beyondOutermost;
    const labelY = outer + CATEGORY_LABEL.offset + CATEGORY_LABEL.fontSize / 2;
    expect({
      bottom: Math.round(bounds.y + bounds.height),
      labelAt: sectors.map(({ labelAt }) => ({
        x: Math.round(labelAt.x) + 0,
        y: Math.round(labelAt.y),
      })),
    }).toStrictEqual({
      bottom: Math.round(labelY + CATEGORY_LABEL.fontSize / 2 + 40),
      labelAt: [{ x: 0, y: Math.round(labelY) }],
    });
  });
});

describe(sectorPath, () => {
  const sector = {
    category: "ability",
    from: 0,
    inner: 100,
    label: "能力形成",
    labelAt: { x: 0, y: 0 },
    outer: 200,
    steps: [{ from: 0, outer: 200, to: Math.PI / 2 }],
    to: Math.PI / 2,
  } satisfies CategorySector;

  it("should run clockwise along the outer arc and back along the inner one, each in two halves, when the sector is a quarter turn", () => {
    expect(sectorPath(sector)).toBe(
      "M 200.0 0.0 A 200 200 0 0 1 141.4 141.4 A 200 200 0 0 1 0.0 200.0 L 0.0 100.0 A 100 100 0 0 0 70.7 70.7 A 100 100 0 0 0 100.0 0.0 Z"
    );
  });

  it("should turn through the far side of the ring so the path still closes on itself when the sector takes the whole ring", () => {
    expect(
      sectorPath({
        ...sector,
        steps: [{ from: 0, outer: 200, to: 2 * Math.PI }],
        to: 2 * Math.PI,
      })
    ).toBe(
      "M 200.0 0.0 A 200 200 0 0 1 -200.0 0.0 A 200 200 0 0 1 200.0 -0.0 L 100.0 -0.0 A 100 100 0 0 0 -100.0 0.0 A 100 100 0 0 0 100.0 0.0 Z"
    );
  });

  it("should step out along a straight line to the next track's edge when two tracks reach out differently", () => {
    expect(
      sectorPath({
        ...sector,
        steps: [
          { from: 0, outer: 200, to: Math.PI / 4 },
          { from: Math.PI / 4, outer: 300, to: Math.PI / 2 },
        ],
      })
    ).toBe(
      "M 200.0 0.0 A 200 200 0 0 1 184.8 76.5 A 200 200 0 0 1 141.4 141.4 L 212.1 212.1 A 300 300 0 0 1 114.8 277.2 A 300 300 0 0 1 0.0 300.0 L 0.0 100.0 A 100 100 0 0 0 70.7 70.7 A 100 100 0 0 0 100.0 0.0 Z"
    );
  });
});

describe(nodeRoleOf, () => {
  const lesson = { kind: "dialog", lines: ["一言"] } satisfies NodeMode;
  const progress = { kind: "progress" } satisfies NodeMode;

  it.each([
    [0, lesson, "hub"],
    [1, lesson, "lesson"],
    [2, lesson, "lesson"],
    [2, progress, "step"],
    [5, progress, "step"],
  ] satisfies readonly (readonly [Tier, NodeMode, NodeRole])[])(
    "should call a node of tier %i that is a %o a %s when its role is read",
    (tier, mode, role) => {
      expect(nodeRoleOf({ mode, tier })).toBe(role);
    }
  );
});

describe(edgePath, () => {
  it("should run from the first item's centre to the second's when the edge joins two items", () => {
    const path = edgePath({
      from: { x: 10, y: 20 },
      id: "a->b",
      kind: "next",
      sourceId: "a",
      targetId: "b",
      to: { x: 310, y: -80 },
    });
    expect([
      path.startsWith("M 10.0 20.0 "),
      path.endsWith(" 310.0 -80.0"),
    ]).toStrictEqual([true, true]);
  });
});

describe(previousOf, () => {
  it("should list the items leading to the item when edges touch it both ways", () => {
    const edges: readonly RoadmapEdge[] = [
      { from: "a", kind: "next", to: "b" },
      { from: "c", kind: "next", to: "a" },
      { from: "b", kind: "next", to: "c" },
    ];
    expect(previousOf("a", edges)).toStrictEqual(["c"]);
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
      "山にいうえお",
      5,
      ["山に", "いうえお"],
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
      "a break after a space splits a Latin title, its letters counted at about half width",
      "Infrastructure as Code",
      10,
      ["Infrastructure", "as Code"],
    ],
    [
      "a Latin title within the limit at half width keeps one line",
      "abcdefghijklmnop",
      10,
      ["abcdefghijklmnop"],
    ],
    [
      "a word with no break is cut where half its width lies before the cut",
      "オペレーティングシステム",
      10,
      ["オペレーティ", "ングシステム"],
    ],
    [
      "a title with no particle breaks between two words",
      "プログラミング言語理論",
      10,
      ["プログラミング", "言語理論"],
    ],
    [
      "a word with no break is cut one character earlier where its second line would start with a long vowel mark",
      "コンピュータアーキテクチャ",
      10,
      ["コンピュータ", "アーキテクチャ"],
    ],
    [
      "a particle inside a longer word is not broken after",
      "GitHub Actionsによる自動化",
      10,
      ["GitHub Actions", "による自動化"],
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
