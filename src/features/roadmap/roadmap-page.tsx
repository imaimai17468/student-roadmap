import type { ReactNode } from "react";
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import type { NodeMode, RoadmapNode } from "./graph.ts";
import { layoutGraph } from "./graph.ts";
import { LessonStart } from "./lesson-start.tsx";
import { LessonView } from "./lesson-view.tsx";
import type { InputKind, LessonStage } from "./lesson.ts";
import {
  lessonMotionFor,
  statusOnLessonStart,
  SURFACE_OF_STAGE,
} from "./lesson.ts";
import { blockerTitles, lockedIds, lockOf } from "./lock.ts";
import { MapControls } from "./map-controls.tsx";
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
import type { View } from "./viewport.ts";
import {
  applyKeyCommand,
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

/** The open item and how its panel shows. `selectedId` is empty while none is open. */
interface Panel {
  /**
   * Held from when the panel opened, so setting the open item back to 未着手
   * does not disable the picker before the user can undo it.
   */
  readonly blockers: readonly string[];
  readonly focusesHeading: boolean;
  readonly lessonStage: LessonStage;
  readonly selectedId: string;
}

const CLOSED_PANEL: Panel = {
  blockers: [],
  focusesHeading: false,
  lessonStage: "closed",
  selectedId: "",
};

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
 * Runs `update`, which moves between the panel and a lesson, inside a view
 * transition where `lessonMotionFor` animates it, and at once otherwise, and
 * runs `settle` once the move has finished. `update` flushes its own state, so
 * what it does after that, such as moving focus, sees the new page. `direction` is set on the root element as
 * `data-lesson-transition` while the transition plays.
 */
const moveLesson = (
  direction: "open" | "close",
  input: InputKind,
  steps: {
    readonly settle?: () => void;
    readonly update: () => void;
  }
) => {
  const motion = lessonMotionFor(
    "startViewTransition" in document,
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    input
  );
  if (motion === "instant") {
    steps.update();
    steps.settle?.();
    return;
  }
  const root = document.documentElement;
  root.dataset.lessonTransition = direction;
  const transition = document.startViewTransition(() => {
    steps.update();
  });
  lessonTransition.playing = transition;
  void transition.finished.finally(() => {
    if (lessonTransition.playing !== transition) {
      return;
    }
    lessonTransition.playing = undefined;
    delete root.dataset.lessonTransition;
    steps.settle?.();
  });
};

const isTypingTarget = (target: EventTarget | null): boolean =>
  target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

export const RoadmapPage = () => {
  const [view, setView] = useState<View>(FIT_VIEW);
  const [panel, setPanel] = useState<Panel>(CLOSED_PANEL);
  const { blockers: openedBlockers, lessonStage, selectedId } = panel;
  const startButtonRef = useRef<HTMLButtonElement | null>(null);
  const nextButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastInput = useRef<InputKind>("pointer");
  const svgRef = useRef<SVGSVGElement | null>(null);
  const progress = useSyncExternalStore(
    progressStore.subscribe,
    progressStore.getSnapshot,
    serverProgress
  );

  const selectedNode = NODE_BY_ID.get(selectedId);
  const locked = lockedIds(ALL_IDS, EDGES, progress);
  const select = (id: string) => {
    setPanel({
      blockers: blockerTitles(lockOf(id, EDGES, progress), NODE_BY_ID),
      focusesHeading: lastInput.current === "keyboard",
      lessonStage: "closed",
      selectedId: id,
    });
    const element = svgRef.current;
    const target = POSITION_BY_ID.get(id);
    if (element === null || target === undefined) {
      return;
    }
    const rect = element.getBoundingClientRect();
    setView((current) =>
      focusView(current, target, detailAnchor(rect), LAYOUT.bounds, rect)
    );
  };

  const close = () => {
    setPanel(CLOSED_PANEL);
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
    showLessonStage("panel-title");
    moveLesson("open", lastInput.current, {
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
      setView((current) =>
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
          onViewChange={setView}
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
            setView(FIT_VIEW);
          }}
          onZoomIn={() => {
            setView((current) => zoomAt(current, ZOOM_STEP, VIEW_CENTER));
          }}
          onZoomOut={() => {
            setView((current) => zoomAt(current, 1 / ZOOM_STEP, VIEW_CENTER));
          }}
        />
        <p className="sr-only">{PAGE_COPY.keyboardHint}</p>
      </div>

      {selectedNode !== undefined && lessonStage !== "open" && (
        <div className="pointer-events-none absolute inset-x-0 top-9/20 bottom-0 flex flex-col justify-end p-3 md:inset-y-0 md:right-0 md:left-auto md:w-104 md:justify-start md:p-4">
          <NodeDetail
            action={actionFor(selectedNode)}
            content={DETAIL_CONTENT_OF_STAGE[lessonStage]}
            focusesHeading={panel.focusesHeading}
            key={selectedNode.id}
            categoryLabel={CATEGORY_LABELS.get(selectedNode.category) ?? ""}
            trackLabel={TRACK_LABELS.get(selectedNode.track) ?? ""}
            node={selectedNode}
            onClose={close}
          />
        </div>
      )}

      {selectedNode?.mode.kind === "dialog" && lessonStage === "open" && (
        <LessonView
          lines={selectedNode.mode.lines}
          nextButtonRef={nextButtonRef}
          onComplete={() => {
            completeLesson(selectedNode.id);
          }}
          onLeave={leaveLesson}
          title={selectedNode.title}
        />
      )}
    </div>
  );
};
