import type { ReactNode, SVGProps } from "react";
import { COMB_GROWTH } from "./branch-motion.tuning.ts";
import { CELEBRATION_TIMELINE } from "./celebration.ts";
import type { BoxTransform } from "./drawn-view.ts";
import { EDGE_HALO, EDGE_LOCKED } from "./edge.tuning.ts";
import type { Bounds } from "./graph.ts";
import type { MapCustomStyle } from "./map-custom-style.ts";
import type { View } from "./viewport.ts";

const { burst, grow, unlock } = CELEBRATION_TIMELINE;

/**
 * The celebration's timeline, how a comb's lines share a growth, the locked
 * lines' opacity and the lines' halo, which the map's stylesheet reads.
 */
const MAP_STYLE: MapCustomStyle = {
  "--celebration-burst-delay": `${burst.delay}ms`,
  "--celebration-burst-duration": `${burst.duration}ms`,
  "--celebration-grow-delay": `${grow.delay}ms`,
  "--celebration-grow-duration": `${grow.duration}ms`,
  "--celebration-unlock-delay": `${unlock.delay}ms`,
  "--celebration-unlock-duration": `${unlock.duration}ms`,
  "--comb-branch-start": `${COMB_GROWTH.branchStart}`,
  "--comb-trunk-share": `${COMB_GROWTH.trunk}`,
  "--edge-halo-opacity": `${EDGE_HALO.opacity}`,
  "--edge-halo-spread": `${EDGE_HALO.spread}`,
  "--edge-locked-opacity": `${EDGE_LOCKED.opacity}`,
};

/**
 * How assistive technology meets a layer's SVG: `hidden` for a layer that only
 * decorates the map, and `contents` for one whose items it reaches inside the
 * map's figure, with the SVG itself left out as a graphic of its own.
 */
type LayerExposure = "contents" | "hidden";

const SVG_EXPOSURE = {
  contents: { role: "none" },
  hidden: { "aria-hidden": true },
} satisfies Record<LayerExposure, SVGProps<SVGSVGElement>>;

interface MapLayerBoxProps {
  /**
   * How the box is moved and scaled inside its plane, so that the layer drawn
   * at `layerView` lines up with the plane's other layers.
   */
  readonly box: BoxTransform;
  /** What the layer draws, in graph units. */
  readonly children: ReactNode;
  readonly exposure: LayerExposure;
  /** The view the layer is drawn at. */
  readonly layerView: View;
  /** The SVG's viewBox: the graph's bounds grown `MAP_OVERSCAN` times. */
  readonly viewBox: Bounds;
}

/**
 * One layer of the map: an SVG of its own, drawn at `layerView`, inside a box
 * placed in its plane by `box`.
 */
export const MapLayerBox = ({
  box,
  children,
  exposure,
  layerView,
  viewBox,
}: MapLayerBoxProps) => {
  const boxStyle: MapCustomStyle = {
    "--map-box-scale": `${box.scale}`,
    "--map-box-x": `${box.x}px`,
    "--map-box-y": `${box.y}px`,
  };
  return (
    <div data-map-box="" style={boxStyle}>
      <svg
        {...SVG_EXPOSURE[exposure]}
        className="size-full"
        preserveAspectRatio="xMidYMid meet"
        style={MAP_STYLE}
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}
      >
        <g
          transform={`translate(${layerView.x} ${layerView.y}) scale(${layerView.scale})`}
        >
          {children}
        </g>
      </svg>
    </div>
  );
};
