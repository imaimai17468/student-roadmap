import { describe, expect, it } from "vite-plus/test";
import type { BreadcrumbBox } from "./breadcrumb.ts";
import type { RelatedLink } from "./related-items.ts";
import { relatedItemsOf } from "./related-items.ts";

const boxOf = (
  key: string,
  title: string,
  parentKeys: readonly string[]
): BreadcrumbBox => ({
  key,
  node: { title },
  parentKeys,
  track: "expertise",
});

const BOXES = [
  boxOf("intro", "志向の見方", []),
  boxOf("means", "手段駆動", ["intro"]),
  boxOf("web", "フロントエンド", ["means"]),
  boxOf("a11y", "Webアクセシビリティ", ["web"]),
  boxOf("a11y@means", "Webアクセシビリティ", ["means"]),
];

const SOURCES = {
  boxesById: new Map([
    ...BOXES.map((box): [string, BreadcrumbBox[]] => [box.key, [box]]),
    ["a11y", BOXES.slice(3)],
    ["adrift", [boxOf("adrift", "地図にない", [])]],
    ["boxless", []],
  ]),
  places: {
    boxes: new Map(BOXES.map((box) => [box.key, box])),
    categories: [{ id: "ability", label: "能力形成" }],
    tracks: [{ category: "ability", id: "expertise", label: "技術を学ぶ" }],
  },
} as const;

const linkTo = (toId: string, fromId = "start"): RelatedLink => ({
  fromId,
  reason: `${toId}の理由`,
  toId,
});

const relatedTo = (...links: readonly RelatedLink[]) =>
  relatedItemsOf("start", links, SOURCES);

describe(relatedItemsOf, () => {
  it("should offer the linked item at its first box, with its title, its reason, and its track and the item it hangs under when the item has links", () => {
    expect(relatedTo(linkTo("a11y"))).toStrictEqual([
      {
        id: "a11y",
        key: "a11y",
        place: ["技術を学ぶ", "フロントエンド"],
        reason: "a11yの理由",
        title: "Webアクセシビリティ",
      },
    ]);
  });

  it.each([
    ["the item hangs under the track's first box", "means", ["技術を学ぶ"]],
    ["the item opens its track", "intro", []],
    ["the map does not hold the box", "adrift", []],
  ])("should name each part of the place once when %s", (_case, id, place) => {
    expect(relatedTo(linkTo(id)).map((item) => item.place)).toStrictEqual([
      place,
    ]);
  });

  it("should keep the links' order and leave out another item's links and items without a box when several are given", () => {
    expect(
      relatedTo(
        linkTo("web"),
        linkTo("intro", "means"),
        linkTo("missing"),
        linkTo("boxless"),
        linkTo("means")
      ).map(({ id }) => id)
    ).toStrictEqual(["web", "means"]);
  });
});
