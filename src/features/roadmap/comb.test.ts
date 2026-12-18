import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { CombItem } from "./comb.ts";
import { combOf } from "./comb.ts";

const box = { height: 84, width: 220 };
const upright = 0.4;
const leaf: CombItem = { ownReach: Option.none() };

const hungAt = (x: number, y: number, bendX: number, bendY: number) => ({
  at: { x, y },
  bend: Option.some({ x: bendX, y: bendY }),
});

describe(combOf, () => {
  it("should hang items in two columns either side of a trunk running up when the comb faces up", () => {
    expect(
      combOf({ x: 0, y: 0 }, -Math.PI / 2, [leaf, leaf, leaf], box, upright)
    ).toStrictEqual({
      places: [
        hungAt(-110, -84, 0, -84),
        hungAt(110, -84, 0, -84),
        hungAt(-110, -168, 0, -168),
      ],
      reach: 210,
      trunkEnd: { x: 0, y: -168 },
    });
  });

  it("should hang the comb down when it faces down by at least the upright share", () => {
    expect(
      combOf({ x: 0, y: 0 }, Math.asin(0.4), [leaf], box, upright).places
    ).toStrictEqual([hungAt(110, 84, 0, 84)]);
  });

  it("should run the trunk across to the right when the comb faces nearer the horizontal", () => {
    expect(
      combOf({ x: 10, y: 0 }, 0.3, [leaf, leaf], box, upright).places
    ).toStrictEqual([hungAt(230, -42, 230, 0), hungAt(230, 42, 230, 0)]);
  });

  it("should run the trunk across to the left when the comb faces left", () => {
    expect(
      combOf({ x: 0, y: 0 }, Math.PI, [leaf], box, upright).places
    ).toStrictEqual([hungAt(-220, 42, -220, 0)]);
  });

  it("should set items with combs of their own on the trunk past the rows, each past the comb before, and end the trunk at the last when some have one", () => {
    expect(
      combOf(
        { x: 0, y: 0 },
        -Math.PI / 2,
        [{ ownReach: Option.some(100) }, leaf, { ownReach: Option.some(50) }],
        box,
        upright
      )
    ).toStrictEqual({
      places: [
        { at: { x: 0, y: -168 }, bend: Option.none() },
        hungAt(-110, -84, 0, -84),
        { at: { x: 0, y: -352 }, bend: Option.none() },
      ],
      reach: 444,
      trunkEnd: { x: 0, y: -352 },
    });
  });
});
