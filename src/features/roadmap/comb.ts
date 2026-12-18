import { Array, Option } from "effect";
import type { Point } from "./graph.ts";
import type { BoxSize } from "./separation.ts";

/**
 * How far an item, with everything hung below it, reaches from its own
 * box's centre in a comb's frame: `ahead` along the trunk, and `left` and
 * `right` across it. Back towards where the trunk starts, every item reaches
 * half a box.
 */
export interface Reach {
  readonly ahead: number;
  readonly left: number;
  readonly right: number;
}

/**
 * One item hung on a comb: how far its own comb reaches from its box's
 * centre, or none where it has no comb and takes one box.
 */
export interface CombItem {
  readonly ownReach: Option.Option<Reach>;
}

/** Where an item on a comb sits, and where its branch leaves the trunk or a bus. */
export interface CombPlace {
  readonly at: Point;
  readonly bend: Point;
}

/**
 * A line across a row that carries branches out to items standing more
 * than one column from the trunk, and the indices of the items hung on it.
 */
export interface Bus {
  readonly from: Point;
  readonly items: Array.NonEmptyReadonlyArray<number>;
  readonly to: Point;
}

export interface Comb {
  readonly buses: readonly Bus[];
  /** Where each item sits, in the order the items were given. */
  readonly places: readonly CombPlace[];
  /** How far the comb's own box and every comb on it reach from its centre. */
  readonly reach: Reach;
  /** Where the trunk ends: at the bend or the bus of its last row. */
  readonly trunkEnd: Point;
}

/**
 * How a comb is drawn: the room a box takes, gaps included, the room kept
 * clear past each side and the far end of an item with a comb of its own,
 * how many items stand on each side of the trunk in a row, and how far a
 * comb must face off the horizontal, as a sine, to hang up or down.
 */
export interface CombStyle {
  readonly box: BoxSize;
  readonly groupGap: number;
  readonly rows: CombRows;
  readonly upright: number;
}

/**
 * How a comb's rows stand: how many items stand on each side of the trunk
 * in a row, and where their branches leave from, the trunk level with each
 * item or a bus across the row behind them.
 */
export interface CombRows {
  readonly branchesFrom: "trunk" | "bus";
  readonly perSide: number;
}

/** How far a box of size `box` reaches from its centre in the direction `unit`. */
const extentAlong = (unit: Point, box: BoxSize): number =>
  (Math.abs(unit.x) * box.width + Math.abs(unit.y) * box.height) / 2;

const along = (from: Point, unit: Point, distance: number): Point => ({
  x: from.x + unit.x * distance,
  y: from.y + unit.y * distance,
});

/**
 * The direction along the screen's axes a comb facing `facing` hangs in:
 * straight up or down wherever `facing` leans that way by at least
 * `upright`, the sine of its angle off the horizontal, and across
 * otherwise. Boxes are wide and short, so a comb that hangs up or down
 * stacks them most tightly.
 */
const snapped = (facing: number, upright: number): Point => {
  const rise = Math.sin(facing);
  if (Math.abs(rise) >= upright) {
    return { x: 0, y: Math.sign(rise) };
  }
  return { x: Math.sign(Math.cos(facing)), y: 0 };
};

/** Which side of the trunk an item hangs on, looking along the trunk. */
type Side = "left" | "right";

/**
 * Per side: which way across the trunk it lies, and which of an item's
 * reaches faces the trunk and which faces away from it.
 */
const SIDES = {
  left: { away: "left", sign: -1, toward: "right" },
  right: { away: "right", sign: 1, toward: "left" },
} satisfies Record<
  Side,
  {
    readonly away: Side;
    readonly sign: number;
    readonly toward: Side;
  }
>;

const SIDE_ORDER: readonly Side[] = ["left", "right"];

/** One item laid in a row: its index, side of the trunk, distance across, and how far it reaches. */
interface Slot {
  readonly across: number;
  readonly index: number;
  readonly reach: Reach;
  readonly side: Side;
}

/** The comb laid so far: how far along the trunk its rows reach, and how far to each side. */
interface CombCursor {
  readonly ahead: number;
  readonly left: number;
  readonly right: number;
}

/** What one row adds: its items' places, its buses, and where the trunk reaches for it. */
interface RowLaid {
  readonly buses: readonly Bus[];
  readonly places: readonly (readonly [number, CombPlace])[];
  readonly trunk: number;
}

/**
 * Lays one side's items outwards from the trunk, each beyond the last, so
 * the item next to the trunk reaches it and no further.
 */
const sideOf = (
  items: readonly (readonly [number, Reach])[],
  side: Side
): readonly Slot[] => {
  const { sign, toward } = SIDES[side];
  const [, slots] = Array.mapAccum(
    items,
    0,
    (used, [index, reach]): readonly [number, Slot] => [
      used + reach.left + reach.right,
      { across: sign * (used + reach[toward]), index, reach, side },
    ]
  );
  return slots;
};

