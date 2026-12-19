import { describe, expect, it } from "vite-plus/test";
import { drawnViewOf } from "./drawn-view.ts";
import type { Point } from "./graph.ts";
import type { View } from "./viewport.ts";

const viewBox = { height: 1000, width: 2000, x: -1000, y: -500 };
const centre = { x: 0, y: 0 };

/** Where `view` draws the graph point `point`, in viewBox units. */
const drawnAt = (view: View, point: Point): Point => ({
  x: point.x * view.scale + view.x,
  y: point.y * view.scale + view.y,
});

/** Where the SVG's drawing of `point` lands once the box is scaled around its centre. */
const shownAt = (svgView: View, boxScale: number, point: Point): Point => {
  const drawn = drawnAt(svgView, point);
  return {
    x: centre.x + (drawn.x - centre.x) * boxScale,
    y: centre.y + (drawn.y - centre.y) * boxScale,
  };
};

describe(drawnViewOf, () => {
  it("should draw the view itself in an unscaled box when the SVG is drawn at the view's scale", () => {
    const view = { scale: 2, x: 30, y: -40 };
    expect(drawnViewOf(view, 2, viewBox)).toStrictEqual({
      boxScale: 1,
      svgView: view,
    });
  });

  it("should keep the SVG at the drawn scale and scale the box by the rest when the view's scale differs", () => {
    const drawn = drawnViewOf({ scale: 3, x: 30, y: -40 }, 2, viewBox);
    expect([drawn.boxScale, drawn.svgView.scale]).toStrictEqual([1.5, 2]);
  });

  it("should show every graph point where the view draws it when the box is scaled around its centre", () => {
    const view = { scale: 0.75, x: 120, y: -60 };
    const { boxScale, svgView } = drawnViewOf(view, 2, viewBox);
    const points = [
      { x: 0, y: 0 },
      { x: 400, y: -250 },
      { x: -900, y: 480 },
    ];
    expect(
      points.map((point) => {
        const shown = shownAt(svgView, boxScale, point);
        return [shown.x.toFixed(6), shown.y.toFixed(6)];
      })
    ).toStrictEqual(
      points.map((point) => {
        const expected = drawnAt(view, point);
        return [expected.x.toFixed(6), expected.y.toFixed(6)];
      })
    );
  });

  it("should scale the box around the viewBox's centre when the viewBox is not centred on the origin", () => {
    const offCentre = { height: 1000, width: 2000, x: 0, y: 0 };
    const view = { scale: 1.5, x: 10, y: 20 };
    const { boxScale, svgView } = drawnViewOf(view, 1, offCentre);
    const middle = { x: 1000, y: 500 };
    const point = { x: 300, y: 700 };
    const drawn = drawnAt(svgView, point);
    const shown = {
      x: middle.x + (drawn.x - middle.x) * boxScale,
      y: middle.y + (drawn.y - middle.y) * boxScale,
    };
    expect([shown.x.toFixed(6), shown.y.toFixed(6)]).toStrictEqual([
      drawnAt(view, point).x.toFixed(6),
      drawnAt(view, point).y.toFixed(6),
    ]);
  });
});
