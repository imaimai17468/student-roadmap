import type { LinkKind } from "./linked-items.ts";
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

export const LINK_HEADINGS = {
  next: "次の一歩",
  previous: "この項目の前に",
} satisfies Record<LinkKind, string>;

export const PAGE_COPY = {
  keyboardHint:
    "Tab で項目を移動し Enter で開く。矢印キーで移動、+ と - で拡大縮小、0 で全体表示。",
  lockedHintEnding: "を完了すると着手できます。",
  title: "学生生活ロードマップ",
};
