import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { Point } from "./graph.ts";
import type { PackBlock, PackLink, PackStyle } from "./packing.ts";
import { pullsOf } from "./packing.ts";

const style: PackStyle = {
  between: { height: 10, width: 10 },
  box: { height: 10, width: 10 },
  inner: 0,
  line: { height: 8, width: 8 },
  node: { height: 8, width: 8 },
  search: { passes: 1, refinements: 5, steps: 4, stepsBeyond: 0, turns: [0] },
};

/** A block of one box `id` at `at`, which may come in to `least` from the hub. */
const single = (id: string, at: Point, least: number): PackBlock => ({
  boxes: [{ id, ...at }],
  least,
  range: Option.none(),
  root: at,
  runs: [],
});

/** A block whose boxes, all of item `id`, stand where they are, its root on its least distance. */
const fixed = (id: string, at: readonly Point[]): PackBlock => {
  const [root = { x: 0, y: 0 }] = at;
  return {
    boxes: at.map((point) => ({ id, ...point })),
    least: Math.hypot(root.x, root.y),
    range: Option.none(),
    root,
    runs: [],
  };
};

/** Boxes straight up from the hub, `x` across, at each of `distances`. */
const column = (x: number, distances: readonly number[]): readonly Point[] =>
  distances.map((distance) => ({ x, y: -distance }));

const link = (
  [from, fromBlock]: readonly [Point, number],
  [to, toBlock]: readonly [Point, number],
  joins: readonly string[]
): PackLink => ({ from, fromBlock, joins, to, toBlock });

/** Each block's move, to a hundredth. */
const rounded = (moves: readonly Point[]) =>
  moves.map(({ x, y }) => ({
    x: Math.round(x * 100) / 100 + 0,
    y: Math.round(y * 100) / 100 + 0,
  }));

/** The move of the last block, to a hundredth. */
const lastMove = (moves: readonly Point[]) => rounded(moves).at(-1);

/** The move of the first block, to a hundredth. */
const firstMove = (moves: readonly Point[]) => rounded(moves).at(0);

const turning = (turns: readonly number[]): PackStyle => ({
  ...style,
  search: { ...style.search, turns },
});

