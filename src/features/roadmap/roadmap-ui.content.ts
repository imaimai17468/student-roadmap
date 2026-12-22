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

/** How the hint under a locked marked item's control ends, after its blockers' names. */
export const LOCKED_HINT_ENDINGS = {
  progress: "を完了すると着手できます。",
  reflection: "を完了すると印をつけられます。",
} satisfies Record<MarkedKind, string>;

export const PAGE_COPY = {
  alsoUnderEnding: "にもあります",
  elsewhereNote: "ほかの場所にもあります",
  keyboardHint:
    "Tab で項目を移動し Enter で開く。矢印キーで移動、+ と - で拡大縮小、0 で全体表示、/ でノードを探す。",
  linksHeading: "参考資料",
  opensInNewTab: "（新しいタブで開きます）",
  title: "いまいまいのエンジニアになるまで",
  underEnding: "の下",
};

/** The words of the toggle that shows or hides the boxes below a box on the map. */
export const BRANCH_COPY = {
  below: "の下の",
  close: "閉じる",
  unit: "項目",
};

/** The words around the items related to the one being read. */
export const RELATED_COPY = {
  heading: "関連する話",
  returnEnding: "に戻る",
};

/** The name of the buttons that fit the whole map on screen. */
export const FIT_COPY = { label: "全体を表示" };

/** The words of the breadcrumb from the whole map down to the open item. */
export const BREADCRUMB_COPY = {
  more: "省いた位置を表示",
  trail: "開いている項目の位置",
  whole: "全体",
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

/**
 * The words of the sharing material: its two choices, the two forms and their
 * fields, what a change asks of each form, and what it says about each change.
 */
export const SHARING_COPY = {
  admin: "管理者登録フォーム",
  approval: "管理者側だけ承認欄が必要になった",
  approvalField: "承認",
  changeLegend: "加える変更",
  customer: "顧客登録フォーム",
  email: "メールアドレス",
  fieldFix: "入力欄共通の不具合を直す",
  fieldsOnly: "フォームを分離し、入力欄だけを共通化",
  fieldsOnlyBuild: "個別のフォーム ＋ 共通の入力欄",
  impact: {
    change: "変更する",
    check: "影響を確認する",
    fix: "修正が届く",
    none: "",
  },
  name: "氏名",
  planLegend: "共通化の方法",
  submit: "登録",
  summary: {
    "approval-fields-only": "管理者フォームを変更すればよい。",
    "approval-whole-form":
      "共通フォームの変更と顧客側への影響確認が必要（条件分岐やPropsで分けられる）。",
    "field-fix": "基礎要素を共通化している両案で修正を共有できる。",
    idle: "変更を選ぶと、変更が及ぶ範囲が示される。",
  },
  wholeForm: "フォーム全体を共通化",
  wholeFormBuild: "共通フォーム",
};

export const LESSON_COPY = {
  backToMenu: "メニューに戻る",
  close: "閉じる",
  complete: "完了",
  completeNote: "全部聞かなくても完了できます",
  copiedCode: "コピーしました",
  copyCode: "コピー",
  example: "たとえば",
  guideName: "いまいまい",
  log: "案内役の話",
  next: "次へ",
  previewBlockers: "前の項目：",
  previewNote: "先に読めます。進捗を記録するには前の項目を完了してください。",
  previous: "前へ",
  readAhead: "先に読む",
  readingMode: "読み方",
  revealThought: "考えを見る",
  slide: "スライド",
  start: "はじめる",
  textEffect: "文字の演出",
  textEffectNone: "なし",
  textEffectTyping: "あり",
  whole: "全文",
  wholeText: "話の全文",
};
