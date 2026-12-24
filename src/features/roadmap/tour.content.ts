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
    spot: { ids: ["start"], kind: "readLater" },
    text: "「あとで読む」に保存した文章は、メニューのしおりのボタンから開けます。",
  },
  {
    spot: { ids: ["start"], kind: "guide" },
    text: "看板のボタンからは、やりたいことに合わせて項目を探せます。",
  },
  {
    spot: { ids: ["start"], kind: "search" },
    text: "虫めがねのボタンからは、言葉で項目を検索できます。",
  },
  {
    spot: { ids: ["start"], kind: "farewell" },
    text: "案内は以上です。気になる項目から、自由に始めてください。いってらっしゃい！",
  },
];

export const TOUR_COPY = {
  next: "次へ",
  replay: "使い方",
  skip: "スキップ",
  start: "はじめる",
  title: "地図の使い方",
};
