/**
 * How long, in milliseconds, each step of a branch opening or closing on the
 * map takes. Opening: a level's lines grow from the box above towards the
 * boxes below in `grow`, then each box pops in over `pop`, siblings `stagger`
 * apart, the gaps between them shrunk where a level's boxes would otherwise
 * take longer than `staggerSpan` to start, and the next level's lines start
 * once half of the last pop of the level above has played. Closing, which is
 * kept shorter: the boxes shrink away over `shrink`, and the lines draw back
 * towards the box above over `retract`, starting `retractAfter` after the
 * boxes. Under reduced motion the boxes and the lines only fade, in over
 * `fadeIn` and out over `fadeOut`.
 */
export const BRANCH_MOTION_DURATIONS = {
  fadeIn: 200,
  fadeOut: 150,
  grow: 240,
  pop: 250,
  retract: 150,
  retractAfter: 110,
  shrink: 150,
  stagger: 40,
  staggerMin: 30,
  staggerSpan: 240,
};

/**
 * The share of a line's growth a comb's trunk takes, and the share of it that
 * has passed when the branches off the trunk start, for a branch the reader
 * opens and for the lines a completed item grows alike.
 */
export const COMB_GROWTH = { branchStart: 0.5, trunk: 0.6 };

/**
 * How far, in graph units, a line must run along an axis before drawing it
 * out clips it along that axis too, so a line running straight down is not
 * also clipped across its own width.
 */
export const GROWTH_AXIS_MIN = 8;
