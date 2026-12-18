import type { NodeState } from "./lock.ts";
import type { Status } from "./progress.ts";

export const STATUS_LABELS = {
  doing: "進行中",
  done: "完了",
  todo: "未着手",
} satisfies Record<Status, string>;

export const NODE_STATE_LABELS = {
  ...STATUS_LABELS,
  locked: "ロック中",
} satisfies Record<NodeState, string>;

export const PAGE_COPY = {
  alsoUnderEnding: "にもあります",
  elsewhereNote: "ほかの場所にもあります",
  keyboardHint:
    "Tab で項目を移動し Enter で開く。矢印キーで移動、+ と - で拡大縮小、0 で全体表示。",
  lockedHintEnding: "を完了すると着手できます。",
  title: "いまいまいのエンジニアになるまで",
  underEnding: "の下",
};

export const LESSON_COPY = {
  backToMenu: "メニューに戻る",
  complete: "完了",
  completeNote: "全部聞かなくても完了できます",
  guideName: "いまいまい",
  log: "案内役の話",
  next: "次へ",
  start: "はじめる",
};
