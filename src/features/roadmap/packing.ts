import { Array, Option } from "effect";
import type { Point, Span } from "./graph.ts";
import {
  cornersOf,
  crossesBox,
  isWithin,
  pointAt,
  shift,
} from "./map-geometry.ts";
import type { BoxSize } from "./separation.ts";

/** One box of a block: the id of its item and its centre. */
interface PackBox extends Point {
  readonly id: string;
}

/**
 * A line between two blocks, whose ends move with the blocks listed at
 * `fromBlock` and `toBlock`, and the ids of the items it joins, whose boxes
 * it may run into.
 */
export interface PackLink {
  readonly from: Point;
  readonly fromBlock: number;
  readonly joins: readonly string[];
  readonly to: Point;
  readonly toBlock: number;
}

/**
 * A straight line inside a block, such as a comb's trunk or a bus, and the
 * ids of the items it joins. Other blocks' boxes keep out of the whole
 * rectangle a slanted one spans.
 */
export interface PackRun {
  readonly from: Point;
  readonly joins: readonly string[];
  readonly to: Point;
}

/**
 * Boxes that move together, keeping their shape: a comb's root box, at
 * `root`, everything hung on it, and the runs between them. `range` is the
 * angle around the hub every corner of its boxes must stay inside, where it
 * is held to one, and `least` the least distance from the hub its root may
 * come to.
 */
export interface PackBlock {
  readonly boxes: readonly PackBox[];
  readonly least: number;
  readonly range: Option.Option<Span>;
  readonly root: Point;
  readonly runs: readonly PackRun[];
}

/**
 * What the packing keeps and how it looks. `box` is the room a box takes with
 * the gap kept round it inside its block, `between` the wider room it takes
 * against another block's boxes, so the blocks read as apart, and `line` the
 * room round it a line between two blocks keeps out of. `node` is the box
 * itself, which a run must not cross, and `inner` the radius every corner
 * stays outside. Every block is tried `passes` times; each time at `steps`
 * distances from its least one out to where it stands, on each of `turns`,
 * the angles in radians it may turn around the hub, and the first clear
 * distance is refined by `refinements` halvings towards the step before it.
 * `stepsBeyond` more distances, as far apart, start from where it stands. A
 * block that is not clear there may move out to one, and one that is clear
 * takes one only where that brings its furthest box in by more than a row. A
 * block on its least distance, as the hub is, has no distance between its
 * steps, so it never moves out.
 */
export interface PackStyle {
  readonly between: BoxSize;
  readonly box: BoxSize;
  readonly inner: number;
  readonly line: BoxSize;
  readonly node: BoxSize;
  readonly search: {
    readonly passes: number;
    readonly refinements: number;
    readonly steps: number;
    readonly stepsBeyond: number;
    readonly turns: readonly number[];
  };
}

const movedBy = (boxes: readonly PackBox[], by: Point): readonly PackBox[] =>
  boxes.map((box) => ({ id: box.id, ...shift(box, by) }));

/** How far the box of `block` furthest from the hub lies once moved by `by`. */
const furthestOf = (block: PackBlock, by: Point): number =>
  Math.max(
    ...block.boxes.map((box) => {
      const at = shift(box, by);
      return Math.hypot(at.x, at.y);
    })
  );

/** `offsets` with the one at `index` replaced by `by`. */
const replacedAt = (
  offsets: readonly Point[],
  index: number,
  by: Point
): readonly Point[] =>
  offsets.map((offset, at) => {
    if (at === index) {
      return by;
    }
    return offset;
  });

/**
 * Moves each block, keeping its shape, to where its box furthest from the
 * hub comes nearest the hub while the block stays clear: every corner of its
 * boxes inside its range and at least `style.inner` from the hub, no box
 * closer to another block's box than `style.between` allows, no run or link it
 * carries crossing a box it does not join, no link crossing another block's
 * run, and no box of its own across
 * another block's run or a link between other blocks. A block that is clear
 * where it stands moves only where that brings its furthest box in by more
 * than a row, so one that already sits close keeps its place. One that is not
 * clear there takes, of the clear spots the search finds, the one whose
 * furthest box lies nearest, even where that box ends up further out than
 * before, and stays where the search finds none. The largest blocks move
 * first. Returns how far each block moved, in the order `blocks` lists them.
 */
