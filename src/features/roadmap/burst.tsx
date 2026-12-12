import { sparkPoints, starOutline } from "./celebration.ts";
import { SPARK_COUNT, SPARK_REACH, SPARK_STAR } from "./celebration.tuning.ts";
import { BOX_RECT, NODE_SIZE } from "./map.tuning.ts";

const SPARKS = sparkPoints(SPARK_COUNT, NODE_SIZE, SPARK_REACH);
const STAR = starOutline(SPARK_STAR.points, SPARK_STAR.outer, SPARK_STAR.inner);

/** The ring that spreads from a completed item's box and the small stars that fly out of it. */
export const Burst = () => (
  <g aria-hidden="true">
    <rect data-map-part="burst-ring" {...BOX_RECT} />
    <g data-map-part="sparks">
      {SPARKS.map((point) => (
        <path
          d={STAR}
          key={`${point.x.toFixed(1)} ${point.y.toFixed(1)}`}
          transform={`translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`}
        />
      ))}
    </g>
  </g>
);
