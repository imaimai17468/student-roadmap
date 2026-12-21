import { useState } from "react";
import type { ContrastCriterion } from "./contrast.ts";
import {
  CONTRAST_MINIMUM,
  contrastOfHex,
  formatRatio,
  judgeCriterion,
} from "./contrast.ts";
import type { MapCustomStyle } from "./map-custom-style.ts";
import { CONTRAST_COPY } from "./roadmap-ui.content.ts";

/** Each criterion the material checks, by its label, in the order it lists them. */
const CRITERIA = [
  ["normal-aa", CONTRAST_COPY.normalAa],
  ["large-aa", CONTRAST_COPY.largeAa],
  ["normal-aaa", CONTRAST_COPY.normalAaa],
] satisfies readonly (readonly [ContrastCriterion, string])[];

/**
 * The colours the material opens on: a mid grey on white, whose ratio meets
 * the criterion for large text and falls short of the one for normal text,
 * so the first screen shows both verdicts.
 */
const START = { background: "#ffffff", text: "#777777" };

/**
 * A material for trying colour contrast: the reader picks a text colour and
 * a background colour, sees samples of normal and large text in them, their
 * contrast ratio, and which WCAG criteria the pair meets, each with the
 * least ratio it asks for.
 */
export const LessonContrastLab = () => {
  const [text, setText] = useState(START.text);
  const [background, setBackground] = useState(START.background);
  const ratio = contrastOfHex(text, background);
  const sampleColors: MapCustomStyle = {
    "--sample-background": background,
    "--sample-text": text,
  };
  return (
    <div className="grid gap-4" data-lesson-contrast="">
      <div className="flex flex-wrap gap-4">
        <label className="flex items-center gap-2">
          <input
            onChange={(event) => {
              setText(event.currentTarget.value);
            }}
            type="color"
            value={text}
          />
          {CONTRAST_COPY.textColor}
        </label>
        <label className="flex items-center gap-2">
          <input
            onChange={(event) => {
              setBackground(event.currentTarget.value);
            }}
            type="color"
            value={background}
          />
          {CONTRAST_COPY.backgroundColor}
        </label>
      </div>
      <div
        className="grid gap-2 rounded-lg border p-4"
        data-lesson-contrast-sample=""
        style={sampleColors}
      >
        <p>{CONTRAST_COPY.sample}</p>
        <p className="text-2xl font-bold">{CONTRAST_COPY.largeSample}</p>
      </div>
      <p data-lesson-contrast-ratio="">
        {CONTRAST_COPY.ratio} {formatRatio(ratio)} : 1
      </p>
      <ul className="grid gap-1" data-lesson-contrast-criteria="">
        {CRITERIA.map(([criterion, label]) => {
          const verdict = judgeCriterion(ratio, criterion);
          return (
            <li data-verdict={verdict} key={criterion}>
              {label}（{CONTRAST_MINIMUM[criterion]}:1 {CONTRAST_COPY.atLeast}
              ）：
              {CONTRAST_COPY[verdict]}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
