import { sparkPoints } from "./celebration.ts";
import { SPARK_COUNT, SPARK_REACH } from "./celebration.tuning.ts";
import { BOX_RECT, NODE_SIZE } from "./map.tuning.ts";

const SPARKS = sparkPoints(SPARK_COUNT, NODE_SIZE, SPARK_REACH);

/** The ring that spreads from a completed item's box and the sparks that fly out of it. */
export const Burst = () => (
  <g aria-hidden="true">
    <rect data-map-part="burst-ring" {...BOX_RECT} />
    <g data-map-part="sparks">
      {SPARKS.map((point) => (
        <circle
          cx={point.x.toFixed(1)}
          cy={point.y.toFixed(1)}
          key={`${point.x.toFixed(1)} ${point.y.toFixed(1)}`}
          r="4"
        />
      ))}
    </g>
  </g>
);
