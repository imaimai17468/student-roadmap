import { useShared } from "@void/react";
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
import type { UserWithEmail } from "@/domain/user";
import { endSession } from "@/shared/infrastructure/auth/client";
import { signIn } from "@/shared/infrastructure/auth/sign-in/sign-in";
import { AccountControl } from "./account-control.tsx";
import { createAccountLink } from "./account-link.ts";
import {
  createAccountSync,
  createLastSeenStore,
  SAVES_PATH,
  savesRequest,
} from "./account-sync.ts";
import { AddressBar } from "./address-bar.tsx";
import { breadcrumbOf } from "./breadcrumb.ts";
import type { Celebration, CelebrationUpdate } from "./celebration.ts";
import {
  CELEBRATION_TIMELINE,
  celebrationOf,
  DROPPED_UPDATE,
  heldUpdate,
  NO_CELEBRATION,
  playedUpdate,
} from "./celebration.ts";
import { createChangeListeners } from "./change-listeners.ts";
import { DetailActions } from "./detail-actions.tsx";
import { boxPlaceOf } from "./detail-meta.ts";
import type { Glide } from "./glide.ts";
import { glideFrame, heldGlide } from "./glide.ts";
import type {
  Bounds,
  MarkedKind,
  NodeMode,
  Point,
  RoadmapNode,
} from "./graph.ts";
import { HintedIconButton } from "./hinted-icon-button.tsx";
import { LessonStart } from "./lesson-start.tsx";
import { LessonView } from "./lesson-view.tsx";
import type { LessonStage, LineStep } from "./lesson.ts";
import {
  lessonMotionFor,
  placeOnArrival,
  statusOnLessonStart,
} from "./lesson.ts";
import { litBoxOf } from "./lit-box.ts";
import { MapBreadcrumb } from "./map-breadcrumb.tsx";
import type { ControlHintSide } from "./map-controls.tsx";
import { MapControls } from "./map-controls.tsx";
import { MapHighlightBar } from "./map-highlight-bar.tsx";
import { MapHighlightVeil } from "./map-highlight-veil.tsx";
import type { MapHighlight } from "./map-highlight.ts";
import {
  highlightedIdsOf,
  highlightFrameOf,
  NO_HIGHLIGHT,
} from "./map-highlight.ts";
import { MAP_LAYOUT as LAYOUT } from "./map-layout.ts";
import { MapTour } from "./map-tour.tsx";
import {
  GLIDE_DURATION,
  OPENING_GLIDE_DURATION,
  SHORT_SCREEN,
} from "./map.tuning.ts";
import { MERGED_ITEMS } from "./merged-items.content.ts";
import type { InputKind, Motion } from "./motion.ts";
import { motionFor } from "./motion.ts";
import { NodeDetail } from "./node-detail.tsx";
import { NodeSearchDialog } from "./node-search-dialog.tsx";
import type { Opening } from "./opening.ts";
import { MAP_OPENING, openedPanel } from "./opening.ts";
import { boxNotesOf, otherPlacesOf } from "./other-places.ts";
import type { LessonOpener, Panel, Pick, TrailStop } from "./panel.ts";
import {
  closedPanel,
  lessonAskedPanel,
  lessonOpenedPanel,
  pickedPanel,
  placeShownPanel,
  selectedIdOf,
  selectedKeyOf,
} from "./panel.ts";
import type { ProgressStorage } from "./progress-store.ts";
import { createProgressStore } from "./progress-store.ts";
import type { Status } from "./progress.ts";
import { doneIdsOf, EMPTY_PROGRESS, statusOf } from "./progress.ts";
import { createReadLaterStore } from "./read-later-store.ts";
import { READ_LATER_COPY } from "./read-later.content.ts";
import type { ReadLater } from "./read-later.ts";
import {
  allToggledReadLater,
  EMPTY_READ_LATER,
  toggledReadLater,
} from "./read-later.ts";
import { createReadingPlaceStore } from "./reading-place-store.ts";
import type { RelatedItem } from "./related-items.ts";
import { relatedItemsOf } from "./related-items.ts";
import { RELATED_LINKS } from "./related-links.content.ts";
import { RelatedList } from "./related-list.tsx";
import { RoadmapMap } from "./roadmap-map.tsx";
import { PAGE_COPY } from "./roadmap-ui.content.ts";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";
import { SavedBookmark } from "./saved-bookmark.tsx";
import type { ShareImageHost } from "./share-image.ts";
import { itemPath, MAP_PATH, pageTitle } from "./share-path.ts";
import type { Surface } from "./shortcuts.ts";
import { shortcutFor } from "./shortcuts.ts";
import { SIDE_TRIP_IDS } from "./side-trip.content.ts";
import { drawSideTrip, sideTripStoriesOf } from "./side-trip.ts";
import { SlideShareDialog } from "./slide-share-dialog.tsx";
import type { SlideShare } from "./slide-share.ts";
import {
  endSlideShare,
  NO_SLIDE_SHARE,
  startSlideShare,
} from "./slide-share.ts";
import { StartGuideDialog } from "./start-guide-dialog.tsx";
import { StartGuideHint } from "./start-guide-hint.tsx";
import type { Goal, StartGuide, StartGuideView } from "./start-guide.ts";
import {
  CLOSED_GUIDE,
  guideHolding,
  itemIdsOf,
  returnedGuide,
  shownGuideOf,
} from "./start-guide.ts";
import { StatusPicker } from "./status-picker.tsx";
import {
  createTextEffectStore,
  UNREAD_TEXT_EFFECT,
} from "./text-effect-store.ts";
import { createTourSeenStore } from "./tour-seen-store.ts";
import { TourSpotlight } from "./tour-spotlight.tsx";
import { TOUR_STEPS } from "./tour.content.ts";
import type {
  DialogStage,
  Tour,
  TourSpot,
  TourStep,
  TourSteps,
} from "./tour.ts";
import {
  CLOSED_TOUR,
  dialogStageOf,
  nextTourChange,
  shownTourOf,
  startedTour,
  surfaceOf,
  tourFrame,
  tourSpotOf,
  tourTargetsOf,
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
  zoomAt,
} from "./viewport.ts";

