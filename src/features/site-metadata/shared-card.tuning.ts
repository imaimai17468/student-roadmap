/** A size text is set at in the shared picture, in pixels, with its line height as a multiple of it. */
interface TextStep {
  readonly leading: number;
  readonly size: number;
}

/** The room, in pixels, a part of the picture gives what it holds. */
export interface Room {
  readonly height: number;
  readonly width: number;
}

/** How a part of the picture sets its text: its room, and the sizes it tries, the largest first. */
export interface TextSetting {
  readonly room: Room;
  readonly steps: readonly [TextStep, ...TextStep[]];
}

/** A slide's title in its band, on one line. */
export const SLIDE_TITLE: TextSetting = {
  room: { height: 56, width: 880 },
  steps: [
    { leading: 1.4, size: 35 },
    { leading: 1.4, size: 30 },
    { leading: 1.4, size: 26 },
    { leading: 1.4, size: 22 },
  ],
};

/** A slide's own words under the band. */
export const SLIDE_TEXT: TextSetting = {
  room: { height: 340, width: 872 },
  steps: [
    { leading: 1.65, size: 40 },
    { leading: 1.7, size: 33 },
    { leading: 1.65, size: 28 },
    { leading: 1.6, size: 24 },
    { leading: 1.5, size: 20 },
    { leading: 1.45, size: 17 },
  ],
};

/** How a slide's diagram is set under the band: its room, the space between two parts one over the other, and its labels. */
export const DIAGRAM = {
  gap: 16,
  /** The size a label is set at before the diagram is scaled. Its box, drawn for 16px with 30px to each side, holds any label at it. */
  labelSize: 18,
  /** The size, in pixels, a label is drawn at or larger where the diagram is not folded, the least the lesson shrinks one to. */
  leastLabelSize: 12,
  room: { height: 326, width: 1054 },
};

/** The sizes a diagram's description tries, and the length of its lines. */
export const DIAGRAM_DESCRIPTION: Pick<TextSetting, "steps"> & {
  readonly lineEms: number;
} = {
  lineEms: 40,
  steps: [
    { leading: 1.5, size: 24 },
    { leading: 1.5, size: 22 },
    { leading: 1.5, size: 20 },
  ],
};

/** An item's title, on one line. */
export const ITEM_TITLE: TextSetting = {
  room: { height: 88, width: 1056 },
  steps: [
    { leading: 1.3, size: 65 },
    { leading: 1.3, size: 54 },
    { leading: 1.3, size: 46 },
    { leading: 1.3, size: 38 },
  ],
};

/** An item's summary. */
export const ITEM_SUMMARY: TextSetting = {
  room: { height: 280, width: 1056 },
  steps: [
    { leading: 1.7, size: 31 },
    { leading: 1.65, size: 27 },
    { leading: 1.6, size: 24 },
    { leading: 1.55, size: 20 },
  ],
};

/** The ems a list's bullet takes, and the gap between two columns. */
export const INDENT_EMS = 1.25;
