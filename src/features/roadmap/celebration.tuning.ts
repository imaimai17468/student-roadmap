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

/**
 * The size of each spark that flies out of a completed item, as a multiple of
 * `SPARK_STAR`, in order clockwise from straight above; there is one spark for
 * each entry. The sizes run from half to one and a half times the star, and
 * their order is shuffled by hand so small and large stars mix around the item
 * rather than rising and falling with the angle.
 */
export const SPARK_SCALES: readonly number[] = [
  1.5, 0.6, 0.9, 1.3, 0.5, 1.1, 1.4, 0.7, 0.55, 1.2,
];

/**
 * The star each spark is drawn as at a scale of 1: `points` tips, the tips
 * `outer` and the notches between them `inner` from its centre, in graph
 * units.
 */
export const SPARK_STAR = { inner: 2.4, outer: 6, points: 5 };

/** How far past the box's edge the sparks come to rest, in graph units. */
export const SPARK_REACH = 18;