const NODE_BY_ID = new Map(NODES.map((node) => [node.id, node]));
const BOX_BY_KEY = new Map(LAYOUT.nodes.map((placed) => [placed.key, placed]));
const BOX_KEYS_BY_ID = Map.groupBy(LAYOUT.nodes, (placed) => placed.node.id);
const TITLE_BY_ID = new Map(NODES.map((node) => [node.id, node.title]));
const BOX_NOTES = boxNotesOf(LAYOUT.nodes, TITLE_BY_ID, EDGES);
const VIEW_CENTER = {
  x: LAYOUT.bounds.x + LAYOUT.bounds.width / 2,
  y: LAYOUT.bounds.y + LAYOUT.bounds.height / 2,
};
const ZOOM_STEP = 1.4;
const DIM_REACH = 4 * Math.max(LAYOUT.bounds.width, LAYOUT.bounds.height);
const DIMMED_AREA = {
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

const ITEMS_ON_MAP = {
  kinds: new Map(NODES.map((node) => [node.id, node.mode.kind])),
  lessonIds: new Set(
    NODES.filter((node) => node.mode.kind === "dialog").map((node) => node.id)
  ),
  mergedInto: MERGED_ITEMS,
};

const progressStore = createProgressStore(browserStorage, ITEMS_ON_MAP);

const serverProgress = () => EMPTY_PROGRESS;

const readLaterStore = createReadLaterStore(browserStorage, ITEMS_ON_MAP);

const serverReadLater = () => EMPTY_READ_LATER;

/** Saves the lesson `id` to read later or takes it off, with `listed` the list on screen that shows it, empty where none does. */
const toggleReadLater = (id: string, listed: ReadLater) => {
  readLaterStore.save(
    toggledReadLater(readLaterStore.getSnapshot(), id, listed)
  );
};

/** Saves the lessons `ids` to read later, or takes them off where all of them are saved. */
const toggleAllReadLater = (ids: readonly string[]) => {
  readLaterStore.save(allToggledReadLater(readLaterStore.getSnapshot(), ids));
};

/** How long, in milliseconds, a request for the account's saves may take before it counts as failed, so that none keeps a reader from signing out. */
const SAVES_TIMEOUT = 10_000;

const accountSync = createAccountSync(
  {
    device: {
      read: () => ({
        progress: progressStore.getSnapshot(),
        readLater: readLaterStore.getSnapshot(),
      }),
      save: ({ progress, readLater }) => {
        const saved = [
          progressStore.replace(progress),
          readLaterStore.save(readLater),
        ];
        return saved.every(Boolean);
      },
    },
    now: () => Date.now(),
    request: (body) =>
      fetch(SAVES_PATH, {
        ...savesRequest(body),
        signal: AbortSignal.timeout(SAVES_TIMEOUT),
      }),
    seen: createLastSeenStore(browserStorage, ITEMS_ON_MAP),
  },
  ITEMS_ON_MAP
);

const { link: handleLink, unlink: handleUnlink } = createAccountLink({
  endSession,
  page: {
    path: () => window.location.pathname,
    reload: () => {
      window.location.reload();
    },
  },
  send: accountSync.push,
  signIn,
});

/**
 * Keeps this device's saves and those of `account` the same while the page is
 * open: takes the account's in when the page opens and whenever the reader
 * comes back to it, and sends each change as it is made. Nobody is signed in
 * where there is no `account`.
 */
const useAccountSync = (account: string | undefined) => {
  const onChange = useEffectEvent(() => {
    if (account !== undefined) {
      void accountSync.push(account);
    }
  });
  const onShown = useEffectEvent(() => {
    if (account !== undefined && document.visibilityState === "visible") {
      void accountSync.pull(account);
    }
  });

  useEffect(() => {
    const handleShown = () => {
      onShown();
    };
    handleShown();
    document.addEventListener("visibilitychange", handleShown);
    return () => {
      document.removeEventListener("visibilitychange", handleShown);
    };
  }, []);

  useEffect(
    () =>
      progressStore.subscribe(() => {
        onChange();
      }),
    []
  );

  useEffect(
    () =>
      readLaterStore.subscribe(() => {
        onChange();
      }),
    []
  );
};

const tourSeenStore = createTourSeenStore(browserStorage);

const readingPlaceStore = createReadingPlaceStore(browserStorage);

const textEffectStore = createTextEffectStore(browserStorage);

/** What the lesson takes the reader's text effect from, and whether the browser has taken the page over yet. */
const LESSON_SETTINGS = {
  browser: { key: "browser", textEffect: textEffectStore },
  server: { key: "server", textEffect: UNREAD_TEXT_EFFECT },
};

// The server and the browser differ in this alone, and it never changes after.
const subscribeToNothing = createChangeListeners().subscribe;

const browserLessonSettings = () => LESSON_SETTINGS.browser;

/** Whether the window is too short for the map's controls to stand in a column. */
const shortScreen = () => window.matchMedia(`(max-height: ${SHORT_SCREEN}px)`);

const watchScreenHeight = (listener: () => void) => {
  const query = shortScreen();
  query.addEventListener("change", listener);
  return () => {
    query.removeEventListener("change", listener);
  };
};

const controlHintSide = (): ControlHintSide => {
  if (shortScreen().matches) {
    return "top";
  }
  return "right";
};

const serverControlHintSide = (): ControlHintSide => "right";

const serverLessonSettings = () => LESSON_SETTINGS.server;

const shareImageHost: ShareImageHost = {
  addressOf: (file) => URL.createObjectURL(file),
  request: (path) => fetch(path),
  sample: () => new File([], "slide.png", { type: "image/png" }),
  sendsTo: () => navigator,
};

/** The key of the first of the item `id`'s boxes, which its address opens it at. */
const firstBoxKeyOf = (id: string): string =>
  BOX_KEYS_BY_ID.get(id)?.[0]?.key ?? "";

const viewStore = createViewStore(FIT_VIEW);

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

/**
 * Moves the view of the map framed by `element` so every box of the items
 * `ids` fits into the part of the screen `frameOn` picks.
 */
const showItemsOnMap = (
  element: HTMLElement | null,
  moveView: (update: ViewUpdate, anchor: Point) => void,
  ids: readonly string[],
  frameOn: (rect: Rect) => { readonly anchor: Point; readonly room: Size }
) => {
  moveOnMap(element, moveView, (rect) => {
    const { anchor, room } = frameOn(rect);
    const box = litBoxOf(LAYOUT.nodes, ids);
    return {
      anchor,
      update: (current) =>
        frameView(current, box, anchor, room, LAYOUT.bounds, rect),
    };
  });
};

/** Moves keyboard focus to the box keyed `key`. */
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

/** What the address bar and the tab show for the open item `id`, or for the map where it is empty. */
const addressOf = (id: string) => {
  const title = TITLE_BY_ID.get(id);
  if (title === undefined) {
    return { path: MAP_PATH, title: PAGE_COPY.title };
  }
  return { path: itemPath(id), title: pageTitle(title) };
};

/** The keys of every box of the items `ids`. */
const boxKeysOf = (ids: readonly string[]): readonly string[] =>
  ids.flatMap((id) =>
    (BOX_KEYS_BY_ID.get(id) ?? []).map((placed) => placed.key)
  );

/** The boxes keyed `keys`, leaving out a key the map does not hold. */
const boxesOf = (keys: readonly string[]): readonly Point[] =>
  LAYOUT.nodes.filter((placed) => keys.includes(placed.key));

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

/** Where the glide playing ends, how long the whole of it takes, and what follows once it arrives or gives way. */
interface PlayingGlide {
  readonly duration: number;
  readonly onEnd: (() => void) | undefined;
  readonly to: View;
}

/**
 * The map's view, which the reader's own input moves at once and picking an
 * item can move over several frames. `changeView` applies an input and stops a
 * glide still playing, so a drag or the wheel takes over from it. `glideTo`
 * moves from the view on screen now to the view `target` computes from it, and
 * takes as long as a glide it takes over from where that one was longer, so the
 * item a shared address opens is moved to at the opening's pace.
 * `openAt` brings the page to the view it opens with. The page arrives from
 * the server showing the whole map, so the view moves in from there, while a
 * map shown again after another page starts at that view. It runs `onOpened`
 * once the view is there or something else has moved it.
 * `restingView` is the view on screen, or the one a glide still playing ends at.
 * The view is kept in `viewStore` rather than in this page's state, so a
 * moving view draws the map again without drawing the page around it.
 */
const useGlidingView = () => {
  const glideFrameId = useRef<number | undefined>(undefined);
  const playing = useRef<PlayingGlide | undefined>(undefined);

  const cancelFrame = useCallback(() => {
    if (glideFrameId.current !== undefined) {
      cancelAnimationFrame(glideFrameId.current);
      glideFrameId.current = undefined;
    }
  }, []);

  useEffect(() => cancelFrame, [cancelFrame]);

  const endGlide = useCallback(() => {
    const ended = playing.current;
    playing.current = undefined;
    ended?.onEnd?.();
  }, []);

  const stopGlide = useCallback(() => {
    cancelFrame();
    endGlide();
  }, [cancelFrame, endGlide]);

  const changeView = useCallback(
    (update: ViewUpdate) => {
      stopGlide();
      viewStore.show(update(viewStore.getSnapshot()));
    },
    [stopGlide]
  );

  const glideTo = useCallback(
    (
      target: ViewUpdate,
      anchor: Point,
      asked: number = GLIDE_DURATION,
      onEnd?: () => void
    ) => {
      const duration = Math.max(asked, playing.current?.duration ?? 0);
      stopGlide();
      const from = viewStore.getSnapshot();
      const to = target(from);
      playing.current = { duration, onEnd, to };
      glideFrameId.current = requestAnimationFrame((startedAt) => {
        const step = (glide: Glide, drawnAt: number, now: number) => {
          const held = heldGlide(glide, drawnAt, now);
          const frame = glideFrame(held, now);
          viewStore.show(frame.view, to);
          glideFrameId.current = undefined;
          if (frame.kind === "moving") {
            glideFrameId.current = requestAnimationFrame((next) => {
              step(held, now, next);
            });
          } else {
            endGlide();
          }
        };
        step({ anchor, duration, from, startedAt, to }, startedAt, startedAt);
      });
    },
    [endGlide, stopGlide]
  );

  const openAt = useCallback(
    (opened: View, onOpened: () => void) => {
      const movesIn =
        opened !== FIT_VIEW && viewStore.getSnapshot() === FIT_VIEW;
      if (movesIn && !prefersReducedMotion()) {
        glideTo(() => opened, VIEW_CENTER, OPENING_GLIDE_DURATION, onOpened);
      } else {
        changeView(() => opened);
        onOpened();
      }
    },
    [changeView, glideTo]
  );

  const restingView = (): View =>
    playing.current?.to ?? viewStore.getSnapshot();

  return { changeView, glideTo, openAt, restingView };
};

/**
 * The map tour, which opens by itself on a device that has not seen it and
 * again from the replay button. Whenever a step is shown it moves the view
 * through `moveView` so the step's items sit above the explanation, and
 * `beforeReplay` clears the map before it opens again. `onFirstSkipped` runs when
 * the reader leaves the first tour this device has shown before its last step,
 * which asks how to start. The tour stays away until it is asked for where
 * `opening` brought the reader to something other than the map, and until
 * `onMapOpened` says the map has moved in, so its explanation does not move
 * about with the map. It also waits while `coverStage` says
 * something the reader opened in the meantime covers the map.
 */
const useMapTour = (
  opening: Opening,
  steps: TourSteps,
  coverStage: DialogStage,
  mapRef: RefObject<HTMLDivElement | null>,
  moveView: (update: ViewUpdate, anchor: Point) => void,
  beforeReplay: () => void,
  onFirstSkipped: () => void
) => {
  const [tour, setTour] = useState<Tour>(CLOSED_TOUR);
  const [isMapStill, setIsMapStill] = useState(false);
  const hasSeen = useSyncExternalStore(
    tourSeenStore.subscribe,
    tourSeenStore.getSnapshot,
    serverTourSeen
  );
  const shown = shownTourOf(
    tour,
    hasSeen || !isMapStill || coverStage === "open" || opening.kind !== "map",
    steps
  );
  const targets = tourTargetsOf(shown);

  const onStepShown = useEffectEvent((shownTargets: readonly string[]) => {
    showItemsOnMap(mapRef.current, moveView, shownTargets, tourFrame);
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

  // Draws the page again only where the tour is about to open on it.
  const onMapOpened = useCallback(() => {
    if (!tourSeenStore.getSnapshot()) {
      setIsMapStill(true);
    }
  }, []);

  const finish = () => {
    tourSeenStore.markSeen();
    setTour(CLOSED_TOUR);
  };

  return {
    finish,
    next: (shownIndex: number) => {
      const change = nextTourChange(shownIndex, steps);
      if (change.kind === "finish") {
        finish();
      } else {
        setTour(change.tour);
      }
    },
    onMapOpened,
    replay: () => {
      beforeReplay();
      setTour(startedTour(steps));
    },
    shown,
    skip: () => {
      if (!hasSeen) {
        onFirstSkipped();
      }
      finish();
    },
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

/** What a tour step leaves undimmed on the map, nothing where it lights up a button. */
const tourBoxOf = ({ spot }: TourStep): Bounds | null => {
  if (spot.kind === "account") {
    return null;
  }
  return litBoxOf(LAYOUT.nodes, spot.ids);
};

const accountStageOf = (user: UserWithEmail | null) => {
  if (user === null) {
    return "unlinked";
  }
  return "linked";
};

interface RoadmapPageProps {
  /** What the address the reader came by opens. */
  readonly opening?: Opening;
}

export const RoadmapPage = ({ opening = MAP_OPENING }: RoadmapPageProps) => {
  const { currentUser } = useShared();
  const account = accountStageOf(currentUser);
  const tourSteps = TOUR_STEPS[account];
  useAccountSync(currentUser?.id);
  const { changeView, glideTo, openAt, restingView } = useGlidingView();
  const {
    celebration,
    drop: dropCelebration,
    hold: holdCelebration,
    play: playCelebration,
  } = useCelebration();
  const [panel, setPanel] = useState<Panel>(() =>
    openedPanel(opening, firstBoxKeyOf)
  );
  const { lessonStage } = panel;
  const shownPanel = useRef<Panel>(panel);
  useLayoutEffect(() => {
    shownPanel.current = panel;
  }, [panel]);
  const selectedId = selectedIdOf(panel);
  const [slideShare, setSlideShare] = useState<SlideShare>(NO_SLIDE_SHARE);
  const lessonSettings = useSyncExternalStore(
    subscribeToNothing,
    browserLessonSettings,
    serverLessonSettings
  );
  const hintSide = useSyncExternalStore(
    watchScreenHeight,
    controlHintSide,
    serverControlHintSide
  );
  const [searchStage, setSearchStage] = useState<DialogStage>("closed");
  const [startGuide, setStartGuide] = useState<StartGuide>(CLOSED_GUIDE);
  const [startHint, setStartHint] = useState<"hidden" | "shown">("hidden");
  // The items that stand out on the map until the reader puts that away.
  const [highlight, setHighlight] = useState<MapHighlight>(NO_HIGHLIGHT);
  const highlightBarRef = useRef<HTMLElement | null>(null);
  const startGuideButtonRef = useRef<HTMLButtonElement | null>(null);
  const readLaterButtonRef = useRef<HTMLButtonElement | null>(null);
  const highlightListButtonRef = useRef<HTMLButtonElement | null>(null);
  // The button the guide was opened with, which takes focus back when it closes.
  const guideOpener = useRef<HTMLButtonElement | null>(null);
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
  const accountControlRef = useRef<HTMLDivElement | null>(null);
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

  const shownNode = NODE_BY_ID.get(panel.nodeId);
  const lessonNode = NODE_BY_ID.get(panel.lessonId);
  const doneIds = useMemo(() => doneIdsOf(progress), [progress]);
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

  // Brings what a shared address opened into view once the map is measured. A
  // slide covers the map, so the view under it needs no move.
  const onOpened = useEffectEvent(() => {
    if (opening.kind === "map") {
      return;
    }
    if (opening.kind === "item") {
      bringIntoView(firstBoxKeyOf(opening.id), currentMotion());
    } else {
      bringIntoView(firstBoxKeyOf(opening.id), "instant");
    }
  });

  useEffect(() => {
    onOpened();
  }, []);

  const pickOf = (
    boxKey: string,
    nodeId: string,
    focusesHeading: boolean
  ): Pick => ({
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

  // Fits the whole map and puts the detail panel away so it covers none of it.
  const fit = () => {
    close();
    changeView(() => FIT_VIEW);
  };

  // Fits the whole map from the breadcrumb, which goes with the open box, so
  // keyboard focus moves to that box.
  const showWhole = () => {
    const key = selectedKeyOf(panel);
    flushSync(fit);
    focusBox(key);
  };

  // Moves the view to the open item's box under another parent.
  const showOtherPlace = (key: string) => {
    setPanel((current) =>
      placeShownPanel(current, key, lastInput.current === "keyboard")
    );
    bringIntoView(key, currentMotion());
  };

  const openSearch = () => {
    setStartHint("hidden");
    setSearchStage("open");
  };

  const closeSearch = () => {
    setSearchStage("closed");
  };

  // Opens the box picked in the search. The search goes with the field that
  // had focus, so focus moves to the item's heading however the result was
  // picked.
  const showFound = (key: string) => {
    closeSearch();
    pickBox(key, true);
  };

  const setLessonStage = (stage: LessonStage) => {
    setPanel((current) => ({ ...current, lessonStage: stage }));
  };

  const showStartGuide = (
    view: StartGuideView,
    opener: HTMLButtonElement | null
  ) => {
    guideOpener.current = opener;
    setStartHint("hidden");
    setStartGuide({ ...view, motion: currentMotion() });
  };

  const openStartGuide = () => {
    showStartGuide({ kind: "choosing" }, startGuideButtonRef.current);
  };

  const openReadLater = () => {
    showStartGuide(
      { held: readLater, kind: "read-later" },
      readLaterButtonRef.current
    );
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
    guideOpener.current?.focus();
  };

  const showStartOnMap = (key: string) => {
    putStartGuideAway();
    showFound(key);
  };

  // Puts the guide and the open item away and shows the whole of what leads
  // to `goal` on the map, standing out from the rest.
  const highlightGoal = (goal: Goal) => {
    const motion = currentMotion();
    flushSync(() => {
      putStartGuideAway();
      close();
      setHighlight({ goal, kind: "goal", motion });
    });
    showItemsOnMap(mapRef.current, moveView, itemIdsOf(goal), highlightFrameOf);
    highlightBarRef.current?.focus();
  };

  const clearHighlight = () => {
    setHighlight(NO_HIGHLIGHT);
    startGuideButtonRef.current?.focus();
  };

  // Commits `stage` at once, so the page shows it before anything that
  // follows reads the page.
  const showLessonStage = (stage: LessonStage) => {
    flushSync(() => {
      setLessonStage(stage);
    });
  };

  // Every way of opening a lesson comes through here, naming what it is
  // opened from, which leaving it goes back to, so each of them records that
  // the item was started.
  const startLesson = (id: string, opener: LessonOpener) => {
    dropCelebration();
    coveredCelebration.current = NO_CELEBRATION;
    setPanel((current) => lessonAskedPanel(current, { id, opener }));
    progressStore.setStatus(id, statusOnLessonStart(statusOf(progress, id)));
    moveLesson(lastInput.current, () => {
      flushSync(() => {
        setPanel(lessonOpenedPanel);
      });
      nextButtonRef.current?.focus({ preventScroll: true });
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

  // Shows the panel `move` makes of the one on screen, over `guide`, and then
  // runs `afterMove`. Nothing happens where `move` leaves the panel as it is,
  // as it does once the reader has closed it while the page waited to move.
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
    const { lessonId } = stop.panel;
    const back = (current: Panel) =>
      returnedPanel(current, stop, currentMotion());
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

  const shownGuide = shownGuideOf(startGuide, lessonStage);
  const dialogStage = dialogStageOf([
    shownGuide.kind,
    searchStage,
    slideShare.kind,
  ]);
  const coverStage = dialogStageOf([panel.state, lessonStage, dialogStage]);

  const {
    finish: finishTour,
    next: showNextTourStep,
    onMapOpened,
    replay: replayTour,
    shown: shownTour,
    skip: skipTour,
  } = useMapTour(
    opening,
    tourSteps,
    coverStage,
    mapRef,
    moveView,
    close,
    () => {
      setStartHint("shown");
    }
  );

  const openMap = useCallback(
    (opened: View) => {
      openAt(opened, onMapOpened);
    },
    [onMapOpened, openAt]
  );

  // Saves the status at once and returns the animation that shows it, which
  // the caller plays when the page is ready for it.
  const changeStatus = (id: string, status: Status): Celebration => {
    const shown = celebrationOf({ id, progress, status }, LAYOUT.edges);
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

  // Records that the lesson was started once the reader moves in it, which one
  // opened by a link has not recorded yet.
  const keepPlace = (id: string, place: number) => {
    readingPlaceStore.keep(id, place);
    const status = statusOf(progress, id);
    const started = statusOnLessonStart(status);
    if (started !== status) {
      progressStore.setStatus(id, started);
    }
  };

  // Picked by the item's kind, so a new kind of item cannot be left without
  // the control that marks it or starts it.
  const actionFor = (node: RoadmapNode): ReactNode => {
    const status = statusOf(progress, node.id);
    const markWith = (kind: MarkedKind) => (
      <StatusPicker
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
    const isSaved = readLater.includes(node.id);
    const actions = {
      dialog: (
        <DetailActions
          keepControl={
            <HintedIconButton
              isPressed={isSaved}
              label={READ_LATER_COPY.label}
              onPress={() => {
                toggleReadLater(node.id, EMPTY_READ_LATER);
              }}
              side="bottom"
            >
              <SavedBookmark isSaved={isSaved} />
            </HintedIconButton>
          }
        >
          <LessonStart
            onStart={() => {
              startLesson(node.id, "detail");
            }}
            startButtonRef={startButtonRef}
            status={status}
          />
        </DetailActions>
      ),
      progress: markWith("progress"),
      reflection: markWith("reflection"),
    } satisfies Record<NodeMode["kind"], ReactNode>;
    return actions[node.mode.kind];
  };

  const related = relatedOf(panel.nodeId);
  const lastStop = panel.trail.at(-1);

  const breadcrumb = breadcrumbOf(selectedKeyOf(panel), BREADCRUMB_PLACES);

  const recordInput = (input: InputKind) => {
    lastInput.current = input;
  };
  // The step keys press the lesson's own buttons, so a key and a click take
  // the same path through the lesson's lines.
  const lessonStepButtons = {
    next: nextButtonRef,
    previous: previousButtonRef,
  } satisfies Record<LineStep, RefObject<HTMLButtonElement | null>>;
  usePageKeys(recordInput, surfaceOf(shownTour, lessonStage, dialogStage), {
    changeView,
    close,
    fit,
    leaveLesson,
    search: openSearch,
    stepLesson: (step) => {
      lessonStepButtons[step].current?.click();
    },
  });

  const tourLitRefs = {
    account: accountControlRef,
    items: tourHoleRef,
  } satisfies Record<TourSpot["kind"], RefObject<Element | null>>;

  // The tour dims the map itself, so what is highlighted waits under it.
  const drawOverlay = (): ReactNode => {
    if (shownTour.kind === "open") {
      return (
        <TourSpotlight
          box={tourBoxOf(shownTour.step)}
          dimmed={DIMMED_AREA}
          holeRef={tourHoleRef}
        />
      );
    }
    if (highlight.kind === "none") {
      return null;
    }
    const highlightedKeys = boxKeysOf(highlightedIdsOf(highlight));
    const selectedKeys = [selectedKeyOf(panel)].filter(
      (key) => !highlightedKeys.includes(key)
    );
    return (
      <MapHighlightVeil
        area={DIMMED_AREA}
        highlighted={boxesOf(highlightedKeys)}
        undimmed={boxesOf(selectedKeys)}
      />
    );
  };

  return (
    <div
      className="relative isolate h-dvh w-full overflow-hidden bg-map-surface"
      data-map-tour-open={shownTour.kind === "open"}
      data-map-tour-spot={tourSpotOf(shownTour)}
    >
      <h1 className="sr-only">{PAGE_COPY.title}</h1>
      {lessonStage !== "open" && <AddressBar {...addressOf(selectedId)} />}

      <div className="absolute inset-0 -z-10" inert={lessonStage === "open"}>
        <RoadmapMap
          boxNotes={BOX_NOTES}
          celebration={celebration}
          layout={LAYOUT}
          doneIds={doneIds}
          onOpen={openMap}
          onSelect={select}
          onViewChange={changeView}
          overlay={drawOverlay()}
          progress={progress}
          selectedId={selectedId}
          selectedKey={selectedKeyOf(panel)}
          mapRef={mapRef}
          categories={CATEGORIES}
          tracks={TRACKS}
          viewStore={viewStore}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-start gap-2 p-3 sm:p-4 md:right-104"
        data-map-top=""
        inert={lessonStage === "open"}
      >
        {highlight.kind === "goal" && (
          <MapHighlightBar
            barRef={highlightBarRef}
            label={highlight.goal.label}
            listButtonRef={highlightListButtonRef}
            motion={highlight.motion}
            onClear={clearHighlight}
            onShowList={() => {
              showStartGuide(
                { goal: highlight.goal, kind: "goal" },
                highlightListButtonRef.current
              );
            }}
          />
        )}
        {breadcrumb.kind === "shown" && (
          <MapBreadcrumb
            above={breadcrumb.above}
            current={breadcrumb.current}
            onShowBox={select}
            onShowWhole={showWhole}
          />
        )}
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 flex flex-col items-start gap-2 p-3 sm:p-4"
        data-map-controls=""
        inert={lessonStage === "open"}
      >
        <MapControls
          hintSide={hintSide}
          accountControl={
            <AccountControl
              controlRef={accountControlRef}
              hintSide={hintSide}
              onLink={handleLink}
              onUnlink={handleUnlink}
              user={currentUser}
            />
          }
          onFit={fit}
          onZoomIn={() => {
            changeView((current) => zoomAt(current, ZOOM_STEP, VIEW_CENTER));
          }}
          onZoomOut={() => {
            changeView((current) =>
              zoomAt(current, 1 / ZOOM_STEP, VIEW_CENTER)
            );
          }}
          onReadLater={openReadLater}
          onReplayTour={replayTour}
          onSearch={openSearch}
          onStartGuide={openStartGuide}
          readLaterButtonRef={readLaterButtonRef}
          readLaterCount={readLater.length}
          startGuideButtonRef={startGuideButtonRef}
          startGuideHint={<StartGuideHint isShown={startHint === "shown"} />}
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
          id={lessonNode.id}
          key={lessonSettings.key}
          lines={lessonNode.mode.lines}
          nextButtonRef={nextButtonRef}
          previousButtonRef={previousButtonRef}
          onComplete={() => {
            completeLesson(lessonNode.id);
          }}
          onLeave={() => {
            leaveLesson();
          }}
          onPlaceChange={(place) => {
            keepPlace(lessonNode.id, place);
          }}
          onShare={(place, total) => {
            setSlideShare(
              startSlideShare(
                {
                  id: lessonNode.id,
                  place,
                  title: lessonNode.title,
                  total,
                },
                shareImageHost
              )
            );
          }}
          onShowRelated={(item, reached) => {
            showRelated(item, {
              guide: startGuide,
              kind: "lesson",
              ...reached,
            });
          }}
          related={relatedOf(lessonNode.id)}
          startPlace={placeOnArrival(
            panel.lessonArrival,
            readingPlaceStore.placeOf(lessonNode.id)
          )}
          textEffect={lessonSettings.textEffect}
          title={lessonNode.title}
        />
      )}

      {slideShare.kind === "open" && (
        <SlideShareDialog
          canSend={slideShare.canSend}
          image={slideShare.image}
          onClose={() => {
            setSlideShare(
              endSlideShare(slideShare, (url) => {
                URL.revokeObjectURL(url);
              })
            );
          }}
          path={slideShare.path}
          title={slideShare.title}
        />
      )}

      {shownGuide.kind !== "closed" && (
        <StartGuideDialog
          guide={shownGuide}
          lessonId={panel.lessonId}
          onClose={closeStartGuide}
          onHighlight={highlightGoal}
          onRead={(id) => {
            startLesson(id, "start-guide");
          }}
          onShowOnMap={showStartOnMap}
          onShowView={(view) => {
            setStartGuide({ ...view, motion: currentMotion() });
          }}
          onSideTrip={showSideTrip}
          onToggleAllReadLater={toggleAllReadLater}
          onToggleReadLater={(id, listed) => {
            setStartGuide((current) => guideHolding(current, listed));
            toggleReadLater(id, listed);
          }}
          readLater={readLater}
          sources={{
            boxesById: BOX_KEYS_BY_ID,
            nodes: NODE_BY_ID,
            places: BREADCRUMB_PLACES,
            progress,
          }}
        />
      )}

      {searchStage === "open" && (
        <NodeSearchDialog
          boxesById={BOX_KEYS_BY_ID}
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
          litRef={tourLitRefs[shownTour.step.spot.kind]}
          index={shownTour.index}
          isLast={shownTour.index === tourSteps.length - 1}
          onChooseGoal={() => {
            finishTour();
            openStartGuide();
          }}
          onExplore={finishTour}
          onNext={() => {
            showNextTourStep(shownTour.index);
          }}
          onSkip={skipTour}
          stepCount={tourSteps.length}
          text={shownTour.step.text}
          viewStore={viewStore}
        />
      )}
    </div>
  );
};
