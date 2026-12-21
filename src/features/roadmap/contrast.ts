import { Option } from "effect";

/** A colour as its red, green and blue channels, each from 0 to 255. */
export interface Rgb {
  readonly blue: number;
  readonly green: number;
  readonly red: number;
}

/** The criteria WCAG 2 sets for the contrast of text against its background. */
export type ContrastCriterion = "large-aa" | "normal-aa" | "normal-aaa";

/**
 * The least contrast ratio each criterion asks for: 4.5 for normal text at
 * level AA (1.4.3), 3 for large text at AA, and 7 for normal text at AAA
 * (1.4.6).
 */
export const CONTRAST_MINIMUM = {
  "large-aa": 3,
  "normal-aa": 4.5,
  "normal-aaa": 7,
} satisfies Record<ContrastCriterion, number>;

const HEX_COLOR = /^#[\da-f]{6}$/iu;

/** The channel written in the two hex digits of `hex` from `start`. */
const readChannel = (hex: string, start: number): number =>
  Number.parseInt(hex.slice(start, start + 2), 16);

/**
 * Read a colour written as `#rrggbb`, the form a colour input gives, and
 * nothing for anything else.
 */
export const parseHexColor = (hex: string): Option.Option<Rgb> => {
  if (!HEX_COLOR.test(hex)) {
    return Option.none();
  }
  return Option.some({
    blue: readChannel(hex, 5),
    green: readChannel(hex, 3),
    red: readChannel(hex, 1),
  });
};

/**
 * One channel from 0 to 255 in linear light, as WCAG 2 defines it. WCAG
 * bends the curve where the channel over 255 passes 0.04045, which falls
 * between 10 (0.0392) and 11 (0.0431), so a channel of 10 or less is on the
 * straight part.
 */
const linearChannel = (channel: number): number => {
  const ratio = channel / 255;
  if (channel <= 10) {
    return ratio / 12.92;
  }
  return ((ratio + 0.055) / 1.055) ** 2.4;
};

/** How bright a colour looks, from 0 for black to 1 for white, as WCAG 2 defines it. */
export const relativeLuminance = ({ blue, green, red }: Rgb): number =>
  0.2126 * linearChannel(red) +
  0.7152 * linearChannel(green) +
  0.0722 * linearChannel(blue);

/**
 * The contrast ratio of two colours, from 1 for the same colour to 21 for
 * black on white, the same whichever is the text.
 */
export const contrastRatio = (one: Rgb, other: Rgb): number => {
  const luminances = [relativeLuminance(one), relativeLuminance(other)];
  return (Math.max(...luminances) + 0.05) / (Math.min(...luminances) + 0.05);
};

/** Whether a pair of colours meets a criterion or falls short of it. */
export type ContrastVerdict = "fails" | "meets";

/** Whether `ratio` meets `criterion`. */
export const judgeCriterion = (
  ratio: number,
  criterion: ContrastCriterion
): ContrastVerdict => {
  if (ratio >= CONTRAST_MINIMUM[criterion]) {
    return "meets";
  }
  return "fails";
};

/**
 * A ratio as the reader reads it, cut to two decimal places rather than
 * rounded, so a ratio judged short of a criterion never reads as meeting it:
 * 4.4994 reads 4.49, not 4.50.
 */
export const formatRatio = (ratio: number): string =>
  (Math.floor(ratio * 100) / 100).toFixed(2);

const WHITE: Rgb = { blue: 255, green: 255, red: 255 };

/**
 * The contrast ratio of a text colour and a background colour as a colour
 * input gives them, `#rrggbb`. A value in any other form counts as white,
 * which a colour input never gives.
 */
export const contrastOfHex = (text: string, background: string): number =>
  contrastRatio(
    Option.getOrElse(parseHexColor(text), () => WHITE),
    Option.getOrElse(parseHexColor(background), () => WHITE)
  );
