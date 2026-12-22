import { useRef } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/shared/ui/button";
import { MapDialog } from "./map-dialog.tsx";
import { showModalFocusing } from "./modal-dialog.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";
import { StartCard } from "./start-card.tsx";
import { START_CHOICES, START_GUIDE_COPY } from "./start-guide.content.ts";
import type { StartChoice, StartGuide, StartSources } from "./start-guide.ts";
import { startCardsOf } from "./start-guide.ts";

interface StartGuideDialogProps {
  readonly guide: Exclude<StartGuide, { readonly kind: "closed" }>;
  /** The item whose lesson was opened from the guide last, empty before any was. */
  readonly lessonId: string;
  readonly onChoose: (choice: StartChoice) => void;
  readonly onChooseAgain: () => void;
  readonly onClose: () => void;
  readonly onRead: (id: string) => void;
  readonly onShowOnMap: (key: string) => void;
  readonly sources: StartSources;
}

const HEADING_ID = "start-guide-heading";

const PREVIEW_NOTE_ID = "start-guide-preview-note";

const showModal = showModalFocusing("[data-start-choice]");

/**
 * The way into the map for a reader who does not know where to start: asks
 * what they are interested in, then shows the items that answer leads to.
 * Nothing chosen here is saved. Escape and 「地図を自由に見る」 put it away, and
 * so does a press outside it where the browser reads `closedby`.
 */
export const StartGuideDialog = ({
  guide,
  lessonId,
  onChoose,
  onChooseAgain,
  onClose,
  onRead,
  onShowOnMap,
  sources,
}: StartGuideDialogProps) => {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const choicesRef = useRef<HTMLUListElement | null>(null);

  // The button pressed goes with the view it was on, so focus moves to the
  // heading of the next one.
  const choose = (choice: StartChoice) => {
    flushSync(() => {
      onChoose(choice);
    });
    headingRef.current?.focus();
  };

  const chooseAgain = (left: StartChoice) => {
    flushSync(onChooseAgain);
    choicesRef.current
      ?.querySelector<HTMLElement>(`[data-start-choice="${left.id}"]`)
      ?.focus();
  };

  const chosenView = (choice: StartChoice) => {
    const entries = startCardsOf(choice, sources);
    return (
      <>
        <header className="flex flex-col gap-1">
          <h2
            className="w-fit text-xl leading-snug font-bold tracking-tight outline-none"
            id={HEADING_ID}
            ref={headingRef}
            tabIndex={-1}
          >
            {choice.label}
          </h2>
          {entries.some((entry) => entry.action === "readAhead") && (
            <p
              className="text-sm leading-relaxed text-muted-foreground"
              id={PREVIEW_NOTE_ID}
            >
              {LESSON_COPY.previewNote}
            </p>
          )}
        </header>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <StartCard
              entry={entry}
              key={entry.id}
              leadsLesson={entry.id === lessonId}
              noteId={PREVIEW_NOTE_ID}
              onRead={onRead}
              onShowOnMap={onShowOnMap}
            />
          ))}
        </ul>
      </>
    );
  };

  const choosingView = () => (
    <>
      <header className="flex flex-col gap-1">
        <h2
          className="text-xl leading-snug font-bold tracking-tight"
          id={HEADING_ID}
        >
          {START_GUIDE_COPY.heading}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {START_GUIDE_COPY.description}
        </p>
      </header>
      <ul
        className="grid flex-1 auto-rows-fr gap-3 sm:grid-cols-2"
        ref={choicesRef}
      >
        {START_CHOICES.map((choice) => (
          <li className="flex" key={choice.id}>
            <button
              className="min-h-12 w-full cursor-pointer rounded-xl border px-5 py-2 text-left leading-snug font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg"
              data-start-choice={choice.id}
              onClick={() => {
                choose(choice);
              }}
              type="button"
            >
              {choice.label}
            </button>
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <MapDialog
      aria-labelledby={HEADING_ID}
      data-motion={guide.motion}
      data-start-guide=""
      onClose={onClose}
      ref={showModal}
    >
      <div className="flex h-full flex-col">
        <div
          className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain p-5 sm:p-6"
          data-start-guide-view=""
          key={guide.kind}
        >
          {guide.kind === "chosen" && chosenView(guide.choice)}
          {guide.kind === "choosing" && choosingView()}
        </div>
        <footer className="flex items-center justify-between gap-3 border-t px-3 py-2 sm:px-4">
          {guide.kind === "chosen" && (
            <Button
              onClick={() => {
                chooseAgain(guide.choice);
              }}
              variant="quiet"
            >
              {START_GUIDE_COPY.chooseAgain}
            </Button>
          )}
          <Button className="ml-auto" onClick={onClose} variant="quiet">
            {START_GUIDE_COPY.close}
          </Button>
        </footer>
      </div>
    </MapDialog>
  );
};
