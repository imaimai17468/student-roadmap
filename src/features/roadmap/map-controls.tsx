import {
  ChevronsDownUpIcon,
  ChevronsUpDownIcon,
  CircleHelpIcon,
  MaximizeIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
} from "lucide-react";
import { MapControlButton } from "./map-control-button.tsx";
import { SEARCH_COPY } from "./node-search.content.ts";
import { FIT_COPY } from "./roadmap-ui.content.ts";
import { TOUR_COPY } from "./tour.content.ts";

interface MapControlsProps {
  /** Hides the boxes below every box but the first ones of each track. */
  readonly onCollapseAll: () => void;
  /** Shows every box on the map. */
  readonly onExpandAll: () => void;
  readonly onFit: () => void;
  /** Opens the map tour again from its first step. */
  readonly onReplayTour: () => void;
  /** Opens the search for an item. */
  readonly onSearch: () => void;
  readonly onZoomIn: () => void;
  readonly onZoomOut: () => void;
}

const GROUP_CLASS =
  "pointer-events-auto flex flex-col rounded-xl border bg-card p-1";

/**
 * The map's square icon buttons, from the top: the search, the tour's
 * replay, showing and hiding the branches, and the zoom.
 */
export const MapControls = ({
  onCollapseAll,
  onExpandAll,
  onFit,
  onReplayTour,
  onSearch,
  onZoomIn,
  onZoomOut,
}: MapControlsProps) => (
  <>
    <div className={GROUP_CLASS}>
      <MapControlButton label={SEARCH_COPY.label} onPress={onSearch}>
        <SearchIcon />
      </MapControlButton>
    </div>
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
    </div>
    <div aria-label="表示の操作" className={GROUP_CLASS} role="toolbar">
      <MapControlButton label="拡大" onPress={onZoomIn}>
        <PlusIcon />
      </MapControlButton>
      <MapControlButton label="縮小" onPress={onZoomOut}>
        <MinusIcon />
      </MapControlButton>
      <MapControlButton label={FIT_COPY.label} onPress={onFit}>
        <MaximizeIcon />
      </MapControlButton>
    </div>
  </>
);
