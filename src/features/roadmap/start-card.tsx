import { Button } from "@/shared/ui/button";
import type { GuideCardProps } from "./guide-card.ts";
import { cardTitleIdOf } from "./guide-card.ts";
import {
  START_ACTION_LABELS,
  START_GUIDE_COPY,
} from "./start-guide.content.ts";

interface StartCardProps extends GuideCardProps {
  /** Whether the lesson opened last was this card's, which it grows into and returns to. */
  readonly leadsLesson: boolean;
  /** The id of the text saying what reading ahead means. */
  readonly noteId: string;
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

/**
 * An item the reader can start from: what it is, where it belongs, and the
 * buttons that read it, show it on the map and save it to read later. A ToDo
 * has nothing to read or to save for later, and its details are on the map, so
 * it has one button, which shows it there.
 */
export const StartCard = ({
  entry,
  leadsLesson,
  noteId,
  onRead,
  onShowOnMap,
  readLaterControl,
}: StartCardProps) => {
  const parts = LESSON_PARTS[`${leadsLesson}`];
  const titleId = cardTitleIdOf(entry.id);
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
        <div className="flex shrink-0 items-baseline gap-2" {...parts.kind}>
          <span className="text-xs text-muted-foreground">
            {entry.kindLabel}
          </span>
          {entry.action !== "detail" && (
            <div className="-my-2 -mr-2 self-center">{readLaterControl}</div>
          )}
        </div>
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
