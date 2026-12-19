import type { Array } from "effect";
import type { TourStep } from "./tour.ts";

/** The map tour's steps, in the order they are shown, each naming the items it lights up. */
export const TOUR_STEPS: Array.NonEmptyReadonlyArray<TourStep> = [
  {
    targets: ["start", "expertise-intro"],
    text: "項目は線でつながっていて、手前の項目を完了すると次に着手できます。手前の項目が複数あるときは、すべて完了すると着手できます。ただし、いくつかの分野に共通する項目は、どれか一つを完了すれば着手できます。まだ着手できない項目も、開いて読めます。",
  },
  {
    targets: ["expertise-intro"],
    text: "「はじめに」や各道の最初の項目のように、案内役と話しながら進める項目があります。",
  },
  {
    targets: ["tm-frontend"],
    text: "そのほかの項目は、開いて自分で「進行中」「完了」をつけます。「人生経験・自己形成」の項目には、触れたものや考えたものに「触れた・考えた」をつけます。印はこの端末に保存されます。",
  },
  {
    targets: ["start"],
    text: "項目を開いた先にある「完了」を押すと、線の先の項目に着手できるようになります。まずは「はじめに」を開いてみてください。",
  },
];

export const TOUR_COPY = {
  finish: "閉じる",
  next: "次へ",
  replay: "使い方",
  skip: "スキップ",
  title: "地図の使い方",
};
