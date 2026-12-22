import { describe, expect, it } from "vite-plus/test";
import type { Point } from "./graph.ts";
import {
  MAX_SCALE,
  MIN_SCALE,
  READABLE_PIXELS_PER_UNIT,
  WIDE_SCREEN,
} from "./map.tuning.ts";
import type { MoveCommand, Size, View } from "./viewport.ts";
import {
  applyKeyCommand,
  applyPinch,
  centerOn,
  clientToViewBox,
  detailAnchor,
  FIT_VIEW,
  focusView,
  frameView,
  graphToClient,
  graphUnitsPerPixel,
  grownAround,
  initialView,
  openingView,
  keyCommand,
  panBy,
  pinchOf,
  viewBoxToGraph,
  visibleGraphArea,
  wheelFactor,
  zoomAt,
} from "./viewport.ts";

const viewBox = { height: 1000, width: 2000, x: -1000, y: -500 };

const rounded = (view: View | Point) =>
  Object.fromEntries(
    Object.entries(view).map(([key, value]) => [
      key,
      Math.round(value * 1000) / 1000,
    ])
  );

describe(zoomAt, () => {
  it("should keep the graph point under the anchor when zooming in", () => {
    const anchor = { x: 100, y: 50 };
    const view = { scale: 1, x: 10, y: 20 };

    expect(
      rounded(viewBoxToGraph(zoomAt(view, 2, anchor), anchor))
    ).toStrictEqual(rounded(viewBoxToGraph(view, anchor)));
  });

  it.each([
    ["in past the largest scale", 100, MAX_SCALE],
    ["out past the smallest scale", 0.01, MIN_SCALE],
  ])("should stop at the limit when zooming %s", (_label, factor, limit) => {
    expect(zoomAt(FIT_VIEW, factor, { x: 0, y: 0 }).scale).toBe(limit);
  });
});

describe(panBy, () => {
  it("should move by the delta and keep the scale when panning", () => {
    expect(panBy({ scale: 2, x: 1, y: 2 }, { x: 3, y: -4 })).toStrictEqual({
      scale: 2,
      x: 4,
      y: -2,
    });
  });
});

describe(centerOn, () => {
  it("should draw the target at the anchor when centring", () => {
    expect(centerOn(2, { x: 10, y: 5 }, { x: 100, y: 50 })).toStrictEqual({
      scale: 2,
      x: 80,
      y: 40,
    });
  });
});

describe(graphToClient, () => {
  it.each([
    [
      "letterboxed top and bottom",
      { height: 400, left: 10, top: 20, width: 400 },
    ],
    [
      "letterboxed left and right",
      { height: 100, left: 30, top: 5, width: 600 },
    ],
  ])(
    "should return the client point that reads back as the graph point when the box is %s",
    (_name, rect) => {
      const view = { scale: 2.5, x: 40, y: -30 };
      const point = { x: 120, y: -80 };
      const back = viewBoxToGraph(
        view,
        clientToViewBox(
          graphToClient(view, point, viewBox, rect),
          viewBox,
          rect
        )
      );

      expect([back.x, back.y]).toStrictEqual([
        expect.closeTo(point.x),
        expect.closeTo(point.y),
      ]);
    }
  );
});

describe(clientToViewBox, () => {
  it.each([
    [
      "the top-left corner of a box letterboxed top and bottom",
      { height: 400, left: 10, top: 20, width: 400 },
      { x: 10, y: 120 },
      { x: -1000, y: -500 },
    ],
    [
      "the middle of a box letterboxed top and bottom",
      { height: 400, left: 10, top: 20, width: 400 },
      { x: 210, y: 220 },
      { x: 0, y: 0 },
    ],
    [
      "the top-left corner of a box letterboxed left and right",
      { height: 100, left: 30, top: 5, width: 600 },
      { x: 230, y: 5 },
      { x: -1000, y: -500 },
    ],
  ])(
    "%s maps to its point in the viewBox",
    (_label, rect, client, expected) => {
      expect(clientToViewBox(client, viewBox, rect)).toStrictEqual(expected);
    }
  );
});

describe(openingView, () => {
  it("should zoom in on the hub when the screen is too small to read the whole graph", () => {
    const screen = { height: 844, width: 390 };

    expect(openingView(viewBox, screen)).toStrictEqual(
      initialView(viewBox, screen, { x: 0, y: 0 })
    );
  });
});

describe(initialView, () => {
  it("should show the whole graph when it is readable with room to spare", () => {
    expect(
      initialView(viewBox, { height: 1000, width: 2000 }, { x: 0, y: 0 })
    ).toBe(FIT_VIEW);
  });

  it("should show the whole graph when it is just readable at full size", () => {
    expect(
      initialView(
        viewBox,
        {
          height: 1000 * READABLE_PIXELS_PER_UNIT,
          width: 2000 * READABLE_PIXELS_PER_UNIT,
        },
        { x: 0, y: 0 }
      )
    ).toBe(FIT_VIEW);
  });

  it("should zoom in on the focus when the screen is too small to read the whole graph", () => {
    expect(
      rounded(
        initialView(viewBox, { height: 844, width: 390 }, { x: 10, y: 20 })
      )
    ).toStrictEqual({ scale: 3.179, x: -31.795, y: -63.59 });
  });
});

