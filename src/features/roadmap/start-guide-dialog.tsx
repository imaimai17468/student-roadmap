import type { ReactNode } from "react";
import { useRef } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/shared/ui/button";
import { cardTitleIdOf, SIDE_TRIP_TITLE_ID } from "./guide-card.ts";
import { MapDialog } from "./map-dialog.tsx";
import { showModalFocusing } from "./modal-dialog.ts";
import { ReadLaterToggle } from "./read-later-toggle.tsx";
import { READ_LATER_COPY } from "./read-later.content.ts";
import type { ReadLater } from "./read-later.ts";
import { EMPTY_READ_LATER, listedReadLater } from "./read-later.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";
import { SideTripStory } from "./side-trip-story.tsx";
import { SIDE_TRIP_COPY } from "./side-trip.content.ts";
import { StartCard } from "./start-card.tsx";
import { START_CHOICES, START_GUIDE_COPY } from "./start-guide.content.ts";
import type {
  OpenStartGuide,
  StartEntry,
  StartGuideView,
  StartSources,
} from "./start-guide.ts";
import { itemCardsOf, startCardsOf } from "./start-guide.ts";
import { StartOptionList } from "./start-option-list.tsx";
import { StartViewHeader } from "./start-view-header.tsx";
import { drawnViewOf } from "./start-view.ts";
import { THEME_COPY, THEME_READS } from "./theme-reads.content.ts";

interface StartGuideDialogProps {
  readonly guide: OpenStartGuide;
  /** The item whose lesson was opened from the guide last, empty before any was. */
  readonly lessonId: string;
  readonly onClose: () => void;
  readonly onRead: (id: string) => void;
  readonly onShowOnMap: (key: string) => void;
  readonly onShowView: (view: StartGuideView) => void;
  /** Shows a lesson the reader did not ask for, another one each time. */
  readonly onSideTrip: () => void;
  /** Saves a lesson to read later or takes it off, with the list of saved lessons on screen where it shows it. */
  readonly onToggleReadLater: (id: string, listed: ReadLater) => void;
  readonly readLater: ReadLater;
  readonly sources: StartSources;
}

const HEADING_ID = "start-guide-heading";

const HEADING = `#${HEADING_ID}`;

const PREVIEW_NOTE_ID = "start-guide-preview-note";

const SIDE_TRIP_BUTTON = "[data-start-side-trip]";

const THEMES_BUTTON = "[data-start-themes]";

const READ_LATER_BUTTON = "[data-start-read-later]";

const NOTE_CLASS = "text-sm leading-relaxed text-muted-foreground";

const choiceButton = (id: string) => `[data-start-choice="${id}"]`;

const showModal = showModalFocusing("[data-start-choice]");

/**
 * The way into the map for a reader who does not know where to start: asks
 * what they are interested in, then shows the items that answer leads to. A
 * reader who would rather follow a question picks a theme instead, one who
 * would rather not pick takes a side trip to a lesson drawn for them, and one
 * who saved lessons to read later finds them here. Choosing changes no
 * progress. Escape and 「地図を自由に見る」 put it away, and so does
 * a press outside it where the browser reads `closedby`.
 */
