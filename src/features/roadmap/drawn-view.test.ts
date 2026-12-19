import { describe, expect, it } from "vite-plus/test";
import { drawingFor, drawingsFor } from "./drawn-view.ts";
import type { Point } from "./graph.ts";
import { MAP_OVERSCAN, ZOOM_OUT_LEAD } from "./map.tuning.ts";
import type { View } from "./viewport.ts";
import { measuredScreenOf, UNMEASURED_SCREEN } from "./viewport.ts";

// 400 × 200 pixels show the 2000 × 1000 viewBox, a fifth of a pixel to a
// unit, with the viewBox's centre (0, 0) at the screen's centre (200, 100).
const viewBox = { height: 1000, width: 2000, x: -1000, y: -500 };
const screen = measuredScreenOf({ height: 200, width: 400 });
const PIXELS_PER_UNIT = 0.2;
const SCREEN_CENTRE = { x: 200, y: 100 };

const drawn: View = { scale: 2, x: 0, y: 0 };

// The overscan reaches 1.5 screens past each side: 3000 viewBox units
// across and 1500 up and down. Pans to `offset` times that on each side, and
// what each draws: the drawing kept, the view itself, or another view.
const pansTo = (offset: number): readonly string[] =>
  [
    { scale: 2, x: offset * 3000, y: 0 },
    { scale: 2, x: -offset * 3000, y: 0 },
    { scale: 2, x: 0, y: offset * 1500 },
    { scale: 2, x: 0, y: -offset * 1500 },
  ].map((view) => {
    const drawing = drawingFor(view, drawn, viewBox, screen).view;
    if (drawing === drawn) {
      return "kept";
    }
    if (drawing === view) {
      return "view";
    }
    return "other";
  });

/** Where `view` draws the graph point `point` in the off-centre viewBox, in pixels. */
const offCentreAt = (view: View, point: Point): Point => ({
  x: (point.x * view.scale + view.x) * PIXELS_PER_UNIT,
  y: (point.y * view.scale + view.y) * PIXELS_PER_UNIT,
});

describe("drawingFor: the view the SVG is drawn at", () => {
  it("should draw the view itself when the screen is not measured yet", () => {
    const view = { scale: 0.1, x: 900, y: 0 };
    expect(drawingFor(view, drawn, viewBox, UNMEASURED_SCREEN).view).toBe(view);
  });

  it("should keep the drawing when a pan reaches the overscan's edge on any side", () => {
    expect(pansTo(1)).toStrictEqual(["kept", "kept", "kept", "kept"]);
  });

  it("should draw the view itself when a pan passes the overscan's edge on any side", () => {
    expect(pansTo(1.001)).toStrictEqual(["view", "view", "view", "view"]);
  });

  it("should keep the drawing when a zoom out stays inside the overscan", () => {
    const view = { scale: 2 / MAP_OVERSCAN, x: 0, y: 0 };
    expect(drawingFor(view, drawn, viewBox, screen).view).toBe(drawn);
  });

  it("should draw further out than the view when a zoom out leaves the overscan", () => {
    const view = { scale: 0.25, x: 100, y: -60 };
    expect(drawingFor(view, drawn, viewBox, screen).view).toStrictEqual({
      scale: 0.25 / ZOOM_OUT_LEAD,
      x: 100 / ZOOM_OUT_LEAD,
      y: -60 / ZOOM_OUT_LEAD,
    });
  });

  it("should draw the view itself when a zoom in leaves the overscan", () => {
    const view = { scale: 4, x: 9000, y: 0 };
    expect(drawingFor(view, drawn, viewBox, screen).view).toBe(view);
  });
});

describe("drawingFor: the box holding the SVG", () => {
  it("should show every graph point where the view draws it when the viewBox's centre is off the graph's origin", () => {
    // The viewBox's centre (1000, 500) is at the screen's centre.
    const offCentre = { height: 1000, width: 2000, x: 0, y: 0 };
    const view = { scale: 1.5, x: 100, y: -40 };
    const drawing = drawingFor(
      view,
      { scale: 2, x: -300, y: 80 },
      offCentre,
      screen
    );
    const { box } = drawing;
    const point = { x: 300, y: -700 };
    const drawnAt = offCentreAt(drawing.view, point);
    const shown = {
      x: SCREEN_CENTRE.x + (drawnAt.x - SCREEN_CENTRE.x) * box.scale + box.x,
      y: SCREEN_CENTRE.y + (drawnAt.y - SCREEN_CENTRE.y) * box.scale + box.y,
    };
    expect([shown.x.toFixed(6), shown.y.toFixed(6)]).toStrictEqual([
      offCentreAt(view, point).x.toFixed(6),
      offCentreAt(view, point).y.toFixed(6),
    ]);
  });

  it("should leave the box in place when the screen is not measured yet", () => {
    expect(
      drawingFor({ scale: 3, x: 50, y: 0 }, drawn, viewBox, UNMEASURED_SCREEN)
        .box
    ).toStrictEqual({ scale: 1, x: 0, y: 0 });
  });
});

describe("drawingsFor: each layer of the map", () => {
  const kept: View = { scale: 2, x: 100, y: 0 };

  it("should keep the same views when every layer's drawing still covers the screen", () => {
    const layerViews = [drawn, kept];
    const shown = drawingsFor(
      { scale: 2, x: 50, y: 0 },
      ["below", "above"],
      layerViews,
      viewBox,
      screen
    );
    expect({
      drawings: shown.drawings.map(({ layer, view }) => [layer, view]),
      isSameViews: shown.layerViews === layerViews,
    }).toStrictEqual({
      drawings: [
        ["below", drawn],
        ["above", kept],
      ],
      isSameViews: true,
    });
  });

  it("should draw again only the layers whose drawing no longer covers the screen when a pan leaves one of them", () => {
    const view = { scale: 2, x: 3010, y: 0 };
    const nearView = { scale: 2, x: 2000, y: 0 };
    const shown = drawingsFor(
      view,
      ["far", "near"],
      [drawn, nearView],
      viewBox,
      screen
    );
    expect({
      drawings: shown.drawings.map((drawing) => drawing.view),
      layerViews: shown.layerViews,
    }).toStrictEqual({
      drawings: [view, nearView],
      layerViews: [view, nearView],
    });
  });

  it("should place each layer's box for the view it was drawn at when the layers were drawn at different views", () => {
    const shown = drawingsFor(
      { scale: 2, x: 50, y: 0 },
      ["a", "b"],
      [drawn, kept],
      viewBox,
      screen
    );
    expect(shown.drawings.map(({ box }) => box.x)).toStrictEqual([
      50 * PIXELS_PER_UNIT,
      -50 * PIXELS_PER_UNIT,
    ]);
  });
});
