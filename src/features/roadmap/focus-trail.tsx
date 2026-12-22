import { ChevronRightIcon } from "lucide-react";
import type { Ref } from "react";
import { Button } from "@/shared/ui/button";
import type { FocusTarget, FocusTrailParts } from "./focus.ts";
import { WHOLE_TARGET } from "./focus.ts";
import { FOCUS_COPY } from "./roadmap-ui.content.ts";

export interface FocusTrailProps extends FocusTrailParts {
  /** Holds the element of the part drawn, so focus can be moved to it. */
  readonly currentRef: Ref<HTMLElement>;
  /** Draws the part of the map its argument names, the whole map included. */
  readonly onShowPart: (target: FocusTarget) => void;
}

const separatorItem = (key: string) => (
  <li aria-hidden="true" className="text-muted-foreground" key={key}>
    <ChevronRightIcon className="size-3.5" />
  </li>
);

/**
 * The trail at the top of a focused map: the button that returns to the whole
 * map, a button for each part between it and the part drawn, which draws
 * that part, and the part drawn as plain text.
 */
export const FocusTrail = ({
  above,
  current,
  currentRef,
  onShowPart,
}: FocusTrailProps) => (
  <nav
    aria-label={FOCUS_COPY.trail}
    className="pointer-events-auto max-w-full overflow-x-auto rounded-xl border bg-card"
  >
    <ol className="flex items-center gap-0.5 p-1 text-sm whitespace-nowrap">
      <li>
        <Button
          aria-label={FOCUS_COPY.wholeBack}
          onClick={() => {
            onShowPart(WHOLE_TARGET);
          }}
          size="sm"
          variant="ghost"
        >
          {FOCUS_COPY.whole}
        </Button>
      </li>
      {above.map((crumb) => [
        separatorItem(`${crumb.label}-separator`),
        <li key={crumb.label}>
          <Button
            onClick={() => {
              onShowPart(crumb.target);
            }}
            size="sm"
            variant="ghost"
          >
            {crumb.label}
          </Button>
        </li>,
      ])}
      {separatorItem("current-separator")}
      <li>
        <span
          aria-current="location"
          className="block rounded-md px-2 py-1 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring"
          ref={currentRef}
          tabIndex={-1}
        >
          {current.label}
        </span>
      </li>
    </ol>
  </nav>
);
