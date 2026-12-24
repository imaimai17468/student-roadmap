import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type {
  BoxTransform,
  Drawing,
  DrawnLayers,
  PlaneDrawing,
} from "./drawn-view.ts";
import { drawingsFor, drawnLayersOf, planeDrawingsOf } from "./drawn-view.ts";
import type { Point } from "./graph.ts";
import {
  MAP_OVERSCAN,
  MAP_REDRAW_AHEAD,
  SHARPEN_AHEAD_ZOOM,
  ZOOM_OUT_LEAD,
} from "./map.tuning.ts";
import type { View } from "./viewport.ts";
import { measuredScreenOf, UNMEASURED_SCREEN } from "./viewport.ts";

// 400 × 200 pixels show the 2000 × 1000 viewBox, a fifth of a pixel to a
// unit, with the viewBox's centre (0, 0) at the screen's centre (200, 100).
const viewBox = { height: 1000, width: 2000, x: -1000, y: -500 };
const screen = measuredScreenOf({ height: 200, width: 400 });
const PIXELS_PER_UNIT = 0.2;
const SCREEN_CENTRE = { x: 200, y: 100 };

const drawn: View = { scale: 2, x: 0, y: 0 };

// At scale 2 one screen spans 2000 viewBox units across and 1000 up and
// down. The drawing reaches `(MAP_OVERSCAN - 1) / 2` screens past each side,
// and its middle `(MAP_REDRAW_AHEAD - 1) / 2`.
const SCREEN_UNITS = { x: 2000, y: 1000 };
const EDGE_SCREENS = (MAP_OVERSCAN - 1) / 2;
const AHEAD_SCREENS = (MAP_REDRAW_AHEAD - 1) / 2;

/** The four pans by `screens` screens, one to each side. */
const pansBy = (screens: number): readonly View[] => [
  { scale: 2, x: screens * SCREEN_UNITS.x, y: 0 },
  { scale: 2, x: -screens * SCREEN_UNITS.x, y: 0 },
  { scale: 2, x: 0, y: screens * SCREEN_UNITS.y },
  { scale: 2, x: 0, y: -screens * SCREEN_UNITS.y },
];

/** The view a lone layer drawn at `drawn` is drawn at while the map shows `view`. */
const loneLayerAt = (view: View): readonly View[] =>
  drawingsFor(view, ["layer"], drawnLayersOf([drawn]), viewBox, screen).drawn
    .views;

/** Where the box `box` puts the screen point `point`, scaling around the screen's centre. */
const placedBy = (box: BoxTransform, point: Point): Point => ({
  x: SCREEN_CENTRE.x + (point.x - SCREEN_CENTRE.x) * box.scale + box.x,
  y: SCREEN_CENTRE.y + (point.y - SCREEN_CENTRE.y) * box.scale + box.y,
});

/** Where `view` draws the graph point `point` in the off-centre viewBox, in pixels. */
const offCentreAt = (view: View, point: Point): Point => ({
  x: (point.x * view.scale + view.x) * PIXELS_PER_UNIT,
  y: (point.y * view.scale + view.y) * PIXELS_PER_UNIT,
});

const toFixed = ({ x, y }: Point): readonly string[] => [
  x.toFixed(6),
  y.toFixed(6),
];

