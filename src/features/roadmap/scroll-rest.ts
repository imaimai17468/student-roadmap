import { SCROLL_REST } from "./scroll-rest.tuning.ts";

/** A box that scrolls, as the browser measures it. */
type ScrollBox = Pick<Element, "clientHeight" | "scrollHeight" | "scrollTop">;

/** How far the text fades at each edge of its box, in CSS pixels, 0 where nothing is hidden past it. */
export interface EdgeFades {
  readonly above: number;
  readonly below: number;
}

/** A browser rounds the heights and not the place scrolled to, so what is left at the end can come to a part of a pixel. */
const ROUNDING = 1;

/** The fade over `hidden` pixels of text past an edge: as high as what is hidden, but no less than `least` and no more than the box has room for. */
const fadeOver = (
  hidden: number,
  least: number,
  clientHeight: number
): number => {
  if (hidden <= ROUNDING) {
    return 0;
  }
  return Math.min(
    Math.max(hidden, least),
    SCROLL_REST.fade,
    clientHeight * SCROLL_REST.fadeShare
  );
};

/** How much text is hidden below `box`. */
const hiddenBelow = ({
  clientHeight,
  scrollHeight,
  scrollTop,
}: ScrollBox): number => scrollHeight - clientHeight - scrollTop;

/** The fades of `box`, each there while text is hidden past its edge. */
export const edgeFadesOf = (box: ScrollBox): EdgeFades => ({
  above: fadeOver(box.scrollTop, 0, box.clientHeight),
  below: fadeOver(
    hiddenBelow(box),
    SCROLL_REST.fadeUnderArrow,
    box.clientHeight
  ),
});

/** How far a press of the arrow scrolls `box`: to the end of the text, or a screen of it less what is kept. */
export const scrollStepOf = (box: ScrollBox): number =>
  Math.min(
    hiddenBelow(box),
    Math.max(box.clientHeight - SCROLL_REST.kept, box.clientHeight / 2)
  );
