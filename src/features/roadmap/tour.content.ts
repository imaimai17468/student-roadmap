import type { TourStep, TourSteps } from "./tour.ts";

const START_STEP: TourStep = {
  spot: { ids: ["start"], kind: "items" },
  text: "どこから始めますか？",
};

/** The steps about the map itself, which every tour opens with. */
const MAP_STEPS: TourSteps = [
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
];

/**
 * The map tour's steps, in the order they are shown, by whether an account is
 * linked: a reader who linked one is not told that they can.
 */
export const TOUR_STEPS = {
  linked: [...MAP_STEPS, START_STEP],
  unlinked: [
    ...MAP_STEPS,
    {
      spot: { kind: "account" },
      text: "Googleと連携すると、進み具合を他のデバイスと共有できます。",
    },
    START_STEP,
  ],
} satisfies Record<string, TourSteps>;

export const TOUR_COPY = {
  chooseGoal: "やりたいことから選ぶ",
  explore: "自分で探す",
  next: "次へ",
  replay: "使い方",
  skip: "スキップ",
  title: "地図の使い方",
};