describe("drawingsFor: a glide zooming in to its heading", () => {
  const heading: View = { scale: 2 * SHARPEN_AHEAD_ZOOM, x: 0, y: 0 };
  // The farthest out the drawing at `heading` still covers the screen.
  const covered: View = { scale: heading.scale / MAP_OVERSCAN, x: 0, y: 0 };

  const layersOnTheWay = (
    view: View,
    layers: DrawnLayers,
    end: View = heading
  ) =>
    drawingsFor(
      view,
      layers.views.map(() => "layer"),
      layers,
      viewBox,
      screen,
      end
    ).drawn;

  it("should draw one layer at the heading for each new view, the lowest first, when a drawing there covers the screen", () => {
    const first = layersOnTheWay(covered, drawnLayersOf([drawn, drawn]));
    const again = layersOnTheWay(covered, first);
    const second = layersOnTheWay({ ...covered, scale: 2 }, again);

    expect([first.views, again, second.views]).toStrictEqual([
      [heading, drawn],
      first,
      [heading, heading],
    ]);
  });

  it("should draw the layer at the heading when the glide zooms in by more than the least worth drawing it for", () => {
    const far = { ...heading, scale: heading.scale * 2 };
    const view = { ...far, scale: far.scale / MAP_OVERSCAN };

    expect(
      layersOnTheWay(view, drawnLayersOf([drawn]), far).views
    ).toStrictEqual([far]);
  });

  it("should keep the drawing when a drawing at the heading does not cover the screen yet", () => {
    const early = { ...covered, scale: covered.scale - 0.001 };

    expect(layersOnTheWay(early, drawnLayersOf([drawn])).views).toStrictEqual([
      drawn,
    ]);
  });

  it("should keep the drawing when the glide zooms it in by less than the least worth drawing it for", () => {
    const near = { ...heading, scale: heading.scale - 0.001 };

    expect(
      layersOnTheWay({ ...near, scale: 2 }, drawnLayersOf([drawn]), near).views
    ).toStrictEqual([drawn]);
  });

  it("should draw every layer at the heading at once when the screen has left their drawings", () => {
    const left: View = { scale: 2, x: 20_000, y: 0 };

    expect(
      layersOnTheWay(covered, drawnLayersOf([left, left])).views
    ).toStrictEqual([heading, heading]);
  });

  it("should keep the drawing when the reader zooms in as far without a glide", () => {
    expect(loneLayerAt(heading)).toStrictEqual([drawn]);
  });

  it("should draw the layer again when the screen has left the drawing at the heading", () => {
    const away = { scale: heading.scale, x: 20_000, y: 0 };

    expect(layersOnTheWay(away, drawnLayersOf([heading])).views).toStrictEqual([
      away,
    ]);
  });
});

describe("drawingsFor: the view each layer is drawn at", () => {
  it("should draw every layer at the view itself when the screen is not measured yet", () => {
    const view = { scale: 0.1, x: 900, y: 0 };
    const shown = drawingsFor(
      view,
      ["below", "above"],
      drawnLayersOf([drawn, drawn]),
      viewBox,
      UNMEASURED_SCREEN
    );

    expect(shown.drawings.map((drawing) => drawing.view)).toStrictEqual([
      view,
      view,
    ]);
  });

  it("should keep the drawing when a pan stays inside its middle on any side", () => {
    expect(pansBy(AHEAD_SCREENS).map(loneLayerAt)).toStrictEqual([
      [drawn],
      [drawn],
      [drawn],
      [drawn],
    ]);
  });

  it("should draw the view itself when a pan leaves the drawing's middle on any side", () => {
    const pans = pansBy(AHEAD_SCREENS + 0.001);

    expect(pans.map(loneLayerAt)).toStrictEqual(pans.map((pan) => [pan]));
  });

  it("should draw the view itself when a pan passes the overscan's edge on any side", () => {
    const pans = pansBy(EDGE_SCREENS + 0.001);

    expect(pans.map(loneLayerAt)).toStrictEqual(pans.map((pan) => [pan]));
  });

  it("should keep the drawing when a zoom out stays inside its middle", () => {
    expect(
      loneLayerAt({ scale: 2 / MAP_REDRAW_AHEAD, x: 0, y: 0 })
    ).toStrictEqual([drawn]);
  });

  it("should draw further out than the view when a zoom out leaves the drawing's middle", () => {
    expect(loneLayerAt({ scale: 0.25, x: 100, y: -60 })).toStrictEqual([
      {
        scale: 0.25 / ZOOM_OUT_LEAD,
        x: 100 / ZOOM_OUT_LEAD,
        y: -60 / ZOOM_OUT_LEAD,
      },
    ]);
  });

  it("should draw the view itself when a zoom in leaves the overscan", () => {
    const view = { scale: 4, x: 9000, y: 0 };

    expect(loneLayerAt(view)).toStrictEqual([view]);
  });
});

