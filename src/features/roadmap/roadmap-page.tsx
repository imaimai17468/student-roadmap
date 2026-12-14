import type { ReactNode } from "react";
import {
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import type { Celebration, CelebrationUpdate } from "./celebration.ts";
import {
  CELEBRATION_TIMELINE,
  celebrationOf,
  DROPPED_UPDATE,
  heldUpdate,
  NO_CELEBRATION,
  playedUpdate,
} from "./celebration.ts";
import { glideFrame } from "./glide.ts";
import type { NodeMode, Point, RoadmapNode } from "./graph.ts";
import { layoutGraph } from "./graph.ts";
import { LessonStart } from "./lesson-start.tsx";
import { LessonView } from "./lesson-view.tsx";
import type { LessonStage } from "./lesson.ts";
import {
  lessonMotionFor,
  statusOnLessonStart,
  SURFACE_OF_STAGE,
} from "./lesson.ts";
import { blockerPhrases } from "./lock-hint-phrases.ts";
import { lockedIds, lockOf } from "./lock.ts";
import { MapControls } from "./map-controls.tsx";
import type { InputKind, Motion } from "./motion.ts";
import { motionFor } from "./motion.ts";
import { NodeDetail } from "./node-detail.tsx";
import type { Panel } from "./panel.ts";
import {
  closedPanel,
  INITIAL_PANEL,
  lessonOpenedPanel,
  pickedPanel,
  selectedIdOf,
} from "./panel.ts";
import type { ProgressStorage } from "./progress-store.ts";
import { createProgressStore } from "./progress-store.ts";
import type { Status } from "./progress.ts";
import { EMPTY_PROGRESS, statusOf } from "./progress.ts";
import { RoadmapMap } from "./roadmap-map.tsx";
import { PAGE_COPY } from "./roadmap-ui.content.ts";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";
import { shortcutFor } from "./shortcuts.ts";
import { StatusPicker } from "./status-picker.tsx";
import type { View, ViewUpdate } from "./viewport.ts";
import {
  applyKeyCommand,
  clientToViewBox,
  detailAnchor,
  FIT_VIEW,
  focusView,
  zoomAt,
} from "./viewport.ts";

const LAYOUT = layoutGraph(NODES, EDGES, TRACKS, CATEGORIES);
const ALL_IDS = NODES.map((node) => node.id);
const NODE_BY_ID = new Map(NODES.map((node) => [node.id, node]));
const POSITION_BY_ID = new Map(
  LAYOUT.nodes.map((placed) => [placed.node.id, placed])
);
const CATEGORY_LABELS = new Map(
  CATEGORIES.map((category) => [category.id, category.label])
);
const TRACK_LABELS = new Map(TRACKS.map((track) => [track.id, track.label]));
const VIEW_CENTER = {
  x: LAYOUT.bounds.x + LAYOUT.bounds.width / 2,
  y: LAYOUT.bounds.y + LAYOUT.bounds.height / 2,
};
const ZOOM_STEP = 1.4;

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

const progressStore = createProgressStore(browserStorage, new Set(ALL_IDS));

const serverProgress = () => EMPTY_PROGRESS;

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
 */
const useGlidingView = () => {
  const [view, setView] = useState<View>(FIT_VIEW);
  const shownView = useRef<View>(FIT_VIEW);
  const glideFrameId = useRef<number | undefined>(undefined);

  const show = useCallback((next: View) => {
    shownView.current = next;
    setView(next);
  }, []);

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
      show(update(shownView.current));
    },
    [show, stopGlide]
  );

  const glideTo = (target: ViewUpdate, anchor: Point) => {
    stopGlide();
    const from = shownView.current;
    const to = target(from);
    glideFrameId.current = requestAnimationFrame((startedAt) => {
      const glide = { anchor, from, startedAt, to };
      const step = (now: number) => {
        const frame = glideFrame(glide, now);
        show(frame.view);
        glideFrameId.current = undefined;
        if (frame.kind === "moving") {
          glideFrameId.current = requestAnimationFrame(step);
        }
      };
      step(startedAt);
    });
  };

  return { changeView, glideTo, view };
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

