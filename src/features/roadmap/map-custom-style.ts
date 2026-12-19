import type { CSSProperties } from "react";

/** Inline styles that hand the map's stylesheet values through custom properties. */
export type MapCustomStyle = CSSProperties & Record<`--${string}`, string>;
