import { describe, expect, it } from "vite-plus/test";
import { formatPlaceLabel } from "./detail-meta.ts";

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
