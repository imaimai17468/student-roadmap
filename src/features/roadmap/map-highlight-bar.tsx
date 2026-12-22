import { XIcon } from "lucide-react";
import type { Ref } from "react";
import { Button } from "@/shared/ui/button";
import type { Motion } from "./motion.ts";
import { HIGHLIGHT_COPY } from "./start-guide.content.ts";

interface MapHighlightBarProps {
  /** The bar itself, which takes focus when the highlight comes. */
  readonly barRef: Ref<HTMLElement>;
  readonly label: string;
  /** The button that goes back to the list, which takes focus back when the list closes. */
  readonly listButtonRef: Ref<HTMLButtonElement>;
  readonly motion: Motion;
  readonly onClear: () => void;
  readonly onShowList: () => void;
}

/** Names what the map highlights, and goes back to its list or puts the highlight away. */
export const MapHighlightBar = ({
  barRef,
  label,
  listButtonRef,
  motion,
  onClear,
  onShowList,
}: MapHighlightBarProps) => (
  <section
    aria-label={`${HIGHLIGHT_COPY.region}：${label}`}
    className="pointer-events-auto flex max-w-full shrink-0 items-center rounded-xl border bg-card p-1 pl-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
    data-map-highlight-bar=""
    data-motion={motion}
    ref={barRef}
    tabIndex={-1}
  >
    <span className="min-w-0 leading-snug font-semibold text-balance break-keep">
      {label}
    </span>
    <Button
      aria-label={HIGHLIGHT_COPY.backToList}
      onClick={onShowList}
      ref={listButtonRef}
      size="sm"
      variant="quiet"
    >
      {HIGHLIGHT_COPY.list}
    </Button>
    <Button
      aria-label={HIGHLIGHT_COPY.clear}
      onClick={onClear}
      size="icon"
      variant="ghost"
    >
      <XIcon />
    </Button>
  </section>
);