describe(pullsOf, () => {
  it("should move a block straight back to its least distance when nothing stands in its way", () => {
    expect(
      rounded(pullsOf([single("a", { x: 60, y: -80 }, 20)], [], style))
    ).toStrictEqual([{ x: -48, y: 64 }]);
  });

  it("should keep a block where it stands when moving in would bring its furthest box nearer by no more than a row", () => {
    expect(
      rounded(pullsOf([single("a", { x: 0, y: -100 }, 90)], [], style))
    ).toStrictEqual([{ x: 0, y: 0 }]);
  });

  it("should stop a block where its corners still lie inside its range when the range narrows towards the hub", () => {
    const block: PackBlock = {
      ...single("a", { x: 0, y: -100 }, 0),
      range: Option.some({ from: -Math.PI / 2 - 0.1, to: -Math.PI / 2 + 0.1 }),
    };

    // A corner 4 across and 4 nearer the hub lies on the range's edge when
    // the centre lies 4 / tan(0.1) + 4, about 43.9, from the hub. The first
    // clear step out is 50, and five halvings back towards 25 settle on
    // 44.53, the first of them past the edge.
    expect(lastMove(pullsOf([block], [], style))).toStrictEqual({
      x: 0,
      y: 55.47,
    });
  });

  it("should keep every corner past the inner radius when the range takes more than a half turn", () => {
    const block: PackBlock = {
      ...single("a", { x: 0, y: -100 }, 0),
      range: Option.some({ from: -Math.PI, to: Math.PI / 2 }),
    };

    // The nearer corners clear 44 once the centre lies 4 + √(44² - 4²), about
    // 47.8, from the hub. The first clear step out is 50, and five halvings
    // back towards 25 settle on 48.44.
    expect(
      lastMove(pullsOf([block], [], { ...style, inner: 44 }))
    ).toStrictEqual({ x: 0, y: 51.56 });
  });

  it("should let a block come in until a corner lies on the inner radius when that is its least distance", () => {
    // At 7 from the hub, the nearer corners lie at (3, ±4), 5 away.
    expect(
      lastMove(
        pullsOf([single("a", { x: 100, y: 0 }, 7)], [], { ...style, inner: 5 })
      )
    ).toStrictEqual({ x: -93, y: 0 });
  });

  it("should stop a block a gap's room short of another block's box when it moves in", () => {
    expect(
      lastMove(
        pullsOf(
          [
            fixed("w", column(0, [20, 30, 40, 50, 60, 70])),
            single("a", { x: 0, y: -100 }, 20),
          ],
          [],
          style
        )
      )
    ).toStrictEqual({ x: 0, y: 20 });
  });

  it("should stop a block by the room kept between blocks rather than the one inside a block when the two differ", () => {
    // The wall runs from the hub out to 60, so the room of 25 between blocks
    // stops the block at 85, where the room of 10 would let it in to 70.
    const wall = fixed("w", column(0, [0, 10, 20, 30, 40, 50, 60]));
    const [, move] = pullsOf([wall, single("a", { x: 0, y: -160 }, 20)], [], {
      ...style,
      between: { height: 25, width: 25 },
      search: { ...style.search, refinements: 12 },
    });

    expect(Math.round(move?.y ?? Number.NaN)).toBe(75);
  });

  it("should stop a block where the line it leads to another block clears a third block's run when it moves in", () => {
    const hub = { x: 0, y: 0 };
    const crossing: PackBlock = {
      ...fixed("r", [{ x: 60, y: -30 }]),
      runs: [{ from: { x: 60, y: -30 }, joins: ["r"], to: { x: 20, y: -30 } }],
    };
    const start = { x: 0, y: -100 };
    const moveWith = (turns: readonly number[], blocks: readonly PackBlock[]) =>
      pullsOf(
        [fixed("h", [hub]), single("a", start, 50), ...blocks],
        [link([hub, 0], [start, 1], ["h", "a"])],
        turning(turns)
      )[1];
    const clockwise = Math.PI / 4;

    // Turned clockwise, the line from the hub runs across the third block's
    // run, so the block stays where it stands with that run in the way.
    expect({
      across: rounded(Array.of(moveWith([clockwise], [crossing]) ?? hub)),
      free: rounded(Array.of(moveWith([clockwise], []) ?? hub)),
    }).toStrictEqual({
      across: [{ x: 0, y: 0 }],
      free: [{ x: 35.36, y: 64.64 }],
    });
  });

  it.each([
    { at: "first", hubIndex: 1, movedIndex: 0 },
    { at: "last", hubIndex: 0, movedIndex: 3 },
  ])(
    "should move a block listed $at when a line between two other blocks already crosses a third block's run elsewhere",
    ({ hubIndex, movedIndex }) => {
      const hub = { x: 0, y: 0 };
      const far = { x: 100, y: 0 };
      const crossed: PackBlock = {
        ...fixed("r", [{ x: 50, y: 60 }]),
        runs: [{ from: { x: 50, y: 60 }, joins: ["r"], to: { x: 50, y: -20 } }],
      };
      const others = [fixed("h", [hub]), fixed("f", [far]), crossed];
      const moving = single("a", { x: 0, y: -100 }, 40);
      const blocks = others.toSpliced(movedIndex, 0, moving);

      expect(
        rounded(
          pullsOf(
            blocks,
            [link([hub, hubIndex], [far, hubIndex + 1], ["h", "f"])],
            style
          )
        )[movedIndex]
      ).toStrictEqual({ x: 0, y: 60 });
    }
  );

  it("should let a line meet the runs of the two blocks it joins when either moves in", () => {
    const hub = { x: 0, y: 0 };
    const start = { x: 0, y: -100 };
    const block: PackBlock = {
      ...single("a", start, 40),
      runs: [{ from: start, joins: ["a"], to: { x: 0, y: -140 } }],
    };
    const blocks = [fixed("h", [hub]), block];

    expect({
      leading: lastMove(
        pullsOf(blocks, [link([start, 1], [hub, 0], ["a", "h"])], style)
      ),
      led: lastMove(
        pullsOf(blocks, [link([hub, 0], [start, 1], ["h", "a"])], style)
      ),
    }).toStrictEqual({ leading: { x: 0, y: 60 }, led: { x: 0, y: 60 } });
  });

  it("should stop a block where its own run clears a line between two other blocks when it moves in", () => {
    const hub = { x: 0, y: 0 };
    const far = { x: 100, y: 0 };
    const start = { x: 50, y: -100 };
    const block: PackBlock = {
      ...single("a", start, 5),
      runs: [{ from: start, joins: ["a"], to: { x: 50, y: -60 } }],
    };
    const move = lastMove(
      pullsOf(
        [fixed("h", [hub]), fixed("f", [far]), block],
        [link([hub, 0], [far, 1], ["h", "f"])],
        { ...style, search: { ...style.search, refinements: 12 } }
      )
    );

    // The run reaches 40 past the block towards the line, so the block stops
    // 40 short of it.
    expect(Math.round(move?.y ?? Number.NaN)).toBe(60);
  });

  it("should move a block when the line it leads to another block passes by the end of a third block's run", () => {
    const hub = { x: 0, y: 0 };
    const start = { x: 120, y: -40 };
    const beside: PackBlock = {
      ...fixed("r", [{ x: 60, y: -90 }]),
      runs: [{ from: { x: 60, y: -90 }, joins: ["r"], to: { x: 60, y: -30 } }],
    };

    expect(
      lastMove(
        pullsOf(
          [fixed("h", [hub]), beside, single("a", start, Math.hypot(90, 30))],
          [link([hub, 0], [start, 2], ["h", "a"])],
          style
        )
      )
    ).toStrictEqual({ x: -30, y: 10 });
  });

  it("should let a block pass beside another block's boxes when they stand exactly a gap's room apart", () => {
    expect(
      lastMove(
        pullsOf(
          [
            fixed(
              "w",
              [20, 40, 60, 80, 100].map((x) => ({ x, y: 10 }))
            ),
            single("a", { x: 100, y: 0 }, 20),
          ],
          [],
          style
        )
      )
    ).toStrictEqual({ x: -80, y: 0 });
  });

  it("should move a block to the clear spot nearest the hub when it already overlaps another", () => {
    expect(
      lastMove(
        pullsOf(
          [fixed("w", [{ x: 0, y: -98 }]), single("a", { x: 0, y: -100 }, 95)],
          [],
          {
            ...style,
            between: { height: 2, width: 10 },
            box: { height: 2, width: 10 },
            node: { height: 1, width: 8 },
          }
        )
      )
    ).toStrictEqual({ x: 0, y: 5 });
  });

  it("should move a block further out when it overlaps another where it stands and no nearer spot is clear", () => {
    expect(
      lastMove(
        pullsOf(
          [
            fixed("w", column(0, [20, 30, 40, 50, 60, 70, 80, 90, 98])),
            single("a", { x: 0, y: -100 }, 20),
          ],
          [],
          { ...style, search: { ...style.search, stepsBeyond: 2 } }
        )
      )
    ).toStrictEqual({ x: 0, y: -8.12 });
  });

  it("should keep a block on its least distance when it overlaps another there and only a spot further out is clear, so the hub stays put", () => {
    expect(
      lastMove(
        pullsOf(
          [
            fixed("w", column(0, [60, 70, 80, 90, 100])),
            single("a", { x: 0, y: -102 }, 102),
          ],
          [],
          { ...style, search: { ...style.search, stepsBeyond: 2 } }
        )
      )
    ).toStrictEqual({ x: 0, y: 0 });
  });

  it("should keep a block where it stands when it already overlaps another and no nearer spot is clear", () => {
    expect(
      lastMove(
        pullsOf(
          [
            fixed("w", column(0, [20, 30, 40, 50, 60, 70, 80, 90, 98])),
            single("a", { x: 0, y: -100 }, 20),
          ],
          [],
          style
        )
      )
    ).toStrictEqual({ x: 0, y: 0 });
  });

  it("should stop a block where the line it leads to another block clears the boxes between them when it moves in", () => {
    const top = { x: 0, y: -150 };

    expect(
      lastMove(
        pullsOf(
          [
            fixed("z", [{ x: 0, y: -50 }]),
            fixed("f", [top]),
            single("a", { x: 0, y: -100 }, 20),
          ],
          [link([{ x: 0, y: -100 }, 2], [top, 1], ["a", "f"])],
          style
        )
      )
    ).toStrictEqual({ x: 0, y: 40 });
  });

  it("should stop a block where the line another block leads to it clears the boxes between them when it moves in", () => {
    const top = { x: 0, y: -150 };

    expect(
      lastMove(
        pullsOf(
          [
            fixed("z", [{ x: 0, y: -50 }]),
            fixed("f", [top]),
            single("a", { x: 0, y: -100 }, 20),
          ],
          [link([top, 1], [{ x: 0, y: -100 }, 2], ["f", "a"])],
          style
        )
      )
    ).toStrictEqual({ x: 0, y: 40 });
  });

  it("should stop a block where it clears a line between two other blocks when it moves in", () => {
    const hub = { x: 0, y: 0 };
    const end = { x: 0, y: -50 };

    expect(
      lastMove(
        pullsOf(
          [
            fixed("h", [hub]),
            fixed("z", [end]),
            single("a", { x: 0, y: -100 }, 20),
          ],
          [link([hub, 0], [end, 1], ["h", "z"])],
          style
        )
      )
    ).toStrictEqual({ x: 0, y: 40 });
  });

  it("should move a block when a line between two other blocks already crosses a third block's box elsewhere", () => {
    const hub = { x: 0, y: 0 };
    const end = { x: 0, y: -50 };

    expect(
      lastMove(
        pullsOf(
          [
            fixed("h", [hub]),
            fixed("z", [end]),
            fixed("y", [{ x: 0, y: -25 }]),
            single("a", { x: 60, y: -80 }, 20),
          ],
          [link([hub, 0], [end, 1], ["h", "z"])],
          style
        )
      )
    ).toStrictEqual({ x: -48, y: 64 });
  });

  it("should stop a block where its own runs clear another block's boxes when it moves in", () => {
    const block: PackBlock = {
      ...fixed("a", column(0, [100, 160])),
      least: 20,
      runs: [{ from: { x: 0, y: -100 }, joins: ["a"], to: { x: 0, y: -160 } }],
    };

    expect(
      lastMove(pullsOf([fixed("z", [{ x: 0, y: -50 }]), block], [], style))
    ).toStrictEqual({ x: 0, y: 40 });
  });

  it("should stop a block where another block's runs clear its box when it moves in", () => {
    const strung: PackBlock = {
      ...fixed("z", column(0, [20, 80])),
      runs: [{ from: { x: 0, y: -20 }, joins: ["z"], to: { x: 0, y: -80 } }],
    };

    // Between 30 and 70 no box overlaps, but the run crosses the box, so it
    // stops at 90, a row past the box at 80.
    expect(
      lastMove(pullsOf([strung, single("a", { x: 0, y: -120 }, 40)], [], style))
    ).toStrictEqual({ x: 0, y: 30 });
  });

  it("should let a run cross a box of an item it joins when the block moves in", () => {
    const strung: PackBlock = {
      ...fixed("z", column(0, [20, 80])),
      runs: [
        { from: { x: 0, y: -20 }, joins: ["z", "a"], to: { x: 0, y: -80 } },
      ],
    };

    expect(
      lastMove(pullsOf([strung, single("a", { x: 0, y: -120 }, 40)], [], style))
    ).toStrictEqual({ x: 0, y: 80 });
  });

  it("should turn a block aside when that brings it nearer than moving straight in", () => {
    // Turned clockwise by 0.5, the box clears the wall once it lies 10 across
    // from it, 10 / sin(0.5), about 20.9, from the hub. The first clear step
    // out is 40, and five halvings back towards 20 settle on 21.25.
    const turned = 21.25;

    expect(
      lastMove(
        pullsOf(
          [
            fixed("w", column(0, [20, 30, 40, 50, 60, 70, 80, 90])),
            single("a", { x: 0, y: -100 }, 20),
          ],
          [],
          turning([0, 0.5, -0.5])
        )
      )
    ).toStrictEqual({
      x: Math.round(turned * Math.sin(0.5) * 100) / 100,
      y: Math.round((100 - turned * Math.cos(0.5)) * 100) / 100,
    });
  });

  it("should take a later turn when it brings the block nearer than an earlier one", () => {
    const [move] = pullsOf(
      [
        single("a", { x: 0, y: -100 }, 20),
        fixed("w", column(0, [20, 30, 40, 50, 60, 70, 80, 90])),
        fixed("r", column(14, [20, 30, 40, 50])),
      ],
      [],
      turning([0.5, -0.5])
    );

    expect(Math.sign(move?.x ?? 0)).toBe(-1);
  });

  it("should turn a block the way that brings its furthest box nearest when the other way brings its nearest box nearer", () => {
    // Turned clockwise, the boxes lie about 49 to 115 from the hub; turned
    // the other way, 70 to 102.
    const block: PackBlock = {
      ...single("a", { x: 0, y: -100 }, 70),
      boxes: [
        { id: "a", x: 0, y: -100 },
        { id: "b", x: -60, y: -80 },
        { id: "c", x: 20, y: -140 },
      ],
    };
    const [move] = pullsOf([block], [], turning([0.5, -0.5]));

    expect(Math.sign(move?.x ?? 0)).toBe(-1);
  });

  it("should turn a block the other way when turning it one way lays one of its boxes across the line that leads to it", () => {
    const block: PackBlock = {
      ...single("a", { x: 0, y: -100 }, 60),
      boxes: [
        { id: "a", x: 0, y: -100 },
        { id: "b", x: -16, y: -70 },
      ],
    };
    const hub = { x: 0, y: 0 };
    const [, move] = pullsOf(
      [fixed("h", [hub]), block],
      [link([hub, 0], [{ x: 0, y: -100 }, 1], ["h", "a"])],
      turning([0.5, -0.5])
    );

    expect(Math.sign(move?.x ?? 0)).toBe(-1);
  });

  it("should move the largest block first when two blocks want one spot", () => {
    const large: PackBlock = {
      ...fixed("b", column(0, [100, 112])),
      least: 20,
    };

    // The large block comes in to 20, and the single box stops a row past
    // the large block's far box, at 42.5, where five halvings land.
    expect(
      rounded(
        pullsOf([single("s", { x: 0, y: -200 }, 20), large], [], style)
      ).map(({ y }) => y)
    ).toStrictEqual([157.5, 80]);
  });

  it("should move a block again into the room another left when it is tried a second time", () => {
    const hub = { x: 0, y: 0 };
    const large: PackBlock = {
      ...fixed("b", column(0, [100, 112])),
      least: 20,
    };

    // The large block first stops at 70, behind s at 60. Once s has come in
    // to 30, the second pass brings the large block in to 40.31, the first
    // spot five halvings find that clears s by a row.
    expect(
      rounded(
        pullsOf(
          [fixed("h", [hub]), single("s", { x: 0, y: -60 }, 30), large],
          [link([hub, 0], [{ x: 0, y: -60 }, 1], ["h", "s"])],
          { ...style, search: { ...style.search, passes: 2 } }
        )
      ).map(({ y }) => y)
    ).toStrictEqual([0, 30, 59.69]);
  });

  it("should move a block by less than a row when that frees the end of one of its runs from a box touching it", () => {
    const block: PackBlock = {
      ...single("a", { x: 100, y: 0 }, 95),
      runs: [{ from: { x: 100, y: 0 }, joins: ["a"], to: { x: 140, y: 0 } }],
    };

    expect(
      firstMove(pullsOf([block, fixed("z", [{ x: 144, y: 0 }])], [], style))
    ).toStrictEqual({ x: -5, y: 0 });
  });

  it("should move a block by less than a row when that frees the end of one of its upright runs from a box touching it", () => {
    const block: PackBlock = {
      ...single("a", { x: 100, y: 0 }, 95),
      runs: [{ from: { x: 100, y: 0 }, joins: ["a"], to: { x: 100, y: -40 } }],
    };

    expect(
      firstMove(pullsOf([block, fixed("z", [{ x: 100, y: -44 }])], [], style))
    ).toStrictEqual({ x: -5, y: 0 });
  });

  it("should stop a block where the run it reaches towards the hub with clears another block's box when it moves in", () => {
    const block: PackBlock = {
      ...single("a", { x: 100, y: 0 }, 40),
      runs: [{ from: { x: 100, y: 0 }, joins: ["a"], to: { x: 60, y: 0 } }],
    };

    // The run's near end clears the box at 30 once the block stands past 74.
    // The first clear step out is 85, and five halvings back towards 70
    // settle on 74.22.
    expect(
      lastMove(pullsOf([fixed("z", [{ x: 30, y: 0 }]), block], [], style))
    ).toStrictEqual({ x: -25.78, y: 0 });
  });

  it("should stop a block a row past another block's level run when it moves in along it", () => {
    const strung: PackBlock = {
      ...fixed("z", [
        { x: 20, y: 0 },
        { x: 80, y: 0 },
      ]),
      runs: [{ from: { x: 20, y: 0 }, joins: ["z"], to: { x: 80, y: 0 } }],
    };

    expect(
      lastMove(pullsOf([strung, single("a", { x: 120, y: 0 }, 40)], [], style))
    ).toStrictEqual({ x: -30, y: 0 });
  });

  it("should let a block move when another block's box stands exactly a gap's room across from it", () => {
    expect(
      lastMove(
        pullsOf(
          [fixed("z", [{ x: 110, y: 5 }]), single("a", { x: 100, y: 0 }, 20)],
          [],
          style
        )
      )
    ).toStrictEqual({ x: -80, y: 0 });
  });

  it("should stop a block where its furthest box still comes in by more than a row when moving further in would push that box out", () => {
    // The box at 50 lies on the far side of the hub, so it moves away as the
    // block moves in. The furthest box starts 200 out, and only spots that
    // bring it within 190 count.
    const block: PackBlock = {
      ...single("a", { x: 0, y: -200 }, 0),
      boxes: [
        { id: "a", x: 0, y: -200 },
        { id: "b", x: 0, y: 50 },
      ],
    };
    const [move] = pullsOf([block], [], style);
    const furthest = Math.max(200 - (move?.y ?? 0), 50 + (move?.y ?? 0));

    expect(furthest).toBeLessThan(190);
  });

  it("should stop a block where another block's run clears every one of its boxes when only one of them would cross it", () => {
    const strung: PackBlock = {
      ...fixed("z", column(0, [20, 80])),
      runs: [{ from: { x: 0, y: -20 }, joins: ["z"], to: { x: 0, y: -80 } }],
    };
    const block: PackBlock = {
      ...single("a", { x: 0, y: -120 }, 40),
      boxes: [
        { id: "a", x: 0, y: -120 },
        { id: "b", x: 50, y: -120 },
      ],
    };

    expect(lastMove(pullsOf([strung, block], [], style))).toStrictEqual({
      x: 0,
      y: 30,
    });
  });
});
