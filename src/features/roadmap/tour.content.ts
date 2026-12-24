import type { TourSteps } from "./tour.ts";

/** The map tour's steps, in the order they are shown, each naming what it lights up. */
export const TOUR_STEPS: TourSteps = [
  {
    spot: { ids: ["start", "expertise-intro"], kind: "items" },
    text: "線は、項目のつながりとおすすめの順番です。どの項目からでも始められます。",
  },
  {
    spot: { ids: ["expertise-intro"], kind: "items" },
    text: "項目によっては、案内役と話しながら学べます。",
  },
  {
    spot: { ids: ["tm-frontend"], kind: "items" },
    text: "そのほかの項目は、開いて進み具合をつけられます。",
  },
  {
    spot: { ids: ["start"], kind: "guide" },
    text: "メニューの看板のボタンから、やりたいことに合わせて探せます。それでは、始めましょう。",
  },
];

export const TOUR_COPY = {
  next: "次へ",
  replay: "使い方",
  skip: "スキップ",
  start: "はじめる",
  title: "地図の使い方",
};
