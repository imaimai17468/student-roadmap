import { describe, expect, it } from "vite-plus/test";
import { EDGES, NODES } from "./roadmap.content.ts";
import { START_CHOICES } from "./start-guide.content.ts";

const TITLES = new Map(NODES.map((node) => [node.id, node.title]));

describe("the choices of where to start", () => {
  it("should lead to items the map holds when any of them is chosen", () => {
    const missing = START_CHOICES.flatMap((choice) => choice.starts)
      .map((start) => start.id)
      .filter((id) => !TITLES.has(id));

    expect(missing).toStrictEqual([]);
  });

  it("should be told apart by id when they are listed", () => {
    expect(new Set(START_CHOICES.map((choice) => choice.id)).size).toBe(
      START_CHOICES.length
    );
  });

  it("should lead to every field below 「手段駆動」 when a technology is what interests the reader", () => {
    const starts =
      START_CHOICES.find((choice) => choice.id === "technology")?.starts ?? [];
    const fields = starts
      .filter((start) => start.kind === "below")
      .flatMap((start) => EDGES.filter((edge) => edge.from === start.id))
      .map((edge) => TITLES.get(edge.to));

    expect(fields).toStrictEqual([
      "フロントエンド",
      "UI/UX",
      "バックエンド",
      "インフラ・クラウド",
      "AI・機械学習",
      "モバイル・デスクトップ",
      "ゲーム・グラフィックス",
      "組み込み・ハードウェア",
      "コンピュータサイエンス",
      "セキュリティ",
      "データエンジニアリング",
    ]);
  });
});
