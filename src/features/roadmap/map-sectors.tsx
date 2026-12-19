import { memo } from "react";
import type { GraphLayout } from "./graph.ts";
import { sectorPath } from "./graph.ts";
import { CATEGORY_LABEL } from "./map.tuning.ts";

/**
 * The faint sector of each category behind its tracks, with its name drawn at
 * `labelSize` graph units. The name keeps its font size and is scaled to
 * `labelSize` instead, because a new font size lays the name out again, which
 * takes longer than a frame on a phone, and a new scale does not.
 */
const MapSectorsLayer = ({
  labelSize,
  layout,
}: {
  readonly labelSize: number;
  readonly layout: GraphLayout;
}) => (
  <g aria-hidden="true" data-map-part="sectors">
    {layout.sectors.map((sector) => (
      <g data-category={sector.category} key={sector.category}>
        <path d={sectorPath(sector)} data-map-part="sector" />
        <text
          data-map-part="category-label"
          fontSize={CATEGORY_LABEL.fontSize}
          letterSpacing={`${CATEGORY_LABEL.letterSpacing}em`}
          transform={`translate(${sector.labelAt.x.toFixed(1)} ${sector.labelAt.y.toFixed(1)}) scale(${labelSize / CATEGORY_LABEL.fontSize})`}
        >
          {sector.label}
        </text>
      </g>
    ))}
  </g>
);

/**
 * Memoized on `layout` and `labelSize`, which a pan or a zoom in progress
 * leaves alone, so it renders again only when the sectors' layer is drawn
 * again at a new view, and then changes only each name's scale.
 */
export const MapSectors = memo(MapSectorsLayer);
