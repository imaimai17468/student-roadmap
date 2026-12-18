import { describe, expect, it } from "vite-plus/test";
import type { TrackId } from "./graph.ts";
import { blockerPhrases } from "./lock-hint-phrases.ts";

describe(blockerPhrases, () => {
  const nodes = new Map([
    ["start", { title: "はじめに", track: "start" }],
    ["a", { title: "小さく作る", track: "expertise" }],
    ["b", { title: "話しかける", track: "collaboration" }],
    ["head", { title: "対人・協働能力", track: "collaboration" }],
    ["named", { title: "志向の見方", track: "expertise" }],
  ] satisfies [string, { title: string; track: TrackId }][]);
  const trackLabels = new Map<TrackId, string>([
    ["start", "スタート"],
    ["expertise", "技術・専門性"],
    ["collaboration", "対人・協働能力"],
  ]);

  it("should name nothing when the item is open", () => {
    expect(
      blockerPhrases({ kind: "open" }, nodes, trackLabels, [])
    ).toStrictEqual([]);
  });

  it("should name each blocker in brackets and skip an unknown id when the item is locked", () => {
    expect(
      blockerPhrases(
        {
          blockers: ["start", "a", "gone", "b"],
          kind: "locked",
          needs: "every",
        },
        nodes,
        trackLabels,
        []
      )
    ).toStrictEqual(["「はじめに」", "と「小さく作る」", "と「話しかける」"]);
  });

  it("should join the blockers with 「か」 when any one of them opens the item", () => {
    expect(
      blockerPhrases(
        { blockers: ["a", "b"], kind: "locked", needs: "one" },
        nodes,
        trackLabels,
        []
      )
    ).toStrictEqual(["「小さく作る」", "か「話しかける」"]);
  });

  it("should name an item titled after its track as that track's 「はじめに」 when it blocks the item", () => {
    expect(
      blockerPhrases(
        { blockers: ["head"], kind: "locked", needs: "every" },
        nodes,
        trackLabels,
        []
      )
    ).toStrictEqual(["「対人・協働能力」の「はじめに」"]);
  });

  it("should name a track's opening lesson by its own title when that title is not the track's name", () => {
    expect(
      blockerPhrases(
        { blockers: ["named"], kind: "locked", needs: "every" },
        nodes,
        trackLabels,
        []
      )
    ).toStrictEqual(["「志向の見方」"]);
  });

  it("should name nothing when every blocker is an id the nodes do not hold", () => {
    expect(
      blockerPhrases(
        { blockers: ["gone"], kind: "locked", needs: "one" },
        nodes,
        trackLabels,
        []
      )
    ).toStrictEqual([]);
  });

  it("should name the item before a blocker as well when another item shares the blocker's title", () => {
    expect(
      blockerPhrases(
        { blockers: ["lang", "other-lang"], kind: "locked", needs: "one" },
        new Map([
          ["field", { title: "バックエンド", track: "expertise" }],
          ["lang", { title: "言語", track: "expertise" }],
          ["other-lang", { title: "言語", track: "expertise" }],
        ] satisfies [string, { title: string; track: TrackId }][]),
        trackLabels,
        [{ from: "field", kind: "next", to: "lang" }]
      )
    ).toStrictEqual(["「バックエンド」の「言語」", "か「言語」"]);
  });
});
