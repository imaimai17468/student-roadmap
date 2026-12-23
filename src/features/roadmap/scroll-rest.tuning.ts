/** How the bubble shows that its text goes on past an edge, in CSS pixels. */
export const SCROLL_REST = {
  /** The most of the text that fades towards an edge it goes on past. */
  fade: 56,
  /** The most of the box's height a fade takes, so a low box keeps text to read. */
  fadeShare: 1 / 3,
  /** The least of the text that fades at the bottom while the arrow is there, so the arrow stands clear of the text however little is hidden. */
  fadeUnderArrow: 48,
  /** How much of the text on screen is still there after a press of the arrow, so the reader keeps their place. */
  kept: 72,
};
