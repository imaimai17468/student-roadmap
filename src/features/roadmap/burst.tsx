import { sparksAround } from "./celebration.ts";
import { SPARK_REACH, SPARK_SCALES, SPARK_STAR } from "./celebration.tuning.ts";
import { BOX_RECT, NODE_SIZE } from "./map.tuning.ts";

const SPARKS = sparksAround(SPARK_SCALES, NODE_SIZE, SPARK_REACH, SPARK_STAR);

/** The ring that spreads from a completed item's box and the stars of mixed sizes that fly out of it. */
export const Burst = () => (
  <g aria-hidden="true">
    <rect data-map-part="burst-ring" {...BOX_RECT} />
    <g data-map-part="sparks">
      {SPARKS.map((spark) => (
        <path
          d={spark.outline}
          key={`${spark.x.toFixed(1)} ${spark.y.toFixed(1)}`}
          transform={`translate(${spark.x.toFixed(1)} ${spark.y.toFixed(1)})`}
        />
      ))}
    </g>
  </g>
);
