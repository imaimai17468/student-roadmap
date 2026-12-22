import type { ReactNode, RefObject } from "react";
import {
  useCallback,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import { createBranchMotionStore } from "./branch-motion-store.ts";
import { branchMotionOf } from "./branch-motion.ts";
import type { BranchOpenCause, BranchOpening } from "./branch-opening.ts";
import { NO_OPENING, openingOf } from "./branch-opening.ts";
import { BranchPanelToggle } from "./branch-panel-toggle.tsx";
import { createBranchStore } from "./branch-store.ts";
import {
  branchToggleGrowthOn,
  shownBranchToggleOf,
} from "./branch-toggle-shape.ts";
import type { BranchView } from "./branches.ts";
import {
  COLLAPSED_BRANCHES,
  EXPANDED_BRANCHES,
  isBranchOpen,
  OPEN_BRANCHES,
  revealedBranches,
} from "./branches.ts";
import { breadcrumbOf } from "./breadcrumb.ts";
import { BROWSER_FRAMES, BROWSER_TIMER } from "./browser-scheduler.ts";
import type { Celebration, CelebrationUpdate } from "./celebration.ts";
import {
  CELEBRATION_TIMELINE,
  celebrationOf,
  DROPPED_UPDATE,
  heldUpdate,
  NO_CELEBRATION,
  playedUpdate,
} from "./celebration.ts";
import { boxPlaceOf } from "./detail-meta.ts";
import { glideFrame } from "./glide.ts";
import type { MarkedKind, NodeMode, Point, RoadmapNode } from "./graph.ts";
import { layoutGraph } from "./graph.ts";
import type { LessonAccess, LessonEnding } from "./lesson-access.ts";
import {
  lessonAccessOf,
  lessonAccessOnReturn,
  lessonOpeningOf,
} from "./lesson-access.ts";
import { loadLessonDiagrams } from "./lesson-diagram-trees.ts";
import { LessonStart } from "./lesson-start.tsx";
import { LessonView } from "./lesson-view.tsx";
import type { LessonStage, LineStep } from "./lesson.ts";
import { lessonMotionFor } from "./lesson.ts";
import { blockerPhrases } from "./lock-hint-phrases.ts";
import { lockedIds, lockOf } from "./lock.ts";
import { MapBreadcrumb } from "./map-breadcrumb.tsx";
import { MapControls } from "./map-controls.tsx";
import { MapTour } from "./map-tour.tsx";
import { MERGED_ITEMS } from "./merged-items.content.ts";
import type { InputKind, Motion } from "./motion.ts";
import { motionFor } from "./motion.ts";
import { NodeDetail } from "./node-detail.tsx";
import { NodeSearchDialog } from "./node-search-dialog.tsx";
import { boxNotesOf, otherPlacesOf } from "./other-places.ts";
import type { LessonOpener, Panel, Pick, TrailStop } from "./panel.ts";
import {
  closedPanel,
  INITIAL_PANEL,
  lessonAskedPanel,
  lessonOpenedPanel,
  pickedPanel,
  placeShownPanel,
  selectedIdOf,
  selectedKeyOf,
} from "./panel.ts";
import type { ProgressStorage } from "./progress-store.ts";
import { createProgressStore } from "./progress-store.ts";
import type { Progress, Status } from "./progress.ts";
import { EMPTY_PROGRESS, statusOf } from "./progress.ts";
import { createReadLaterStore } from "./read-later-store.ts";
import { ReadLaterToggle } from "./read-later-toggle.tsx";
import type { ReadLater } from "./read-later.ts";
import { EMPTY_READ_LATER, toggledReadLater } from "./read-later.ts";
import { createReadingPlaceStore } from "./reading-place-store.ts";
import type { RelatedItem } from "./related-items.ts";
import { relatedItemsOf } from "./related-items.ts";
import { RELATED_LINKS } from "./related-links.content.ts";
import { RelatedList } from "./related-list.tsx";
import { RoadmapMap } from "./roadmap-map.tsx";
import { PAGE_COPY } from "./roadmap-ui.content.ts";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";
import {
  boxKeysOf,
  grainsToReveal,
  keptPathOf,
  labelPixelsOn,
  pressedBranches,
  reachOf,
  revealingView,
} from "./semantic-zoom.ts";
import type { NearerGrain } from "./semantic-zoom.ts";
import type { Surface } from "./shortcuts.ts";
import { shortcutFor } from "./shortcuts.ts";
import type { MapReach, ShownMap } from "./shown-map.ts";
import { shownMapOf, WHOLE_REACH } from "./shown-map.ts";
import { SIDE_TRIP_IDS } from "./side-trip.content.ts";
import { drawSideTrip, sideTripStoriesOf } from "./side-trip.ts";
import { StartGuideDialog } from "./start-guide-dialog.tsx";
import { StartGuideHint } from "./start-guide-hint.tsx";
import type { StartGuide } from "./start-guide.ts";
import {
  CLOSED_GUIDE,
  guideHolding,
  returnedGuide,
  shownGuideOf,
} from "./start-guide.ts";
import { StatusPicker } from "./status-picker.tsx";
import { createTextEffectStore } from "./text-effect-store.ts";
import { createTourSeenStore } from "./tour-seen-store.ts";
import { TourSpotlight } from "./tour-spotlight.tsx";
import { TOUR_STEPS } from "./tour.content.ts";
import type { DialogStage, Tour, TourLighting } from "./tour.ts";
import {
  CLOSED_TOUR,
  dialogStageOf,
  nextTourChange,
  shownTourOf,
  startedTour,
  surfaceOf,
  tourBoxOf,
  tourFrame,
  tourLitOf,
  tourTargetsOf,
  toggleShownOf,
} from "./tour.ts";
import { TrailReturn } from "./trail-return.tsx";
import { followedPanel, returnedPanel, stopIdOf } from "./trail.ts";
import { createViewStore } from "./view-store.ts";
import type { Rect, Size, View, ViewUpdate } from "./viewport.ts";
import {
  applyKeyCommand,
  clientToViewBox,
  detailAnchor,
  FIT_VIEW,
  focusView,
  frameView,
  graphToClient,
  measuredScreenOf,
  zoomAt,
} from "./viewport.ts";
import { createZoomGrainStore } from "./zoom-grain-store.ts";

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

const readLaterStore = createReadLaterStore(browserStorage, {
  lessonIds: new Set(
    NODES.filter((node) => node.mode.kind === "dialog").map((node) => node.id)
  ),
  mergedInto: MERGED_ITEMS,
});

const serverReadLater = () => EMPTY_READ_LATER;

/** Saves the lesson `id` to read later or takes it off, with `listed` the list on screen that shows it, empty where none does. */
const toggleReadLater = (id: string, listed: ReadLater) => {
  readLaterStore.save(
    toggledReadLater(readLaterStore.getSnapshot(), id, listed)
  );
};

const tourSeenStore = createTourSeenStore(browserStorage);

const readingPlaceStore = createReadingPlaceStore(browserStorage);

const textEffectStore = createTextEffectStore(browserStorage);

const viewStore = createViewStore(FIT_VIEW);

const branchStore = createBranchStore(browserStorage);

// The page opens zoomed in far enough to read a label on every screen, and
// the server draws every branch open, as a first visit shows it, which no
// grain limits.
const grainStore = createZoomGrainStore("detail");

// The motions of branches the reader opens and closes with a toggle, which
// any other change to what the map draws stops.
const branchMotionStore = createBranchMotionStore(
  BROWSER_FRAMES,
  BROWSER_TIMER
);

/** Moves the map's grain on to the zoom `view` shows on `screen`. */
const followZoom = (view: View, screen: Size) => {
  grainStore.follow(labelPixelsOn(view, LAYOUT.bounds, screen));
};

/** Keeps drawn the box an element on the map that took keyboard focus belongs to. */
const holdFocusedBox = (dataset: DOMStringMap) => {
  grainStore.hold(boxKeysOf(dataset));
};

// The server cannot read which branches this device opened, so its page
// shows the map a first visit shows, and the browser shows the saved branches
// after hydration.
const serverBranches = () => OPEN_BRANCHES;

const BREADCRUMB_PLACES = {
  boxes: BOX_BY_KEY,
  categories: CATEGORIES,
  tracks: TRACKS,
};

const RELATED_SOURCES = {
  boxesById: BOX_KEYS_BY_ID,
  places: BREADCRUMB_PLACES,
};

/** The items offered to a reader of the item `id`. */
const relatedOf = (id: string) =>
  relatedItemsOf(id, RELATED_LINKS, RELATED_SOURCES);

const SIDE_TRIP_STORIES = sideTripStoriesOf(
  SIDE_TRIP_IDS,
  BOX_KEYS_BY_ID,
  BREADCRUMB_PLACES
);

/** The names of the items that hold the item `id` back at `progress`. */
const blockersOf = (id: string, progress: Progress): readonly string[] =>
  blockerPhrases(lockOf(id, EDGES, progress), NODE_BY_ID, TRACK_LABELS, EDGES);

/** The part of the map drawn under `branches`, as deep as `reach` opens it. */
const shownMapFor = (branches: BranchView, reach: MapReach) =>
  shownMapOf(LAYOUT, {
    isOpen: (box) => isBranchOpen(branches, box),
    reach,
  });

/**
 * Whether the map draws the box keyed `key` under `branches` at the nearest
 * zoom. The zoom never hides the open item's box, so it does not decide this.
 */
const drawsBox = (branches: BranchView, key: string): boolean =>
  shownMapFor(branches, WHOLE_REACH).nodes.some((box) => box.key === key);

/**
 * Moves the view of the map framed by `element` as `plan` decides from the
 * map's box on screen, round the client point `plan` names. A map not on the
 * page yet is left alone.
 */
const moveOnMap = (
  element: HTMLElement | null,
  moveView: (update: ViewUpdate, anchor: Point) => void,
  plan: (rect: Rect) => { readonly anchor: Point; readonly update: ViewUpdate }
) => {
  if (element === null) {
    return;
  }
  const rect = element.getBoundingClientRect();
  const { anchor, update } = plan(rect);
  moveView(update, clientToViewBox(anchor, LAYOUT.bounds, rect));
};

/** Moves keyboard focus to the box keyed `key` where the map draws it. */
const focusBox = (key: string) => {
  const element = document.querySelector(`[data-box-key="${CSS.escape(key)}"]`);
  if (element instanceof SVGElement) {
    element.focus();
  }
};

/**
 * What marks the control for an item, by what offers it: the button of the
 * guide's card that reads the item, or the item in a list of related ones.
 */
const ITEM_CONTROLS = {
  related: "data-related-id",
  startCard: "data-start-action",
} as const;

/** Moves keyboard focus to the control `offer` marks for the item `id`, where the page shows it. */
const focusItem = (offer: keyof typeof ITEM_CONTROLS, id: string) => {
  document
    .querySelector<HTMLElement>(`[${ITEM_CONTROLS[offer]}="${CSS.escape(id)}"]`)
    ?.focus();
};

/** The keys of every box of the items the tour lights up. */
const tourBoxKeysOf = (targets: readonly string[]): readonly string[] =>
  targets.flatMap((id) =>
    (BOX_KEYS_BY_ID.get(id) ?? []).map((placed) => placed.key)
  );

/**
 * `branches` with every box the tour lights up shown, so a step whose item
 * sits inside a closed branch still shows it, without changing what is saved.
 */
const branchesDuringTour = (
  branches: BranchView,
  targets: readonly string[]
): BranchView => revealedBranches(branches, tourBoxKeysOf(targets), BOX_BY_KEY);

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
 * Runs `update`, which moves between a lesson and what it was opened from, inside a view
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
 * `restingView` is the view on screen, or the one a glide still playing ends at.
 * The view is kept in `viewStore` rather than in this page's state, so a
 * moving view draws the map again without drawing the page around it.
 */
const useGlidingView = () => {
  const glideFrameId = useRef<number | undefined>(undefined);
  const glideEnd = useRef<View | undefined>(undefined);

  const stopGlide = useCallback(() => {
    if (glideFrameId.current !== undefined) {
      cancelAnimationFrame(glideFrameId.current);
      glideFrameId.current = undefined;
    }
    glideEnd.current = undefined;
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
    glideEnd.current = to;
    glideFrameId.current = requestAnimationFrame((startedAt) => {
      const glide = { anchor, from, startedAt, to };
      const step = (now: number) => {
        const frame = glideFrame(glide, now);
        viewStore.show(frame.view);
        glideFrameId.current = undefined;
        if (frame.kind === "moving") {
          glideFrameId.current = requestAnimationFrame(step);
        } else {
          glideEnd.current = undefined;
        }
      };
      step(startedAt);
    });
  };

  const restingView = (): View => glideEnd.current ?? viewStore.getSnapshot();

  return { changeView, glideTo, restingView };
};

/**
 * The map tour, which opens by itself on a device that has not seen it and
 * again from the replay button. Whenever a step is shown it moves the view
 * through `moveView` so the step's items sit above the explanation, and
 * `beforeReplay` clears the map before it opens again. `onFirstSeen` runs when
 * the tour that opened by itself is over.
 */
const useMapTour = (
  mapRef: RefObject<HTMLDivElement | null>,
  moveView: (update: ViewUpdate, anchor: Point) => void,
  beforeReplay: () => void,
  onFirstSeen: () => void
) => {
  const [tour, setTour] = useState<Tour>(CLOSED_TOUR);
  const hasSeen = useSyncExternalStore(
    tourSeenStore.subscribe,
    tourSeenStore.getSnapshot,
    serverTourSeen
  );
  const shown = shownTourOf(tour, hasSeen, TOUR_STEPS);
  const targets = tourTargetsOf(shown);

  const lit = tourLitOf(shown);

  const onStepShown = useEffectEvent((step: TourLighting) => {
    moveOnMap(mapRef.current, moveView, (rect) => {
      const { anchor, room } = tourFrame(rect);
      const frameAround = (current: View, toggleGrowth: number) =>
        frameView(
          current,
          tourBoxOf(LAYOUT.nodes, step, toggleGrowth),
          anchor,
          room,
          LAYOUT.bounds,
          rect
        );
      // The zoom the frame reaches decides how large the toggle is drawn, so
      // the frame at the toggle's own size tells how large it will be.
      const screen = measuredScreenOf({
        height: rect.height,
        width: rect.width,
      });
      return {
        anchor,
        update: (current) =>
          frameAround(
            current,
            branchToggleGrowthOn(screen, frameAround(current, 1), LAYOUT.bounds)
          ),
      };
    });
  });

  // Frames the step when it is shown and again when the window resizes, which
  // moves the map's box on screen.
  useEffect(() => {
    const frame = () => {
      if (targets.length > 0) {
        onStepShown({ lit, targets });
      }
    };
    frame();
    window.addEventListener("resize", frame);
    return () => {
      window.removeEventListener("resize", frame);
    };
  }, [lit, targets]);

  const finish = () => {
    if (!hasSeen) {
      onFirstSeen();
    }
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

/** What takes a key pressed on `target`: the open menu holding it, else `surface`. */
const surfaceAt = (target: EventTarget | null, surface: Surface): Surface => {
  if (target instanceof Element && target.closest('[role="menu"]') !== null) {
    return "menu";
  }
  return surface;
};

/**
 * Acts on the keys pressed anywhere on the page as `shortcutFor` reads them on
 * `surface`, or on the open menu they are pressed in, and tells `onInput` whether a key or a pointer was used last.
 */
const usePageKeys = (
  onInput: (input: InputKind) => void,
  surface: Surface,
  actions: {
    readonly changeView: (update: ViewUpdate) => void;
    readonly close: () => void;
    readonly fit: () => void;
    readonly leaveLesson: () => void;
    readonly search: () => void;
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
      isTypingTarget(event.target) || event.defaultPrevented,
      event.ctrlKey || event.metaKey || event.altKey,
      surfaceAt(event.target, surface)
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
    } else if (shortcut.kind === "fit") {
      actions.fit();
    } else if (shortcut.kind === "search") {
      actions.search();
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
  const { changeView, glideTo, restingView } = useGlidingView();
  const {
    celebration,
    drop: dropCelebration,
    hold: holdCelebration,
    play: playCelebration,
  } = useCelebration();
  const [panel, setPanel] = useState<Panel>(INITIAL_PANEL);
  const { blockers: openedBlockers, lessonStage } = panel;
  const shownPanel = useRef<Panel>(panel);
  useLayoutEffect(() => {
    shownPanel.current = panel;
  }, [panel]);
  const selectedId = selectedIdOf(panel);
  const [searchStage, setSearchStage] = useState<DialogStage>("closed");
  const [startGuide, setStartGuide] = useState<StartGuide>(CLOSED_GUIDE);
  const [startHint, setStartHint] = useState<"hidden" | "shown">("hidden");
  const startGuideButtonRef = useRef<HTMLButtonElement | null>(null);
  // The animation of a lesson completed from the guide, which plays once the
  // guide no longer covers the map.
  const coveredCelebration = useRef<Celebration>(NO_CELEBRATION);
  // The lessons side trips have shown while this page is open.
  const sideTripsShown = useRef<readonly string[]>([]);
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
  const readLater = useSyncExternalStore(
    readLaterStore.subscribe,
    readLaterStore.getSnapshot,
    serverReadLater
  );

  const branches = useSyncExternalStore(
    branchStore.subscribe,
    branchStore.getSnapshot,
    serverBranches
  );
  // The branches the last change opened and why, which the map draws on the
  // boxes whose branches opened.
  const [branchOpening, setBranchOpening] = useState<BranchOpening>(NO_OPENING);
  const { grain, heldKeys } = useSyncExternalStore(
    grainStore.subscribe,
    grainStore.getSnapshot,
    grainStore.getSnapshot
  );

  const shownNode = NODE_BY_ID.get(panel.nodeId);
  const lessonNode = NODE_BY_ID.get(panel.lessonId);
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
    const towardsBox = (current: View) =>
      focusView(current, target, anchor, LAYOUT.bounds, rect);
    moveView(towardsBox, clientToViewBox(anchor, LAYOUT.bounds, rect), motion);
  };

  const pickOf = (
    boxKey: string,
    nodeId: string,
    focusesHeading: boolean
  ): Pick => ({
    blockers: blockersOf(nodeId, progress),
    boxKey,
    focusesHeading,
    motion: currentMotion(),
    nodeId,
  });

  const pickBox = (key: string, focusesHeading: boolean) => {
    const box = BOX_BY_KEY.get(key);
    if (box === undefined) {
      return;
    }
    const pick = pickOf(key, box.node.id, focusesHeading);
    setStartHint("hidden");
    setPanel((current) => pickedPanel(current, pick));
    bringIntoView(key, pick.motion);
  };

  const select = (key: string) => {
    pickBox(key, lastInput.current === "keyboard");
  };

  const close = () => {
    const motion = currentMotion();
    setStartHint("hidden");
    setPanel((current) => closedPanel(current, motion));
  };

  // Saves `next` as the reader's branches, and closes the detail panel where
  // `next` hides the box it was opened from, so the panel never describes a
  // box the map does not draw. The opening the last change recorded is
  // dropped, and `recordOpening` records one for a change that has a cause.
  const showBranches = (next: BranchView) => {
    setBranchOpening(NO_OPENING);
    branchMotionStore.stop();
    if (next !== branchStore.getSnapshot()) {
      branchStore.save(next);
    }
    const motion = currentMotion();
    setPanel((current) => {
      if (current.state === "open" && !drawsBox(next, current.boxKey)) {
        return closedPanel(current, motion);
      }
      return current;
    });
  };

  // Fits the whole map and puts the detail panel away so it covers none of it.
  const fit = () => {
    close();
    changeView(() => FIT_VIEW);
  };

  // Fits the whole map from the breadcrumb, which goes with the open box, so
  // keyboard focus moves to that box, which the zoom keeps drawn.
  const showWhole = () => {
    const key = selectedKeyOf(panel);
    grainStore.hold([key]);
    flushSync(fit);
    focusBox(key);
  };

  // Opens every branch above the box keyed `key`, so the map draws it.
  const showBranchesAbove = (key: string) => {
    showBranches(
      revealedBranches(branchStore.getSnapshot(), [key], BOX_BY_KEY)
    );
  };

  // Moves the view to the open item's box under another parent, showing the
  // branches above the box first.
  const showOtherPlace = (key: string) => {
    setPanel((current) =>
      placeShownPanel(current, key, lastInput.current === "keyboard")
    );
    showBranchesAbove(key);
    bringIntoView(key, currentMotion());
  };

  const openSearch = () => {
    setStartHint("hidden");
    setSearchStage("open");
  };

  const closeSearch = () => {
    setSearchStage("closed");
  };

  // Opens the box picked in the search, showing the branches above it. The
  // search goes with the field that had focus, so focus moves to the item's
  // heading however the result was picked.
  const showFound = (key: string) => {
    closeSearch();
    pickBox(key, true);
    showBranchesAbove(key);
  };

  const setLessonStage = (stage: LessonStage) => {
    setPanel((current) => ({ ...current, lessonStage: stage }));
  };

  const openStartGuide = () => {
    setStartHint("hidden");
    setStartGuide({ kind: "choosing", motion: currentMotion() });
  };

  const showSideTrip = () => {
    const { id, shown } = drawSideTrip(
      SIDE_TRIP_STORIES,
      sideTripsShown.current,
      Math.random()
    );
    sideTripsShown.current = shown;
    setStartGuide({ id, kind: "side-trip", motion: currentMotion() });
  };

  // Plays what a lesson completed from the guide left waiting on the map.
  const playCovered = () => {
    const waiting = coveredCelebration.current;
    coveredCelebration.current = NO_CELEBRATION;
    afterDrawnFrame(() => {
      playCelebration(waiting);
    });
  };

  // Puts the guide away with a lesson still only asked for, and plays what a
  // lesson completed from it left waiting on the map.
  const putStartGuideAway = () => {
    setStartGuide(CLOSED_GUIDE);
    setLessonStage("closed");
    playCovered();
  };

  const closeStartGuide = () => {
    flushSync(putStartGuideAway);
    startGuideButtonRef.current?.focus();
  };

  const showStartOnMap = (key: string) => {
    putStartGuideAway();
    showFound(key);
  };

  // Commits `stage` at once, so the page shows it before anything that
  // follows reads the page.
  const showLessonStage = (stage: LessonStage) => {
    flushSync(() => {
      setLessonStage(stage);
    });
  };

  // Every way of opening a lesson comes through here, naming what it is
  // opened from, which leaving it goes back to, so a locked item's
  // lesson opens as a preview, which saves no status, whichever way it is.
  const startLesson = (id: string, opener: LessonOpener) => {
    const opening = lessonOpeningOf(
      lockOf(id, EDGES, progress),
      statusOf(progress, id)
    );
    const mode = NODE_BY_ID.get(id)?.mode;
    if (mode?.kind === "dialog") {
      void loadLessonDiagrams(mode.lines);
    }
    dropCelebration();
    coveredCelebration.current = NO_CELEBRATION;
    setPanel((current) =>
      lessonAskedPanel(current, { access: opening.access, id, opener })
    );
    if (opening.access === "recorded") {
      progressStore.setStatus(id, opening.status);
    }
    moveLesson(lastInput.current, () => {
      flushSync(() => {
        setPanel(lessonOpenedPanel);
      });
      nextButtonRef.current?.focus();
    });
  };

  // Moves focus back to the control each opener's lesson was opened with.
  const focusOpener = {
    detail: () => {
      startButtonRef.current?.focus();
    },
    "start-guide": () => {
      focusItem("startCard", panel.lessonId);
    },
  } satisfies Record<LessonOpener, () => void>;

  const leaveLesson = (afterMove?: () => void) => {
    setStartGuide(returnedGuide);
    moveLesson(
      lastInput.current,
      () => {
        showLessonStage("closed");
        focusOpener[panel.lessonOpener]();
      },
      afterMove
    );
  };

  // Shows the panel `move` makes of the one on screen, over `guide`, with the
  // branches above its open box open, and then runs `afterMove`. Nothing
  // happens where `move` leaves the panel as it is, as it does once the reader
  // has closed it while the page waited to move.
  const movePanel = (
    move: (current: Panel) => Panel,
    guide: StartGuide,
    afterMove: () => void
  ) => {
    const moved = move(shownPanel.current);
    if (moved === shownPanel.current) {
      return;
    }
    flushSync(() => {
      setPanel(moved);
      setStartGuide(guide);
      showBranchesAbove(selectedKeyOf(moved));
    });
    afterMove();
  };

  // Opens the details of `item`, followed from what the page shows now as
  // `reading` says. Only its details open, never its lesson, because opening
  // a lesson marks it as in progress. The item pressed goes with the page it
  // was on, so focus moves to the heading however it was pressed.
  const showRelated = (item: RelatedItem, reading: TrailStop["reading"]) => {
    const stop: TrailStop = { panel, reading, view: restingView() };
    const pick = pickOf(item.key, item.id, true);
    const follow = (motion: Motion) => {
      movePanel(
        (current) => followedPanel(current, stop, pick),
        CLOSED_GUIDE,
        () => {
          bringIntoView(item.key, motion);
          playCovered();
        }
      );
    };
    if (reading.kind === "details") {
      follow(pick.motion);
      return;
    }
    moveLesson(lastInput.current, () => {
      follow("instant");
    });
  };

  // Goes back to `stop` as the reader left it, with focus on the related item
  // they followed from there. A lesson opens again on the line it was left on
  // and changes no status.
  const returnTo = (stop: TrailStop) => {
    const { reading, view } = stop;
    const followedId = panel.nodeId;
    const { lessonAccess, lessonId, nodeId } = stop.panel;
    const back = (current: Panel) =>
      returnedPanel(current, stop, {
        access: lessonAccessOnReturn(
          lockOf(lessonId, EDGES, progress),
          lessonAccess
        ),
        blockers: blockersOf(nodeId, progress),
        motion: currentMotion(),
      });
    if (reading.kind === "details") {
      movePanel(back, CLOSED_GUIDE, () => {
        moveOnMap(mapRef.current, moveView, (rect) => ({
          anchor: detailAnchor(rect),
          update: () => view,
        }));
        focusItem("related", followedId);
      });
      return;
    }
    readingPlaceStore.keep(lessonId, reading.place);
    dropCelebration();
    moveLesson(lastInput.current, () => {
      movePanel(back, reading.guide, () => {
        changeView(() => view);
        focusItem("related", followedId);
      });
    });
  };

  const {
    finish: finishTour,
    next: showNextTourStep,
    replay: replayTour,
    shown: shownTour,
  } = useMapTour(mapRef, moveView, close, () => {
    setStartHint("shown");
  });

  const tourTargets = tourTargetsOf(shownTour);
  const shownBranches = useMemo(
    () => branchesDuringTour(branches, tourTargets),
    [branches, tourTargets]
  );
  // The boxes a change of zoom keeps drawn, and the boxes above them: the
  // open item's, the boxes that had keyboard focus when the grain changed,
  // and the tour's. Joined into one string, so the drawing is worked out
  // again only when the boxes kept change.
  const keptPath = keptPathOf(
    grain,
    shownBranches.base,
    [...heldKeys, selectedKeyOf(panel), ...tourBoxKeysOf(tourTargets)],
    BOX_BY_KEY
  ).join("\n");
  const shownReach = useMemo(() => {
    const kept = new Set(keptPath.split("\n"));
    return reachOf(grain, shownBranches.base, (box) => kept.has(box.key));
  }, [grain, keptPath, shownBranches.base]);
  const shownMap = useMemo(
    () => shownMapFor(shownBranches, shownReach),
    [shownBranches, shownReach]
  );

  // Keeps, as opened by `cause`, the branches the map draws open once it
  // shows `next` that `before` marked otherwise, and returns what it draws
  // then.
  const recordOpening = (
    cause: BranchOpenCause,
    before: ShownMap,
    next: BranchView
  ): ShownMap => {
    const after = shownMapFor(
      branchesDuringTour(next, tourTargets),
      shownReach
    );
    setBranchOpening(openingOf(cause, before.branches, after.branches));
    return after;
  };

  // Saves the status at once and returns the animation that shows it, which
  // the caller plays when the page is ready for it.
  const changeStatus = (id: string, status: Status): Celebration => {
    const shown = celebrationOf(
      { id, progress, status },
      { edges: LAYOUT.edges, links: EDGES }
    );
    progressStore.setStatus(id, status);
    return shown;
  };

  // From the detail panel, plays the animation a drawn frame after the lesson
  // has closed, so it starts afresh even where a lesson left from the keyboard
  // closed at once. From the guide, leaves it to play once the guide closes.
  const completeLesson = (id: string) => {
    readingPlaceStore.forget(id);
    const shown = changeStatus(id, "done");
    holdCelebration(id, shown);
    const leaveCompleted = {
      detail: () => {
        leaveLesson(() => {
          afterDrawnFrame(() => {
            playCelebration(shown);
          });
        });
      },
      "start-guide": () => {
        coveredCelebration.current = shown;
        leaveLesson();
      },
    } satisfies Record<LessonOpener, () => void>;
    leaveCompleted[panel.lessonOpener]();
  };

  // A preview read to its end opens from its first line the next time, as a
  // completed lesson does.
  const closePreview = (id: string) => {
    readingPlaceStore.forget(id);
    leaveLesson();
  };

  const endingFor = (id: string): LessonEnding => {
    const endings = {
      preview: {
        access: "preview",
        onClose: () => {
          closePreview(id);
        },
      },
      recorded: {
        access: "recorded",
        onComplete: () => {
          completeLesson(id);
        },
      },
    } satisfies Record<LessonAccess, LessonEnding>;
    return endings[panel.lessonAccess];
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
          access={lessonAccessOf(lockOf(node.id, EDGES, progress))}
          blockers={blockersOf(node.id, progress)}
          onStart={() => {
            startLesson(node.id, "detail");
          }}
          readLaterControl={
            <ReadLaterToggle
              isSaved={readLater.includes(node.id)}
              look="labelled"
              onToggle={() => {
                toggleReadLater(node.id, EMPTY_READ_LATER);
              }}
            />
          }
          startButtonRef={startButtonRef}
          status={status}
        />
      ),
      progress: markWith("progress"),
      reflection: markWith("reflection"),
    } satisfies Record<NodeMode["kind"], ReactNode>;
    return actions[node.mode.kind];
  };

  // Zooms in round `box`, which stays where it is on screen, until the map
  // draws at `nearer`.
  const revealBranch = (box: Point, nearer: NearerGrain) => {
    moveOnMap(mapRef.current, moveView, (rect) => ({
      anchor: graphToClient(viewStore.getSnapshot(), box, LAYOUT.bounds, rect),
      update: (current) =>
        revealingView(current, nearer, box, LAYOUT.bounds, rect),
    }));
  };

  // Opens or closes the branch below the box keyed `key`, and zooms in round
  // the box where the zoom would still hide the branch, so a press always
  // shows or hides it.
  const toggleBranch = (key: string) => {
    const box = BOX_BY_KEY.get(key);
    const mark = shownMap.branches.get(key);
    if (box === undefined || mark === undefined) {
      return;
    }
    const next = pressedBranches(branchStore.getSnapshot(), box, mark);
    showBranches(next);
    const nextShown = recordOpening("manual", shownMap, next);
    branchMotionStore.hold(
      branchMotionOf(LAYOUT, shownMap, nextShown, currentMotion())
    );
    branchMotionStore.play();
    const [revealed] = grainsToReveal(nextShown.branches, key);
    if (revealed !== undefined) {
      revealBranch(box, revealed);
    }
  };

  const related = relatedOf(panel.nodeId);
  const lastStop = panel.trail.at(-1);

  const breadcrumb = breadcrumbOf(selectedKeyOf(panel), BREADCRUMB_PLACES);

  const toggleShown = toggleShownOf(shownTour, LAYOUT.nodes, {
    key: selectedKeyOf(panel),
    motion: panel.motion,
  });
  const branchToggle = shownBranchToggleOf(
    toggleShown.key,
    shownMap.branches,
    BOX_BY_KEY
  );
  // The detail panel describes the open item, so its toggle stays on that
  // item's box while the tour shows another box's toggle on the map.
  const panelToggle = shownBranchToggleOf(
    selectedKeyOf(panel),
    shownMap.branches,
    BOX_BY_KEY
  );

  const recordInput = (input: InputKind) => {
    lastInput.current = input;
  };
  // The step keys press the lesson's own buttons, so a key and a click take
  // the same path through the lesson's lines. A step key stops at the end of
  // a preview, where the button closes it.
  const lessonStepButtons = {
    next: nextButtonRef,
    previous: previousButtonRef,
  } satisfies Record<LineStep, RefObject<HTMLButtonElement | null>>;
  const shownGuide = shownGuideOf(startGuide, lessonStage);
  const dialogStage = dialogStageOf([shownGuide.kind, searchStage]);
  usePageKeys(recordInput, surfaceOf(shownTour, lessonStage, dialogStage), {
    changeView,
    close,
    fit,
    leaveLesson,
    search: openSearch,
    stepLesson: (step) => {
      const button = lessonStepButtons[step].current;
      if (button?.dataset.lessonNext !== "close") {
        button?.click();
      }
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
          branchMotions={branchMotionStore}
          branchOpening={branchOpening}
          branchToggle={branchToggle}
          branchToggleMotion={toggleShown.motion}
          celebration={celebration}
          layout={LAYOUT}
          locked={locked}
          onSelect={select}
          onToggleBranch={toggleBranch}
          onViewChange={changeView}
          onFocusBox={holdFocusedBox}
          onViewSettle={followZoom}
          renderOverlay={(toggleGrowth) =>
            shownTour.kind === "open" && (
              <TourSpotlight
                box={tourBoxOf(LAYOUT.nodes, shownTour.step, toggleGrowth)}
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

      {breadcrumb.kind === "shown" && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 flex p-3 sm:p-4 md:right-104"
          inert={lessonStage === "open"}
        >
          <MapBreadcrumb
            above={breadcrumb.above}
            current={breadcrumb.current}
            onShowBox={select}
            onShowWhole={showWhole}
          />
        </div>
      )}

      <div
        className="pointer-events-none absolute bottom-0 left-0 flex flex-col items-start gap-2 p-3 sm:p-4"
        data-map-controls=""
        inert={lessonStage === "open"}
      >
        <StartGuideHint isShown={startHint === "shown"} />
        <MapControls
          onCollapseAll={() => {
            showBranches(COLLAPSED_BRANCHES);
          }}
          onExpandAll={() => {
            showBranches(EXPANDED_BRANCHES);
            recordOpening("expanded", shownMap, EXPANDED_BRANCHES);
          }}
          onFit={fit}
          onZoomIn={() => {
            changeView((current) => zoomAt(current, ZOOM_STEP, VIEW_CENTER));
          }}
          onZoomOut={() => {
            changeView((current) =>
              zoomAt(current, 1 / ZOOM_STEP, VIEW_CENTER)
            );
          }}
          onReplayTour={replayTour}
          onSearch={openSearch}
          onStartGuide={openStartGuide}
          startGuideButtonRef={startGuideButtonRef}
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
            branchControl={
              panelToggle.kind === "shown" && (
                <BranchPanelToggle
                  mark={panelToggle.mark}
                  onToggle={() => {
                    toggleBranch(panelToggle.box.key);
                  }}
                  title={shownNode.title}
                />
              )
            }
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
            related={
              related.length > 0 && (
                <RelatedList
                  items={related}
                  onShowItem={(item) => {
                    showRelated(item, { kind: "details" });
                  }}
                />
              )
            }
            returnControl={
              lastStop !== undefined && (
                <TrailReturn
                  onReturn={() => {
                    returnTo(lastStop);
                  }}
                  title={TITLE_BY_ID.get(stopIdOf(lastStop)) ?? ""}
                />
              )
            }
          />
        )}
      </div>

      {lessonNode?.mode.kind === "dialog" && lessonStage === "open" && (
        <LessonView
          arrival={panel.lessonArrival}
          currentMotion={currentMotion}
          ending={endingFor(lessonNode.id)}
          lines={lessonNode.mode.lines}
          nextButtonRef={nextButtonRef}
          previousButtonRef={previousButtonRef}
          onLeave={() => {
            leaveLesson();
          }}
          onPlaceChange={(place) => {
            readingPlaceStore.keep(lessonNode.id, place);
          }}
          onShowRelated={(item, reached) => {
            showRelated(item, {
              guide: startGuide,
              kind: "lesson",
              ...reached,
            });
          }}
          related={relatedOf(lessonNode.id)}
          startPlace={readingPlaceStore.placeOf(lessonNode.id)}
          textEffect={textEffectStore}
          title={lessonNode.title}
        />
      )}

      {shownGuide.kind !== "closed" && (
        <StartGuideDialog
          guide={shownGuide}
          lessonId={panel.lessonId}
          onClose={closeStartGuide}
          onRead={(id) => {
            startLesson(id, "start-guide");
          }}
          onShowOnMap={showStartOnMap}
          onShowView={(view) => {
            setStartGuide({ ...view, motion: currentMotion() });
          }}
          onSideTrip={showSideTrip}
          onToggleReadLater={(id, listed) => {
            setStartGuide((current) => guideHolding(current, listed));
            toggleReadLater(id, listed);
          }}
          readLater={readLater}
          sources={{
            boxesById: BOX_KEYS_BY_ID,
            links: EDGES,
            nodes: NODE_BY_ID,
            places: BREADCRUMB_PLACES,
            progress,
          }}
        />
      )}

      {searchStage === "open" && (
        <NodeSearchDialog
          boxesById={BOX_KEYS_BY_ID}
          locked={locked}
          nodes={NODES}
          onClose={closeSearch}
          onPick={showFound}
          onStartGuide={() => {
            closeSearch();
            openStartGuide();
          }}
          places={BREADCRUMB_PLACES}
          progress={progress}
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
