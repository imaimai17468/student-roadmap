import { Match } from "effect";
import type { ReactNode } from "react";
import type { StartGuideView } from "./start-guide.ts";

/** What a view puts on screen under its title, and the button back from it where it has one. */
interface DrawnView {
  readonly back?: ReactNode;
  readonly content: ReactNode;
  readonly title: string;
}

/** How each kind of view is drawn. */
type ViewDrawings = {
  readonly [Kind in StartGuideView["kind"]]: (
    view: Extract<StartGuideView, { readonly kind: Kind }>
  ) => DrawnView;
};

/** `view` as the drawing for its kind draws it. */
export const drawnViewOf = (
  view: StartGuideView,
  drawings: ViewDrawings
): DrawnView =>
  Match.value(view).pipe(Match.discriminatorsExhaustive("kind")(drawings));
