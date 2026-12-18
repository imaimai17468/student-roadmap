import {
  CircleHelpIcon,
  MaximizeIcon,
  MinusIcon,
  PlusIcon,
} from "lucide-react";
import { Button } from "@/shared/ui/button";
import { TOUR_COPY } from "./tour.content.ts";

export interface MapControlsProps {
  readonly onFit: () => void;
  /** Opens the map tour again from its first step. */
  readonly onReplayTour: () => void;
  readonly onZoomIn: () => void;
  readonly onZoomOut: () => void;
}

/** The button that replays the map tour, above the zoom buttons. */
export const MapControls = ({
  onFit,
  onReplayTour,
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
      <Button
        aria-label="全体を表示"
        onClick={onFit}
        size="icon"
        variant="ghost"
      >
        <MaximizeIcon />
      </Button>
    </div>
  </>
);
