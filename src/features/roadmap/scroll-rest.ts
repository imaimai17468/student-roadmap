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

/** A fade `wanted` pixels high at an edge with `hidden` pixels of text past it: none where nothing is hidden, and no higher than the box has room for. */
const fadeOver = (
  hidden: number,
  wanted: number,
  clientHeight: number
): number => {
  if (hidden <= ROUNDING) {
    return 0;
  }
  return Math.min(
    wanted,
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

/**
 * The fades of `box`, each there while text is hidden past its edge and as
 * high as what is hidden, or at the bottom at least as high as the arrow needs.
 */
export const edgeFadesOf = (box: ScrollBox): EdgeFades => {
  const below = hiddenBelow(box);
  return {
    above: fadeOver(box.scrollTop, box.scrollTop, box.clientHeight),
    below: fadeOver(
      below,
      Math.max(below, SCROLL_REST.fadeUnderArrow),
      box.clientHeight
    ),
  };
};

/** How far a press of the arrow scrolls `box`: to the end of the text, or a screen of it less what is kept. */
export const scrollStepOf = (box: ScrollBox): number =>
  Math.min(
    hiddenBelow(box),
    Math.max(box.clientHeight - SCROLL_REST.kept, box.clientHeight / 2)
  );
