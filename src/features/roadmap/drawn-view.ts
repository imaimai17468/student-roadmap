import type { Bounds } from "./graph.ts";
import type { View } from "./viewport.ts";

/**
 * How the map shows `view` while the SVG is drawn at another scale: the view
 * the SVG draws, and the factor the box holding the SVG is scaled by around
 * its centre. Redrawing the SVG at a new scale lays out every label again,
 * which takes far longer than a frame on a phone, so a zoom in progress scales
 * the box the browser has already drawn, and the SVG takes the new scale once
 * the zoom settles.
 */
export interface DrawnView {
  readonly boxScale: number;
  readonly svgView: View;
}

/**
 * The drawing that shows `view` with the SVG at `drawnScale`, in the SVG
 * whose viewBox is `viewBox`. The SVG keeps `drawnScale` and takes the pan,
 * and the box makes up the rest of the scale. Scaling the box around its
 * centre scales the viewBox around the viewBox's centre, because the SVG fills
 * the box and `xMidYMid` centres the viewBox in it.
 */
export const drawnViewOf = (
  view: View,
  drawnScale: number,
  viewBox: Bounds
): DrawnView => {
  const boxScale = view.scale / drawnScale;
  const centre = {
    x: viewBox.x + viewBox.width / 2,
    y: viewBox.y + viewBox.height / 2,
  };
  return {
    boxScale,
    svgView: {
      scale: drawnScale,
      x: (view.x - (1 - boxScale) * centre.x) / boxScale,
      y: (view.y - (1 - boxScale) * centre.y) / boxScale,
    },
  };
};
