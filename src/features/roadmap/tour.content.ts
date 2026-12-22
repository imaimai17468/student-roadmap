import type { Array } from "effect";
import type { TourStep } from "./tour.ts";

/** The map tour's steps, in the order they are shown, each naming the items it lights up. */
export const TOUR_STEPS: Array.NonEmptyReadonlyArray<TourStep> = [
  {
    targets: ["start", "expertise-intro"],
    text: "線は、項目のつながりとおすすめの順番です。どの項目からでも始められます。",
  },
  {
    targets: ["expertise-intro"],
    text: "項目によっては、案内役と話しながら学べます。",
  },
  {
    targets: ["tm-frontend"],
    text: "そのほかの項目は、開いて進み具合をつけられます。",
  },
  {
    targets: ["start"],
    text: "どこから始めますか？",
  },
];

export const TOUR_COPY = {
  chooseGoal: "やりたいことから選ぶ",
  explore: "自分で探す",
  next: "次へ",
  replay: "使い方",
  skip: "スキップ",
  title: "地図の使い方",
};
