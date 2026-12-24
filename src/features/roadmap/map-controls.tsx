import {
  CircleHelpIcon,
  MaximizeIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
  SignpostIcon,
} from "lucide-react";
import type { ReactNode, Ref } from "react";
import { HintedIconButton } from "./hinted-icon-button.tsx";
import { SEARCH_COPY } from "./node-search.content.ts";
import { READ_LATER_COPY } from "./read-later.content.ts";
import { FIT_COPY } from "./roadmap-ui.content.ts";
import { SavedBookmark } from "./saved-bookmark.tsx";
import { START_GUIDE_COPY } from "./start-guide.content.ts";
import { TOUR_COPY } from "./tour.content.ts";

/** The side of the map's controls that no other of them stands on: right of their column, or above their row. */
export type ControlHintSide = "right" | "top";

interface MapControlsProps {
  /** The button that links an account, which stands last. */
  readonly accountControl: ReactNode;
  /** Where a button's name shows, on the side no other button stands. */
  readonly hintSide: ControlHintSide;
  readonly onFit: () => void;
  /** Opens the lessons saved to read later. */
  readonly onReadLater: () => void;
  /** Opens the map tour again from its first step. */
  readonly onReplayTour: () => void;
  /** Opens the search for an item. */
  readonly onSearch: () => void;
  /** Opens the guide to where to start. */
  readonly onStartGuide: () => void;
  readonly onZoomIn: () => void;
  readonly onZoomOut: () => void;
  /** The button that opens the lessons saved to read later, which takes focus back when they close. */
  readonly readLaterButtonRef: Ref<HTMLButtonElement>;
  /** How many lessons are saved to read later. */
  readonly readLaterCount: number;
  /** The button that opens the search, which the tour's explanation sits beside. */
  readonly searchButtonRef: Ref<HTMLButtonElement>;
  /** The button that opens the guide, which takes focus back when the guide closes. */
  readonly startGuideButtonRef: Ref<HTMLButtonElement>;
  /** What points at the button that opens the guide. */
  readonly startGuideHint: ReactNode;
}

const GROUP_CLASS =
  "pointer-events-auto flex flex-col rounded-xl border bg-card p-1";

/**
 * The map's square icon buttons, from the top: the tour's replay, the ways to
 * an item, the zoom, and the account.
 */
export const MapControls = ({
  accountControl,
  hintSide,
  onFit,
  onReadLater,
  onReplayTour,
  onSearch,
  onStartGuide,
  onZoomIn,
  onZoomOut,
  readLaterButtonRef,
  readLaterCount,
  searchButtonRef,
  startGuideButtonRef,
  startGuideHint,
}: MapControlsProps) => (
  <>
    <div className={GROUP_CLASS}>
      <HintedIconButton
        side={hintSide}
        label={TOUR_COPY.replay}
        onPress={onReplayTour}
      >
        <CircleHelpIcon />
      </HintedIconButton>
    </div>
    <div aria-label="項目への入口" className={GROUP_CLASS} role="toolbar">
      <div data-map-entry="readLater">
        <HintedIconButton
          side={hintSide}
          buttonRef={readLaterButtonRef}
          label={READ_LATER_COPY.open(readLaterCount)}
          onPress={onReadLater}
        >
          <SavedBookmark isSaved={readLaterCount > 0} />
        </HintedIconButton>
      </div>
      <div className="relative" data-map-entry="guide">
        {startGuideHint}
        <HintedIconButton
          side={hintSide}
          buttonRef={startGuideButtonRef}
          label={START_GUIDE_COPY.label}
          onPress={onStartGuide}
        >
          <SignpostIcon />
        </HintedIconButton>
      </div>
      <div data-map-entry="search">
        <HintedIconButton
          side={hintSide}
          buttonRef={searchButtonRef}
          label={SEARCH_COPY.label}
          onPress={onSearch}
        >
          <SearchIcon />
        </HintedIconButton>
      </div>
    </div>
    <div aria-label="表示の操作" className={GROUP_CLASS} role="toolbar">
      <HintedIconButton side={hintSide} label="拡大" onPress={onZoomIn}>
        <PlusIcon />
      </HintedIconButton>
      <HintedIconButton side={hintSide} label="縮小" onPress={onZoomOut}>
        <MinusIcon />
      </HintedIconButton>
      <HintedIconButton side={hintSide} label={FIT_COPY.label} onPress={onFit}>
        <MaximizeIcon />
      </HintedIconButton>
    </div>
    {accountControl}
  </>
);
