import type { ThemeRead } from "./start-guide.ts";

/** One question each, looked at through items from different fields. */
export const THEME_READS: readonly ThemeRead[] = [
  {
    id: "measuring",
    introduction:
      "数値や評価は判断を助けますが、測りたい価値そのものではありません。AI、仕事、日々の判断を同じ問いから眺めます。",
    itemIds: [
      "ai-question-metrics",
      "il-metric-validity",
      "cr-being-evaluated",
      "il-beyond-numbers",
    ],
    label: "何を測っているのか",
  },
  {
    id: "failure",
    introduction:
      "失敗を完全になくすことより、間違いが起きても壊れにくく、状態を知り、次につなげられる仕組みを考えます。",
    itemIds: [
      "tm-be-unknown-outcome",
      "tm-in-fail-small",
      "tm-em-safe-updates",
      "cw-share",
    ],
    label: "失敗をどう扱うか",
  },
  {
    id: "for-whom",
    introduction:
      "技術的に実現できることと、誰もが利用できること、社会にとって望ましいことは同じではありません。",
    itemIds: [
      "tm-fe-a11y",
      "tm-ga-accessibility",
      "tm-ux-a11y",
      "il-tech-impact",
    ],
    label: "誰のために作るのか",
  },
  {
    id: "usefulness",
    introduction:
      "学びも遊びも人生の選択も、すべてを技術力や将来の成果で説明する必要はありません。",
    itemIds: [
      "te-beyond",
      "lf-aimless-value",
      "lf-not-becoming-engineer",
      "lf-do-nothing",
    ],
    label: "役に立つことだけが価値か",
  },
];

export const THEME_COPY = {
  chooseAgain: "テーマを選び直す",
  description:
    "一つの問いを、いくつかの領域の話から眺めます。どれから読んでもかまいません。",
  label: "テーマで読む",
};
