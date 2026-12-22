import { Array, Option } from "effect";
import type { Point } from "./graph.ts";
import type { BoxSize } from "./separation.ts";

/**
 * How far an item, with everything hung below it, reaches from its own
 * box's centre in a comb's frame: `ahead` along the trunk, and `left` and
 * `right` across it. Back towards where the trunk starts, an item reaches
 * half a box, but one with an arch can reach further back, which this does
 * not measure, so an arch is laid out clear only on a node no comb holds.
 */
interface Reach {
  readonly ahead: number;
  readonly left: number;
  readonly right: number;
}

/**
 * One item hung on a comb: how far its own comb reaches from its box's
 * centre, or none where it has no comb and takes one box.
 */
export interface CombItem {
  /** The centres of the boxes its own comb holds at any depth, seen from its box's centre. */
  readonly boxesUnder: () => readonly Point[];
  readonly ownReach: Option.Option<Reach>;
}

/** Where an item on a comb sits, and where its branch leaves the trunk or a bus. */
interface CombPlace {
  readonly at: Point;
  readonly bend: Point;
}

/**
 * A line across a row that carries branches out to items standing more
 * than one column from the trunk, and the indices of the items hung on it.
 */
interface Bus {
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

/** How a comb's rows stand: in straight rows, or in one arched row. */
export type CombRows = StraightRows | ArchRow;

/**
 * How many items stand on each side of the trunk in a row, and where their
 * branches leave from, the trunk level with each item or a bus across the row
 * behind them.
 */
interface StraightRows {
  readonly branchesFrom: "trunk" | "bus";
  readonly perSide: number;
}

/**
 * One row of every item, whose bus bends back towards the comb's own box the
 * further it runs from the trunk, along the top of an ellipse. The ellipse
 * reaches `spread` times as far to each side as the outermost item stands
 * and `rise` times that far along the trunk.
 */
interface ArchRow {
  readonly branchesFrom: "arch";
  readonly rise: number;
  readonly spread: number;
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

/** How far across the trunk `slots`, with what hangs on them, reach to `side`. */
const furthestTo = (side: Side, slots: readonly Slot[]): number =>
  Math.max(
    ...slots.map(
      (slot) => SIDES[side].sign * slot.across + slot.reach[SIDES[side].away]
    )
  );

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

/** How far back towards the comb's own box a row's bus lies at the distance `across` from the trunk. */
type Bow = (across: number) => number;

/** The bow of `row`'s bus over items standing at `slots`: along the top of its ellipse. */
const archedOver = (row: ArchRow, slots: readonly Slot[]): Bow => {
  const halfWidth =
    row.spread * Math.max(...slots.map((slot) => Math.abs(slot.across)));
  const height = row.rise * halfWidth;
  return (across) => height * (1 - Math.sqrt(1 - (across / halfWidth) ** 2));
};

/** A slot of an arched row, the point its branch rises from, and how far more than a straight row's its box stands past the bus. */
interface ArchedSlot {
  readonly bow: number;
  readonly lift: number;
  readonly previous: { readonly across: number; readonly bow: number };
  readonly slot: Slot;
}

/**
 * Walks one side's `slots` outwards along the bus `bow` bends. The bus runs
 * straight from each item's branch to the next one's, so it climbs under the
 * part of an item towards the trunk, and `liftOf` gives how far the item is
 * lifted over a stretch of that slope.
 */
const archedSlotsOf = (
  slots: readonly Slot[],
  bow: Bow,
  liftOf: (slot: Slot, slope: number) => number
): readonly ArchedSlot[] => {
  const [, arched] = Array.mapAccum(
    slots,
    { across: 0, bow: 0 },
    (previous, slot): readonly [ArchedSlot["previous"], ArchedSlot] => {
      const here = { across: slot.across, bow: bow(slot.across) };
      const slope =
        (here.bow - previous.bow) / Math.abs(here.across - previous.across);
      return [
        here,
        { bow: here.bow, lift: liftOf(slot, slope), previous, slot },
      ];
    }
  );
  return arched;
};

/** A comb's items in the order they are laid out, and its frame: distances along its trunk and across it, as points of the map. */
interface CombFrame {
  /** Half a box along the trunk. */
  readonly half: number;
  /** Half a box across the trunk. */
  readonly lateral: number;
  readonly ordered: readonly (readonly [number, Reach])[];
  readonly pointAt: (distance: number, sideways: number) => Point;
  /** How far ahead along the trunk and across it `point` lies from the box it is seen from. */
  readonly seenFrom: (point: Point) => {
    readonly ahead: number;
    readonly across: number;
  };
}

const frameOf = (
  centre: Point,
  facing: number,
  items: readonly CombItem[],
  { box, groupGap, upright }: CombStyle
): CombFrame => {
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
  return {
    half,
    lateral,
    ordered,
    pointAt: (distance, sideways) =>
      along(along(centre, trunk, distance), across, sideways),
    seenFrom: (point) => ({
      across: point.x * across.x + point.y * across.y,
      ahead: point.x * trunk.x + point.y * trunk.y,
    }),
  };
};

/** Hangs the items of `frame` on one row whose bus `row` bends. */
const archOf = (
  { half, lateral, ordered, pointAt, seenFrom }: CombFrame,
  items: readonly CombItem[],
  row: ArchRow
): Comb => {
  const busAt = half + half / 2;
  const base = busAt + half / 2 + half;
  const slots = slotsOf(ordered);
  const bow = archedOver(row, slots);
  /** The least lift that keeps the item's box, and each box under it, past a bus of `slope`. */
  const liftOf = ({ index, side }: Slot, slope: number): number =>
    Math.max(
      0,
      ...[
        { across: 0, ahead: 0 },
        ...Option.toArray(Array.get(items, index)).flatMap((item) =>
          item.boxesUnder().map(seenFrom)
        ),
      ].map(
        (box) =>
          slope * (lateral - SIDES[side].sign * box.across) -
          (base - busAt + box.ahead - half)
      )
    );
  const sides = SIDE_ORDER.map((side) =>
    archedSlotsOf(
      slots.filter((slot) => slot.side === side),
      bow,
      liftOf
    )
  );
  const placed = sides.flat().map((arched) => ({
    ...arched,
    at: base - arched.bow + arched.lift,
  }));
  const reachTo = (side: Side) => Math.max(lateral, furthestTo(side, slots));
  return {
    buses: sides.flatMap((arched) =>
      arched.map(({ bow: bowHere, previous, slot }, at): Bus => ({
        from: pointAt(busAt - previous.bow, previous.across),
        items: [
          slot.index,
          ...arched.slice(at + 1).map((further) => further.slot.index),
        ],
        to: pointAt(busAt - bowHere, slot.across),
      }))
    ),
    places: placed
      .toSorted((left, right) => left.slot.index - right.slot.index)
      .map(({ at, bow: bowHere, slot }) => ({
        at: pointAt(at, slot.across),
        bend: pointAt(busAt - bowHere, slot.across),
      })),
    reach: {
      ahead: Math.max(
        half,
        ...placed.map(({ at, slot }) => at + slot.reach.ahead)
      ),
      left: reachTo("left"),
      right: reachTo("right"),
    },
    trunkEnd: pointAt(busAt, 0),
  };
};

/** Hangs the items of `frame` in rows as `rowStyle` stands them. */
const straightCombOf = (
  { half, lateral, ordered, pointAt }: CombFrame,
  rowStyle: StraightRows
): Comb => {
  const lane = { bus: half, trunk: 0 }[rowStyle.branchesFrom];
  const [end, rows] = Array.mapAccum(
    Array.chunksOf(ordered, 2 * rowStyle.perSide),
    { ahead: half, left: lateral, right: lateral },
    (cursor: CombCursor, row): readonly [CombCursor, RowLaid] => {
      const busAt = cursor.ahead + lane / 2;
      const base = cursor.ahead + lane + half;
      const slots = slotsOf(row);
      const onSide = (side: Side) => slots.filter((slot) => slot.side === side);
      const reachTo = (side: Side) => furthestTo(side, onSide(side));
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
          StraightRows["branchesFrom"],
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

/**
 * Hangs `items` on a comb whose trunk leaves the box at `centre` in the
 * direction along the screen's axes `snapped` picks for `facing`, in
 * radians. Items stand in rows of `rows.perSide` a side, those without a
 * comb of their own first, each row read from left to right in the order
 * given. Where branches leave from the trunk, an item's branch leaves it
 * level with the item; where they leave from a bus, a bus runs across the
 * row behind its items, and each item's branch rises from the bus. An arched
 * row holds every item and bends its bus back towards `centre`. Boxes of
 * size `box`, gaps included, and the combs hung on them stay clear of each
 * other, of the trunk, of the buses and of `centre`'s box, and an item with
 * a comb of its own keeps `groupGap` more to its sides and past its far end.
 * The bus of an arch of one or two items is the exception: it can run back
 * across `centre`'s box.
 */
export const combOf = (
  centre: Point,
  facing: number,
  items: readonly CombItem[],
  style: CombStyle
): Comb => {
  const frame = frameOf(centre, facing, items, style);
  const { rows } = style;
  if (rows.branchesFrom === "arch") {
    return archOf(frame, items, rows);
  }
  return straightCombOf(frame, rows);
};
