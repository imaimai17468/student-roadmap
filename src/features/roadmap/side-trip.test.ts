import { Array } from "effect";
import { array, assert, double, property } from "fast-check";
import { describe, expect, it } from "vite-plus/test";
import type { BreadcrumbBox } from "./breadcrumb.ts";
import { layoutGraph } from "./graph.ts";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";
import { SIDE_TRIP_IDS } from "./side-trip.content.ts";
import type { SideTripStory } from "./side-trip.ts";
import { drawSideTrip, sideTripStoriesOf } from "./side-trip.ts";

const BOXES = layoutGraph(NODES, EDGES, TRACKS, CATEGORIES).nodes;

const STORIES = sideTripStoriesOf(
  SIDE_TRIP_IDS,
  Map.groupBy(BOXES, (box) => box.node.id),
  {
    boxes: new Map(BOXES.map((box) => [box.key, box])),
    categories: CATEGORIES,
    tracks: TRACKS,
  }
);

const PATH_BY_ID = new Map(STORIES.map(({ id, path }) => [id, path]));

const story = (id: string, ...path: string[]): SideTripStory => ({ id, path });

interface Drawn {
  readonly ids: readonly string[];
  readonly shown: readonly string[];
}

const NOTHING_DRAWN: Drawn = { ids: [], shown: [] };

/** The lessons drawn one after another, one for each of `randoms`. */
const drawAll = (randoms: readonly number[]): readonly string[] =>
  Array.reduce(randoms, NOTHING_DRAWN, ({ ids, shown }, random) => {
    const draw = drawSideTrip(STORIES, shown, random);
    return { ids: [...ids, draw.id], shown: draw.shown };
  }).ids;

const countRepeats = (ids: readonly string[]): number =>
  Array.zip(ids, ids.slice(1)).filter(
    ([before, after]) =>
      PATH_BY_ID.get(before)?.[0] === PATH_BY_ID.get(after)?.[0]
  ).length;

const TWO_ROUNDS = array(
  double({ max: 1, maxExcluded: true, min: 0, noNaN: true }),
  { maxLength: 32, minLength: 32 }
);

/** Every lesson of `stories` that some random number draws after `shown`. */
const drawable = (
  stories: Array.NonEmptyReadonlyArray<SideTripStory>,
  ...shown: string[]
) => [
  ...new Set(
    Array.makeBy(100, (step) => drawSideTrip(stories, shown, step / 100).id)
  ),
];

const place = (
  key: string,
  title: string,
  ...parentKeys: string[]
): BreadcrumbBox => ({
  key,
  node: { title },
  parentKeys,
  track: "life",
});

describe(sideTripStoriesOf, () => {
  it("should place each lesson by the steps down to its first box, and nowhere when the map holds no box for it", () => {
    const boxes = [
      place("root", "人生"),
      place("rest", "休む", "root"),
      place("play", "遊ぶ", "root"),
      place("walk", "散歩", "rest"),
      place("walk@play", "散歩", "play"),
    ];

    expect(
      sideTripStoriesOf(
        ["walk", "missing"],
        new Map([["walk", boxes.slice(3)]]),
        {
          boxes: new Map(boxes.map((box) => [box.key, box])),
          categories: [{ id: "self", label: "自己形成" }],
          tracks: [{ category: "self", id: "life", label: "人生経験" }],
        }
      )
    ).toStrictEqual([
      story("walk", "自己形成", "人生経験", "休む"),
      story("missing"),
    ]);
  });
});

describe(drawSideTrip, () => {
  it("should draw every lesson once before any comes again, and never the same one twice in a row, when it draws two rounds", () => {
    assert(
      property(TWO_ROUNDS, (randoms) => {
        const ids = drawAll(randoms);

        expect([
          new Set(ids.slice(0, 16)).size,
          new Set(ids.slice(16)).size,
          ids[15] === ids[16],
        ]).toStrictEqual([16, 16, false]);
      })
    );
  });

  // Ten of the sixteen lessons are in one category. The other six part them
  // into at most seven runs, or six where one of the six comes first, so the
  // category follows itself at least three times, or four.
  it("should follow a category with itself no more often than the lessons make it when it draws a round", () => {
    assert(
      property(TWO_ROUNDS, (randoms) => {
        const ids = drawAll(randoms).slice(0, 16);
        const opensInLargest = PATH_BY_ID.get(ids[0] ?? "")?.[0] === "能力形成";

        expect(countRepeats(ids)).toBe(4 - Number(opensInLargest));
      })
    );
  });

  it("should draw any of the lessons when none was shown yet", () => {
    expect(drawable(STORIES)).toStrictEqual([...SIDE_TRIP_IDS]);
  });

  it("should draw from the furthest part when every lesson left is in the last one's category", () => {
    expect(
      drawable(
        [
          story("last", "技術", "手段", "Web"),
          story("same-field", "技術", "手段", "Web"),
          story("same-way", "技術", "手段", "ゲーム"),
          story("other-way", "技術", "探索"),
        ],
        "last"
      )
    ).toStrictEqual(["other-way"]);
  });

  it("should count only the steps shared from the widest down when two parts have a step of the same name", () => {
    expect(
      drawable(
        [
          story("last", "技術", "基礎", "設計"),
          story("near", "技術", "基礎"),
          story("far", "技術", "応用", "設計"),
        ],
        "last"
      )
    ).toStrictEqual(["far"]);
  });

  it("should draw from every other category when none holds more than half of what is left", () => {
    expect(
      drawable(
        [
          story("last", "人生"),
          story("tech-1", "技術"),
          story("tech-2", "技術"),
          story("society", "社会"),
          story("life", "人生"),
        ],
        "last"
      )
    ).toStrictEqual(["tech-1", "tech-2", "society"]);
  });

  it("should draw from the category that holds more than half of what is left when the last one was in another", () => {
    expect(
      drawable(
        [
          story("last", "人生"),
          story("tech-1", "技術"),
          story("tech-2", "技術"),
          story("society", "社会"),
        ],
        "last"
      )
    ).toStrictEqual(["tech-1", "tech-2"]);
  });

  it("should draw another lesson when all were shown and they belong to one part", () => {
    expect(
      drawable(
        [story("first", "技術"), story("second", "技術")],
        "first",
        "second"
      )
    ).toStrictEqual(["first"]);
  });

  it("should start the shown lessons over with the one drawn when all were shown", () => {
    expect(
      drawSideTrip([story("first"), story("second")], ["first", "second"], 0)
    ).toStrictEqual({ id: "first", shown: ["first"] });
  });
});
