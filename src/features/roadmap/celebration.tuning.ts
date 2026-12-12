/**
 * How long each step of the completion animation plays, in milliseconds: the
 * completed item's pop and burst, the lines growing to the items after it, and
 * those items losing their locked look as a line arrives.
 */
export const CELEBRATION_DURATIONS = { burst: 450, grow: 450, unlock: 200 };

/**
 * How long before the burst ends the lines start growing, so the two read as
 * one motion rather than two in a row.
 */
export const GROW_OVERLAP = 200;

/** How many sparks fly out of a completed item. */
export const SPARK_COUNT = 10;

/**
 * The star each spark is drawn as: `points` tips, the tips `outer` and the
 * notches between them `inner` from its centre, in graph units.
 */
export const SPARK_STAR = { inner: 2.4, outer: 6, points: 5 };

/** How far past the box's edge the sparks come to rest, in graph units. */
export const SPARK_REACH = 18;
