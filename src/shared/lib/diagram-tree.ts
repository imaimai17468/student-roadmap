/**
 * An element of a diagram's SVG as React builds it: its tag, its attributes
 * named as React names them, its inline style as CSS properties, and what it
 * holds.
 */
export interface DiagramElement {
  readonly attributes: Readonly<Record<string, string>>;
  readonly children: readonly DiagramNode[];
  readonly kind: "element";
  readonly style: Readonly<Record<string, string>>;
  readonly tag: string;
}

/** A run of text inside an element of a diagram's SVG. */
interface DiagramText {
  readonly kind: "text";
  readonly text: string;
}

/** A piece of a diagram's SVG: an element, or the text inside one. */
export type DiagramNode = DiagramElement | DiagramText;
