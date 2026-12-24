import type { Ref } from "react";
import { useId } from "react";
import type { Bounds } from "./graph.ts";
import { TOUR_GEOMETRY } from "./map.tuning.ts";

interface TourSpotlightProps {
  /** The part of the map left undimmed, in graph units, or nothing where the step lights up something outside it. */
  readonly box: Bounds | null;
  /** The dimmed area, in graph units, large enough to cover the screen at any zoom. */
  readonly dimmed: Bounds;
  /** The outline drawn round `box`, which the explanation is placed beside. */
  readonly holeRef: Ref<SVGRectElement>;
}

/**
 * Dims the map but for the items a tour step lights up. It is drawn inside the
 * map's pan and zoom, so the lit items stay lit while the view moves.
 */
export const TourSpotlight = ({ box, dimmed, holeRef }: TourSpotlightProps) => {
  const maskId = useId();
  const { holeRadius } = TOUR_GEOMETRY;
  return (
    <g aria-hidden="true">
      <mask id={maskId}>
        <rect {...dimmed} fill="white" />
        {box !== null && <rect {...box} fill="black" rx={holeRadius} />}
      </mask>
      <rect {...dimmed} data-map-part="tour-dim" mask={`url(#${maskId})`} />
      {box !== null && (
        <rect
          {...box}
          data-map-part="tour-hole"
          ref={holeRef}
          rx={holeRadius}
        />
      )}
    </g>
  );
};
