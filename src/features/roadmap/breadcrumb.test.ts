import { describe, expect, it } from "vite-plus/test";
import type { BreadcrumbBox, BreadcrumbPlaces } from "./breadcrumb.ts";
import { breadcrumbOf } from "./breadcrumb.ts";
import type { TrackId } from "./graph.ts";

const box = (
  key: string,
  track: TrackId,
  ...parentKeys: string[]
): BreadcrumbBox => ({
  key,
  node: { title: `${key} の題` },
  parentKeys,
  track,
});

/*
 * Three categories: `start` holds the track `start`, named as the category
 * is, `ability` holds `expertise`, and `society` holds `career`.
 * `expertise` runs from `tech` to `means`, which holds `frontend`, and
 * `frontend` holds `testing`, which `testing@career` repeats under `career`.
 */
const BOXES = [
  box("start", "start"),
  box("tech", "expertise"),
  box("means", "expertise", "tech"),
  box("frontend", "expertise", "means"),
  box("testing", "expertise", "frontend"),
  box("career", "career"),
  box("testing@career", "career", "career"),
];

const PLACES: BreadcrumbPlaces = {
  boxes: new Map(BOXES.map((each) => [each.key, each])),
  categories: [
    { id: "start", label: "スタート" },
    { id: "ability", label: "能力形成" },
    { id: "society", label: "社会接続" },
  ],
  tracks: [
    { category: "start", id: "start", label: "スタート" },
    { category: "ability", id: "expertise", label: "技術を学ぶ" },
    { category: "society", id: "career", label: "キャリア" },
  ],
};

const labels = (key: string, places: BreadcrumbPlaces = PLACES) => {
  const breadcrumb = breadcrumbOf(key, places);
  if (breadcrumb.kind === "none") {
    return [];
  }
  return [
    ...breadcrumb.above.map(({ label }) => label),
    breadcrumb.current.label,
  ];
};

describe(breadcrumbOf, () => {
  it("should name the category, the track for its first box, and each box below down to the open one when a box deep in a track is open", () => {
    expect(labels("testing")).toStrictEqual([
      "能力形成",
      "技術を学ぶ",
      "means の題",
      "frontend の題",
      "testing の題",
    ]);
  });

  it("should give each box above the open one its key and the category none when a box is open", () => {
    const breadcrumb = breadcrumbOf("frontend", PLACES);

    expect(breadcrumb).toStrictEqual({
      above: [
        { kind: "category", label: "能力形成" },
        { key: "tech", kind: "box", label: "技術を学ぶ" },
        { key: "means", kind: "box", label: "means の題" },
      ],
      current: { key: "frontend", kind: "box", label: "frontend の題" },
      kind: "shown",
    });
  });

  it("should follow the place the reader opened when the item sits under more than one parent", () => {
    expect(labels("testing@career")).toStrictEqual([
      "社会接続",
      "キャリア",
      "testing@career の題",
    ]);
  });

  it("should end on the track's name when the track's first box is open", () => {
    expect(labels("career")).toStrictEqual(["社会接続", "キャリア"]);
  });

  it("should leave out the category when it is named as its track is", () => {
    expect(labels("start")).toStrictEqual(["スタート"]);
  });

  it("should show nothing when no box is open", () => {
    expect(breadcrumbOf("", PLACES)).toStrictEqual({ kind: "none" });
  });

  it("should leave out the category and name the first box by its title when no track lists the box's track", () => {
    expect(
      labels("stray", {
        ...PLACES,
        boxes: new Map([["stray", box("stray", "life")]]),
      })
    ).toStrictEqual(["stray の題"]);
  });

  it("should leave out the category when the categories do not list the track's category", () => {
    expect(labels("career", { ...PLACES, categories: [] })).toStrictEqual([
      "キャリア",
    ]);
  });
});
