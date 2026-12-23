import { Array, Number, Option } from "effect";
import type { TextSetting } from "./shared-card.tuning.ts";

/** A character drawn narrower than the square a Japanese one fills. */
const NARROW = /[\u0020-\u007E]/gu;

/** How wide a narrow character is counted, in ems: a little over what the picture's fonts draw one at on average. */
const NARROW_EMS = 0.6;

/** Room a line may leave empty at its end, in ems, where punctuation or a word moves to the next. */
const SLACK_EMS = 1.5;

/** How wide `text` is on one line, in ems. */
export const emsOf = (text: string): number => {
  const narrow = Array.fromIterable(text.matchAll(NARROW)).length;
  return Array.fromIterable(text).length - narrow * (1 - NARROW_EMS);
};

/** How many lines `text` takes where a line holds `emsPerLine`. */
export const linesOf = (text: string, emsPerLine: number): number =>
  Math.max(1, Math.ceil(emsOf(text) / Math.max(1, emsPerLine - SLACK_EMS)));

/**
 * The CSS that sets text at the largest size of `setting` whose lines, as
 * `countLines` counts them for the ems a line holds, fit the room, or at the
 * smallest where none does.
 */
export const fittedStyle = (
  { room, steps }: TextSetting,
  countLines: (emsPerLine: number) => number
): string => {
  const { leading, size } = Option.getOrElse(
    Array.findFirst(
      steps,
      (step) =>
        countLines(room.width / step.size) * step.size * step.leading <=
        room.height
    ),
    () => Array.lastNonEmpty(steps)
  );
  return `font-size: ${size}px; line-height: ${leading}`;
};

/** Sum of the lines each of `texts` takes on lines of its own. */
export const linesOfEach = (
  texts: readonly string[],
  emsPerLine: number
): number => Number.sumAll(texts.map((text) => linesOf(text, emsPerLine)));
