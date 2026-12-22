import { Button } from "@/shared/ui/button";
import {
  START_ACTION_LABELS,
  START_GUIDE_COPY,
} from "./start-guide.content.ts";
import type { StartEntry } from "./start-guide.ts";

interface StartCardProps {
  readonly entry: StartEntry;
  /** Whether the lesson opened last was this card's, which it grows into and returns to. */
  readonly leadsLesson: boolean;
  /** The id of the text saying what reading ahead means. */
  readonly noteId: string;
  readonly onRead: (id: string) => void;
  /** Leaves the guide for the box keyed by its argument. */
  readonly onShowOnMap: (key: string) => void;
}

/** The names under which the lesson's transition moves a card's parts, as it moves the detail panel's. */
const LESSON_PARTS = {
  false: {
    actions: {},
    body: {},
    kind: {},
    meta: {},
    surface: {},
    title: {},
  },
  true: {
    actions: { "data-detail-part": "actions" },
    body: { "data-detail-part": "body" },
    kind: { "data-detail-part": "kind" },
    meta: { "data-detail-part": "meta" },
    surface: { "data-lesson-surface": "" },
    title: { "data-lesson-title": "" },
  },
};

const titleIdOf = (id: string) => `start-card-${id}`;

/**
 * An item the reader can start from: what it is, where it belongs, and the
 * buttons that read it and show it on the map. A ToDo has nothing to read,
 * and its details are on the map, so one button does for both.
 */
export const StartCard = ({
  entry,
  leadsLesson,
  noteId,
  onRead,
  onShowOnMap,
}: StartCardProps) => {
  const parts = LESSON_PARTS[`${leadsLesson}`];
  const titleId = titleIdOf(entry.id);
  const showOnMap = () => {
    onShowOnMap(entry.key);
  };
  const act = {
    detail: showOnMap,
    read: () => {
      onRead(entry.id);
    },
    readAhead: () => {
      onRead(entry.id);
    },
  }[entry.action];
  const describedBy = {
    detail: titleId,
    read: titleId,
    readAhead: `${titleId} ${noteId}`,
  }[entry.action];
  return (
    <li
      aria-labelledby={titleId}
      className="row-span-4 grid grid-rows-subgrid gap-y-2 rounded-xl border bg-card p-4"
      {...parts.surface}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3
          className="w-fit leading-snug font-bold tracking-tight"
          id={titleId}
          {...parts.title}
        >
          {entry.title}
        </h3>
        <span
          className="shrink-0 text-xs text-muted-foreground"
          {...parts.kind}
        >
          {entry.kindLabel}
        </span>
      </div>
      <p
        className="text-xs leading-relaxed text-muted-foreground"
        {...parts.meta}
      >
        {entry.path.join(" › ")}
      </p>
      <p className="line-clamp-7 text-sm leading-relaxed" {...parts.body}>
        {entry.summary}
      </p>
      <div
        className="flex flex-wrap items-center gap-x-1 gap-y-2 pt-1"
        {...parts.actions}
      >
        <Button
          aria-describedby={describedBy}
          data-start-action={entry.id}
          onClick={act}
          size="sm"
          variant="secondary"
        >
          {START_ACTION_LABELS[entry.action]}
        </Button>
        {entry.action !== "detail" && (
          <Button
            aria-describedby={titleId}
            onClick={showOnMap}
            size="sm"
            variant="quiet"
          >
            {START_GUIDE_COPY.showOnMap}
          </Button>
        )}
      </div>
    </li>
  );
};
