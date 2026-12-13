import { EDGE_BLEED } from "./edge.tuning.ts";

/**
 * Makes a line look inked on paper: noise roughens the stroke's edge, and a
 * faint blurred copy of the roughened stroke spreads under it. Its units are
 * the lines' own, so the bleed keeps its look at every zoom.
 */
export const EdgeBleedFilter = ({ id }: { readonly id: string }) => (
  <filter height="120%" id={id} width="120%" x="-10%" y="-10%">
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
