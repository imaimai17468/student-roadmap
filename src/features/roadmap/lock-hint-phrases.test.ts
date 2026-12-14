import { describe, expect, it } from "vite-plus/test";
import type { Tier } from "./graph.ts";
import { blockerPhrases } from "./lock-hint-phrases.ts";

describe(blockerPhrases, () => {
  const nodes = new Map([
    ["start", { tier: 0, title: "はじめに" }],
    ["a", { tier: 2, title: "小さく作る" }],
    ["b", { tier: 3, title: "話しかける" }],
    ["head", { tier: 1, title: "技術・専門性" }],
  ] satisfies [string, { tier: Tier; title: string }][]);

  it("should name nothing when the item is open", () => {
    expect(blockerPhrases({ kind: "open" }, nodes)).toStrictEqual([]);
  });

  it("should name each blocker in brackets and skip an unknown id when the item is locked", () => {
    expect(
      blockerPhrases(
        { blockers: ["start", "a", "gone", "b"], kind: "locked" },
        nodes
      )
    ).toStrictEqual(["「はじめに」", "「小さく作る」", "「話しかける」"]);
  });

  it("should name a track's head as that track's 「はじめに」 when the head blocks the item", () => {
    expect(
      blockerPhrases({ blockers: ["head"], kind: "locked" }, nodes)
    ).toStrictEqual(["「技術・専門性」の「はじめに」"]);
  });
});
