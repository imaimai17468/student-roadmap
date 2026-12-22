import { ChevronRightIcon } from "lucide-react";
import { Button } from "@/shared/ui/button";
import type { BoxCrumb, Crumb } from "./breadcrumb.ts";
import { BREADCRUMB_COPY, FIT_COPY } from "./roadmap-ui.content.ts";

interface MapBreadcrumbProps {
  readonly above: readonly Crumb[];
  readonly current: BoxCrumb;
  /** Opens the box keyed by its argument and brings it into view. */
  readonly onShowBox: (key: string) => void;
  /** Puts the open box away and fits the whole map. */
  readonly onShowWhole: () => void;
}

const separatorItem = (key: string) => (
  <li aria-hidden="true" className="text-muted-foreground" key={key}>
    <ChevronRightIcon className="size-3.5" />
  </li>
);

const crumbItem = (crumb: Crumb, onShowBox: (key: string) => void) => {
  if (crumb.kind === "category") {
    return (
      <li
        className="px-2 py-1 text-muted-foreground"
        key={`category-${crumb.label}`}
      >
        {crumb.label}
      </li>
    );
  }
  return (
    <li key={crumb.key}>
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

// A trail wider than the screen scrolls sideways, and starts scrolled to its
// end, so the open box shows first.
const scrollToEnd = (element: HTMLElement | null) => {
  if (element !== null) {
    element.scrollLeft = element.scrollWidth;
  }
};

/**
 * The trail at the top of the map from the whole map down to the open box: a
 * button for the whole map, a button for each box between it and the open
 * box, the category as plain text, since it is no box, and the open box
 * itself as plain text.
 */
export const MapBreadcrumb = ({
  above,
  current,
  onShowBox,
  onShowWhole,
}: MapBreadcrumbProps) => (
  <nav
    aria-label={BREADCRUMB_COPY.trail}
    className="pointer-events-auto max-w-full overflow-x-auto rounded-xl border bg-card"
    key={current.key}
    ref={scrollToEnd}
  >
    <ol className="flex items-center gap-0.5 p-1 text-sm whitespace-nowrap">
      <li>
        <Button
          aria-label={FIT_COPY.label}
          onClick={onShowWhole}
          size="sm"
          variant="ghost"
        >
          {BREADCRUMB_COPY.whole}
        </Button>
      </li>
      {above.map((crumb, index) => [
        separatorItem(`separator-${index}`),
        crumbItem(crumb, onShowBox),
      ])}
      {separatorItem("current-separator")}
      <li>
        <span aria-current="location" className="block px-2 py-1 font-semibold">
          {current.label}
        </span>
      </li>
    </ol>
  </nav>
);
