/**
 * The forms every diagram is drawn in: `wide` for a card with room beside the
 * text, and `narrow`, which runs downwards, for a phone. The page holds both
 * and the stylesheet shows the one that fits.
 */
export const DIAGRAM_FORMS = ["wide", "narrow"] as const;

export type DiagramForm = (typeof DIAGRAM_FORMS)[number];

const FILE_ENDING = {
  narrow: ".narrow.diagram.json",
  wide: ".diagram.json",
} satisfies Record<DiagramForm, string>;

const SVG_ID_PREFIX = {
  narrow: "narrow-diagram-",
  wide: "diagram-",
} satisfies Record<DiagramForm, string>;

/** The file the drawing of the diagram named `name` in `form` is kept in, beside the lessons. */
export const diagramFileName = (name: string, form: DiagramForm): string =>
  `${name}${FILE_ENDING[form]}`;

/** The id the drawing of the diagram named `name` in `form` is drawn under, which prefixes every id inside it. */
export const diagramSvgId = (name: string, form: DiagramForm): string =>
  `${SVG_ID_PREFIX[form]}${name}`;
