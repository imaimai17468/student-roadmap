import type { ReactNode } from "react";
import type { BoxTransform } from "./drawn-view.ts";
import type { MapCustomStyle } from "./map-custom-style.ts";
import { MAP_OVERSCAN } from "./map.tuning.ts";

interface MapPlaneBoxProps {
  /** How the plane is moved and scaled to show the view. */
  readonly box: BoxTransform;
  /** The plane's layers. */
  readonly children: ReactNode;
}

/**
 * One plane of the map, painted into a GPU layer of its own and moved and
 * scaled by `box`, `MAP_OVERSCAN` times the map's width and height.
 */
export const MapPlaneBox = ({ box, children }: MapPlaneBoxProps) => {
  const planeStyle: MapCustomStyle = {
    "--map-box-scale": `${box.scale}`,
    "--map-box-x": `${box.x}px`,
    "--map-box-y": `${box.y}px`,
    "--map-overscan": `${MAP_OVERSCAN}`,
  };
  return (
    <div data-map-plane="" style={planeStyle}>
      {children}
    </div>
  );
};