export const StartGuideDialog = ({
  guide,
  lessonId,
  onClose,
  onRead,
  onShowOnMap,
  onShowView,
  onSideTrip,
  onToggleReadLater,
  readLater,
  sources,
}: StartGuideDialogProps) => {
  const viewsRef = useRef<HTMLDivElement | null>(null);
  const savedIds = new Set(readLater);

  // The button pressed goes with the view it was on, so focus moves to what
  // `focus` selects in the one `change` shows.
  const move = (change: () => void, focus: string) => {
    flushSync(change);
    viewsRef.current?.querySelector<HTMLElement>(focus)?.focus();
  };

  const show = (view: StartGuideView, focus: string) => {
    move(() => {
      onShowView(view);
    }, focus);
  };

  // The next lesson is read from its title, which the buttons under a long one
  // may have been scrolled away from.
  const showAnotherStory = () => {
    onSideTrip();
    viewsRef.current
      ?.querySelector("[data-start-guide-view]")
      ?.scrollTo({ top: 0 });
  };

  // Saves the lesson `id`, named by the text `titleId`, or takes it off, with
  // `listed` as `onToggleReadLater` reads it.
  const readLaterControlOf = (
    id: string,
    titleId: string,
    listed = EMPTY_READ_LATER
  ) => (
    <ReadLaterToggle
      describedBy={titleId}
      isSaved={savedIds.has(id)}
      look="icon"
      onToggle={() => {
        onToggleReadLater(id, listed);
      }}
    />
  );

  const cardsView = (
    title: string,
    entries: readonly StartEntry[],
    introduction?: ReactNode,
    listed = EMPTY_READ_LATER
  ) => (
    <>
      <StartViewHeader id={HEADING_ID} title={title}>
        {introduction}
        {entries.some((entry) => entry.action === "readAhead") && (
          <p className={NOTE_CLASS} id={PREVIEW_NOTE_ID}>
            {LESSON_COPY.previewNote}
          </p>
        )}
      </StartViewHeader>
      <ul className="grid gap-3 sm:grid-cols-2" data-start-cards="">
        {entries.map((entry) => (
          <StartCard
            entry={entry}
            key={entry.id}
            leadsLesson={entry.id === lessonId}
            noteId={PREVIEW_NOTE_ID}
            onRead={onRead}
            onShowOnMap={onShowOnMap}
            readLaterControl={readLaterControlOf(
              entry.id,
              cardTitleIdOf(entry.id),
              listed
            )}
          />
        ))}
      </ul>
    </>
  );

  const choosingView = () => (
    <>
      <StartViewHeader id={HEADING_ID} title={START_GUIDE_COPY.heading}>
        <p className={NOTE_CLASS}>{START_GUIDE_COPY.description}</p>
      </StartViewHeader>
      <StartOptionList
        onPick={(choice) => {
          show({ choice, kind: "chosen" }, HEADING);
        }}
        options={START_CHOICES}
      />
      <ul className="-mx-4 -my-2 flex flex-wrap">
        <li>
          <Button
            data-start-side-trip=""
            onClick={() => {
              move(onSideTrip, HEADING);
            }}
            variant="quiet"
          >
            {SIDE_TRIP_COPY.label}
          </Button>
        </li>
        <li>
          <Button
            data-start-themes=""
            onClick={() => {
              show({ kind: "choosing-theme" }, HEADING);
            }}
            variant="quiet"
          >
            {THEME_COPY.label}
          </Button>
        </li>
        <li>
          <Button
            data-start-read-later=""
            onClick={() => {
              show({ held: readLater, kind: "read-later" }, HEADING);
            }}
            variant="quiet"
          >
            {READ_LATER_COPY.label}
          </Button>
        </li>
      </ul>
    </>
  );

  // Keyed alike for every lesson, so 「別の話」 keeps the focus as it changes them.
  const sideTripView = (id: string) => (
    <>
      <StartViewHeader id={HEADING_ID} title={SIDE_TRIP_COPY.heading} />
      {itemCardsOf([id], sources).map((entry) => (
        <SideTripStory
          entry={entry}
          key="story"
          onAnother={showAnotherStory}
          onRead={onRead}
          onShowOnMap={onShowOnMap}
          readLaterControl={readLaterControlOf(entry.id, SIDE_TRIP_TITLE_ID)}
        />
      ))}
    </>
  );

  const choosingThemeView = () => (
    <>
      <StartViewHeader id={HEADING_ID} title={THEME_COPY.label}>
        <p className={NOTE_CLASS}>{THEME_COPY.description}</p>
      </StartViewHeader>
      <StartOptionList
        onPick={(theme) => {
          show({ kind: "theme", theme }, HEADING);
        }}
        options={THEME_READS}
      />
    </>
  );

  const readLaterView = (listed: ReadLater) => {
    if (listed.length === 0) {
      return (
        <StartViewHeader id={HEADING_ID} title={READ_LATER_COPY.label}>
          <p className={NOTE_CLASS}>{READ_LATER_COPY.empty}</p>
        </StartViewHeader>
      );
    }
    return cardsView(
      READ_LATER_COPY.label,
      itemCardsOf(listed, sources),
      <p className={NOTE_CLASS}>{READ_LATER_COPY.note}</p>,
      listed
    );
  };

  // Goes back to `view`, with focus on the control that led on from it.
  const backButton = (label: string, view: StartGuideView, focus: string) => (
    <Button
      onClick={() => {
        show(view, focus);
      }}
      variant="quiet"
    >
      {label}
    </Button>
  );

  const { back, content } = drawnViewOf(guide, {
    choosing: () => ({ content: choosingView() }),
    "choosing-theme": () => ({
      back: backButton(
        START_GUIDE_COPY.chooseAgain,
        { kind: "choosing" },
        THEMES_BUTTON
      ),
      content: choosingThemeView(),
    }),
    chosen: ({ choice }) => ({
      back: backButton(
        START_GUIDE_COPY.chooseAgain,
        { kind: "choosing" },
        choiceButton(choice.id)
      ),
      content: cardsView(choice.label, startCardsOf(choice, sources)),
    }),
    "read-later": ({ held }) => ({
      back: backButton(
        START_GUIDE_COPY.chooseAgain,
        { kind: "choosing" },
        READ_LATER_BUTTON
      ),
      content: readLaterView(listedReadLater(readLater, held)),
    }),
    "side-trip": ({ id }) => ({
      back: backButton(
        START_GUIDE_COPY.chooseAgain,
        { kind: "choosing" },
        SIDE_TRIP_BUTTON
      ),
      content: sideTripView(id),
    }),
    theme: ({ theme }) => ({
      back: backButton(
        THEME_COPY.chooseAgain,
        { kind: "choosing-theme" },
        choiceButton(theme.id)
      ),
      content: cardsView(
        theme.label,
        itemCardsOf(theme.itemIds, sources),
        <p className="leading-relaxed">{theme.introduction}</p>
      ),
    }),
  });

  return (
    <MapDialog
      aria-labelledby={HEADING_ID}
      data-motion={guide.motion}
      data-start-guide=""
      onClose={onClose}
      ref={showModal}
    >
      <div className="flex h-full flex-col" ref={viewsRef}>
        <div
          className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain p-5 sm:p-6"
          data-start-guide-view=""
          key={guide.kind}
        >
          {content}
        </div>
        <footer className="flex items-center justify-between gap-3 border-t px-3 py-2 sm:px-4">
          {back}
          <Button className="ml-auto" onClick={onClose} variant="quiet">
            {START_GUIDE_COPY.close}
          </Button>
        </footer>
      </div>
    </MapDialog>
  );
};
