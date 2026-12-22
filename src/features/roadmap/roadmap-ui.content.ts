import type { MarkedKind, NodeMode } from "./graph.ts";
import type { NodeState } from "./lock.ts";
import type { Status } from "./progress.ts";

/**
 * A lesson's or a progress item's statuses. Such an item is never touched,
 * and a saved touched status on one reads as not started.
 */
const STEP_LABELS = {
  doing: "進行中",
  done: "完了",
  todo: "未着手",
  touched: "未着手",
};

/**
 * Each status as each kind of item names it. A reflection item is never
 * started or done, and a saved status of either on one reads as touched.
 */
export const STATUS_LABELS = {
  dialog: STEP_LABELS,
  progress: STEP_LABELS,
  reflection: {
    doing: "触れた・考えた",
    done: "触れた・考えた",
    todo: "まだ",
    touched: "触れた・考えた",
  },
} satisfies Record<NodeMode["kind"], Record<Status, string>>;

const LOCKED_LABEL = "ロック中";

export const NODE_STATE_LABELS = {
  dialog: { ...STATUS_LABELS.dialog, locked: LOCKED_LABEL },
  progress: { ...STATUS_LABELS.progress, locked: LOCKED_LABEL },
  reflection: { ...STATUS_LABELS.reflection, locked: LOCKED_LABEL },
} satisfies Record<NodeMode["kind"], Record<NodeState, string>>;

/** What the status picker is headed with for each kind of marked item. */
export const PICKER_LEGENDS = {
  progress: "進み具合",
  reflection: "記録",
} satisfies Record<MarkedKind, string>;

/** How the hint under a locked item's control ends, after its blockers' names. */
export const LOCKED_HINT_ENDINGS = {
  dialog: "を完了すると着手できます。",
  progress: "を完了すると着手できます。",
  reflection: "を完了すると印をつけられます。",
} satisfies Record<NodeMode["kind"], string>;

export const PAGE_COPY = {
  alsoUnderEnding: "にもあります",
  elsewhereNote: "ほかの場所にもあります",
  keyboardHint:
    "Tab で項目を移動し Enter で開く。矢印キーで移動、+ と - で拡大縮小、0 で全体表示。",
  linksHeading: "参考資料",
  opensInNewTab: "（新しいタブで開きます）",
  title: "いまいまいのエンジニアになるまで",
  underEnding: "の下",
};

/** The words of the toggle that shows or hides the boxes below a box on the map. */
export const BRANCH_COPY = {
  below: "の下の",
  unit: "項目",
};

/** The words of the contrast material: its colour inputs, its samples and the criteria it checks. */
export const CONTRAST_COPY = {
  atLeast: "以上",
  backgroundColor: "背景の色",
  fails: "満たさない",
  largeAa: "大きな文字 AA",
  largeSample: "大きな文字の見本",
  meets: "満たす",
  normalAa: "通常の文字 AA",
  normalAaa: "通常の文字 AAA",
  ratio: "コントラスト比",
  sample: "この文字は読みやすいでしょうか。",
  textColor: "文字の色",
};

export const LESSON_COPY = {
  backToMenu: "メニューに戻る",
  complete: "完了",
  completeNote: "全部聞かなくても完了できます",
  copiedCode: "コピーしました",
  copyCode: "コピー",
  example: "たとえば",
  guideName: "いまいまい",
  log: "案内役の話",
  next: "次へ",
  previous: "前へ",
  readingMode: "読み方",
  revealThought: "考えを見る",
  slide: "スライド",
  start: "はじめる",
  whole: "全文",
  wholeText: "話の全文",
};
