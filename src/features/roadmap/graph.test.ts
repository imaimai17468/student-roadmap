import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type {
  Category,
  CategorySector,
  GraphLayout,
  NodeMode,
  NodeRole,
  PlacedEdge,
  PlacedNode,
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
  sharedIdsOf,
  touchesItem,
} from "./graph.ts";
import {
  cornersOf,
  crossesBox as crossesSizedBox,
  isWithin,
  pointAt,
} from "./map-geometry.ts";
import {
  CATEGORY_GAP,
  CATEGORY_LABEL,
  COMB_GROUP_GAP,
  NODE_SIZE,
  RINGS,
  SECTOR_RADII,
  SEPARATION_BOX,
} from "./map.tuning.ts";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";
import { FIT_VIEW, graphUnitsPerPixel } from "./viewport.ts";

// Laying out the real roadmap takes over a second, so the tests that read it share one layout.
const REAL_LAYOUT = layoutGraph(NODES, EDGES, TRACKS, CATEGORIES);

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
 * The angle `tracks` gives network when its items take the room of `room`
 * items and expertise, holding none, the room of one, less the gaps between
 * the two categories.
 */
const networkWidth = (room: number): number =>
  ((2 * Math.PI - 2 * CATEGORY_GAP) * room) / (room + 1);

/** Where network's angle starts and how wide it is when its items take the room of `room` items. */
const spanOf = (room: number) => {
  const width = networkWidth(room);
  return { from: -Math.PI / 2 - width / 2, width };
};

/** An angle to two places. */
const toHundredths = (angle: number): number => Math.round(angle * 100) / 100;

/**
 * Where the first of three siblings on tier 2 with nothing before them lands,
 * across and aside from its track's direction: each takes a third of the
 * track's angle.
 */
/** The ring tier `tier` past the hub sits on at the least. */
const ringAt = (tier: number): number => RINGS.first + (tier - 1) * RINGS.step;

const siblingAngle = networkWidth(3) / 3;
const siblingAcross = Math.round(ringAt(2) * Math.cos(siblingAngle));
const siblingAside = Math.round(ringAt(2) * Math.sin(siblingAngle));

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

/** Each line of `layout` that crosses the box of an item it does not join, with that item. */
const crossings = (layout: GraphLayout): readonly string[] =>
  layout.edges.flatMap((edge) =>
    layout.nodes
      .filter(
        ({ node: crossed }) =>
          // A trunk runs on into the items hung on it, which it joins.
          ![edge.sourceId, ...edge.targetIds].includes(crossed.id)
      )
      .filter((placed) => crossesBox(edge.from, edge.to, placed))
      .map(({ node: crossed }) => `${edge.id} ${crossed.id}`)
  );

/** Whether `point` lies inside `sector`: within its angle, past its inner arc, and inside the outer edge of the step at its angle. */
const holds = (sector: CategorySector, point: Point): boolean => {
  const radius = Math.hypot(point.x, point.y);
  return (
    isWithin(sector, point) &&
    radius >= sector.inner &&
    sector.steps.some((step) => isWithin(step, point) && radius <= step.outer)
  );
};

/** An angle to six places, with a negative zero read as zero. */
const roundedAngle = (angle: number): number =>
  Math.round(angle * 1e6) / 1e6 + 0;

const lead = (start: string, end: string): RoadmapEdge => ({
  from: start,
  kind: "next",
  to: end,
});

const comb = (
  id: string,
  tier: RoadmapNode["tier"],
  track: RoadmapNode["track"] = "network"
): RoadmapNode => ({ ...node(id, track, tier), branches: "comb" });

/** The angle of each node around the hub, by id, as `layoutGraph` lays them out on `tracks`. */
const anglesOf = (
  nodes: readonly RoadmapNode[],
  edges: readonly RoadmapEdge[]
) =>
  new Map(
    layoutGraph(nodes, edges, tracks, categories).nodes.map(
      ({ node: placed, x, y }) => [placed.id, roundedAngle(Math.atan2(y, x))]
    )
  );

/** Which side of the line from `from` to `to` `point` lies on. */
const side = (from: Point, to: Point, point: Point): number =>
  Math.sign(
    (to.x - from.x) * (point.y - from.y) - (to.y - from.y) * (point.x - from.x)
  );

/** Whether two lines cross between their ends. */
const isCrossed = (one: PlacedEdge, other: PlacedEdge): boolean =>
  side(one.from, one.to, other.from) * side(one.from, one.to, other.to) < 0 &&
  side(other.from, other.to, one.from) * side(other.from, other.to, one.to) < 0;

/** The first box of item `id` in `layout`. */
const boxIn = (layout: GraphLayout, id: string): Point =>
  layout.nodes.find((box) => box.node.id === id) ?? {
    x: Number.NaN,
    y: Number.NaN,
  };

const overlappingPairs = (points: readonly Point[]) =>
  points.flatMap((left, index) =>
    points.slice(index + 1).flatMap((right) => {
      if (!overlaps(left, right)) {
        return [];
      }
      return [[left, right]];
    })
  );

/** The box a category's name of `size` keeps clear: its own and the clearance round it. */
const clearBoxOf = (label: string, size: number) => ({
  height: size + 2 * CATEGORY_LABEL.clearance,
  width:
    label.length * size * (1 + CATEGORY_LABEL.letterSpacing) +
    2 * CATEGORY_LABEL.clearance,
});

/** The most, in graph units, that rounding may bring two boxes set exactly side by side to overlap by. */
const ROUNDING = 1e-6;

/** Whether two boxes centred on `centre` and `other` overlap by more than rounding does. */
const boxesMeet = (
  centre: Point,
  size: { readonly height: number; readonly width: number },
  other: Point,
  otherSize: { readonly height: number; readonly width: number }
): boolean =>
  Math.abs(centre.x - other.x) <
    (size.width + otherSize.width) / 2 - ROUNDING &&
  Math.abs(centre.y - other.y) <
    (size.height + otherSize.height) / 2 - ROUNDING;