/**
 * Lays one row's items across the trunk in reading order: the first half,
 * rounded up, left of the trunk, the rest right of it, so the row reads
 * from left to right in the order given.
 */
const slotsOf = (
  row: readonly (readonly [number, Reach])[]
): readonly Slot[] => {
  const [left, right] = Array.splitAt(row, Math.ceil(row.length / 2));
  return [...sideOf(left.toReversed(), "left"), ...sideOf(right, "right")];
};

/**
 * Hangs `items` on a comb whose trunk leaves the box at `centre` in the
 * direction along the screen's axes `snapped` picks for `facing`, in
 * radians. Items stand in rows of `rows.perSide` a side, those without a
 * comb of their own first, each row read from left to right in the order
 * given. Where branches leave from the trunk, an item's branch leaves it
 * level with the item; where they leave from a bus, a bus runs across the
 * row behind its items, and each item's branch rises from the bus. Boxes of
 * size `box`, gaps included, and the combs hung on them stay clear of each
 * other, of the trunk, of the buses and of `centre`'s box, and an item with
 * a comb of its own keeps `groupGap` more to its sides and past its far end.
 */
export const combOf = (
  centre: Point,
  facing: number,
  items: readonly CombItem[],
  style: CombStyle
): Comb => {
  const { box, groupGap, rows: rowStyle, upright } = style;
  const trunk = snapped(facing, upright);
  const across = { x: -trunk.y, y: trunk.x };
  const half = extentAlong(trunk, box);
  const lateral = extentAlong(across, box);
  const leaf: Reach = {
    ahead: half,
    left: lateral,
    right: lateral,
  };
  const reachOf = (item: CombItem): Reach =>
    item.ownReach.pipe(
      Option.map((own): Reach => ({
        ahead: own.ahead + groupGap,
        left: own.left + groupGap,
        right: own.right + groupGap,
      })),
      Option.getOrElse(() => leaf)
    );
  const indexed = items.map((item, index): readonly [number, CombItem] => [
    index,
    item,
  ]);
  const ordered = [
    ...indexed.filter(([, item]) => Option.isNone(item.ownReach)),
    ...indexed.filter(([, item]) => Option.isSome(item.ownReach)),
  ].map(([index, item]): readonly [number, Reach] => [index, reachOf(item)]);
  const lane = { bus: half, trunk: 0 }[rowStyle.branchesFrom];
  const pointAt = (distance: number, sideways: number): Point =>
    along(along(centre, trunk, distance), across, sideways);
  const [end, rows] = Array.mapAccum(
    Array.chunksOf(ordered, 2 * rowStyle.perSide),
    { ahead: half, left: lateral, right: lateral },
    (cursor: CombCursor, row): readonly [CombCursor, RowLaid] => {
      const busAt = cursor.ahead + lane / 2;
      const base = cursor.ahead + lane + half;
      const slots = slotsOf(row);
      const onSide = (side: Side) => slots.filter((slot) => slot.side === side);
      const reachTo = (side: Side) =>
        Math.max(
          ...onSide(side).map(
            (slot) =>
              SIDES[side].sign * slot.across + slot.reach[SIDES[side].away]
          )
        );
      const buses = SIDE_ORDER.flatMap((side): readonly Bus[] =>
        Option.toArray(
          Array.last(onSide(side)).pipe(
            Option.map((outer) => ({
              from: pointAt(busAt, 0),
              items: [
                outer.index,
                ...onSide(side)
                  .slice(0, -1)
                  .map((slot) => slot.index),
              ],
              to: pointAt(busAt, outer.across),
            }))
          )
        )
      );
      const hanging = (
        {
          bus: {
            bendOf: (slot: Slot) => pointAt(busAt, slot.across),
            buses,
            trunk: busAt,
          },
          trunk: {
            bendOf: () => pointAt(base, 0),
            buses: [],
            trunk: base,
          },
        } satisfies Record<
          CombRows["branchesFrom"],
          {
            readonly bendOf: (slot: Slot) => Point;
            readonly buses: readonly Bus[];
            readonly trunk: number;
          }
        >
      )[rowStyle.branchesFrom];
      return [
        {
          ahead: base + Math.max(...row.map(([, r]) => r.ahead)),
          left: Math.max(cursor.left, reachTo("left")),
          right: Math.max(cursor.right, reachTo("right")),
        },
        {
          buses: hanging.buses,
          places: slots.map((slot): readonly [number, CombPlace] => [
            slot.index,
            { at: pointAt(base, slot.across), bend: hanging.bendOf(slot) },
          ]),
          trunk: hanging.trunk,
        },
      ];
    }
  );
  return {
    buses: rows.flatMap((row) => row.buses),
    places: rows
      .flatMap((row) => row.places)
      .toSorted(([left], [right]) => left - right)
      .map(([, place]) => place),
    reach: { ahead: end.ahead, left: end.left, right: end.right },
    trunkEnd: pointAt(
      Option.getOrElse(
        Option.map(Array.last(rows), (row) => row.trunk),
        () => 0
      ),
      0
    ),
  };
};
