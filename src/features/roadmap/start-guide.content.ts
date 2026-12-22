import { LESSON_COPY } from "./roadmap-ui.content.ts";
import type { StartChoice } from "./start-guide.ts";

/** What a student may be interested in now, each with the items it leads to. */
export const START_CHOICES: readonly StartChoice[] = [
  {
    id: "undecided",
    label: "まだ何がしたいか分からない",
    starts: [
      { id: "tech-explore", kind: "item" },
      { id: "te-start", kind: "item" },
      { id: "te-touch", kind: "item" },
    ],
  },
  {
    id: "making",
    label: "何かを作ってみたい",
    starts: [
      { id: "tech-purpose", kind: "item" },
      { id: "tp-product", kind: "item" },
      { id: "tp-product-build", kind: "item" },
    ],
  },
  {
    id: "technology",
    label: "気になる技術がある",
    starts: [
      { id: "tech-means", kind: "item" },
      { id: "tech-means", kind: "below" },
    ],
  },
  {
    id: "ai",
    label: "AIをどう使えばいいか知りたい",
    starts: [
      { id: "tech-ai", kind: "item" },
      { id: "ai-stance", kind: "item" },
      { id: "ai-learning", kind: "item" },
    ],
  },
  {
    id: "school",
    label: "学校生活や勉強が気になる",
    starts: [
      { id: "lf-campus", kind: "item" },
      { id: "lf-campus-study", kind: "item" },
      { id: "lf-study-balance", kind: "item" },
    ],
  },
  {
    id: "future",
    label: "就職や将来について考えたい",
    starts: [
      { id: "career-intro", kind: "item" },
      { id: "cr-choice", kind: "item" },
      { id: "lf-not-becoming-engineer", kind: "item" },
    ],
  },
];

export const START_GUIDE_COPY = {
  chooseAgain: "入口を選び直す",
  close: "地図を自由に見る",
  description:
    "決まっていなくても大丈夫です。ここで選ぶのは学ぶ順番ではなく、最初の入口です。いつでも別の入口に移れます。",
  heading: "今、何に興味がありますか？",
  hint: "何から始めるか迷ったら、ここから選べます。",
  label: "どこから始める？",
  showOnMap: "地図で場所を確認する",
};

/** The name of a card's first button, by what the button does. */
export const START_ACTION_LABELS = {
  detail: "詳細を見る",
  read: "読む",
  readAhead: LESSON_COPY.readAhead,
};
