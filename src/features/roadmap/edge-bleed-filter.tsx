import type { EdgeFilterRegion } from "./edge-drawing.ts";
import { EDGE_BLEED } from "./edge.tuning.ts";

/**
 * Makes a line look inked on paper: noise roughens the stroke's edge, and a
 * faint blurred copy of the roughened stroke spreads under it. Its units are
 * the lines' own graph units, so the bleed scales with the zoom, and a line
 * widened to its least pixels at a far-out zoom keeps the bleed at its graph
 * size. `region` is the area it is computed over.
 */
export const EdgeBleedFilter = ({
  id,
  region,
}: {
  readonly id: string;
  readonly region: EdgeFilterRegion;
}) => (
  <filter id={id} {...region}>
    <feTurbulence
      baseFrequency={EDGE_BLEED.baseFrequency}
      numOctaves={EDGE_BLEED.octaves}
      result="noise"
      seed={EDGE_BLEED.seed}
      type="fractalNoise"
    />
    <feDisplacementMap
      in="SourceGraphic"
      in2="noise"
      result="rough"
      scale={EDGE_BLEED.displacement}
      xChannelSelector="R"
      yChannelSelector="G"
    />
    <feGaussianBlur
      in="rough"
      result="soft"
      stdDeviation={EDGE_BLEED.blurDeviation}
    />
    <feComponentTransfer in="soft" result="halo">
      <feFuncA slope={EDGE_BLEED.blurOpacity} type="linear" />
    </feComponentTransfer>
    <feMerge>
      <feMergeNode in="halo" />
      <feMergeNode in="rough" />
    </feMerge>
  </filter>
);
