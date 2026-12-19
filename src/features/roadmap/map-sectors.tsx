import { memo } from "react";
import type { GraphLayout } from "./graph.ts";
import { sectorPath } from "./graph.ts";
import { CATEGORY_LABEL } from "./map.tuning.ts";

/** The faint sector of each category behind its tracks, with its name. */
const MapSectorsLayer = ({ layout }: { readonly layout: GraphLayout }) => (
  <g aria-hidden="true" data-map-part="sectors">
    {layout.sectors.map((sector) => (
      <g data-category={sector.category} key={sector.category}>
        <path d={sectorPath(sector)} data-map-part="sector" />
        <text
          data-map-part="category-label"
          fontSize={CATEGORY_LABEL.fontSize}
          letterSpacing={`${CATEGORY_LABEL.letterSpacing}em`}
          x={sector.labelAt.x.toFixed(1)}
          y={sector.labelAt.y.toFixed(1)}
        >
          {sector.label}
        </text>
      </g>
    ))}
  </g>
);

/**
 * Memoized on props a moving view leaves alone, so a drag, a pinch or the wheel
 * redraws the transform around it and none of what it draws.
 */
export const MapSectors = memo(MapSectorsLayer);
