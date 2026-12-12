/** What the reader last used: a key, or a pointer such as a mouse or a finger. */
export type InputKind = "keyboard" | "pointer";

/**
 * How a change on the page plays: moving to its new place, a short crossfade
 * in place, or switching at once.
 */
export type Motion = "move" | "fade" | "instant";

/**
 * A change started from the keyboard switches at once. One started by a
 * pointer moves, unless the reader asked for reduced motion, where it
 * crossfades instead.
 */
export const motionFor = (reducesMotion: boolean, input: InputKind): Motion => {
  if (input === "keyboard") {
    return "instant";
  }
  if (reducesMotion) {
    return "fade";
  }
  return "move";
};
