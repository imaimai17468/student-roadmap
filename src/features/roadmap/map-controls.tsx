import {
  ChevronsDownUpIcon,
  ChevronsUpDownIcon,
  CircleHelpIcon,
  MaximizeIcon,
  MinusIcon,
  PlusIcon,
  RotateCcwIcon,
} from "lucide-react";
import { MapControlButton } from "./map-control-button.tsx";
import { TOUR_COPY } from "./tour.content.ts";

interface MapControlsProps {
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

const GROUP_CLASS =
  "pointer-events-auto flex flex-col rounded-xl border bg-card p-1";

/**
 * The button that replays the map tour, above the buttons that show and hide
 * the map's branches, above the zoom buttons, each a square icon button.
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
    <div className={GROUP_CLASS}>
      <MapControlButton label={TOUR_COPY.replay} onPress={onReplayTour}>
        <CircleHelpIcon />
      </MapControlButton>
    </div>
    <div aria-label="枝の表示" className={GROUP_CLASS} role="toolbar">
      <MapControlButton label="すべて折り畳む" onPress={onCollapseAll}>
        <ChevronsDownUpIcon />
      </MapControlButton>
      <MapControlButton label="すべて展開" onPress={onExpandAll}>
        <ChevronsUpDownIcon />
      </MapControlButton>
      <MapControlButton label="表示をリセット" onPress={onReset}>
        <RotateCcwIcon />
      </MapControlButton>
    </div>
    <div aria-label="表示の操作" className={GROUP_CLASS} role="toolbar">
      <MapControlButton label="拡大" onPress={onZoomIn}>
        <PlusIcon />
      </MapControlButton>
      <MapControlButton label="縮小" onPress={onZoomOut}>
        <MinusIcon />
      </MapControlButton>
      <MapControlButton label={fitLabel} onPress={onFit}>
        <MaximizeIcon />
      </MapControlButton>
    </div>
  </>
);