describe(layoutGraph, () => {
  it("should place the hub at the origin and centre the first track on the top when both are laid out", () => {
    expect(
      positions([node("hub", "start", 0), node("a", "network", 1)])
    ).toStrictEqual([
      { x: 0, y: 0 },
      { x: 0, y: -ringAt(1) },
    ]);
  });

  it("should send the second track the opposite way when there are two tracks", () => {
    expect(
      positions([node("a", "network", 1), node("b", "expertise", 1)])
    ).toStrictEqual([
      { x: 0, y: -ringAt(1) },
      { x: 0, y: ringAt(1) },
    ]);
  });

  it("should place a node further out when its tier is later", () => {
    expect(
      positions(
        [node("a", "network", 1), node("b", "network", 3)],
        [{ from: "a", kind: "next", to: "b" }]
      )
    ).toStrictEqual([
      { x: 0, y: -ringAt(1) },
      { x: 0, y: -ringAt(3) },
    ]);
  });

  it("should give a track a share of the ring in proportion to the room its items take when one track's items take more", () => {
    const at = new Map(
      layoutGraph(
        [
          node("a", "network", 1),
          ...["b", "c", "d"].map((id) => node(id, "network", 2)),
          node("e", "expertise", 1),
          node("f", "intellect", 1),
        ],
        ["b", "c", "d"].map((id) => lead("a", id)),
        [
          { category: "society", id: "network", label: "人脈" },
          { category: "ability", id: "expertise", label: "技術" },
          { category: "ability", id: "intellect", label: "教養" },
        ],
        categories
      ).nodes.map(({ node: laid, x, y }) => [
        laid.id,
        roundedAngle(Math.atan2(y, x)),
      ])
    );
    const share = (2 * Math.PI - 2 * CATEGORY_GAP) / 5;

    expect([at.get("a"), at.get("e"), at.get("f")]).toStrictEqual(
      [
        -Math.PI / 2,
        -Math.PI / 2 + 2 * share + CATEGORY_GAP,
        -Math.PI / 2 + 3 * share + CATEGORY_GAP,
      ].map(roundedAngle)
    );
  });

  it("should give a branch on a wide comb the room of two items a side when it shares its parent's angle", () => {
    const placed = layoutGraph(
      [
        node("a", "network", 1),
        { ...node("b", "network", 2), branches: "wide-comb" },
        node("c", "network", 2),
        ...["d", "e", "f", "g", "h"].map((id) => node(id, "network", 3)),
      ],
      [
        lead("a", "b"),
        lead("a", "c"),
        ...["d", "e", "f", "g", "h"].map((id) => lead("b", id)),
      ],
      tracks,
      categories
    ).nodes.filter(({ node: laid }) => laid.id === "b" || laid.id === "c");
    const width = networkWidth(5);
    const from = -Math.PI / 2 - width / 2;

    expect(
      placed.map(({ x, y }) => roundedAngle(Math.atan2(y, x)))
    ).toStrictEqual(
      [from + (2 / 5) * width, from + (9 / 10) * width].map(roundedAngle)
    );
  });

  describe("a node hangs its items on an arch", () => {
    const beside = ["b", "c"];
    const onArch = ["d", "e", "f", "g"];
    const archNodes: readonly RoadmapNode[] = [
      node("hub", "start", 0),
      node("a", "network", 1),
      comb("b", 2),
      { ...node("arch", "network", 2), branches: "arch" },
      comb("c", 2),
      ...[...onArch, "h", "i"].map((id) => node(id, "network", 3)),
      node("z", "expertise", 1),
    ];
    const archEdges = [
      ...["b", "arch", "c"].map((id) => lead("a", id)),
      ...onArch.map((id) => lead("arch", id)),
      lead("b", "h"),
      lead("c", "i"),
    ];
    const layOutArch = () =>
      layoutGraph(archNodes, archEdges, tracks, categories);
    /** Two single items beside an arch of `count` items, whose parent takes the whole of network's angle. */
    const layOutBesideArch = (count: number) => {
      const hung = Array.from({ length: count }, (_, index) => `item-${index}`);
      return layoutGraph(
        [
          node("a", "network", 1),
          node("b", "network", 2),
          { ...node("arch", "network", 2), branches: "arch" },
          node("c", "network", 2),
          ...hung.map((id) => node(id, "network", 3)),
        ],
        [
          ...["b", "arch", "c"].map((id) => lead("a", id)),
          ...hung.map((id) => lead("arch", id)),
        ],
        tracks,
        categories
      );
    };

    it.each([
      { count: 6, room: 6, why: "the arch is the wider" },
      { count: 1, room: 2, why: "they are the wider together" },
    ])(
      "should give an arch and the branches beside it the room of the wider of the two when $why",
      ({ count, room }) => {
        const { sectors } = layOutBesideArch(count);
        const widths = sectors.map(({ from, to }) => toHundredths(to - from));

        expect(widths).toStrictEqual([toHundredths(networkWidth(room))]);
      }
    );

    it("should split the whole angle between the branches beside an arch when the map is laid out", () => {
      const layout = layOutBesideArch(6);
      const { from, width } = spanOf(6);

      expect(
        beside.map((id) => {
          const { x, y } = boxIn(layout, id);
          return roundedAngle(Math.atan2(y, x));
        })
      ).toStrictEqual(
        [from + width / 4, from + (3 * width) / 4].map((angle) =>
          roundedAngle(Math.atan2(Math.sin(angle), Math.cos(angle)))
        )
      );
    });

    it("should stand every item on the arch further out than the branches beside it, when the map is laid out", () => {
      const layout = layOutArch();

      expect(Math.max(...onArch.map((id) => boxIn(layout, id).y))).toBeLessThan(
        Math.min(...[...beside, "h", "i"].map((id) => boxIn(layout, id).y))
      );
    });

    it("should centre the arch over the branches beside it, when the map is laid out", () => {
      const layout = layOutArch();

      expect(Math.round(boxIn(layout, "arch").x) + 0).toBe(0);
    });

    it("should part the branches beside the arch to either side of the line that leads to it, when the map is laid out", () => {
      const layout = layOutArch();

      expect(beside.map((id) => Math.sign(boxIn(layout, id).x))).toStrictEqual([
        -1, 1,
      ]);
    });

    it("should leave no two boxes overlapping and run no line across a box it does not join, when the map is laid out", () => {
      const layout = layOutArch();

      expect({
        crossed: layout.edges.flatMap((edge) =>
          layout.nodes
            .filter(
              (box) =>
                ![edge.sourceId, ...edge.targetIds].includes(box.node.id) &&
                crossesBox(edge.from, edge.to, box)
            )
            .map((box) => `${edge.id} ${box.node.id}`)
        ),
        overlapping: overlappingPairs(layout.nodes),
      }).toStrictEqual({ crossed: [], overlapping: [] });
    });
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
    const width = networkWidth(4);
    const from = -Math.PI / 2 - width / 2;

    expect(angles).toStrictEqual(
      [
        -Math.PI / 2,
        from + (3 / 8) * width,
        from + (7 / 8) * width,
        ...[1, 3, 5].map((eighth) => from + (eighth / 8) * width),
        from + (7 / 8) * width,
      ].map((angle) =>
        roundedAngle(Math.atan2(Math.sin(angle), Math.cos(angle)))
      )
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
    ).toStrictEqual({ x: 0, y: -ringAt(3) });
  });

  it("should give a comb that leads nowhere the room of a lone item when it is laid out", () => {
    const { nodes } = layoutGraph(
      [node("r", "network", 1), comb("c", 2)],
      [lead("r", "c")],
      tracks,
      categories
    );

    expect(nodes.map(({ x, y }) => Number.isFinite(x + y))).toStrictEqual([
      true,
      true,
    ]);
  });

  it("should draw every branch and bus straight but an arch's bus, and start every trunk at its box's centre when the real roadmap is laid out", () => {
    const layout = REAL_LAYOUT;
    const centreOf = new Map(
      layout.nodes.map(({ key, x, y }) => [key, { x, y }])
    );
    const trunkEnding = "->trunk";
    const archIds = new Set(
      NODES.flatMap((item) => {
        if (item.branches !== "arch") {
          return [];
        }
        return [item.id];
      })
    );

    expect({
      bent: layout.edges
        .filter(
          (edge) =>
            edge.part === "branch" ||
            (edge.id.includes("->bus-") && !archIds.has(edge.sourceId))
        )
        .filter(
          (edge) =>
            Math.min(
              Math.abs(edge.to.x - edge.from.x),
              Math.abs(edge.to.y - edge.from.y)
            ) >= 0.01
        )
        .map((edge) => edge.id),
      offCentre: layout.edges
        .filter((edge) => edge.id.endsWith(trunkEnding))
        .filter((edge) => {
          const centre = centreOf.get(edge.id.slice(0, -trunkEnding.length));
          return (
            Math.hypot(
              edge.from.x - (centre?.x ?? Number.NaN),
              edge.from.y - (centre?.y ?? Number.NaN)
            ) >= 0.01
          );
        })
        .map((edge) => edge.id),
    }).toStrictEqual({ bent: [], offCentre: [] });
  });

  it("should give an item shared across categories a box in each parent's track when the real roadmap is laid out", () => {
    expect(
      REAL_LAYOUT.nodes
        .filter((box) => box.node.id === "te-community-students")
        .map((box) => box.track)
    ).toStrictEqual(["expertise", "network"]);
  });

  it("should run no line across a box it does not join when the real roadmap is laid out", () => {
    expect(crossings(REAL_LAYOUT)).toStrictEqual([]);
  });

  it("should cross no line of one tree with a line of another, so no tree reaches in between another's branches, when the real roadmap is laid out", () => {
    const { edges, nodes } = REAL_LAYOUT;
    const boxes = new Map(nodes.map((box) => [box.key, box]));
    /** The box of the tree `key` is part of that hangs on no comb. */
    const rootOf = (key: string): string =>
      Option.fromNullishOr(boxes.get(key)).pipe(
        Option.filter((box) => Option.isSome(box.parentId)),
        Option.flatMap((box) => Option.fromNullishOr(box.parentKeys[0])),
        Option.match({ onNone: () => key, onSome: rootOf })
      );
    /** The root of the tree `edge` is part of, read off its id: from the box a trunk or a bus leaves, or the box any other line reaches. */
    const treeOf = ({ id, part }: PlacedEdge): string => {
      const [source = "", target = ""] = id.split("->");
      if (part === "trunk") {
        return rootOf(source);
      }
      return rootOf(target);
    };

    expect(
      edges.flatMap((one, index) =>
        edges
          .slice(index + 1)
          .filter(
            (other) => treeOf(one) !== treeOf(other) && isCrossed(one, other)
          )
          .map((other) => `${one.id} x ${other.id}`)
      )
    ).toStrictEqual([]);
  });

  it("should draw every box inside its own category's sector and no part of it inside another's when the real roadmap is laid out", () => {
    const layout = REAL_LAYOUT;
    const categoryOf = new Map(
      TRACKS.map((track) => [track.id, track.category])
    );

    expect(
      layout.nodes
        .filter((box) => {
          const own = categoryOf.get(box.track);
          const corners = cornersOf(box, NODE_SIZE);
          const inOwn = layout.sectors
            .filter((sector) => sector.category === own)
            .every((sector) =>
              corners.every((corner) => holds(sector, corner))
            );
          const inOther = layout.sectors
            .filter((sector) => sector.category !== own)
            .some((sector) => corners.some((corner) => holds(sector, corner)));
          return !inOwn || inOther;
        })
        .map(({ key }) => key)
    ).toStrictEqual([]);
  });

  it("should leave no two boxes overlapping when the real roadmap is laid out", () => {
    expect(overlappingPairs(REAL_LAYOUT.nodes)).toStrictEqual([]);
  });

  it("should spread siblings along their ring when a tier holds three", () => {
    expect(
      positions([
        node("a", "expertise", 2),
        node("b", "expertise", 2),
        node("c", "expertise", 2),
      ])
    ).toStrictEqual([
      { x: siblingAside, y: siblingAcross },
      { x: 0, y: ringAt(2) },
      { x: -siblingAside, y: siblingAcross },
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
      { x: 0, y: -ringAt(1) - 42 },
      { x: 0, y: -ringAt(1) + 42 },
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
        from: { x: 0, y: -ringAt(1) },
        id: "a->b",
        kind: "next",
        part: "line",
        sourceId: "a",
        targetIds: ["b"],
        to: { x: 0, y: ringAt(1) },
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
      height: ringAt(1) + ringAt(2) + 2 * halfHeight,
      width: 2 * siblingAside + 2 * halfWidth,
      x: -siblingAside - halfWidth,
      y: -ringAt(1) - halfHeight,
    });
  });

  it("should draw a category's name at its largest on its sector's middle angle at the first ring out from the hub with room for it when the only box stands far out", () => {
    const { categoryLabelSize, sectors } = layoutGraph(
      [node("b", "network", 5)],
      [],
      tracks,
      categories
    );
    const reach = CATEGORY_LABEL.largest / 2 + CATEGORY_LABEL.clearance;
    const ring =
      SECTOR_RADII.inner +
      Math.ceil(reach / CATEGORY_LABEL.ringStep) * CATEGORY_LABEL.ringStep;

    expect({
      at: sectors.map(({ labelAt }) => ({
        x: Math.round(labelAt.x) + 0,
        y: Math.round(labelAt.y),
      })),
      size: categoryLabelSize,
    }).toStrictEqual({
      at: [{ x: 0, y: -ring }],
      size: CATEGORY_LABEL.largest,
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
        from: (CATEGORY_GAP / 2).toFixed(6),
        inner: SECTOR_RADII.inner,
        label: "能力形成",
        outer: ringAt(2) + SECTOR_RADII.beyondOutermost,
        to: (2 * quarter - CATEGORY_GAP / 2).toFixed(6),
      },
      {
        category: "society",
        from: (-2 * quarter + CATEGORY_GAP / 2).toFixed(6),
        inner: SECTOR_RADII.inner,
        label: "社会接続",
        outer: ringAt(3) + SECTOR_RADII.beyondOutermost,
        to: (-CATEGORY_GAP / 2).toFixed(6),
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
      ).nodes.map(({ x, y }) => ({ x: Math.round(x) + 0, y: Math.round(y) }))
    ).toStrictEqual([
      { x: 0, y: -ringAt(1) },
      { x: 0, y: ringAt(1) },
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
      from: (-Math.PI / 2 - share / 2).toFixed(6),
      outer: ringAt(3) + SECTOR_RADII.beyondOutermost,
      to: (-Math.PI / 2 + (3 * share) / 2).toFixed(6),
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
      ringAt(1) + SECTOR_RADII.beyondOutermost,
      ringAt(3) + SECTOR_RADII.beyondOutermost,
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
      ringAt(3) + SECTOR_RADII.beyondOutermost,
      ringAt(3) + SECTOR_RADII.beyondOutermost,
    ]);
  });

  it("should reach the bounds to the ends of the sector's outer arc when the arc is the outermost part", () => {
    const { bounds } = layoutGraph(
      [node("a", "network", 3)],
      [],
      tracks,
      categories
    );
    const outer = ringAt(3) + SECTOR_RADII.beyondOutermost;
    const end = Math.cos(CATEGORY_GAP / 2) * outer;

    expect({
      bottom: Math.round(bounds.y + bounds.height),
      width: Math.round(bounds.width),
      x: Math.round(bounds.x),
    }).toStrictEqual({
      bottom: Math.round(-Math.sin(CATEGORY_GAP / 2) * outer + 40),
      width: Math.round(2 * end + 80),
      x: Math.round(-end - 40),
    });
  });

  it("should set the name above a sector centred on the top and hold it in the bounds when one category takes the whole ring", () => {
    const { bounds, sectors } = layoutGraph(
      [node("a", "network", 1)],
      [],
      [
        { category: "start", id: "start", label: "はじめに" },
        { category: "society", id: "network", label: "人脈・社会的資産" },
      ],
      categories
    );
    const outer = ringAt(1) + SECTOR_RADII.beyondOutermost;
    const labelY = -(
      outer +
      CATEGORY_LABEL.offset +
      CATEGORY_LABEL.largest / 2 +
      CATEGORY_LABEL.clearance
    );

    expect({
      labelAt: sectors.map(({ labelAt }) => ({
        x: Math.round(labelAt.x) + 0,
        y: Math.round(labelAt.y),
      })),
      top: Math.round(bounds.y),
    }).toStrictEqual({
      labelAt: [{ x: 0, y: Math.round(labelY) }],
      top: Math.round(labelY - CATEGORY_LABEL.largest / 2 - 40),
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
  const reflection = { kind: "reflection" } satisfies NodeMode;

  it.each([
    [0, lesson, "hub"],
    [1, lesson, "lesson"],
    [2, lesson, "lesson"],
    [3, lesson, "lesson"],
    [4, lesson, "lesson"],
    [5, lesson, "lesson"],
    [2, progress, "step"],
    [5, progress, "step"],
    [6, progress, "step"],
    [4, reflection, "step"],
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
      part: "line",
      sourceId: "a",
      targetIds: ["b"],
      to: { x: 310, y: -80 },
    });
    const [move = "", steps = ""] = path.split("l");
    const numbers = steps.split(" ").map(Number);
    const sumOf = (parity: number) =>
      Math.round(
        numbers
          .filter((_, index) => index % 2 === parity)
          .reduce((sum, value) => sum + value, 0) * 10
      ) / 10;

    expect([move, sumOf(0), sumOf(1)]).toStrictEqual(["M10 20", 300, -100]);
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

describe("layoutGraph's combs", () => {
  const layout = layoutGraph(
    [
      comb("p", 1),
      node("a", "network", 2),
      node("b", "network", 2),
      comb("g", 2),
      node("l", "network", 3),
    ],
    [
      { from: "p", kind: "next", to: "a" },
      { from: "p", kind: "next", to: "b" },
      { from: "p", kind: "next", to: "g" },
      { from: "g", kind: "next", to: "l" },
    ],
    tracks,
    categories
  );
  const row = SEPARATION_BOX.height;
  const across = SEPARATION_BOX.width / 2;
  const top = -ringAt(1);

  const group = across + COMB_GROUP_GAP;

  it("should hang a comb's leaves beside its trunk and an item with a comb of its own on the next row, clear of the trunk by its reach, when a node hangs its items on a comb", () => {
    expect(
      layout.nodes.map(({ key, node: placed, x, y }) => ({
        id: placed.id,
        key,
        x: Math.round(x) + 0,
        y: Math.round(y),
      }))
    ).toStrictEqual([
      { id: "p", key: "p", x: 0, y: top },
      { id: "a", key: "a", x: -across, y: top - row },
      { id: "b", key: "b", x: across, y: top - row },
      { id: "g", key: "g", x: -group, y: top - 2 * row },
      { id: "l", key: "l", x: -group - across, y: top - 3 * row },
    ]);
  });

  it("should draw one trunk per comb and a branch to each item on it when a node hangs its items on a comb", () => {
    expect(
      layout.edges.map(({ from, id, kind, part, targetIds, to }) => ({
        from: { x: Math.round(from.x) + 0, y: Math.round(from.y) },
        id,
        kind,
        part,
        targetIds,
        to: { x: Math.round(to.x) + 0, y: Math.round(to.y) },
      }))
    ).toStrictEqual([
      {
        from: { x: 0, y: top },
        id: "p->trunk",
        kind: "next",
        part: "trunk",
        targetIds: ["a", "b", "g"],
        to: { x: 0, y: top - 2 * row },
      },
      {
        from: { x: -group, y: top - 2 * row },
        id: "g->trunk",
        kind: "next",
        part: "trunk",
        targetIds: ["l"],
        to: { x: -group, y: top - 3 * row },
      },
      {
        from: { x: 0, y: top - row },
        id: "p->a",
        kind: "next",
        part: "branch",
        targetIds: ["a"],
        to: { x: -across, y: top - row },
      },
      {
        from: { x: 0, y: top - row },
        id: "p->b",
        kind: "next",
        part: "branch",
        targetIds: ["b"],
        to: { x: across, y: top - row },
      },
      {
        from: { x: 0, y: top - 2 * row },
        id: "p->g",
        kind: "next",
        part: "branch",
        targetIds: ["g"],
        to: { x: -group, y: top - 2 * row },
      },
      {
        from: { x: -group, y: top - 3 * row },
        id: "g->l",
        kind: "next",
        part: "branch",
        targetIds: ["l"],
        to: { x: -group - across, y: top - 3 * row },
      },
    ]);
  });
});

describe(touchesItem, () => {
  const line: PlacedEdge = {
    from: { x: 0, y: 0 },
    id: "a->b",
    kind: "next",
    part: "line",
    sourceId: "a",
    targetIds: ["b"],
    to: { x: 1, y: 1 },
  };

  it.each([
    ["a line touches the item it leaves", line, "a", true],
    ["a line touches the item it reaches", line, "b", true],
    ["a line does not touch another item", line, "c", false],
    [
      "a trunk touches the item it leaves",
      { ...line, part: "trunk" },
      "a",
      true,
    ],
    [
      "a trunk touches every item hung on it",
      { ...line, part: "trunk", targetIds: ["b", "c"] },
      "c",
      true,
    ],
  ] satisfies readonly (readonly [string, PlacedEdge, string, boolean])[])(
    "should find that %s when an item is selected",
    (_label, edge, id, touches) => {
      expect(touchesItem(edge, id)).toBe(touches);
    }
  );
});

describe("layoutGraph's shares and siblings", () => {
  it("should give a comb only as much room around the hub as its two columns take when it sits beside a single item", () => {
    const angles = anglesOf(
      [
        node("r", "network", 1),
        { ...node("p", "network", 2), branches: "comb" },
        node("q", "network", 2),
        node("x", "network", 3),
        node("y", "network", 3),
        node("z", "network", 3),
      ],
      [
        lead("r", "p"),
        lead("r", "q"),
        lead("p", "x"),
        lead("p", "y"),
        lead("p", "z"),
      ]
    );
    const { from, width } = spanOf(3);

    expect([angles.get("p"), angles.get("q")]).toStrictEqual(
      [from + width / 3, from + (5 * width) / 6].map(roundedAngle)
    );
  });

  it("should treat items listed in any order with the same items before them as one group of siblings when their lines are listed differently", () => {
    const angles = anglesOf(
      [
        node("a", "network", 1),
        node("b", "network", 2),
        node("c", "network", 2),
        node("d", "network", 3),
        node("e", "network", 3),
      ],
      [
        lead("a", "b"),
        lead("a", "c"),
        lead("b", "d"),
        lead("c", "d"),
        lead("c", "e"),
        lead("b", "e"),
      ]
    );
    const { from, width } = spanOf(4);

    // The boxes touch their parents' corners, so the nudge that parts them
    // turns each a ten-thousandth of a radian.
    expect(
      [angles.get("d") ?? Number.NaN, angles.get("e") ?? Number.NaN].map(
        toHundredths
      )
    ).toStrictEqual(
      [from + width / 4, from + (3 * width) / 4].map(toHundredths)
    );
  });

  it("should keep an item reached from fewer items apart from one reached from more when one set holds the other", () => {
    const angles = anglesOf(
      [
        node("r", "network", 1),
        node("a", "network", 2),
        node("b", "network", 2),
        node("x", "network", 5),
        node("y", "network", 5),
      ],
      [
        lead("r", "a"),
        lead("r", "b"),
        lead("a", "y"),
        lead("a", "x"),
        lead("b", "x"),
      ]
    );
    const { from, width } = spanOf(3);

    expect([angles.get("y"), angles.get("x")]).toStrictEqual(
      [from + width / 3, from + width / 2].map(roundedAngle)
    );
  });

  it("should place an item within the angle of the item before it when the items are listed outermost first", () => {
    const angles = anglesOf(
      [
        node("d", "network", 3),
        node("c", "network", 2),
        node("b", "network", 2),
        node("a", "network", 1),
      ],
      [lead("a", "b"), lead("a", "c"), lead("b", "d")]
    );

    expect(angles.get("d")).toBe(angles.get("b"));
  });
});

const positionsOf = (
  nodes: readonly RoadmapNode[],
  edges: readonly RoadmapEdge[]
) =>
  new Map(
    layoutGraph(nodes, edges, tracks, categories).nodes.map(
      ({ node: placed, x, y }) => [
        placed.id,
        { x: Math.round(x) + 0, y: Math.round(y) },
      ]
    )
  );

const fillers = (owner: string) =>
  Array.from({ length: 5 }, (_, index) => `${owner}${index}`);

// Two combs between two items that each lead to five, which squeeze the
// combs into a narrow share of the track's angle at its middle.
const crowded = (track: RoadmapNode["track"]) => {
  const spread = (owner: string) =>
    fillers(owner).map((filler) => lead(owner, filler));
  return {
    edges: [
      lead("r", "s"),
      lead("r", "p"),
      lead("r", "q"),
      lead("r", "t"),
      lead("p", "p1"),
      lead("p", "p2"),
      lead("q", "q1"),
      lead("q", "q2"),
      ...spread("s"),
      ...spread("t"),
    ],
    nodes: [
      node("r", track, 1),
      node("s", track, 2),
      comb("p", 2, track),
      comb("q", 2, track),
      node("t", track, 2),
      ...["p1", "p2", "q1", "q2"].map((item) => node(item, track, 3)),
      ...[...fillers("s"), ...fillers("t")].map((filler) =>
        node(filler, track, 3)
      ),
    ],
  };
};

const layoutOf = (
  nodes: readonly RoadmapNode[],
  edges: readonly RoadmapEdge[],
  on: readonly Track[]
) => {
  const layout = layoutGraph(nodes, edges, on, categories);
  const at = new Map(
    layout.nodes.map(({ node: placed, x, y }) => [placed.id, { x, y }])
  );
  // Where each branch off `owner`'s trunk leaves it, from where the trunk
  // starts, so a comb moved as one keeps its branches on its trunk.
  const bends = (owner: string) =>
    layout.edges
      .filter((edge) => edge.sourceId === owner && edge.part === "branch")
      .flatMap(({ from }) =>
        layout.edges
          .filter((edge) => edge.sourceId === owner && edge.part === "trunk")
          .map((trunk) => ({
            x: Math.round(from.x - trunk.from.x) + 0,
            y: Math.round(from.y - trunk.from.y) + 0,
          }))
      );
  return { at, bends };
};

describe("layoutGraph's combs within combs", () => {
  const row = SEPARATION_BOX.height;
  const across = SEPARATION_BOX.width / 2;
  const top = -ringAt(1);

  it("should hang an item beside the trunk when it would hang a comb of its own but leads to nothing, or leads on without one", () => {
    const at = positionsOf(
      [
        comb("p", 1),
        comb("e", 2),
        node("f", "network", 2),
        node("g", "network", 3),
      ],
      [lead("p", "e"), lead("p", "f"), lead("f", "g")]
    );

    expect([at.get("e"), at.get("f"), at.get("g")]).toStrictEqual([
      { x: -across, y: top - row },
      { x: across, y: top - row },
      { x: 0, y: -ringAt(3) },
    ]);
  });

  it("should hang two items with combs of their own either side of the trunk, each clear of it by its reach, when they share a row", () => {
    const at = positionsOf(
      [
        comb("p", 1),
        comb("g", 2),
        comb("h", 2),
        node("g1", "network", 3),
        node("h1", "network", 3),
      ],
      [lead("p", "g"), lead("p", "h"), lead("g", "g1"), lead("h", "h1")]
    );

    expect([at.get("g"), at.get("h")]).toStrictEqual([
      { x: -(across + COMB_GROUP_GAP), y: top - row },
      { x: 2 * across + COMB_GROUP_GAP, y: top - row },
    ]);
  });

  it("should draw a line on its own into an item hung on a comb when it comes from another item", () => {
    const { edges } = layoutGraph(
      [
        node("r", "network", 1),
        comb("p", 2),
        node("q", "network", 2),
        node("c", "network", 3),
      ],
      [lead("r", "p"), lead("r", "q"), lead("p", "c"), lead("q", "c")],
      tracks,
      categories
    );

    expect(
      edges
        .filter((edge) => edge.targetIds.includes("c"))
        .map(({ id, part }) => `${id} ${part}`)
    ).toStrictEqual(["p->trunk trunk", "p->c branch", "q->c line"]);
  });
});

describe("layoutGraph's wide combs", () => {
  const row = SEPARATION_BOX.height;
  const across = SEPARATION_BOX.width / 2;
  const top = -ringAt(1);
  const { edges } = layoutGraph(
    [
      { ...node("p", "network", 1), branches: "wide-comb" },
      node("a", "network", 2),
      node("b", "network", 2),
      node("c", "network", 2),
    ],
    [lead("p", "a"), lead("p", "b"), lead("p", "c")],
    tracks,
    categories
  );

  it("should lead a trunk and its buses only to the items hung on the comb when one of its items sits on an inner tier", () => {
    const layout = layoutGraph(
      [
        { ...node("p", "network", 2), branches: "wide-comb" },
        node("a", "network", 1),
        node("b", "network", 3),
        node("c", "network", 3),
      ],
      [lead("p", "a"), lead("p", "b"), lead("p", "c")],
      tracks,
      categories
    );

    expect(
      layout.edges
        .filter((edge) => edge.part === "trunk")
        .map(({ id, targetIds }) => [id, targetIds])
    ).toStrictEqual([
      ["p->trunk", ["b", "c"]],
      ["p->bus-0", ["b"]],
      ["p->bus-1", ["c"]],
    ]);
  });

  it("should run a bus across each side of a row and rise a branch from it to each item when a node hangs a wide comb", () => {
    const busAt = top - (3 * row) / 4;

    expect(
      edges.map(({ from, id, kind, part, targetIds, to }) => ({
        from: { x: Math.round(from.x) + 0, y: Math.round(from.y) },
        id,
        kind,
        part,
        targetIds,
        to: { x: Math.round(to.x) + 0, y: Math.round(to.y) },
      }))
    ).toStrictEqual([
      {
        from: { x: 0, y: top },
        id: "p->trunk",
        kind: "next",
        part: "trunk",
        targetIds: ["a", "b", "c"],
        to: { x: 0, y: busAt },
      },
      {
        from: { x: 0, y: busAt },
        id: "p->bus-0",
        kind: "next",
        part: "trunk",
        targetIds: ["a", "b"],
        to: { x: -3 * across, y: busAt },
      },
      {
        from: { x: 0, y: busAt },
        id: "p->bus-1",
        kind: "next",
        part: "trunk",
        targetIds: ["c"],
        to: { x: across, y: busAt },
      },
      {
        from: { x: -3 * across, y: busAt },
        id: "p->a",
        kind: "next",
        part: "branch",
        targetIds: ["a"],
        to: { x: -3 * across, y: top - (3 * row) / 2 },
      },
      {
        from: { x: -across, y: busAt },
        id: "p->b",
        kind: "next",
        part: "branch",
        targetIds: ["b"],
        to: { x: -across, y: top - (3 * row) / 2 },
      },
      {
        from: { x: across, y: busAt },
        id: "p->c",
        kind: "next",
        part: "branch",
        targetIds: ["c"],
        to: { x: across, y: top - (3 * row) / 2 },
      },
    ]);
  });
});

describe("layoutGraph's shared items", () => {
  const { edges, nodes } = layoutGraph(
    [
      node("r", "network", 1),
      comb("p", 2),
      comb("q", 2),
      node("c", "network", 3),
      node("d", "network", 3),
    ],
    [
      lead("r", "p"),
      lead("r", "q"),
      { from: "p", kind: "either", to: "c" },
      { from: "q", kind: "either", to: "c" },
      lead("q", "d"),
    ],
    tracks,
    categories
  );

  it("should give an item two combs lead to a box on each, the second keyed with the box it hangs from, when it is listed twice", () => {
    expect(
      nodes
        .filter(({ node: placed }) => placed.id === "c")
        .map(({ key, parentId }) => [key, parentId])
    ).toStrictEqual([
      ["c", Option.some("p")],
      ["c@q", Option.some("q")],
    ]);
  });

  it("should lead each trunk to the items on its own comb and branch from each comb to its own box when an item is listed twice", () => {
    expect(
      edges
        .filter((edge) => edge.targetIds.includes("c"))
        .map(({ id, part, targetIds }) => [id, part, targetIds])
    ).toStrictEqual([
      ["p->trunk", "trunk", ["c"]],
      ["q->trunk", "trunk", ["c", "d"]],
      ["p->c", "branch", ["c"]],
      ["q->c@q", "branch", ["c"]],
    ]);
  });

  it("should name the box each box is laid out from by its key, and none for a box laid out from no other, when an item is listed twice", () => {
    expect(nodes.map(({ key, parentKeys }) => [key, parentKeys])).toStrictEqual(
      [
        ["r", []],
        ["p", ["r"]],
        ["q", ["r"]],
        ["c", ["p"]],
        ["c@q", ["q"]],
        ["d", ["q"]],
      ]
    );
  });
});

/** Where each box of a track 人脈 item sits, by key, as `layoutGraph` lays out `nodes`. */
const networkPlaces = (
  nodes: readonly RoadmapNode[],
  edges: readonly RoadmapEdge[]
) =>
  layoutGraph(nodes, edges, tracks, categories)
    .nodes.filter(({ node: placed }) => placed.track === "network")
    .map(({ key, x, y }) => [key, Math.round(x), Math.round(y)]);

describe("layoutGraph's lines across tracks", () => {
  it("should draw a line on its own from an item that hangs a comb when the item it leads to lies in another track and no either edge joins them", () => {
    const { edges } = layoutGraph(
      [comb("p", 1), node("a", "network", 2), node("c", "expertise", 2)],
      [lead("p", "a"), lead("p", "c")],
      tracks,
      categories
    );

    expect(
      edges
        .filter((edge) => edge.targetIds.includes("c"))
        .map(({ id, part }) => `${id} ${part}`)
    ).toStrictEqual(["p->c line"]);
  });

  it("should keep no place on a comb for an item in another track it leads to when that item is not shared", () => {
    expect(
      networkPlaces(
        [
          comb("p", 1),
          node("a", "network", 2),
          node("b", "network", 2),
          node("c", "expertise", 2),
        ],
        [lead("p", "c"), lead("p", "a"), lead("p", "b")]
      )
    ).toStrictEqual(
      networkPlaces(
        [comb("p", 1), node("a", "network", 2), node("b", "network", 2)],
        [lead("p", "a"), lead("p", "b")]
      )
    );
  });

  it("should give an item shared with another track, and each item under it, a box in that track on the comb that lists it there, next to its boxes in its own track, when combs in both tracks list it", () => {
    expect(
      layoutGraph(
        [
          node("r", "network", 1),
          comb("p", 2),
          node("s", "expertise", 1),
          comb("q", 2, "expertise"),
          comb("c", 3),
          node("d", "network", 4),
        ],
        [
          lead("r", "p"),
          lead("s", "q"),
          { from: "p", kind: "either", to: "c" },
          { from: "q", kind: "either", to: "c" },
          lead("c", "d"),
        ],
        tracks,
        categories
      )
        .nodes.filter(({ node: placed }) => ["c", "d"].includes(placed.id))
        .map(({ key, parentId, track }) => [key, parentId, track])
    ).toStrictEqual([
      ["c", Option.some("p"), "network"],
      ["c@q", Option.some("q"), "expertise"],
      ["d", Option.some("c"), "network"],
      ["d@c@q", Option.some("c"), "expertise"],
    ]);
  });

  it("should keep an item in its own track's span when a parent in another track that hangs no comb lists it as shared", () => {
    expect(
      networkPlaces(
        [
          node("r", "network", 1),
          node("c", "network", 2),
          node("s", "expertise", 1),
        ],
        [
          { from: "r", kind: "either", to: "c" },
          { from: "s", kind: "either", to: "c" },
        ]
      )
    ).toStrictEqual(
      networkPlaces(
        [
          node("r", "network", 1),
          node("c", "network", 2),
          node("s", "expertise", 1),
        ],
        [{ from: "r", kind: "either", to: "c" }]
      )
    );
  });
});

const box = (key: string, id: string): PlacedNode => ({
  key,
  node: node(id, "network", 2),
  parentId: Option.none(),
  parentKeys: [],
  track: "network",
  x: 0,
  y: 0,
});

describe(sharedIdsOf, () => {
  it("should list only the items that have more than one box when some items are listed twice", () => {
    expect([
      ...sharedIdsOf([box("a", "a"), box("b", "b"), box("b@x", "b")]),
    ]).toStrictEqual(["b"]);
  });
});

const leaves = (owner: string, count: number) =>
  Array.from({ length: count }, (_, index) => `${owner}${index}`);

describe("layoutGraph's comb blocks", () => {
  it("should move two combs that stand up side by side apart sideways, each with its items, when their blocks overlap", () => {
    const { edges, nodes } = crowded("network");
    const { at, bends } = layoutOf(nodes, edges, tracks);
    const row = { x: 0, y: -SEPARATION_BOX.height };

    expect({
      apart: Math.round((at.get("q")?.x ?? 0) - (at.get("p")?.x ?? 0)),
      p: bends("p"),
      q: bends("q"),
    }).toStrictEqual({
      apart: 2 * SEPARATION_BOX.width,
      p: [row, row],
      q: [row, row],
    });
  });

  it("should keep two combs in their left-to-right order when they part sideways below the hub", () => {
    const { edges, nodes } = crowded("expertise");
    const { at } = layoutOf(nodes, edges, tracks);

    expect(Math.sign((at.get("p")?.x ?? 0) - (at.get("q")?.x ?? 0))).toBe(1);
  });

  it("should move a comb and everything on it straight out from the hub until every box lies inside its sector when its angle is too narrow for it where it hangs", () => {
    const layout = layoutGraph(
      [
        { ...node("r", "network", 1), branches: "wide-comb" },
        ...leaves("r", 8).map((leaf) => node(leaf, "network", 2)),
        node("e", "expertise", 1),
        ...leaves("e", 12).map((leaf) => node(leaf, "expertise", 2)),
      ],
      [
        ...leaves("r", 8).map((leaf) => lead("r", leaf)),
        ...leaves("e", 12).map((leaf) => lead("e", leaf)),
      ],
      tracks,
      categories
    );
    const network = layout.nodes.filter(
      ({ node: laid }) => laid.track === "network"
    );
    const root = network.find(({ key }) => key === "r");

    expect({
      outside: network
        .filter(
          (item) =>
            !layout.sectors.some(
              (sector) =>
                sector.category === "society" &&
                cornersOf(item, NODE_SIZE).every((corner) =>
                  holds(sector, corner)
                )
            )
        )
        .map(({ key }) => key),
      pushedOut: Math.round(root?.y ?? Number.NaN) < -ringAt(1),
      straightUp: Math.round(root?.x ?? Number.NaN) + 0,
    }).toStrictEqual({ outside: [], pushedOut: true, straightUp: 0 });
  });

  it("should move an item that hangs no comb out from the hub until its box lies inside its sector, and the item after it a ring's step further, when its angle is too narrow for it on its ring", () => {
    const layout = layoutGraph(
      [
        node("a", "network", 1),
        node("b", "network", 2),
        node("e", "expertise", 1),
        ...leaves("e", 20).map((leaf) => node(leaf, "expertise", 2)),
      ],
      [lead("a", "b"), ...leaves("e", 20).map((leaf) => lead("e", leaf))],
      tracks,
      categories
    );
    const distanceOf = (id: string) =>
      Math.round(
        Math.hypot(
          ...layout.nodes
            .filter(({ node: laid }) => laid.id === id)
            .flatMap(({ x, y }) => [x, y])
        )
      );

    expect({
      outside: layout.nodes
        .filter(({ node: laid }) => laid.track === "network")
        .filter(
          (item) =>
            !layout.sectors.some(
              (sector) =>
                sector.category === "society" &&
                cornersOf(item, NODE_SIZE).every((corner) =>
                  holds(sector, corner)
                )
            )
        )
        .map(({ key }) => key),
      pushedOut: distanceOf("a") > ringAt(1),
      step: distanceOf("b") - distanceOf("a"),
    }).toStrictEqual({
      outside: [],
      pushedOut: true,
      step: ringAt(2) - ringAt(1),
    });
  });

  it("should keep a comb where it hangs when its track takes the whole ring", () => {
    const nodes = [
      comb("r", 1),
      ...leaves("r", 4).map((leaf) => node(leaf, "network", 2)),
    ];
    const { at } = layoutOf(
      nodes,
      leaves("r", 4).map((leaf) => lead("r", leaf)),
      [
        { category: "start", id: "start", label: "はじめに" },
        { category: "society", id: "network", label: "人脈" },
      ]
    );

    expect({
      x: Math.round(at.get("r")?.x ?? Number.NaN) + 0,
      y: Math.round(at.get("r")?.y ?? Number.NaN),
    }).toStrictEqual({ x: 0, y: -ringAt(1) });
  });
});

/**
 * The lines round a sector's shape: its two straight edges, the lines that
 * join one track's outer edge to the next one's, and its outer arcs as
 * chords one degree apart at most.
 */
const edgesOfSector = (sector: CategorySector) => {
  const [first] = sector.steps;
  const last = sector.steps.at(-1) ?? first;
  return [
    {
      from: pointAt(sector.inner, sector.from),
      to: pointAt(first.outer, sector.from),
    },
    {
      from: pointAt(sector.inner, sector.to),
      to: pointAt(last.outer, sector.to),
    },
    ...sector.steps.slice(1).map((step, index) => ({
      from: pointAt(sector.steps[index]?.outer ?? step.outer, step.from),
      to: pointAt(step.outer, step.from),
    })),
    ...sector.steps.flatMap((step) => {
      const chords = Math.ceil(((step.to - step.from) * 180) / Math.PI);
      return Array.from({ length: chords }, (_, index) => ({
        from: pointAt(
          step.outer,
          step.from + ((step.to - step.from) * index) / chords
        ),
        to: pointAt(
          step.outer,
          step.from + ((step.to - step.from) * (index + 1)) / chords
        ),
      }));
    }),
  ];
};

describe("layoutGraph's category names", () => {
  it("should set each category's name, with the clearance round it, wholly inside its own sector or wholly outside every sector, and clear of every box, every line, the hub's ring and the other names when the real roadmap is laid out", () => {
    const layout = REAL_LAYOUT;

    expect(
      layout.sectors.flatMap((sector) => {
        const size = clearBoxOf(sector.label, layout.categoryLabelSize);
        const at = sector.labelAt;
        const nearestToHub = Math.hypot(
          Math.max(Math.abs(at.x) - size.width / 2, 0),
          Math.max(Math.abs(at.y) - size.height / 2, 0)
        );
        const corners = cornersOf(at, size);
        const isInside = corners.every((corner) => holds(sector, corner));
        const isOutside =
          corners.every((corner) =>
            layout.sectors.every((other) => !holds(other, corner))
          ) &&
          layout.sectors
            .flatMap(edgesOfSector)
            .every(({ from, to }) => !crossesSizedBox(from, to, at, size));
        return [
          ...[isInside || isOutside].flatMap((isWhole) => {
            if (isWhole) {
              return [];
            }
            return [`${sector.category} across a sector's edge`];
          }),
          ...layout.nodes.flatMap((placed) => {
            if (!boxesMeet(at, size, placed, NODE_SIZE)) {
              return [];
            }
            return [`${sector.category} on ${placed.key}`];
          }),
          ...layout.edges.flatMap((edge) => {
            if (!crossesSizedBox(edge.from, edge.to, at, size)) {
              return [];
            }
            return [`${sector.category} on ${edge.id}`];
          }),
          ...[nearestToHub].flatMap((distance) => {
            if (distance >= SECTOR_RADII.inner) {
              return [];
            }
            return [`${sector.category} on the hub's ring`];
          }),
          ...layout.sectors.flatMap((other) => {
            const meets =
              other !== sector &&
              boxesMeet(
                at,
                size,
                other.labelAt,
                clearBoxOf(other.label, layout.categoryLabelSize)
              );
            if (!meets) {
              return [];
            }
            return [`${sector.category} on ${other.category}`];
          }),
        ];
      })
    ).toStrictEqual([]);
  });

  it("should draw the names at no less than 8 CSS pixels, rounded, in the whole map's view on a phone's screen 390 pixels wide when the real roadmap is laid out", () => {
    const { bounds, categoryLabelSize } = REAL_LAYOUT;
    const unitsPerPixel = graphUnitsPerPixel(FIT_VIEW, bounds, {
      height: 844,
      width: 390,
    });

    expect(
      Math.round(categoryLabelSize / unitsPerPixel)
    ).toBeGreaterThanOrEqual(8);
  });

  it("should set a category's name beside a sector centred on the right, clear of it by the name's own width, when one category takes the whole ring", () => {
    const { sectors } = layoutGraph(
      [node("a", "network", 1)],
      [],
      [
        { category: "start", id: "start", label: "はじめに" },
        { category: "society", id: "network", label: "人脈・社会的資産" },
        { category: "society", id: "career", label: "キャリア・社会理解" },
      ],
      categories
    );
    const outer = ringAt(1) + SECTOR_RADII.beyondOutermost;
    const halfWidth =
      (4 * CATEGORY_LABEL.largest * (1 + CATEGORY_LABEL.letterSpacing)) / 2;

    expect(
      sectors.map(({ labelAt }) => ({
        x: Math.round(labelAt.x),
        y: Math.round(labelAt.y) + 0,
      }))
    ).toStrictEqual([
      {
        x: Math.round(
          outer + CATEGORY_LABEL.offset + halfWidth + CATEGORY_LABEL.clearance
        ),
        y: 0,
      },
    ]);
  });
});

describe("layoutGraph's comb order", () => {
  it("should part two overlapping combs side by side in their order around the hub when the one further round sits on an inner ring", () => {
    const nodes = [
      node("r", "network", 1),
      node("s", "network", 2),
      node("x", "network", 2),
      comb("b", 2),
      node("t", "network", 2),
      comb("a", 3),
      ...[...leaves("s", 5), ...leaves("t", 5), ...leaves("a", 2)].map((leaf) =>
        node(leaf, "network", 4)
      ),
      ...leaves("b", 6).map((leaf) => node(leaf, "network", 3)),
    ];
    const edges = [
      lead("r", "s"),
      lead("r", "x"),
      lead("r", "b"),
      lead("r", "t"),
      lead("x", "a"),
      ...leaves("s", 5).map((leaf) => lead("s", leaf)),
      ...leaves("t", 5).map((leaf) => lead("t", leaf)),
      ...leaves("a", 2).map((leaf) => lead("a", leaf)),
      ...leaves("b", 6).map((leaf) => lead("b", leaf)),
    ];
    const at = new Map(
      layoutGraph(nodes, edges, tracks, categories).nodes.map(
        ({ node: placed, x }) => [placed.id, x]
      )
    );

    // a's right column stands clear to the left of b's left column.
    expect(
      Math.round((at.get("b0") ?? 0) - (at.get("a1") ?? 0))
    ).toBeGreaterThanOrEqual(SEPARATION_BOX.width);
  });
});

describe("layoutGraph's packing", () => {
  const careerFirst: readonly Track[] = [
    { category: "start", id: "start", label: "はじめに" },
    { category: "society", id: "career", label: "キャリア・社会理解" },
    { category: "society", id: "network", label: "人脈・社会的資産" },
    { category: "ability", id: "expertise", label: "技術・専門性" },
  ];

  it("should let a comb's block reach past its own track's angle into the rest of its category's sector when the real roadmap is laid out", () => {
    const { nodes, sectors } = REAL_LAYOUT;
    const career = nodes.filter(({ track }) => track === "career");
    const spans = sectors.flatMap((sector) =>
      sector.steps.filter((step) => career.some((at) => isWithin(step, at)))
    );

    expect(spans.length).toBeGreaterThan(1);
  });

  it("should keep an item off another comb's trunk when the trunk runs on past the boxes beside it", () => {
    // The comb "deep" hangs its leaves far to one side of the trunk of "p".
    // The other side holds "foot" at the trunk's start and "last" at its end,
    // so no box beside the trunk keeps an item off it in between.
    const deepLeaves = leaves("deep", 20);
    const wideLeaves = leaves("wide", 2);
    const layout = layoutGraph(
      [
        comb("p", 1),
        node("foot", "network", 2),
        comb("deep", 2),
        comb("last", 2),
        ...deepLeaves.map((id) => node(id, "network", 3)),
        comb("wide", 3),
        node("lastLeaf", "network", 3),
        ...wideLeaves.map((id) => node(id, "network", 4)),
        ...leaves("beside", 2).map((id) => node(id, "career", 2)),
        ...leaves("across", 14).map((id) => node(id, "expertise", 1)),
      ],
      [
        ...["foot", "deep", "last"].map((id) => lead("p", id)),
        ...[...deepLeaves, "wide"].map((id) => lead("deep", id)),
        ...wideLeaves.map((id) => lead("wide", id)),
        lead("last", "lastLeaf"),
      ],
      careerFirst,
      categories
    );

    expect(crossings(layout)).toStrictEqual([]);
  });

  it("should keep an item off another comb's bus when the bus of an arch runs past the boxes hung on it", () => {
    const layout = layoutGraph(
      [
        node("c0", "career", 1),
        ...leaves("c0k", 2).map((id) => node(id, "career", 3)),
        ...leaves("c0k0g", 2).map((id) => node(id, "career", 4)),
        { ...node("c1", "career", 2), branches: "arch" },
        node("c1k0", "career", 3),
        { ...node("c1k1", "career", 3), branches: "wide-comb" },
        ...leaves("c1k1g", 3).map((id) => node(id, "career", 4)),
        comb("c1k2", 3, "career"),
        node("c1k2g0", "career", 4),
        comb("c2", 2, "career"),
        comb("c2k0", 3, "career"),
        ...leaves("c2k0g", 2).map((id) => node(id, "career", 4)),
        ...leaves("across", 2).map((id) => node(id, "expertise", 1)),
      ],
      [
        ...leaves("c0k", 2).map((id) => lead("c0", id)),
        ...leaves("c0k0g", 2).map((id) => lead("c0k0", id)),
        ...leaves("c1k", 3).map((id) => lead("c1", id)),
        ...leaves("c1k1g", 3).map((id) => lead("c1k1", id)),
        lead("c1k2", "c1k2g0"),
        lead("c2", "c2k0"),
        ...leaves("c2k0g", 2).map((id) => lead("c2k0", id)),
      ],
      careerFirst,
      categories
    );

    expect(crossings(layout)).toStrictEqual([]);
  });
});

describe("layoutGraph's item ids", () => {
  it("should lay out an item whose id is also the name of a property every object has when it hangs on a comb", () => {
    const { nodes } = layoutGraph(
      [comb("constructor", 1), node("toString", "network", 2)],
      [lead("constructor", "toString")],
      tracks,
      categories
    );

    expect(nodes.map(({ key }) => key)).toStrictEqual([
      "constructor",
      "toString",
    ]);
  });
});