describe("drawingsFor: the layers drawn again", () => {
  const kept: View = { scale: 2, x: 100, y: 0 };
  const nearEdge: View = {
    scale: 2,
    x: ((AHEAD_SCREENS + EDGE_SCREENS) / 2) * SCREEN_UNITS.x,
    y: 0,
  };
  const pastEdge: View = {
    scale: 2,
    x: (EDGE_SCREENS + 0.001) * SCREEN_UNITS.x,
    y: 0,
  };

  it("should keep the same layers when every layer's drawing covers the screen with room to spare", () => {
    const layers = drawnLayersOf([drawn, kept]);
    const shown = drawingsFor(
      { scale: 2, x: 50, y: 0 },
      ["below", "above"],
      layers,
      viewBox,
      screen
    );

    expect({
      drawings: shown.drawings.map(({ layer, view }) => [layer, view]),
      isSameLayers: shown.drawn === layers,
    }).toStrictEqual({
      drawings: [
        ["below", drawn],
        ["above", kept],
      ],
      isSameLayers: true,
    });
  });

  it("should draw again only the layers whose drawing no longer covers the screen when a pan leaves one of them", () => {
    const closeView = { ...pastEdge, x: pastEdge.x - 100 };
    const shown = drawingsFor(
      pastEdge,
      ["far", "close"],
      drawnLayersOf([drawn, closeView]),
      viewBox,
      screen
    );

    expect(shown.drawn.views).toStrictEqual([pastEdge, closeView]);
  });

  it("should draw again only the lowest layer near its edge when a pan nears the edge of several", () => {
    const shown = drawingsFor(
      nearEdge,
      ["below", "above"],
      drawnLayersOf([drawn, drawn]),
      viewBox,
      screen
    );

    expect(shown.drawn).toStrictEqual({
      aheadAt: Option.some(nearEdge),
      views: [nearEdge, drawn],
    });
  });

  it("should draw no further layer ahead when the view has not moved since the last one", () => {
    const layers: DrawnLayers = {
      aheadAt: Option.some(nearEdge),
      views: [nearEdge, drawn],
    };
    const shown = drawingsFor(
      nearEdge,
      ["below", "above"],
      layers,
      viewBox,
      screen
    );

    expect(shown.drawn).toBe(layers);
  });

  it("should draw the next layer near its edge when the view moves again", () => {
    const moved = { ...nearEdge, x: nearEdge.x + 1 };
    const shown = drawingsFor(
      moved,
      ["below", "above"],
      { aheadAt: Option.some(nearEdge), views: [nearEdge, drawn] },
      viewBox,
      screen
    );

    expect(shown.drawn.views).toStrictEqual([nearEdge, moved]);
  });

  it("should draw a layer past its edge again even when the view has not moved since the last layer drawn ahead", () => {
    const shown = drawingsFor(
      pastEdge,
      ["below", "above"],
      { aheadAt: Option.some(pastEdge), views: [pastEdge, drawn] },
      viewBox,
      screen
    );

    expect(shown.drawn.views).toStrictEqual([pastEdge, pastEdge]);
  });

  it("should keep the last view that drew a layer ahead when a layer past its edge is drawn again", () => {
    const shown = drawingsFor(
      pastEdge,
      ["below"],
      { aheadAt: Option.some(nearEdge), views: [drawn] },
      viewBox,
      screen
    );

    expect(shown.drawn.aheadAt).toStrictEqual(Option.some(nearEdge));
  });
});

describe("drawingsFor: the box holding each layer", () => {
  it("should show every graph point where the view draws it when the viewBox's centre is off the graph's origin", () => {
    // The viewBox's centre (1000, 500) is at the screen's centre.
    const offCentre = { height: 1000, width: 2000, x: 0, y: 0 };
    const view = { scale: 1.5, x: 100, y: -40 };
    const { drawings } = drawingsFor(
      view,
      ["layer"],
      drawnLayersOf([{ scale: 1.6, x: -300, y: 80 }]),
      offCentre,
      screen
    );
    const point = { x: 300, y: -700 };

    expect(
      drawings.map((drawing) =>
        toFixed(placedBy(drawing.box, offCentreAt(drawing.view, point)))
      )
    ).toStrictEqual([toFixed(offCentreAt(view, point))]);
  });

  it("should leave the box in place when the screen is not measured yet", () => {
    const { drawings } = drawingsFor(
      { scale: 3, x: 50, y: 0 },
      ["layer"],
      drawnLayersOf([drawn]),
      viewBox,
      UNMEASURED_SCREEN
    );

    expect(drawings.map(({ box }) => box)).toStrictEqual([
      { scale: 1, x: 0, y: 0 },
    ]);
  });

  it("should place each layer's box for the view it was drawn at when the layers were drawn at different views", () => {
    const shown = drawingsFor(
      { scale: 2, x: 50, y: 0 },
      ["a", "b"],
      drawnLayersOf([drawn, { scale: 2, x: 100, y: 0 }]),
      viewBox,
      screen
    );

    expect(shown.drawings.map(({ box }) => box.x)).toStrictEqual([
      50 * PIXELS_PER_UNIT,
      -50 * PIXELS_PER_UNIT,
    ]);
  });
});

