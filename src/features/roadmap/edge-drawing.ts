import { Option } from "effect";
import type { PlacedEdge } from "./graph.ts";
import { drawPolyline } from "./hand-line.shape.ts";
import type { MeasuredScreen } from "./viewport.ts";

/**
 * How the map's lines are drawn: each as its own hand-drawn strokes, or all of
 * them as the one path `path` of straight lines.
 */
type EdgeDrawing =
  | { readonly kind: "sketch"; readonly path: string }
  | { readonly kind: "strokes" };

/**
 * The drawing of `edges` for `screen`. A page fresh from the server has no
 * measured screen and shows the whole map, where a hand-drawn line strays from
 * a straight one by less than a pixel on a screen up to 2560 by 1440, so the
 * lines are sketched straight there. Written out by hand they are two thirds
 * of the page's HTML, and a search engine stops reading before it reaches the
 * items and the lesson after them.
 */
export const edgeDrawingOf = (
  edges: readonly Pick<PlacedEdge, "from" | "to">[],
  screen: MeasuredScreen
): EdgeDrawing =>
  Option.match(screen, {
    onNone: () => ({
      kind: "sketch",
      path: edges.map(({ from, to }) => drawPolyline([from, to])).join(""),
    }),
    onSome: () => ({ kind: "strokes" }),
  });