export const RoadmapPage = () => {
  const { changeView, glideTo, view } = useGlidingView();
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
  const lastInput = useRef<InputKind>("pointer");
  const svgRef = useRef<SVGSVGElement | null>(null);
  const progress = useSyncExternalStore(
    progressStore.subscribe,
    progressStore.getSnapshot,
    serverProgress
  );

  const shownNode = NODE_BY_ID.get(panel.nodeId);
  const locked = lockedIds(ALL_IDS, EDGES, progress);
  const currentMotion = () =>
    motionFor(prefersReducedMotion(), lastInput.current);

  // Moves the view so the item sits beside the detail panel, gliding where the
  // motion moves and jumping otherwise.
  const bringIntoView = (id: string, motion: Motion) => {
    const element = svgRef.current;
    const target = POSITION_BY_ID.get(id);
    if (element === null || target === undefined) {
      return;
    }
    const rect = element.getBoundingClientRect();
    const anchor = detailAnchor(rect);
    const focus = (current: View) =>
      focusView(current, target, anchor, LAYOUT.bounds, rect);
    if (motion === "move") {
      glideTo(focus, clientToViewBox(anchor, LAYOUT.bounds, rect));
    } else {
      changeView(focus);
    }
  };

  const select = (id: string) => {
    const motion = currentMotion();
    setPanel((current) =>
      pickedPanel(current, {
        blockers: blockerPhrases(lockOf(id, EDGES, progress), NODE_BY_ID),
        focusesHeading: lastInput.current === "keyboard",
        motion,
        nodeId: id,
      })
    );
    bringIntoView(id, motion);
  };

  const close = () => {
    const motion = currentMotion();
    setPanel((current) => closedPanel(current, motion));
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
    progressStore.setStatus(id, status);
    return shown;
  };

  // Plays the animation a drawn frame after the lesson has closed, so it
  // starts afresh even where a lesson left from the keyboard closed at once.
  const completeLesson = (id: string) => {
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
      progress: (
        <StatusPicker
          blockers={openedBlockers}
          onStatusChange={(next: Status) => {
            const shown = changeStatus(node.id, next);
            bringIntoView(node.id, currentMotion());
            holdCelebration(node.id, shown);
            afterDrawnFrame(() => {
              playCelebration(shown);
            });
          }}
          status={status}
        />
      ),
    } satisfies Record<NodeMode["kind"], ReactNode>;
    return actions[node.mode.kind];
  };

  const onShortcut = useEffectEvent((event: KeyboardEvent) => {
    lastInput.current = "keyboard";
    const shortcut = shortcutFor(
      event.key,
      isTypingTarget(event.target),
      event.ctrlKey || event.metaKey || event.altKey,
      SURFACE_OF_STAGE[lessonStage]
    );
    if (shortcut.kind === "none") {
      return;
    }
    event.preventDefault();
    if (shortcut.kind === "close") {
      close();
    } else if (shortcut.kind === "leaveLesson") {
      leaveLesson();
    } else {
      changeView((current) =>
        applyKeyCommand(current, shortcut.command, VIEW_CENTER)
      );
    }
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      onShortcut(event);
    };
    const handlePointerDown = () => {
      lastInput.current = "pointer";
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [lastInput]);

  return (
    <div className="relative isolate h-dvh w-full overflow-hidden bg-map-surface">
      <h1 className="sr-only">{PAGE_COPY.title}</h1>

      <div className="absolute inset-0 -z-10" inert={lessonStage === "open"}>
        <RoadmapMap
          celebration={celebration}
          layout={LAYOUT}
          locked={locked}
          onSelect={select}
          onViewChange={changeView}
          progress={progress}
          selectedId={selectedId}
          svgRef={svgRef}
          trackLabels={TRACK_LABELS}
          view={view}
        />
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 flex flex-col gap-2 p-3 sm:p-4"
        inert={lessonStage === "open"}
      >
        <MapControls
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
            categoryLabel={CATEGORY_LABELS.get(shownNode.category) ?? ""}
            trackLabel={TRACK_LABELS.get(shownNode.track) ?? ""}
            node={shownNode}
            onClose={close}
          />
        )}
      </div>

      {shownNode?.mode.kind === "dialog" && lessonStage === "open" && (
        <LessonView
          lines={shownNode.mode.lines}
          nextButtonRef={nextButtonRef}
          onComplete={() => {
            completeLesson(shownNode.id);
          }}
          onLeave={() => {
            leaveLesson();
          }}
          title={shownNode.title}
        />
      )}
    </div>
  );
};
