import type { Array } from "effect";
import type { TourStep } from "./tour.ts";

/** The map tour's steps, in the order they are shown, each naming the items it lights up. */
export const TOUR_STEPS: Array.NonEmptyReadonlyArray<TourStep> = [
  {
    lit: "boxes",
    targets: ["start", "expertise-intro"],
    text: "手前の項目を完了すると、線の先の項目に着手できます。",
  },
  {
    lit: "boxes",
    targets: ["expertise-intro"],
    text: "項目によっては、案内役と話しながら学べます。",
  },
  {
    lit: "boxes",
    targets: ["tm-frontend"],
    text: "そのほかの項目は、開いて進み具合をつけられます。",
  },
  {
    lit: "branch-toggle",
    targets: ["tm-frontend"],
    text: "項目を開くと下にボタンが出ます。押すと、その先の項目を閉じたり開いたりできます。",
  },
  {
    lit: "boxes",
    targets: ["start"],
    text: "まずは「はじめに」を開いてみてください。",
  },
];

export const TOUR_COPY = {
  finish: "閉じる",
  next: "次へ",
  replay: "使い方",
  skip: "スキップ",
  title: "地図の使い方",
};
