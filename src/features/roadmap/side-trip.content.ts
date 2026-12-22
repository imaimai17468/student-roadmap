import type { Array } from "effect";

/** The lessons a side trip shows, picked by hand so each can be read without knowing its field. */
export const SIDE_TRIP_IDS: Array.NonEmptyReadonlyArray<string> = [
  "tm-fe-sharing",
  "tm-be-unknown-outcome",
  "tm-in-fail-small",
  "tm-ga-accessibility",
  "tm-em-datasheet",
  "tm-de-bitemporal",
  "ai-learning",
  "ai-question-metrics",
  "te-start-being-bad",
  "te-beyond",
  "lf-aimless-value",
  "lf-unequal-start",
  "lf-not-becoming-engineer",
  "cr-work-vs-personal-dev",
  "nw-give-back",
  "collaboration-intro",
];

export const SIDE_TRIP_COPY = {
  another: "別の話",
  heading: "こんな話もあります",
  label: "寄り道する",
  showOnMap: "地図で見る",
};
