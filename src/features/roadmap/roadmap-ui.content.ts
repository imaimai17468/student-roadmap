import type { LinkKind } from "./linked-items.ts";
import type { Status } from "./progress.ts";

export const STATUS_LABELS = {
  doing: "進行中",
  done: "完了",
  todo: "未着手",
} satisfies Record<Status, string>;

export const LINK_HEADINGS = {
  next: "次の一歩",
  previous: "この項目の前に",
  related: "関連する項目",
} satisfies Record<LinkKind, string>;

export const PAGE_COPY = {
  emptyResults: "見つかりませんでした。別の言葉で探してみてください。",
  hint: "ドラッグで移動・ホイールやピンチで拡大。項目を選ぶと詳細と次の一歩が開きます。",
  keyboardHint:
    "Tab で項目を移動し Enter で開く。矢印キーで移動、+ と - で拡大縮小、0 で全体表示。",
  lead: "興味のある項目から、自分のペースで。",
  searchLabel: "項目を検索",
  searchPlaceholder: "例：Git、発表、サークル",
  title: "学生生活ロードマップ",
};