export const pullsOf = (
  blocks: readonly PackBlock[],
  links: readonly PackLink[],
  style: PackStyle
): readonly Point[] => {
  /** Whether a box of `crossed` that `joins` leaves out lies across `line`. */
  const isCrossedBy = (
    [from, to]: readonly [Point, Point],
    joins: readonly string[],
    crossed: readonly PackBox[]
  ): boolean =>
    crossed.some(
      (box) => !joins.includes(box.id) && crossesBox(from, to, box, style.line)
    );
  // Each run as the rectangle a box's centre must stay outside of to keep
  // clear of it: the one spanning the run's two ends, grown by half a box
  // each way.
  const bodies = blocks.map((block) => ({
    block,
    reaches: block.runs.map((run) => ({
      halfHeight: (Math.abs(run.to.y - run.from.y) + style.node.height) / 2,
      halfWidth: (Math.abs(run.to.x - run.from.x) + style.node.width) / 2,
      joins: run.joins,
      x: (run.from.x + run.to.x) / 2,
      y: (run.from.y + run.to.y) / 2,
    })),
  }));
  type Body = (typeof bodies)[number];
  /**
   * Whether no box of `boxes`, moved by `by`, lies across a run of `body`,
   * but those its run joins.
   */
  const isRunsClearOf = (
    body: Body,
    boxes: readonly PackBox[],
    by: Point
  ): boolean =>
    body.reaches.every((reach) =>
      boxes.every(
        (box) =>
          Math.abs(box.x + by.x - reach.x) > reach.halfWidth ||
          Math.abs(box.y + by.y - reach.y) > reach.halfHeight ||
          reach.joins.includes(box.id)
      )
    );
  /** Whether `mine` and `theirs`, moved by their offsets, keep their boxes apart and off each other's runs. */
  const isApart = (
    mine: { readonly body: Body; readonly by: Point },
    theirs: { readonly body: Body; readonly by: Point }
  ): boolean => {
    const apart = {
      x: theirs.by.x - mine.by.x,
      y: theirs.by.y - mine.by.y,
    };
    return (
      mine.body.block.boxes.every((box) =>
        theirs.body.block.boxes.every(
          (other) =>
            Math.abs(other.x + apart.x - box.x) >= style.between.width ||
            Math.abs(other.y + apart.y - box.y) >= style.between.height
        )
      ) &&
      isRunsClearOf(mine.body, theirs.body.block.boxes, apart) &&
      isRunsClearOf(theirs.body, mine.body.block.boxes, {
        x: -apart.x,
        y: -apart.y,
      })
    );
  };
  /**
   * Whether `line`, joining the blocks at `ends`, crosses a run of another
   * block standing at `offsets`, where the block at `moved` carries the line
   * or the run.
   */
  const isAcrossRuns = (
    [from, to]: readonly [Point, Point],
    ends: readonly number[],
    moved: number,
    offsets: readonly Point[]
  ): boolean =>
    Array.zip(bodies, offsets).some(
      ([body, by], at) =>
        !ends.includes(at) &&
        (at === moved || ends.includes(moved)) &&
        body.block.runs.some((run) =>
          crossesBox(
            from,
            to,
            shift(
              {
                x: (run.from.x + run.to.x) / 2,
                y: (run.from.y + run.to.y) / 2,
              },
              by
            ),
            {
              height: Math.abs(run.to.y - run.from.y),
              width: Math.abs(run.to.x - run.from.x),
            }
          )
        )
    );
  /**
   * Whether `body`, the block at `index`, is clear once moved by `by`, the
   * other blocks standing at `offsets`.
   */
  const isClear = (
    index: number,
    body: Body,
    by: Point,
    offsets: readonly Point[]
  ): boolean => {
    const mine = { body, by };
    const others = Array.zip(bodies, offsets)
      .filter((_, at) => at !== index)
      .map(([other, offset]) => ({ body: other, by: offset }));
    const ownBoxes = movedBy(body.block.boxes, by);
    const allBoxes = [
      ...ownBoxes,
      ...others.flatMap((other) => movedBy(other.body.block.boxes, other.by)),
    ];
    const placedAt = replacedAt(offsets, index, by);
    // A link this block carries may cross any box; one between two other
    // blocks, already clear of their boxes, only this block's.
    const crossable = (link: PackLink): readonly PackBox[] => {
      if (link.fromBlock === index || link.toBlock === index) {
        return allBoxes;
      }
      return ownBoxes;
    };
    return (
      ownBoxes.every((box) =>
        cornersOf(box, style.node).every(
          (corner) =>
            Option.match(body.block.range, {
              onNone: () => true,
              onSome: (range) => isWithin(range, corner),
            }) && Math.hypot(corner.x, corner.y) >= style.inner
        )
      ) &&
      others.every((theirs) => isApart(mine, theirs)) &&
      links.every(
        (link) =>
          !Option.exists(
            Option.all([
              Array.get(placedAt, link.fromBlock),
              Array.get(placedAt, link.toBlock),
            ]),
            ([fromBy, toBy]) =>
              isCrossedBy(
                [shift(link.from, fromBy), shift(link.to, toBy)],
                link.joins,
                crossable(link)
              ) ||
              isAcrossRuns(
                [shift(link.from, fromBy), shift(link.to, toBy)],
                [link.fromBlock, link.toBlock],
                index,
                placedAt
              )
          )
      )
    );
  };
  /** Where the block at `index`, moved by `now`, goes once the blocks stand at `offsets`. */
  const moveOf = (
    body: Body,
    index: number,
    now: Point,
    offsets: readonly Point[]
  ): Point => {
    const { block } = body;
    const at = shift(block.root, now);
    const outer = Math.hypot(at.x, at.y);
    const angle = Math.atan2(at.y, at.x);
    const byAt = (radius: number, turn: number): Point =>
      shift(pointAt(radius, angle + turn), {
        x: -block.root.x,
        y: -block.root.y,
      });
    const clearAt = (radius: number, turn: number) =>
      isClear(index, body, byAt(radius, turn), offsets);
    const radii = Array.makeBy(
      style.search.steps + style.search.stepsBeyond,
      (step) =>
        block.least + ((outer - block.least) * step) / style.search.steps
    );
    /** Whether the block, turned by `turn` and `radius` from the hub, is clear and brings its furthest box nearer than `bound`. */
    const isSpot = (radius: number, turn: number, bound: number) =>
      furthestOf(block, byAt(radius, turn)) < bound && clearAt(radius, turn);
    /** The least distance at `turn` between `below` and `spot`, which is a spot, after `rounds` halvings. */
    const refined = (
      turn: number,
      bound: number,
      below: number,
      spot: number,
      rounds: number
    ): number => {
      if (rounds < 1) {
        return spot;
      }
      const middle = (below + spot) / 2;
      if (isSpot(middle, turn, bound)) {
        return refined(turn, bound, below, middle, rounds - 1);
      }
      return refined(turn, bound, middle, spot, rounds - 1);
    };
    /**
     * The spot at `turn` nearest the hub, among the steps that bring the
     * furthest box nearer than `bound`, refined between the first such step
     * and the one before it.
     */
    const spotAt = (turn: number, bound: number): Option.Option<Point> =>
      Option.map(
        Array.findFirst(
          Array.zip([block.least, ...radii], radii),
          ([, radius]) => isSpot(radius, turn, bound)
        ),
        ([below, radius]) =>
          byAt(
            refined(turn, bound, below, radius, style.search.refinements),
            turn
          )
      );
    /** What a spot has to bring the furthest box nearer than: where it is by a row, or anything where the block is not clear there. */
    const boundNow = (): number => {
      if (isClear(index, body, now, offsets)) {
        return furthestOf(block, now) - style.box.height;
      }
      return Number.POSITIVE_INFINITY;
    };
    return Array.reduce(
      style.search.turns,
      { by: now, furthest: boundNow() },
      (best, turn) =>
        Option.match(spotAt(turn, best.furthest), {
          onNone: () => best,
          onSome: (by) => ({ by, furthest: furthestOf(block, by) }),
        })
    ).by;
  };
  const order = bodies
    .map((body, index) => ({ body, index }))
    .toSorted(
      (left, right) =>
        right.body.block.boxes.length - left.body.block.boxes.length
    );
  return Array.reduce(
    Array.replicate(order, style.search.passes).flat(),
    blocks.map((): Point => ({ x: 0, y: 0 })),
    (offsets, { body, index }) =>
      offsets.map((now, at) => {
        if (at !== index) {
          return now;
        }
        return moveOf(body, index, now, offsets);
      })
  );
};