describe(detailAnchor, () => {
  it("should aim left of the side panel when the screen is wide", () => {
    expect(
      detailAnchor({ height: 800, left: 0, top: 0, width: 1000 })
    ).toStrictEqual({ x: 292, y: 400 });
  });

  it("should aim left of the side panel when the screen is just wide enough", () => {
    expect(
      detailAnchor({ height: 800, left: 4, top: 6, width: WIDE_SCREEN })
    ).toStrictEqual({ x: 4 + (WIDE_SCREEN - 416) / 2, y: 406 });
  });

  it("should aim above the bottom sheet when the screen is narrow", () => {
    expect(
      rounded(
        detailAnchor({ height: 800, left: 5, top: 10, width: WIDE_SCREEN - 1 })
      )
    ).toStrictEqual({ x: 388.5, y: 190 });
  });
});

describe(focusView, () => {
  it("should keep a readable scale when bringing the target to the anchor", () => {
    expect(
      focusView(
        { scale: 2, x: 0, y: 0 },
        { x: 10, y: 10 },
        { x: 1000, y: 500 },
        viewBox,
        { height: 1000, left: 0, top: 0, width: 2000 }
      )
    ).toStrictEqual({ scale: 2, x: -20, y: -20 });
  });

  it("should zoom in to a readable scale when the view is too far out", () => {
    expect(
      rounded(
        focusView(
          { scale: 1, x: 3, y: 4 },
          { x: 10, y: 20 },
          { x: 0, y: 0 },
          viewBox,
          {
            height: 500,
            left: 0,
            top: 0,
            width: 1000,
          }
        )
      )
    ).toStrictEqual({ scale: 1.24, x: -1012.4, y: -524.8 });
  });
});

describe(keyCommand, () => {
  it.each([
    ["ArrowUp", { delta: { x: 0, y: 80 }, kind: "pan" }],
    ["ArrowDown", { delta: { x: 0, y: -80 }, kind: "pan" }],
    ["ArrowLeft", { delta: { x: 80, y: 0 }, kind: "pan" }],
    ["ArrowRight", { delta: { x: -80, y: 0 }, kind: "pan" }],
    ["+", { factor: 1.25, kind: "zoom" }],
    ["=", { factor: 1.25, kind: "zoom" }],
    ["-", { factor: 0.8, kind: "zoom" }],
    ["0", { kind: "fit" }],
    ["a", { kind: "none" }],
  ])("%s maps to its command", (key, command) => {
    expect(keyCommand(key)).toStrictEqual(command);
  });
});

describe(applyKeyCommand, () => {
  const view = { scale: 2, x: 5, y: 5 };
  const center = { x: 0, y: 0 };

  const cases: readonly (readonly [string, MoveCommand, View])[] = [
    [
      "a pan moves the view",
      { delta: { x: 1, y: 2 }, kind: "pan" },
      { scale: 2, x: 6, y: 7 },
    ],
    [
      "a zoom scales around the centre",
      { factor: 2, kind: "zoom" },
      { scale: 4, x: 10, y: 10 },
    ],
  ];

  it.each(cases)("%s", (_label, command, expected) => {
    expect(applyKeyCommand(view, command, center)).toStrictEqual(expected);
  });
});

describe(wheelFactor, () => {
  it.each([
    ["turned away zooms in", -400, Math.E],
    ["turned back zooms out", 400, 1 / Math.E],
  ])("%s", (_label, deltaY, factor) => {
    expect(wheelFactor(deltaY)).toBeCloseTo(factor);
  });
});

describe(pinchOf, () => {
  it("should measure the centre and the distance when two fingers touch", () => {
    expect(pinchOf({ x: 2, y: 4 }, { x: 8, y: 12 })).toStrictEqual({
      center: { x: 5, y: 8 },
      distance: 10,
    });
  });
});

describe(applyPinch, () => {
  it("should zoom by the change in distance and follow the centre when two fingers move", () => {
    expect(
      applyPinch(
        FIT_VIEW,
        pinchOf({ x: 0, y: 2 }, { x: 10, y: 2 }),
        pinchOf({ x: 0, y: 5 }, { x: 20, y: 5 })
      )
    ).toStrictEqual({ scale: 2, x: 0, y: 1 });
  });

  it("should not divide by zero when the fingers started on one spot", () => {
    expect(
      applyPinch(
        FIT_VIEW,
        pinchOf({ x: 0, y: 0 }, { x: 0, y: 0 }),
        pinchOf({ x: 0, y: 0 }, { x: 2, y: 0 })
      ).scale
    ).toBe(2);
  });
});

