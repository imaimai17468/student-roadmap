import type { ReactNode, RefObject } from "react";
import {
  useCallback,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import { createBranchStore } from "./branch-store.ts";
import type { BranchView } from "./branches.ts";
import {
  EXPANDED_BRANCHES,
  isBranchOpen,
  OUTLINE_BRANCHES,
  revealedBranches,
  toggledBranch,
} from "./branches.ts";
import type { Celebration, CelebrationUpdate } from "./celebration.ts";
import {
  CELEBRATION_TIMELINE,
  celebrationOf,
  grownTowardsKeysOf,
  DROPPED_UPDATE,
  heldUpdate,
  NO_CELEBRATION,
  playedUpdate,
} from "./celebration.ts";
import { boxPlaceOf } from "./detail-meta.ts";
import { glideFrame } from "./glide.ts";
import type { MarkedKind, NodeMode, Point, RoadmapNode } from "./graph.ts";
import { layoutGraph } from "./graph.ts";
import { loadLessonDiagrams } from "./lesson-diagram-trees.ts";
import { LessonStart } from "./lesson-start.tsx";
import { LessonView } from "./lesson-view.tsx";
import type { LessonStage, LineStep } from "./lesson.ts";
import { lessonMotionFor, statusOnLessonStart } from "./lesson.ts";
import { blockerPhrases } from "./lock-hint-phrases.ts";
import { lockedIds, lockOf } from "./lock.ts";
import { MapControls } from "./map-controls.tsx";
import { MapTour } from "./map-tour.tsx";
import { MERGED_ITEMS } from "./merged-items.content.ts";
import type { InputKind, Motion } from "./motion.ts";
import { motionFor } from "./motion.ts";
import { NodeDetail } from "./node-detail.tsx";
import { boxNotesOf, otherPlacesOf } from "./other-places.ts";
import type { Panel } from "./panel.ts";
import {
  closedPanel,
  INITIAL_PANEL,
  lessonOpenedPanel,
  pickedPanel,
  placeShownPanel,
  selectedIdOf,
  selectedKeyOf,
} from "./panel.ts";
import type { ProgressStorage } from "./progress-store.ts";
import { createProgressStore } from "./progress-store.ts";
import type { Status } from "./progress.ts";
import { EMPTY_PROGRESS, statusOf } from "./progress.ts";
import { createReadingPlaceStore } from "./reading-place-store.ts";
import { RoadmapMap } from "./roadmap-map.tsx";
import { PAGE_COPY } from "./roadmap-ui.content.ts";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";
import type { Surface } from "./shortcuts.ts";
import { shortcutFor } from "./shortcuts.ts";
import { shownMapOf } from "./shown-map.ts";
import { StatusPicker } from "./status-picker.tsx";
import { createTextEffectStore } from "./text-effect-store.ts";
import { createTourSeenStore } from "./tour-seen-store.ts";
import { TourSpotlight } from "./tour-spotlight.tsx";
import { TOUR_STEPS } from "./tour.content.ts";
import type { Tour } from "./tour.ts";
import {
  CLOSED_TOUR,
  nextTourChange,
  shownTourOf,
  startedTour,
  surfaceOf,
  tourBoxOf,
  tourFrame,
  tourTargetsOf,
} from "./tour.ts";
import { createViewStore } from "./view-store.ts";
import type { View, ViewUpdate } from "./viewport.ts";
import {
  applyKeyCommand,
  clientToViewBox,
  detailAnchor,
  FIT_VIEW,
  focusView,
  frameView,
  openingView,
  zoomAt,
} from "./viewport.ts";

const LAYOUT = layoutGraph(NODES, EDGES, TRACKS, CATEGORIES);
const ALL_IDS = NODES.map((node) => node.id);
const NODE_BY_ID = new Map(NODES.map((node) => [node.id, node]));
const BOX_BY_KEY = new Map(LAYOUT.nodes.map((placed) => [placed.key, placed]));
const BOX_KEYS_BY_ID = Map.groupBy(LAYOUT.nodes, (placed) => placed.node.id);
const TITLE_BY_ID = new Map(NODES.map((node) => [node.id, node.title]));
const BOX_NOTES = boxNotesOf(LAYOUT.nodes, TITLE_BY_ID, EDGES);
const TRACK_LABELS = new Map(TRACKS.map((track) => [track.id, track.label]));
const VIEW_CENTER = {
  x: LAYOUT.bounds.x + LAYOUT.bounds.width / 2,
  y: LAYOUT.bounds.y + LAYOUT.bounds.height / 2,
};
const ZOOM_STEP = 1.4;
const DIM_REACH = 4 * Math.max(LAYOUT.bounds.width, LAYOUT.bounds.height);
const TOUR_DIMMED = {
  height: LAYOUT.bounds.height + DIM_REACH * 2,
  width: LAYOUT.bounds.width + DIM_REACH * 2,
  x: LAYOUT.bounds.x - DIM_REACH,
  y: LAYOUT.bounds.y - DIM_REACH,
};

/**
 * Reads `localStorage` only when the store calls it, so a browser that refuses
 * storage access throws inside the store, which falls back to memory.
 */
const browserStorage: ProgressStorage = {
  getItem: (key) => window.localStorage.getItem(key),
  setItem: (key, value) => {
    window.localStorage.setItem(key, value);
  },
};

const progressStore = createProgressStore(browserStorage, {
  kinds: new Map(NODES.map((node) => [node.id, node.mode.kind])),
  mergedInto: MERGED_ITEMS,
});

const serverProgress = () => EMPTY_PROGRESS;

const tourSeenStore = createTourSeenStore(browserStorage);

const readingPlaceStore = createReadingPlaceStore(browserStorage);

const textEffectStore = createTextEffectStore(browserStorage);

const viewStore = createViewStore(FIT_VIEW);

const branchStore = createBranchStore(browserStorage);

// The server cannot read which branches this device opened, so its page
// shows the outline a first visit shows, and the browser shows the saved
// branches after hydration.
const serverBranches = () => OUTLINE_BRANCHES;

/** Whether the map draws the box keyed `key` under `branches`. */
const drawsBox = (branches: BranchView, key: string): boolean =>
  shownMapOf(LAYOUT, (box) => isBranchOpen(branches, box)).nodes.some(
    (box) => box.key === key
  );

/**
 * `branches` with every box the tour lights up shown, so a step whose item
 * sits inside a closed branch still shows it, without changing what is saved.
 */
const branchesDuringTour = (
  branches: BranchView,
  targets: readonly string[]
): BranchView =>
  revealedBranches(
    branches,
    targets.flatMap((id) =>
      (BOX_KEYS_BY_ID.get(id) ?? []).map((placed) => placed.key)
    ),
    BOX_BY_KEY
  );

// The server cannot tell whether this device has seen the tour, so its page
// leaves the tour out and the browser opens it after hydration.
const serverTourSeen = () => true;

const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Holds the lesson transition still playing, which alone may clean up when it ends. */
interface LessonTransitionSlot {
  playing: ViewTransition | undefined;
}

const lessonTransition: LessonTransitionSlot = { playing: undefined };

/**
 * Runs `update`, which moves between the panel and a lesson, inside a view
 * transition where `lessonMotionFor` moves or crossfades it, and at once
 * otherwise. `update` flushes its own state, so what it does after that, such
 * as moving focus, sees the new page. The motion is set on the root element
 * as `data-lesson-motion` while the transition plays. `afterMove`, where
 * given, runs once the page has stopped moving.
 */
const moveLesson = (
  input: InputKind,
  update: () => void,
  afterMove?: () => void
) => {
  const motion = lessonMotionFor(
    "startViewTransition" in document,
    prefersReducedMotion(),
    input
  );
  if (motion === "instant") {
    update();
    afterMove?.();
    return;
  }
  const root = document.documentElement;
  root.dataset.lessonMotion = motion;
  const transition = document.startViewTransition(update);
  lessonTransition.playing = transition;
  void transition.finished.finally(() => {
    if (lessonTransition.playing === transition) {
      lessonTransition.playing = undefined;
      delete root.dataset.lessonMotion;
    }
    afterMove?.();
  });
};

/**
 * The completion animation on the map. `hold` shows one waiting, `play`
 * starts the one held and clears it once its last step has finished, and
 * `drop` takes it off the map.
 */
const useCelebration = () => {
  const [celebration, setCelebration] = useState<Celebration>(NO_CELEBRATION);
  const shown = useRef<Celebration>(NO_CELEBRATION);
  const clearTimer = useRef<number | undefined>(undefined);

  const stop = useCallback(() => {
    window.clearTimeout(clearTimer.current);
    clearTimer.current = undefined;
  }, []);

  useEffect(() => stop, [stop]);

  const show = (next: Celebration) => {
    stop();
    shown.current = next;
    setCelebration(next);
  };

  const apply = (update: CelebrationUpdate) => {
    if (update.kind === "keep") {
      return;
    }
    show(update.celebration);
    if (update.kind === "play") {
      clearTimer.current = window.setTimeout(() => {
        show(NO_CELEBRATION);
      }, update.clearsAfter);
    }
  };

  return {
    celebration,
    drop: () => {
      apply(DROPPED_UPDATE);
    },
    hold: (changedId: string, next: Celebration) => {
      apply(heldUpdate(shown.current, changedId, next));
    },
    play: (next: Celebration) => {
      apply(playedUpdate(shown.current, next, CELEBRATION_TIMELINE));
    },
  };
};

/**
 * The map's view, which the reader's own input moves at once and picking an
 * item can move over several frames. `changeView` applies an input and stops a
 * glide still playing, so a drag or the wheel takes over from it. `glideTo`
 * moves from the view on screen now to the view `target` computes from it.
 * The view is kept in `viewStore` rather than in this page's state, so a
 * moving view draws the map again without drawing the page around it.
 */
const useGlidingView = () => {
  const glideFrameId = useRef<number | undefined>(undefined);

  const stopGlide = useCallback(() => {
    if (glideFrameId.current !== undefined) {
      cancelAnimationFrame(glideFrameId.current);
      glideFrameId.current = undefined;
    }
  }, []);

  useEffect(() => stopGlide, [stopGlide]);

  const changeView = useCallback(
    (update: ViewUpdate) => {
      stopGlide();
      viewStore.show(update(viewStore.getSnapshot()));
    },
    [stopGlide]
  );

  const glideTo = (target: ViewUpdate, anchor: Point) => {
    stopGlide();
    const from = viewStore.getSnapshot();
    const to = target(from);
    glideFrameId.current = requestAnimationFrame((startedAt) => {
      const glide = { anchor, from, startedAt, to };
      const step = (now: number) => {
        const frame = glideFrame(glide, now);
        viewStore.show(frame.view);
        glideFrameId.current = undefined;
        if (frame.kind === "moving") {
          glideFrameId.current = requestAnimationFrame(step);
        }
      };
      step(startedAt);
    });
  };

  return { changeView, glideTo };
};

/**
 * The map tour, which opens by itself on a device that has not seen it and
 * again from the replay button. Whenever a step is shown it moves the view
 * through `moveView` so the step's items sit above the explanation, and
 * `beforeReplay` clears the map before it opens again.
 */
const useMapTour = (
  mapRef: RefObject<HTMLDivElement | null>,
  moveView: (update: ViewUpdate, anchor: Point) => void,
  beforeReplay: () => void
) => {
  const [tour, setTour] = useState<Tour>(CLOSED_TOUR);
  const hasSeen = useSyncExternalStore(
    tourSeenStore.subscribe,
    tourSeenStore.getSnapshot,
    serverTourSeen
  );
  const shown = shownTourOf(tour, hasSeen, TOUR_STEPS);
  const targets = tourTargetsOf(shown);

  const onStepShown = useEffectEvent((shownTargets: readonly string[]) => {
    const element = mapRef.current;
    if (element === null) {
      return;
    }
    const rect = element.getBoundingClientRect();
    const { anchor, room } = tourFrame(rect);
    const box = tourBoxOf(LAYOUT.nodes, shownTargets);
    moveView(
      (current) => frameView(current, box, anchor, room, LAYOUT.bounds, rect),
      clientToViewBox(anchor, LAYOUT.bounds, rect)
    );
  });

  // Frames the step when it is shown and again when the window resizes, which
  // moves the map's box on screen.
  useEffect(() => {
    const frame = () => {
      if (targets.length > 0) {
        onStepShown(targets);
      }
    };
    frame();
    window.addEventListener("resize", frame);
    return () => {
      window.removeEventListener("resize", frame);
    };
  }, [targets]);

  const finish = () => {
    tourSeenStore.markSeen();
    setTour(CLOSED_TOUR);
  };

  return {
    finish,
    next: (shownIndex: number) => {
      const change = nextTourChange(shownIndex, TOUR_STEPS);
      if (change.kind === "finish") {
        finish();
      } else {
        setTour(change.tour);
      }
    },
    replay: () => {
      beforeReplay();
      setTour(startedTour(TOUR_STEPS));
    },
    shown,
  };
};

/**
 * Runs `step` once the page has drawn a frame of what it shows now, so a
 * celebration held just before starts its animations afresh even where the
 * same items were still playing the last one.
 */
const afterDrawnFrame = (step: () => void) => {
  requestAnimationFrame(() => {
    requestAnimationFrame(step);
  });
};

const isTypingTarget = (target: EventTarget | null): boolean =>
  target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

/**
 * Acts on the keys pressed anywhere on the page as `shortcutFor` reads them on
 * `surface`, and tells `onInput` whether a key or a pointer was used last.
 */
const usePageKeys = (
  onInput: (input: InputKind) => void,
  surface: Surface,
  actions: {
    readonly changeView: (update: ViewUpdate) => void;
    readonly close: () => void;
    readonly leaveLesson: () => void;
    readonly stepLesson: (step: LineStep) => void;
  }
) => {
  const onPointerDown = useEffectEvent(() => {
    onInput("pointer");
  });

  const onShortcut = useEffectEvent((event: KeyboardEvent) => {
    onInput("keyboard");
    const shortcut = shortcutFor(
      event.key,
      isTypingTarget(event.target),
      event.ctrlKey || event.metaKey || event.altKey,
      surface
    );
    if (shortcut.kind === "none") {
      return;
    }
    event.preventDefault();
    if (shortcut.kind === "close") {
      actions.close();
    } else if (shortcut.kind === "leaveLesson") {
      actions.leaveLesson();
    } else if (shortcut.kind === "stepLesson") {
      actions.stepLesson(shortcut.step);
    } else {
      actions.changeView((current) =>
        applyKeyCommand(current, shortcut.command, VIEW_CENTER)
      );
    }
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      onShortcut(event);
    };
    const handlePointerDown = () => {
      onPointerDown();
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);
};

export const RoadmapPage = () => {
  const { changeView, glideTo } = useGlidingView();
  const {
    celebration,
    drop: dropCelebration,
    hold: holdCelebration,
    play: playCelebration,
  } = useCelebration();
  const [panel, setPanel] = useState<Panel>(INITIAL_PANEL);
  const { blockers: openedBlockers, lessonStage } = panel;
  const selectedId = selectedIdOf(panel);
  const startButtonRef = useRef<HTMLButtonElement | null>(null);
  const nextButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastInput = useRef<InputKind>("pointer");
  const mapRef = useRef<HTMLDivElement | null>(null);
  const tourHoleRef = useRef<SVGRectElement | null>(null);
  const progress = useSyncExternalStore(
    progressStore.subscribe,
    progressStore.getSnapshot,
    serverProgress
  );

  const branches = useSyncExternalStore(
    branchStore.subscribe,
    branchStore.getSnapshot,
    serverBranches
  );

  const shownNode = NODE_BY_ID.get(panel.nodeId);
  const locked = lockedIds(ALL_IDS, EDGES, progress);
  const currentMotion = () =>
    motionFor(prefersReducedMotion(), lastInput.current);

  // Moves the view by `update`, gliding round `anchor`, in viewBox units,
  // where the motion moves and jumping otherwise.
  const moveView = (
    update: ViewUpdate,
    anchor: Point,
    motion: Motion = currentMotion()
  ) => {
    if (motion === "move") {
      glideTo(update, anchor);
    } else {
      changeView(update);
    }
  };

  // Moves the view so the box sits beside the detail panel.
  const bringIntoView = (key: string, motion: Motion) => {
    const element = mapRef.current;
    const target = BOX_BY_KEY.get(key);
    if (element === null || target === undefined) {
      return;
    }
    const rect = element.getBoundingClientRect();
    const anchor = detailAnchor(rect);
    const focus = (current: View) =>
      focusView(current, target, anchor, LAYOUT.bounds, rect);
    moveView(focus, clientToViewBox(anchor, LAYOUT.bounds, rect), motion);
  };

  const select = (key: string) => {
    const box = BOX_BY_KEY.get(key);
    if (box === undefined) {
      return;
    }
    const {
      node: { id },
    } = box;
    const motion = currentMotion();
    setPanel((current) =>
      pickedPanel(current, {
        blockers: blockerPhrases(
          lockOf(id, EDGES, progress),
          NODE_BY_ID,
          TRACK_LABELS,
          EDGES
        ),
        boxKey: key,
        focusesHeading: lastInput.current === "keyboard",
        motion,
        nodeId: id,
      })
    );
    bringIntoView(key, motion);
  };

  const close = () => {
    const motion = currentMotion();
    setPanel((current) => closedPanel(current, motion));
  };

  // Saves `next` and closes the detail panel where `next` hides the box it
  // was opened from, so the panel never describes a box the map does not draw.
  const showBranches = (next: BranchView) => {
    if (next === branchStore.getSnapshot()) {
      return;
    }
    branchStore.save(next);
    if (panel.state === "open" && !drawsBox(next, panel.boxKey)) {
      close();
    }
  };

  const toggleBranch = (key: string) => {
    const box = BOX_BY_KEY.get(key);
    if (box !== undefined) {
      showBranches(toggledBranch(branchStore.getSnapshot(), box));
    }
  };

  // Moves the view to the open item's box under another parent, showing
  // the branches above that box first.
  const showOtherPlace = (key: string) => {
    showBranches(
      revealedBranches(branchStore.getSnapshot(), [key], BOX_BY_KEY)
    );
    setPanel((current) =>
      placeShownPanel(current, key, lastInput.current === "keyboard")
    );
    bringIntoView(key, currentMotion());
  };

  const setLessonStage = (stage: LessonStage) => {
    setPanel((current) => ({ ...current, lessonStage: stage }));
  };

  // Commits `stage` at once, so the page shows it before anything that
  // follows reads the page.
  const showLessonStage = (stage: LessonStage) => {
    flushSync(() => {
      setLessonStage(stage);
    });
  };

  const startLesson = (id: string) => {
    const mode = NODE_BY_ID.get(id)?.mode;
    if (mode?.kind === "dialog") {
      void loadLessonDiagrams(mode.lines);
    }
    dropCelebration();
    progressStore.setStatus(id, statusOnLessonStart(statusOf(progress, id)));
    moveLesson(lastInput.current, () => {
      flushSync(() => {
        setPanel((current) => lessonOpenedPanel(current, id));
      });
      nextButtonRef.current?.focus();
    });
  };

  const leaveLesson = (afterMove?: () => void) => {
    moveLesson(
      lastInput.current,
      () => {
        showLessonStage("closed");
        startButtonRef.current?.focus();
      },
      afterMove
    );
  };

  // Saves the status at once and returns the animation that shows it, which
  // the caller plays when the page is ready for it.
  const changeStatus = (id: string, status: Status): Celebration => {
    const shown = celebrationOf(
      { id, progress, status },
      { edges: LAYOUT.edges, links: EDGES }
    );
    showBranches(
      revealedBranches(
        branchStore.getSnapshot(),
        grownTowardsKeysOf(shown, LAYOUT.edges),
        BOX_BY_KEY
      )
    );
    progressStore.setStatus(id, status);
    return shown;
  };

  // Plays the animation a drawn frame after the lesson has closed, so it
  // starts afresh even where a lesson left from the keyboard closed at once.
  const completeLesson = (id: string) => {
    readingPlaceStore.forget(id);
    const shown = changeStatus(id, "done");
    holdCelebration(id, shown);
    leaveLesson(() => {
      afterDrawnFrame(() => {
        playCelebration(shown);
      });
    });
  };

  // Picked by the item's kind, so a new kind of item cannot be left without
  // the control that marks it or starts it.
  const actionFor = (node: RoadmapNode): ReactNode => {
    const status = statusOf(progress, node.id);
    const markWith = (kind: MarkedKind) => (
      <StatusPicker
        blockers={openedBlockers}
        kind={kind}
        onStatusChange={(next: Status) => {
          const shown = changeStatus(node.id, next);
          bringIntoView(panel.boxKey, currentMotion());
          holdCelebration(node.id, shown);
          afterDrawnFrame(() => {
            playCelebration(shown);
          });
        }}
        status={status}
      />
    );
    const actions = {
      dialog: (
        <LessonStart
          blockers={openedBlockers}
          onStart={() => {
            startLesson(node.id);
          }}
          startButtonRef={startButtonRef}
          status={status}
        />
      ),
      progress: markWith("progress"),
      reflection: markWith("reflection"),
    } satisfies Record<NodeMode["kind"], ReactNode>;
    return actions[node.mode.kind];
  };

  const {
    finish: finishTour,
    next: showNextTourStep,
    replay: replayTour,
    shown: shownTour,
  } = useMapTour(mapRef, moveView, close);

  const tourTargets = tourTargetsOf(shownTour);
  const shownMap = useMemo(() => {
    const shownBranches = branchesDuringTour(branches, tourTargets);
    return shownMapOf(LAYOUT, (box) => isBranchOpen(shownBranches, box));
  }, [branches, tourTargets]);

  const recordInput = (input: InputKind) => {
    lastInput.current = input;
  };
  // The step keys press the lesson's own buttons, so a key and a click take
  // the same path through the lesson's lines.
  const lessonStepButtons = {
    next: nextButtonRef,
    previous: previousButtonRef,
  } satisfies Record<LineStep, RefObject<HTMLButtonElement | null>>;
  usePageKeys(recordInput, surfaceOf(shownTour, lessonStage), {
    changeView,
    close,
    leaveLesson,
    stepLesson: (step) => {
      lessonStepButtons[step].current?.click();
    },
  });

  return (
    <div
      className="relative isolate h-dvh w-full overflow-hidden bg-map-surface"
      data-map-tour-open={shownTour.kind === "open"}
    >
      <h1 className="sr-only">{PAGE_COPY.title}</h1>

      <div className="absolute inset-0 -z-10" inert={lessonStage === "open"}>
        <RoadmapMap
          boxNotes={BOX_NOTES}
          celebration={celebration}
          layout={LAYOUT}
          locked={locked}
          onSelect={select}
          onToggleBranch={toggleBranch}
          onViewChange={changeView}
          overlay={
            shownTour.kind === "open" && (
              <TourSpotlight
                box={tourBoxOf(LAYOUT.nodes, shownTour.step.targets)}
                dimmed={TOUR_DIMMED}
                holeRef={tourHoleRef}
              />
            )
          }
          progress={progress}
          selectedId={selectedId}
          selectedKey={selectedKeyOf(panel)}
          mapRef={mapRef}
          shown={shownMap}
          categories={CATEGORIES}
          tracks={TRACKS}
          viewStore={viewStore}
        />
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 flex flex-col gap-2 p-3 sm:p-4"
        data-map-controls=""
        inert={lessonStage === "open"}
      >
        <MapControls
          onCollapseAll={() => {
            showBranches(OUTLINE_BRANCHES);
          }}
          onExpandAll={() => {
            showBranches(EXPANDED_BRANCHES);
          }}
          onReset={() => {
            showBranches(OUTLINE_BRANCHES);
            const element = mapRef.current;
            if (element !== null) {
              const rect = element.getBoundingClientRect();
              changeView(() => openingView(LAYOUT.bounds, rect));
            }
          }}
          onFit={() => {
            changeView(() => FIT_VIEW);
          }}
          onZoomIn={() => {
            changeView((current) => zoomAt(current, ZOOM_STEP, VIEW_CENTER));
          }}
          onZoomOut={() => {
            changeView((current) =>
              zoomAt(current, 1 / ZOOM_STEP, VIEW_CENTER)
            );
          }}
          onReplayTour={replayTour}
        />
        <p className="sr-only">{PAGE_COPY.keyboardHint}</p>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 top-9/20 bottom-0 flex flex-col justify-end p-3 md:inset-y-0 md:right-0 md:left-auto md:w-104 md:justify-start md:p-4"
        data-detail-panel={panel.state}
        data-motion={panel.motion}
        inert={panel.state === "closed"}
      >
        {shownNode !== undefined && lessonStage !== "open" && (
          <NodeDetail
            action={actionFor(shownNode)}
            focusesHeading={panel.focusesHeading}
            key={panel.pickCount}
            {...boxPlaceOf(
              BOX_BY_KEY.get(panel.boxKey)?.track ?? shownNode.track,
              shownNode,
              TRACKS,
              CATEGORIES
            )}
            node={shownNode}
            onClose={close}
            onShowPlace={showOtherPlace}
            otherPlaces={otherPlacesOf(
              panel.boxKey,
              LAYOUT.nodes,
              TITLE_BY_ID,
              EDGES
            )}
          />
        )}
      </div>

      {shownNode?.mode.kind === "dialog" && lessonStage === "open" && (
        <LessonView
          currentMotion={currentMotion}
          lines={shownNode.mode.lines}
          nextButtonRef={nextButtonRef}
          previousButtonRef={previousButtonRef}
          onComplete={() => {
            completeLesson(shownNode.id);
          }}
          onLeave={() => {
            leaveLesson();
          }}
          onPlaceChange={(place) => {
            readingPlaceStore.keep(shownNode.id, place);
          }}
          startPlace={readingPlaceStore.placeOf(shownNode.id)}
          textEffect={textEffectStore}
          title={shownNode.title}
        />
      )}

      {shownTour.kind === "open" && (
        <MapTour
          holeRef={tourHoleRef}
          index={shownTour.index}
          isLast={shownTour.index === TOUR_STEPS.length - 1}
          onNext={() => {
            showNextTourStep(shownTour.index);
          }}
          onSkip={finishTour}
          stepCount={TOUR_STEPS.length}
          text={shownTour.step.text}
          viewStore={viewStore}
        />
      )}
    </div>
  );
};
