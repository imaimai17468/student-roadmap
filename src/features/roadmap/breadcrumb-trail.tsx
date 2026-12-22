import { ChevronRightIcon } from "lucide-react";
import { useCallback, useState } from "react";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { foldedCountOf } from "./breadcrumb-fold.ts";
import { BreadcrumbMenu } from "./breadcrumb-menu.tsx";
import type { BoxCrumb, Crumb } from "./breadcrumb.ts";
import { BREADCRUMB_COPY, FIT_COPY } from "./roadmap-ui.content.ts";

export interface BreadcrumbTrailProps {
  readonly above: readonly Crumb[];
  readonly current: BoxCrumb;
  /** Opens the box keyed by its argument and brings it into view. */
  readonly onShowBox: (key: string) => void;
  /** Puts the open box away and fits the whole map. */
  readonly onShowWhole: () => void;
}

/**
 * How the trail is drawn. Until it is `isFitted`, every step and the button
 * standing in for steps are drawn at their full widths, so the widths can be
 * read before the browser paints. From then on the first `foldedCount` steps
 * are left out.
 */
interface TrailFold {
  readonly foldedCount: number;
  readonly isFitted: boolean;
}

const UNFITTED: TrailFold = { foldedCount: 0, isFitted: false };

const separator = (
  <ChevronRightIcon
    aria-hidden="true"
    className="size-3.5 shrink-0 text-muted-foreground"
  />
);

const crumbItem = (crumb: Crumb, onShowBox: (key: string) => void) => {
  if (crumb.kind === "category") {
    return (
      <li
        className="flex shrink-0 items-center gap-0.5 pl-0.5"
        data-crumb="above"
        key={`category-${crumb.label}`}
      >
        {separator}
        <span className="px-2 py-1 text-muted-foreground">{crumb.label}</span>
      </li>
    );
  }
  return (
    <li
      className="flex shrink-0 items-center gap-0.5 pl-0.5"
      data-crumb="above"
      key={crumb.key}
    >
      {separator}
      <Button
        onClick={() => {
          onShowBox(crumb.key);
        }}
        size="sm"
        variant="ghost"
      >
        {crumb.label}
      </Button>
    </li>
  );
};

const widthsOf = (trail: HTMLElement, part: string): readonly number[] =>
  [...trail.querySelectorAll(`[data-crumb="${part}"]`)].map(
    (item) => item.getBoundingClientRect().width
  );

const widthOf = (trail: HTMLElement, part: string): number =>
  widthsOf(trail, part).reduce((total, width) => total + width, 0);

/**
 * The trail from the whole map down to the open box: a
 * button for the whole map, a button for each box between it and the open
 * box, the category as plain text, since it is no box, and the open box
 * itself as plain text. A trail wider than its room leaves out steps from the
 * top behind a button that lists them, and cuts the open box's name short
 * where that alone is too wide. The steps' widths are read once, as it mounts.
 */
export const BreadcrumbTrail = ({
  above,
  current,
  onShowBox,
  onShowWhole,
}: BreadcrumbTrailProps) => {
  const [fold, setFold] = useState(UNFITTED);
  const { foldedCount, isFitted } = fold;

  const fitTrail = useCallback((trail: HTMLElement) => {
    const widths = {
      above: widthsOf(trail, "above"),
      current: widthOf(trail, "current"),
      more: widthOf(trail, "more"),
      whole: widthOf(trail, "whole"),
    };
    // What the list draws around its steps: its border and its padding.
    const edges =
      widthOf(trail, "list") -
      widthOf(trail, "above") -
      widths.current -
      widths.more -
      widths.whole;
    const fit = () => {
      const available = trail.getBoundingClientRect().width - edges;
      setFold({
        foldedCount: foldedCountOf(widths, available),
        isFitted: true,
      });
    };
    fit();
    const resizes = new ResizeObserver(fit);
    resizes.observe(trail);
    return () => {
      resizes.disconnect();
    };
  }, []);

  return (
    <nav
      aria-label={BREADCRUMB_COPY.trail}
      className="w-full min-w-0"
      ref={fitTrail}
    >
      <ol
        className={cn(
          "pointer-events-auto flex w-max items-center rounded-xl border bg-card p-1 text-sm whitespace-nowrap",
          isFitted && "max-w-full"
        )}
        data-crumb="list"
      >
        <li className="shrink-0" data-crumb="whole">
          <Button
            aria-label={FIT_COPY.label}
            onClick={onShowWhole}
            size="sm"
            variant="ghost"
          >
            {BREADCRUMB_COPY.whole}
          </Button>
        </li>
        {(!isFitted || foldedCount > 0) && (
          <li
            className="flex shrink-0 items-center gap-0.5 pl-0.5"
            data-crumb="more"
          >
            {separator}
            <BreadcrumbMenu
              crumbs={above.slice(0, foldedCount)}
              onShowBox={onShowBox}
            />
          </li>
        )}
        {above.slice(foldedCount).map((crumb) => crumbItem(crumb, onShowBox))}
        <li
          className={cn(
            "flex items-center gap-0.5 pl-0.5",
            isFitted && "min-w-0",
            !isFitted && "shrink-0"
          )}
          data-crumb="current"
        >
          {separator}
          <span
            aria-current="location"
            className="truncate px-2 py-1 font-semibold"
          >
            {current.label}
          </span>
        </li>
      </ol>
    </nav>
  );
};
