import { ArrowLeftIcon, ShuffleIcon } from "lucide-react";
import { useRef } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/shared/ui/button";
import { DialogClose } from "./dialog-close.tsx";
import { GoalItemList } from "./goal-item-list.tsx";
import { GOAL_PARTS, START_CHOICES } from "./goals.content.ts";
import { cardTitleIdOf, SIDE_TRIP_TITLE_ID } from "./guide-card.ts";
import { MapDialog } from "./map-dialog.tsx";
import { showModalFocusing } from "./modal-dialog.ts";
import { ReadLaterList } from "./read-later-list.tsx";
import { ReadLaterToggle } from "./read-later-toggle.tsx";
import { READ_LATER_COPY } from "./read-later.content.ts";
import type { ReadLater } from "./read-later.ts";
import {
  areAllSaved,
  EMPTY_READ_LATER,
  listedReadLater,
} from "./read-later.ts";
import type { ResultSources } from "./search-result.ts";
import { itemResultsOf } from "./search-result.ts";
import { SideTripStory } from "./side-trip-story.tsx";
import { SIDE_TRIP_COPY } from "./side-trip.content.ts";
import { StartCard } from "./start-card.tsx";
import { START_GUIDE_COPY } from "./start-guide.content.ts";
import type {
  Goal,
  OpenStartGuide,
  StartGuideView,
  StartSources,
} from "./start-guide.ts";
import {
  itemCardsOf,
  unreadLessonIdsOf,
  viewBefore,
  viewOfChoice,
} from "./start-guide.ts";
import { StartOptionList } from "./start-option-list.tsx";
import { StartSideWay } from "./start-side-way.tsx";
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
  /** Saves the lessons `ids` to read later, or takes them off where all of them are saved. */
  readonly onToggleAllReadLater: (ids: readonly string[]) => void;
  /** Saves a lesson to read later or takes it off, with the list of saved lessons on screen where it shows it. */
  readonly onToggleReadLater: (id: string, listed: ReadLater) => void;
  readonly readLater: ReadLater;
  readonly sources: ResultSources & StartSources;
}

const HEADING_ID = "start-guide-heading";

const HEADING = `#${HEADING_ID}`;

const SIDE_WAY = "[data-start-side-way]";

const choiceButton = (id: string) => `[data-start-choice="${id}"]`;

// The first choice, or the heading of a view that offers none.
const showModal = showModalFocusing(
  `[data-start-choice], [data-start-guide]:not(:has([data-start-choice])) ${HEADING}`
);

/**
 * The way into the map for a reader who does not know where to start: asks
 * what they want, then lists the items that lead there, which the map can
 * highlight together and whose lessons can be saved to read later at once. Above the choices, and apart from them because it does
 * not answer the question, stands a side trip to a lesson drawn for a reader
 * who would rather not pick. It also shows the lessons saved to read later,
 * which the map opens it on. Choosing changes no progress. Escape and the
 * button at the top right put it away, and so does a press outside it where
 * the browser reads `closedby`.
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
  onToggleAllReadLater,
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

  const readLaterView = (listed: ReadLater) => (
    <ReadLaterList
      cards={itemCardsOf(listed, sources).map((entry) => (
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
    />
  );

  const choosingView = () => (
    <>
      <StartSideWay
        icon={<ShuffleIcon aria-hidden="true" />}
        label={SIDE_TRIP_COPY.label}
        onOpen={() => {
          move(onSideTrip, HEADING);
        }}
      />
      <StartOptionList
        onPick={(choice) => {
          show(viewOfChoice(choice), HEADING);
        }}
        options={START_CHOICES}
      />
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

  // Goes back to `view`, with focus on the control that led on from it.
  const backButton = (label: string, view: StartGuideView, focus: string) => (
    <Button
      className="-ml-2.5"
      onClick={() => {
        show(view, focus);
      }}
      size="sm"
      variant="quiet"
    >
      <ArrowLeftIcon />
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

  // Saves the lessons in the order the view lists them in.
  const saveAllControl = ({ itemIds }: Goal) => {
    const ids = unreadLessonIdsOf(
      GOAL_PARTS.flatMap(({ part }) => itemIds[part] ?? []),
      sources.nodes,
      sources.progress
    );
    return (
      ids.length > 0 && (
        <ReadLaterToggle
          isSaved={areAllSaved(readLater, ids)}
          label={READ_LATER_COPY.all(ids.length)}
          look="action"
          onToggle={() => {
            onToggleAllReadLater(ids);
          }}
        />
      )
    );
  };

  const { actions, back, content, title } = drawnViewOf(guide, {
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
      actions: (
        <>
          {saveAllControl(goal)}
          <Button
            onClick={() => {
              onHighlight(goal);
            }}
          >
            {START_GUIDE_COPY.highlight}
          </Button>
        </>
      ),
      back: backFromGoal(goal),
      content: goalView(goal),
      title: goal.label,
    }),
    "read-later": ({ held }) => ({
      content: readLaterView(listedReadLater(readLater, held)),
      title: READ_LATER_COPY.label,
    }),
    "side-trip": ({ id }) => ({
      back: backButton(
        START_GUIDE_COPY.chooseAgain,
        { kind: "choosing" },
        SIDE_WAY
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
          <div className="min-w-0">
            {back}
            <h2
              className="w-fit py-1 text-xl leading-snug font-bold tracking-tight outline-none"
              id={HEADING_ID}
              key={title}
              tabIndex={-1}
            >
              {title}
            </h2>
          </div>
          <DialogClose label={START_GUIDE_COPY.close} onClose={onClose} />
        </header>
        <div
          className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-5 pt-1 pb-5 sm:px-6 sm:pb-6"
          data-start-guide-view=""
          key={guide.kind}
        >
          {content}
        </div>
        <footer className="flex flex-wrap justify-end gap-2 border-t px-3 py-2 empty:hidden sm:px-4">
          {actions}
        </footer>
      </div>
    </MapDialog>
  );
};
