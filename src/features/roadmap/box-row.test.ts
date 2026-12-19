import { describe, expect, it } from "vite-plus/test";
import { findBoxesAcross, sortBoxRow } from "./box-row.ts";

/** Boxes 20 wide, centred every 10 from -50 to 50 and given out of order. */
const row = sortBoxRow(
  [50, -50, 0, 30, -30, 10, -10, 40, -40, 20, -20].map((x) => ({ x, y: x })),
  { height: 4, width: 20 }
);

const acrossXs = (x: number, width: number) =>
  findBoxesAcross(row, { x, y: 0 }, { height: 1, width }).map((box) => box.x);

describe(findBoxesAcross, () => {
  it("should give the boxes whose span overlaps the box's, from left to right, when some lie on either side", () => {
    // A box 20 wide at 5 reaches from -5 to 15, so the boxes centred from
    // -10 to 20 overlap it and those at -15 and 25 would only meet it.
    expect(acrossXs(5, 20)).toStrictEqual([-10, 0, 10, 20]);
  });

  it("should leave out a box on either side when its edge only meets the box's", () => {
    // A box 20 wide at 0 reaches from -10 to 10, and the boxes at -20 and 20
    // reach just to -10 and 10.
    expect(acrossXs(0, 20)).toStrictEqual([-10, 0, 10]);
  });

  it("should give every box when the box spans the whole row", () => {
    expect(acrossXs(0, 200)).toHaveLength(11);
  });

  it.each([
    { side: "left", x: -100 },
    { side: "right", x: 100 },
  ])(
    "should give no box when the box lies past the row on the $side",
    ({ x }) => {
      expect(acrossXs(x, 20)).toStrictEqual([]);
    }
  );

  it("should give no box when the row holds none", () => {
    expect(
      findBoxesAcross(
        sortBoxRow([], { height: 4, width: 20 }),
        { x: 0, y: 0 },
        { height: 1, width: 20 }
      )
    ).toStrictEqual([]);
  });
});
