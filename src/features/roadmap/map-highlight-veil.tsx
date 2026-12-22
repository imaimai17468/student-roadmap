import type { Bounds, Point } from "./graph.ts";
import { highlightHoleOf, highlightVeilOf } from "./map-highlight.ts";
import { HIGHLIGHT_GEOMETRY } from "./map.tuning.ts";

interface MapHighlightVeilProps {
  /** The dimmed area, in graph units, large enough to cover the screen at any zoom. */
  readonly area: Bounds;
  /** The centres of the highlighted items' boxes. */
  readonly highlighted: readonly Point[];
  /** The centres of the boxes left undimmed without being highlighted. */
  readonly undimmed: readonly Point[];
}

/**
 * Fades the map but for the highlighted items, each outlined at a width that
 * keeps on screen however far the map is zoomed out, and lets a pointer
 * through to the items under it. It is drawn inside the map's pan and zoom.
 */
export const MapHighlightVeil = ({
  area,
  highlighted,
  undimmed,
}: MapHighlightVeilProps) => (
  <g aria-hidden="true" data-map-part="highlight">
    <path
      d={highlightVeilOf(area, [...highlighted, ...undimmed])}
      data-map-part="highlight-veil"
      fillRule="evenodd"
    />
    {highlighted.map((centre) => (
      <rect
        {...highlightHoleOf(centre)}
        data-map-part="highlight-ring"
        key={`${centre.x},${centre.y}`}
        rx={HIGHLIGHT_GEOMETRY.holeRadius}
      />
    ))}
  </g>
);
