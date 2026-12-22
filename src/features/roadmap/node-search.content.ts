import type { Array } from "effect";
import type { NodeMode } from "./graph.ts";

/**
 * Words a student may search for that the items they lead to do not say in
 * their titles, each with the ids of those items, nearest first.
 */
export const SEARCH_ALIASES: ReadonlyMap<
  string,
  Array.NonEmptyReadonlyArray<string>
> = new Map<string, Array.NonEmptyReadonlyArray<string>>([
  ["就活", ["cr-choice", "career-intro"]],
  ["生成AI", ["tech-ai"]],
  ["ゲーム制作", ["tm-game"]],
  ["アクセシビリティ", ["tm-fe-a11y", "tm-uiux"]],
  ["ものづくり", ["tp-product"]],
  ["a11y", ["tm-fe-a11y", "tm-uiux"]],
  ["ChatGPT", ["tech-ai"]],
  ["CG", ["tm-game"]],
  ["ホームページ", ["te-touch-web"]],
  ["スマホアプリ", ["te-touch-mobile", "tm-mobile"]],
  ["サイバーセキュリティ", ["tm-security"]],
  ["競プロ", ["tp-contest-cp"]],
  ["独学", ["te-start"]],
  ["英語", ["il-foreign-info"]],
  ["プレゼン", ["cw-present"]],
  ["SNS", ["nw-sns"]],
  ["友達", ["lf-campus-friends"]],
  ["大学院", ["lf-going-on"]],
  ["給料", ["cr-pay-setting"]],
  ["年収", ["cr-pay-setting"]],
]);

/** What each kind of item is called where items of every kind are listed together. */
export const ITEM_KIND_LABELS = {
  dialog: "文章",
  progress: "ToDo",
  reflection: "ToDo",
} satisfies Record<NodeMode["kind"], string>;

export const SEARCH_COPY = {
  close: "検索を閉じる",
  countUnit: "件",
  label: "ノードを探す",
  limitedEnding: "件を表示しています",
  limitedMiddle: "件のうち",
  missed:
    "見つかりませんでした。別の言葉か、もっと短い言葉で探してみてください。",
  placeholder: "例：就活、ゲーム制作",
  resultsLabel: "見つかったノード",
};
