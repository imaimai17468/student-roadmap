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
import { blockerTitles, lockedIds, lockOf } from "./lock.ts";
import { MapControls } from "./map-controls.tsx";
import type { InputKind, Motion } from "./motion.ts";
import { motionFor } from "./motion.ts";
import type { DetailContent } from "./node-detail.tsx";
import { NodeDetail } from "./node-detail.tsx";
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

const LAYOUT = layoutGraph(NODES, EDGES, TRACKS);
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

/** Whether the detail panel is on screen or put away. */
type PanelState = "open" | "closed";

/**
 * The item the panel shows and how it shows it. `nodeId` stays on the last
 * item after the panel closes, so the panel keeps its content while it leaves,
 * and is empty only before any item has been opened.
 */
interface Panel {
  /**
   * Held from when the panel opened, so setting the open item back to 未着手
   * does not disable the picker before the user can undo it.
   */
  readonly blockers: readonly string[];
  readonly focusesHeading: boolean;
  readonly lessonStage: LessonStage;
  /** How the panel's last opening or closing plays. */
  readonly motion: Motion;
  readonly nodeId: string;
  /**
   * How many times an item has been picked, which keys the panel's content so
   * each pick mounts it afresh and a pick from the keyboard focuses its
   * heading even when the same item was open before.
   */
  readonly pickCount: number;
  readonly state: PanelState;
}

const INITIAL_PANEL: Panel = {
  blockers: [],
  focusesHeading: false,
  lessonStage: "closed",
  motion: "instant",
  nodeId: "",
  pickCount: 0,
  state: "closed",
};

const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const DETAIL_CONTENT_OF_STAGE = {
  closed: "full",
  open: "title",
  "panel-title": "title",
} satisfies Record<LessonStage, DetailContent>;

/** Holds the lesson transition still playing, which alone may clean up when it ends. */
interface LessonTransitionSlot {
  playing: ViewTransition | undefined;
}

const lessonTransition: LessonTransitionSlot = { playing: undefined };

/**
 * Moves between the panel and a lesson in the way `lessonMotionFor` picks.
 * A move runs `prepare`, then `update` inside a view transition, then
 * `settle` once it has finished. A crossfade runs `update` and `settle`
 * together inside the transition, so it fades once to the final page. An
 * instant change runs `update` and `settle` at once. `update` flushes its own
 * state, so what it does after that, such as moving focus, sees the new page.
 * `direction` and the motion are set on the root element as
 * `data-lesson-transition` and `data-lesson-motion` while the transition
 * plays.
 */
const moveLesson = (
  direction: "open" | "close",
  input: InputKind,
  steps: {
    readonly prepare?: () => void;
    readonly settle?: () => void;
    readonly update: () => void;
  }
) => {
  const motion = lessonMotionFor(
    "startViewTransition" in document,
    prefersReducedMotion(),
    input
  );
  if (motion === "instant") {
    steps.update();
    steps.settle?.();
    return;
  }
  const root = document.documentElement;
  root.dataset.lessonTransition = direction;
  root.dataset.lessonMotion = motion;
  const settlesInside = motion === "fade";
  if (!settlesInside) {
    steps.prepare?.();
  }
  const transition = document.startViewTransition(() => {
    steps.update();
    if (settlesInside) {
      steps.settle?.();
    }
  });
  lessonTransition.playing = transition;
  void transition.finished.finally(() => {
    if (lessonTransition.playing !== transition) {
      return;
    }
    lessonTransition.playing = undefined;
    delete root.dataset.lessonTransition;
    delete root.dataset.lessonMotion;
    if (!settlesInside) {
      steps.settle?.();
    }
  });
};

/**
 * The map's view, which the reader's own input moves at once and picking an
 * item can move over several frames. `changeView` applies an input and stops a
 * glide still playing, so a drag or the wheel takes over from it; an input
 * that leaves the view as it is, such as a mouse moving with no button down,
 * lets the glide go on. `glideTo` moves from the view on screen now to the
 * view `target` computes from it.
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

  const changeView = useCallback(
    (update: ViewUpdate) => {
      const { current } = shownView;
      const next = update(current);
      if (next === current) {
        return;
      }
      stopGlide();
      show(next);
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

const isTypingTarget = (target: EventTarget | null): boolean =>
  target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

export const RoadmapPage = () => {
  const { changeView, glideTo, view } = useGlidingView();
  const [panel, setPanel] = useState<Panel>(INITIAL_PANEL);
  const { blockers: openedBlockers, lessonStage } = panel;
  const selectedId = { closed: "", open: panel.nodeId }[panel.state];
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
  const select = (id: string) => {
    const motion = motionFor(prefersReducedMotion(), lastInput.current);
    setPanel((current) => ({
      blockers: blockerTitles(lockOf(id, EDGES, progress), NODE_BY_ID),
      focusesHeading: lastInput.current === "keyboard",
      lessonStage: "closed",
      motion,
      nodeId: id,
      pickCount: current.pickCount + 1,
      state: "open",
    }));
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

  const close = () => {
    const motion = motionFor(prefersReducedMotion(), lastInput.current);
    setPanel((current) => ({
      ...current,
      lessonStage: "closed",
      motion,
      state: "closed",
    }));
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
    progressStore.setStatus(id, statusOnLessonStart(statusOf(progress, id)));
    moveLesson("open", lastInput.current, {
      prepare: () => {
        showLessonStage("panel-title");
      },
      update: () => {
        showLessonStage("open");
        nextButtonRef.current?.focus();
      },
    });
  };

  const leaveLesson = () => {
    moveLesson("close", lastInput.current, {
      settle: () => {
        showLessonStage("closed");
        startButtonRef.current?.focus();
      },
      update: () => {
        showLessonStage("panel-title");
      },
    });
  };

  const completeLesson = (id: string) => {
    progressStore.setStatus(id, "done");
    leaveLesson();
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
            progressStore.setStatus(node.id, next);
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
            content={DETAIL_CONTENT_OF_STAGE[lessonStage]}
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
          onLeave={leaveLesson}
          title={shownNode.title}
        />
      )}
    </div>
  );
};