type Plane = "lower" | "upper";
type PlaneLayer = "l1" | "l2" | "u1";

const PLANE_OF = {
  l1: "lower",
  l2: "lower",
  u1: "upper",
} satisfies Record<PlaneLayer, Plane>;

const planeOf = (layer: PlaneLayer): Plane => PLANE_OF[layer];

/** The placements of every layer of `planes`, plane by plane. */
const placementsOf = (
  planes: readonly PlaneDrawing<Plane, PlaneLayer>[]
): readonly BoxTransform[] =>
  planes.flatMap(({ layers }) => layers.map(({ placement }) => placement));

describe(planeDrawingsOf, () => {
  const otherView: View = { scale: 1.6, x: 300, y: -100 };

  const drawingsAt = (view: View): readonly Drawing<PlaneLayer>[] =>
    drawingsFor(
      view,
      ["l1", "l2", "u1"] satisfies PlaneLayer[],
      drawnLayersOf([drawn, otherView, otherView]),
      viewBox,
      screen
    ).drawings;

  const planesAt = (view: View) =>
    planeDrawingsOf(drawingsAt(view), planeOf, viewBox, screen);

  it("should put each layer in its plane, bottom first, when the layers are painted into several planes", () => {
    expect(
      planesAt(drawn).map(({ layers, plane }) => [
        plane,
        layers.map(({ drawing }) => drawing.layer),
      ])
    ).toStrictEqual([
      ["lower", ["l1", "l2"]],
      ["upper", ["u1"]],
    ]);
  });

  it("should paint a plane again above the layers between when its layers are not next to each other", () => {
    const planes = planeDrawingsOf(
      drawingsFor(
        drawn,
        ["l1", "u1", "l2"] satisfies PlaneLayer[],
        drawnLayersOf([drawn, drawn, drawn]),
        viewBox,
        screen
      ).drawings,
      planeOf,
      viewBox,
      screen
    );

    expect(planes.map(({ plane }) => plane)).toStrictEqual([
      "lower",
      "upper",
      "lower",
    ]);
  });

  it("should paint no plane when the map has no layer", () => {
    expect(planeDrawingsOf([], planeOf, viewBox, screen)).toStrictEqual([]);
  });

  it("should move each plane as its first layer's box when the view moves", () => {
    const view = { scale: 1.8, x: 40, y: 20 };
    const drawings = drawingsAt(view);

    expect(planesAt(view).map(({ box }) => box)).toStrictEqual([
      drawings[0]?.box,
      drawings[2]?.box,
    ]);
  });

  it("should keep every placement inside a plane the same when the view moves", () => {
    expect(placementsOf(planesAt({ scale: 1.8, x: 40, y: 20 }))).toStrictEqual(
      placementsOf(planesAt({ scale: 1.7, x: -60, y: 10 }))
    );
  });

  it("should show each layer where its own box would when the layer is placed inside its plane", () => {
    const view = { scale: 1.8, x: 40, y: 20 };
    const point = { x: 30, y: 170 };

    expect(
      planesAt(view).flatMap(({ box, layers }) =>
        layers.map(({ placement }) =>
          toFixed(placedBy(box, placedBy(placement, point)))
        )
      )
    ).toStrictEqual(
      drawingsAt(view).map(({ box }) => toFixed(placedBy(box, point)))
    );
  });

  it("should leave every box in place when the screen is not measured yet", () => {
    const view = { scale: 1.8, x: 40, y: 20 };
    const planes = planeDrawingsOf(
      drawingsFor(
        view,
        ["l1", "u1"] satisfies PlaneLayer[],
        drawnLayersOf([drawn, otherView]),
        viewBox,
        UNMEASURED_SCREEN
      ).drawings,
      planeOf,
      viewBox,
      UNMEASURED_SCREEN
    );
    const unmoved = { scale: 1, x: 0, y: 0 };

    expect([
      ...planes.map(({ box }) => box),
      ...placementsOf(planes),
    ]).toStrictEqual([unmoved, unmoved, unmoved, unmoved]);
  });
});
