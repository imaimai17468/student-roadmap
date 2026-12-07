import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { connectionsOf, layoutGraph } from "./graph.ts";
import { linkedGroups } from "./linked-items.ts";
import { MapControls } from "./map-controls.tsx";
import { NodeDetail } from "./node-detail.tsx";
import type { ProgressStorage } from "./progress-store.ts";
import { createProgressStore } from "./progress-store.ts";
import type { Status } from "./progress.ts";
import { EMPTY_PROGRESS, statusOf, summarizeProgress } from "./progress.ts";
import { RoadmapMap } from "./roadmap-map.tsx";
import { RoadmapToolbar } from "./roadmap-toolbar.tsx";
import { PAGE_COPY } from "./roadmap-ui.content.ts";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";
import type { NodeFilter } from "./search.ts";
import {
  dimmedIds,
  filterNodes,
  isFiltering,
  NO_FILTER,
  toggleCategory,
} from "./search.ts";
import { shortcutFor } from "./shortcuts.ts";
import type { View } from "./viewport.ts";
import {
  applyKeyCommand,
  detailAnchor,
  FIT_VIEW,
  focusView,
  zoomAt,
} from "./viewport.ts";

const LAYOUT = layoutGraph(NODES, EDGES, TRACKS);
const TAXONOMY = { categories: CATEGORIES, tracks: TRACKS };
const ALL_IDS = NODES.map((node) => node.id);
const NODE_BY_ID = new Map(NODES.map((node) => [node.id, node]));
const POSITION_BY_ID = new Map(
  LAYOUT.nodes.map((placed) => [placed.node.id, placed])
);
const CATEGORY_LABELS = new Map(
  CATEGORIES.map((category) => [category.id, category.label])
);
const TRACK_LABELS = new Map(TRACKS.map((track) => [track.id, track.label]));
const FILTER_CATEGORIES = CATEGORIES.filter(
  (category) => category.id !== "start"
);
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

const isTypingTarget = (target: EventTarget | null): boolean =>
  target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

export const RoadmapPage = () => {
  const [view, setView] = useState<View>(FIT_VIEW);
  const [selectedId, setSelectedId] = useState("");
  const [filter, setFilter] = useState<NodeFilter>(NO_FILTER);
  const [focusesDetail, setFocusesDetail] = useState(false);
  const lastInput = useRef<"keyboard" | "pointer">("pointer");
  const svgRef = useRef<SVGSVGElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const progress = useSyncExternalStore(
    progressStore.subscribe,
    progressStore.getSnapshot,
    serverProgress
  );

  const selectedNode = NODE_BY_ID.get(selectedId);
  const results = filterNodes(NODES, TAXONOMY, filter);
  const dimmed = dimmedIds(
    NODES,
    [...results, ...NODES.filter((node) => node.id === selectedId)],
    isFiltering(filter)
  );

  const select = (id: string) => {
    setSelectedId(id);
    setFocusesDetail(lastInput.current === "keyboard");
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
    setSelectedId("");
  };

  const onShortcut = useEffectEvent((event: KeyboardEvent) => {
    lastInput.current = "keyboard";
    const shortcut = shortcutFor(
      event.key,
      isTypingTarget(event.target),
      event.ctrlKey || event.metaKey || event.altKey
    );
    if (shortcut.kind === "none") {
      return;
    }
    event.preventDefault();
    if (shortcut.kind === "close") {
      close();
      searchRef.current?.blur();
    } else if (shortcut.kind === "search") {
      searchRef.current?.focus();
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
  }, []);

  return (
    <div className="relative isolate h-dvh w-full overflow-hidden bg-map-surface">
      <div className="pointer-events-none absolute inset-x-0 top-0 flex p-3 sm:p-4">
        <RoadmapToolbar
          activeCategories={filter.categories}
          categories={FILTER_CATEGORIES}
          onQueryChange={(query) => {
            setFilter((current) => ({ ...current, query }));
          }}
          onSelect={select}
          onToggleCategory={(category) => {
            setFilter((current) => toggleCategory(current, category));
          }}
          query={filter.query}
          results={results}
          searchRef={searchRef}
          showsResults={
            filter.query.trim() !== "" && selectedNode === undefined
          }
          summary={summarizeProgress(progress, ALL_IDS)}
        />
      </div>

      <div className="absolute inset-0 -z-10">
        <RoadmapMap
          dimmed={dimmed}
          layout={LAYOUT}
          onSelect={select}
          onViewChange={setView}
          progress={progress}
          selectedId={selectedId}
          svgRef={svgRef}
          trackLabels={TRACK_LABELS}
          view={view}
        />
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 flex flex-col gap-2 p-3 sm:p-4">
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

      {selectedNode !== undefined && (
        <div className="pointer-events-none absolute inset-x-0 top-9/20 bottom-0 flex flex-col justify-end p-3 md:inset-y-0 md:right-0 md:left-auto md:w-104 md:justify-start md:p-4">
          <NodeDetail
            focusesHeading={focusesDetail}
            key={selectedNode.id}
            categoryLabel={CATEGORY_LABELS.get(selectedNode.category) ?? ""}
            trackLabel={TRACK_LABELS.get(selectedNode.track) ?? ""}
            groups={linkedGroups(connectionsOf(selectedNode.id, EDGES), NODES)}
            node={selectedNode}
            onClose={close}
            onSelect={select}
            onStatusChange={(status: Status) => {
              progressStore.setStatus(selectedNode.id, status);
            }}
            status={statusOf(progress, selectedNode.id)}
            statusOf={(id) => statusOf(progress, id)}
          />
        </div>
      )}
    </div>
  );
};
