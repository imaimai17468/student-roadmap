import { describe, expect, it } from "vite-plus/test";
import { boxPlaceOf, formatPlaceLabel } from "./detail-meta.ts";
import type { Category, RoadmapNode, Track } from "./graph.ts";

const sharedItem: RoadmapNode = {
  category: "ability",
  id: "shared",
  mode: { kind: "progress" },
  summary: "",
  tier: 3,
  timing: "",
  title: "学生コミュニティに参加する",
  track: "expertise",
};
const placeTracks: readonly Track[] = [
  { category: "ability", id: "expertise", label: "技術を学ぶ" },
  { category: "society", id: "network", label: "人脈・社会的資産" },
];
const placeCategories: readonly Category[] = [
  { id: "ability", label: "能力形成" },
  { id: "society", label: "社会接続" },
];

describe(boxPlaceOf, () => {
  it("should name and colour a box by the category of the track it sits in when the item is shared from another category", () => {
    expect(
      boxPlaceOf("network", sharedItem, placeTracks, placeCategories)
    ).toStrictEqual({
      category: "society",
      categoryLabel: "社会接続",
      trackLabel: "人脈・社会的資産",
    });
  });

  it("should fall back to the item's own category, with no track name, when the tracks do not list the box's track", () => {
    expect(
      boxPlaceOf("life", sharedItem, placeTracks, placeCategories)
    ).toStrictEqual({
      category: "ability",
      categoryLabel: "能力形成",
      trackLabel: "",
    });
  });

  it("should leave the category unnamed when the categories do not list it", () => {
    expect(boxPlaceOf("network", sharedItem, placeTracks, [])).toStrictEqual({
      category: "society",
      categoryLabel: "",
      trackLabel: "人脈・社会的資産",
    });
  });
});

describe(formatPlaceLabel, () => {
  it("should name the label once when the category and the track read the same", () => {
    expect(formatPlaceLabel("スタート", "スタート", "はじめに")).toBe(
      "スタート"
    );
  });

  it("should name the category and then the track when they differ", () => {
    expect(
      formatPlaceLabel("能力形成", "技術・専門性", "資格や検定に挑戦する")
    ).toBe("能力形成 / 技術・専門性");
  });

  it("should leave out the track when the item is titled after it", () => {
    expect(formatPlaceLabel("能力形成", "技術・専門性", "技術・専門性")).toBe(
      "能力形成"
    );
  });
});