describe(frameView, () => {
  const rect = { height: 1000, left: 0, top: 0, width: 2000 };
  const anchor = { x: 1000, y: 500 };

  it("should keep the view's scale when the box already fits the room", () => {
    expect(
      frameView(
        { scale: 2, x: 0, y: 0 },
        { height: 100, width: 100, x: 0, y: 0 },
        anchor,
        { height: 1000, width: 1000 },
        viewBox,
        rect
      )
    ).toStrictEqual({ scale: 2, x: -100, y: -100 });
  });

  it("should zoom in to a readable scale when the view is too far out", () => {
    expect(
      frameView(
        { scale: 0.6, x: 0, y: 0 },
        { height: 100, width: 100, x: 0, y: 0 },
        anchor,
        { height: 1000, width: 1000 },
        viewBox,
        rect
      )
    ).toStrictEqual({ scale: READABLE_PIXELS_PER_UNIT, x: -31, y: -31 });
  });

  it("should zoom out until the box fits the room's width when it is too wide", () => {
    expect(
      frameView(
        { scale: 2, x: 0, y: 0 },
        { height: 200, width: 1000, x: 0, y: 0 },
        anchor,
        { height: 1000, width: 1500 },
        viewBox,
        rect
      )
    ).toStrictEqual({ scale: 1.5, x: -750, y: -150 });
  });

  it("should zoom out until the box fits the room's height when it is too tall", () => {
    expect(
      frameView(
        { scale: 2, x: 0, y: 0 },
        { height: 1000, width: 100, x: 0, y: 0 },
        anchor,
        { height: 800, width: 1000 },
        viewBox,
        rect
      )
    ).toStrictEqual({ scale: 0.8, x: -40, y: -400 });
  });

  it("should stop at the smallest scale when the box is far larger than the room", () => {
    expect(
      frameView(
        { scale: 2, x: 0, y: 0 },
        { height: 1000, width: 100, x: 0, y: 0 },
        anchor,
        { height: 100, width: 1000 },
        viewBox,
        rect
      ).scale
    ).toBe(MIN_SCALE);
  });

  it("should measure the readable scale and the room against the map's size on screen when the map is drawn smaller than its viewBox", () => {
    const half = { height: 500, left: 0, top: 0, width: 1000 };
    const centre = { x: 500, y: 250 };
    const frame = (box: { height: number; width: number }, room: Size) =>
      frameView(
        { scale: 0.6, x: 0, y: 0 },
        { ...box, x: 0, y: 0 },
        centre,
        room,
        viewBox,
        half
      ).scale;

    expect([
      frame({ height: 100, width: 100 }, { height: 1000, width: 1000 }),
      frame({ height: 10, width: 1000 }, { height: 1000, width: 400 }),
      frame({ height: 1000, width: 10 }, { height: 400, width: 1000 }),
    ]).toStrictEqual([READABLE_PIXELS_PER_UNIT * 2, 0.8, 0.8]);
  });
});

describe(graphUnitsPerPixel, () => {
  // The 2000-unit-wide viewBox fills 400 pixels, 5 units to a pixel.
  const screen = { height: 1000, width: 400 };

  it("should span the viewBox's units per pixel when the view is fitted", () => {
    expect(graphUnitsPerPixel(FIT_VIEW, viewBox, screen)).toBe(5);
  });

  it("should span fewer graph units per pixel when the view zooms in", () => {
    expect(graphUnitsPerPixel({ scale: 4, x: 0, y: 0 }, viewBox, screen)).toBe(
      1.25
    );
  });
});

describe(visibleGraphArea, () => {
  it("should run past the viewBox when meet leaves room beside it", () => {
    // 400 by 1000 pixels show the 2000 by 1000 viewBox 400 by 200 pixels, so
    // the screen spans 5000 units from top to bottom around its middle.
    expect(
      visibleGraphArea(FIT_VIEW, viewBox, { height: 1000, width: 400 })
    ).toStrictEqual({ height: 5000, width: 2000, x: -1000, y: -2500 });
  });

  it("should shrink to the part zoomed in on when the view zooms in", () => {
    expect(
      visibleGraphArea({ scale: 2, x: 0, y: 0 }, viewBox, {
        height: 1000,
        width: 2000,
      })
    ).toStrictEqual({ height: 500, width: 1000, x: -500, y: -250 });
  });
});

describe(grownAround, () => {
  it("should keep the centre when the bounds grow by a factor in width and height", () => {
    expect(
      grownAround({ height: 20, width: 40, x: 10, y: -10 }, 3)
    ).toStrictEqual({ height: 60, width: 120, x: -30, y: -30 });
  });
});
