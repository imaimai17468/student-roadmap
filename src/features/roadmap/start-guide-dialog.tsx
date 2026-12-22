import { XIcon } from "lucide-react";
import { useRef } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/shared/ui/button";
import { GoalItemList } from "./goal-item-list.tsx";
import { GOAL_PARTS, START_CHOICES } from "./goals.content.ts";
import { cardTitleIdOf, SIDE_TRIP_TITLE_ID } from "./guide-card.ts";
import { MapDialog } from "./map-dialog.tsx";
import { showModalFocusing } from "./modal-dialog.ts";
import { ReadLaterToggle } from "./read-later-toggle.tsx";
import { READ_LATER_COPY } from "./read-later.content.ts";
import type { ReadLater } from "./read-later.ts";
import { EMPTY_READ_LATER, listedReadLater } from "./read-later.ts";
import type { ResultSources } from "./search-result.ts";
import { itemResultsOf } from "./search-result.ts";
import { SideTripStory } from "./side-trip-story.tsx";
import { SIDE_TRIP_COPY } from "./side-trip.content.ts";
import { StartCard } from "./start-card.tsx";
import { START_GUIDE_COPY } from "./start-guide.content.ts";
import type {
  Goal,
  OpenStartGuide,
  StartEntry,
  StartGuideView,
  StartSources,
} from "./start-guide.ts";
import { itemCardsOf, viewBefore, viewOfChoice } from "./start-guide.ts";
import { StartOptionList } from "./start-option-list.tsx";
import { drawnViewOf } from "./start-view.ts";

interface StartGuideDialogProps {
  readonly guide: OpenStartGuide;
  /** The item whose lesson was opened from the guide last, empty before any was. */
  readonly lessonId: string;
  readonly onClose: () => void;
  /** Puts the guide away and highlights on the map the items that lead to `goal`. */
  readonly onHighlight: (goal: Goal) => void;
  readonly onRead: (id: string) => void;
  readonly onShowOnMap: (key: string) => void;
  readonly onShowView: (view: StartGuideView) => void;
  /** Shows a lesson the reader did not ask for, another one each time. */
  readonly onSideTrip: () => void;
  /** Saves a lesson to read later or takes it off, with the list of saved lessons on screen where it shows it. */
  readonly onToggleReadLater: (id: string, listed: ReadLater) => void;
  readonly readLater: ReadLater;
  readonly sources: ResultSources & StartSources;
}

const HEADING_ID = "start-guide-heading";

const HEADING = `#${HEADING_ID}`;

const SIDE_TRIP_BUTTON = "[data-start-side-trip]";

const READ_LATER_BUTTON = "[data-start-read-later]";

const choiceButton = (id: string) => `[data-start-choice="${id}"]`;

const showModal = showModalFocusing("[data-start-choice]");

/**
 * The way into the map for a reader who does not know where to start: asks
 * what they want, then lists the items that lead there, which the map can
 * highlight together. A reader who would rather not pick takes a side trip to
 * a lesson drawn for them, and one who saved lessons to read later finds them
 * here. Choosing changes no progress. Escape and the button at the top right
 * put it away, and so does a press outside it where the browser reads
 * `closedby`.
 */
export const StartGuideDialog = ({
  guide,
  lessonId,
  onClose,
  onHighlight,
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

  // The button pressed may go with the view it was on, so focus moves to what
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
    entries: readonly StartEntry[],
    listed = EMPTY_READ_LATER
  ) => (
    <ul className="grid gap-3 sm:grid-cols-2" data-start-cards="">
      {entries.map((entry) => (
        <StartCard
          entry={entry}
          key={entry.id}
          leadsLesson={entry.id === lessonId}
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
  );

  const choosingView = () => (
    <>
      <StartOptionList
        onPick={(choice) => {
          show(viewOfChoice(choice), HEADING);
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

  const choosingGoalView = (goals: readonly Goal[]) => (
    <StartOptionList
      onPick={(goal) => {
        show({ goal, kind: "goal" }, HEADING);
      }}
      options={goals}
    />
  );

  const goalView = ({ itemIds }: Goal) => (
    <GoalItemList
      onShowOnMap={onShowOnMap}
      sections={GOAL_PARTS.map(({ label, part }) => ({
        items: itemResultsOf(itemIds[part] ?? [], sources.nodes, sources),
        label,
      })).filter(({ items }) => items.length > 0)}
    />
  );

  const readLaterView = (listed: ReadLater) => {
    if (listed.length === 0) {
      return (
        <p className="text-sm leading-relaxed text-muted-foreground">
          {READ_LATER_COPY.empty}
        </p>
      );
    }
    return cardsView(itemCardsOf(listed, sources), listed);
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

  const backFromGoal = (goal: Goal) => {
    const view = viewBefore(goal, START_CHOICES);
    const focus = choiceButton(goal.id);
    if (view.kind === "choosing") {
      return backButton(START_GUIDE_COPY.chooseAgain, view, focus);
    }
    return backButton(view.group.chooseAgain, view, focus);
  };

  const { action, back, content, title } = drawnViewOf(guide, {
    choosing: () => ({
      content: choosingView(),
      title: START_GUIDE_COPY.heading,
    }),
    "choosing-goal": ({ group }) => ({
      back: backButton(
        START_GUIDE_COPY.chooseAgain,
        { kind: "choosing" },
        choiceButton(group.id)
      ),
      content: choosingGoalView(group.goals),
      title: group.label,
    }),
    goal: ({ goal }) => ({
      action: (
        <Button
          onClick={() => {
            onHighlight(goal);
          }}
        >
          {START_GUIDE_COPY.highlight}
        </Button>
      ),
      back: backFromGoal(goal),
      content: goalView(goal),
      title: goal.label,
    }),
    "read-later": ({ held }) => ({
      back: backButton(
        START_GUIDE_COPY.chooseAgain,
        { kind: "choosing" },
        READ_LATER_BUTTON
      ),
      content: readLaterView(listedReadLater(readLater, held)),
      title: READ_LATER_COPY.label,
    }),
    "side-trip": ({ id }) => ({
      back: backButton(
        START_GUIDE_COPY.chooseAgain,
        { kind: "choosing" },
        SIDE_TRIP_BUTTON
      ),
      content: sideTripView(id),
      title: SIDE_TRIP_COPY.heading,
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
        <header className="flex items-start justify-between gap-3 pt-4 pr-3 pb-2 pl-5 sm:pt-5 sm:pr-4 sm:pl-6">
          <h2
            className="w-fit py-1 text-xl leading-snug font-bold tracking-tight outline-none"
            id={HEADING_ID}
            key={title}
            tabIndex={-1}
          >
            {title}
          </h2>
          <Button
            aria-label={START_GUIDE_COPY.close}
            onClick={onClose}
            size="icon"
            variant="ghost"
          >
            <XIcon />
          </Button>
        </header>
        <div
          className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-5 pt-1 pb-5 sm:px-6 sm:pb-6"
          data-start-guide-view=""
          key={guide.kind}
        >
          {content}
        </div>
        <footer className="flex justify-between border-t px-3 py-2 empty:hidden sm:px-4">
          {back}
          {action}
        </footer>
      </div>
    </MapDialog>
  );
};
