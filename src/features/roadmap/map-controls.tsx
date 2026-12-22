import {
  ChevronsDownUpIcon,
  ChevronsUpDownIcon,
  CircleHelpIcon,
  MaximizeIcon,
  MinusIcon,
  PlusIcon,
  RotateCcwIcon,
} from "lucide-react";
import { Button } from "@/shared/ui/button";
import { TOUR_COPY } from "./tour.content.ts";

export interface MapControlsProps {
  /** What the button that fits the map's drawing into the screen says it fits. */
  readonly fitLabel: string;
  /** Hides the boxes below every box but the first ones of each track. */
  readonly onCollapseAll: () => void;
  /** Shows every box on the map. */
  readonly onExpandAll: () => void;
  readonly onFit: () => void;
  /** Shows the map as a first visit does: its branches and its view. */
  readonly onReset: () => void;
  /** Opens the map tour again from its first step. */
  readonly onReplayTour: () => void;
  readonly onZoomIn: () => void;
  readonly onZoomOut: () => void;
}

/**
 * The button that replays the map tour, above the buttons that show and hide
 * the map's branches, above the zoom buttons.
 */
export const MapControls = ({
  fitLabel,
  onCollapseAll,
  onExpandAll,
  onFit,
  onReplayTour,
  onReset,
  onZoomIn,
  onZoomOut,
}: MapControlsProps) => (
  <>
    <Button
      className="pointer-events-auto self-start"
      onClick={onReplayTour}
      variant="outline"
    >
      <CircleHelpIcon aria-hidden="true" />
      {TOUR_COPY.replay}
    </Button>
    <div
      aria-label="枝の表示"
      className="pointer-events-auto flex flex-col overflow-hidden rounded-xl border bg-card"
      role="toolbar"
    >
      <Button
        aria-label="すべて折り畳む"
        onClick={onCollapseAll}
        size="icon"
        variant="ghost"
      >
        <ChevronsDownUpIcon />
      </Button>
      <Button
        aria-label="すべて展開"
        onClick={onExpandAll}
        size="icon"
        variant="ghost"
      >
        <ChevronsUpDownIcon />
      </Button>
      <Button
        aria-label="表示をリセット"
        onClick={onReset}
        size="icon"
        variant="ghost"
      >
        <RotateCcwIcon />
      </Button>
    </div>
    <div
      aria-label="表示の操作"
      className="pointer-events-auto flex flex-col overflow-hidden rounded-xl border bg-card"
      role="toolbar"
    >
      <Button aria-label="拡大" onClick={onZoomIn} size="icon" variant="ghost">
        <PlusIcon />
      </Button>
      <Button aria-label="縮小" onClick={onZoomOut} size="icon" variant="ghost">
        <MinusIcon />
      </Button>
      <Button aria-label={fitLabel} onClick={onFit} size="icon" variant="ghost">
        <MaximizeIcon />
      </Button>
    </div>
  </>
);
