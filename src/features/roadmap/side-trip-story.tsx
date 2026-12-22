import { Button } from "@/shared/ui/button";
import type { GuideCardProps } from "./guide-card.ts";
import { SIDE_TRIP_TITLE_ID } from "./guide-card.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";
import { SIDE_TRIP_COPY } from "./side-trip.content.ts";
import { START_ACTION_LABELS } from "./start-guide.content.ts";
import type { StartEntry } from "./start-guide.ts";

interface SideTripStoryProps extends GuideCardProps {
  readonly onAnother: () => void;
}

const NOTE_ID = "side-trip-note";

const READ_DESCRIPTIONS = {
  detail: SIDE_TRIP_TITLE_ID,
  read: SIDE_TRIP_TITLE_ID,
  readAhead: `${SIDE_TRIP_TITLE_ID} ${NOTE_ID}`,
} satisfies Record<StartEntry["action"], string>;

/**
 * The one lesson a side trip shows, and the buttons that read it, change it
 * for another, show it on the map and save it to read later. The buttons stay
 * where they are while the lesson changes, so 「別の話」 can be pressed again in
 * place, and a screen reader hears the lesson that came.
 */
export const SideTripStory = ({
  entry,
  onAnother,
  onRead,
  onShowOnMap,
  readLaterControl,
}: SideTripStoryProps) => (
  <article
    aria-labelledby={SIDE_TRIP_TITLE_ID}
    className="relative flex flex-1 flex-col gap-6 rounded-xl border bg-card p-4 sm:p-8"
    data-lesson-surface=""
  >
    <div aria-live="polite" className="flex-1">
      <div
        className="flex flex-col gap-3"
        data-side-trip-story=""
        key={entry.id}
      >
        <p
          className="pr-8 text-xs leading-relaxed text-muted-foreground"
          data-detail-part="meta"
        >
          {entry.path.join(" › ")}
        </p>
        <h3
          className="w-fit text-2xl leading-snug font-bold tracking-tight sm:text-3xl"
          data-lesson-title=""
          id={SIDE_TRIP_TITLE_ID}
        >
          {entry.title}
        </h3>
        <p className="max-w-prose leading-relaxed" data-detail-part="body">
          {entry.summary}
        </p>
      </div>
    </div>
    <div
      className="absolute top-1.5 right-2 sm:top-5 sm:right-6"
      data-detail-part="kind"
    >
      {readLaterControl}
    </div>
    <div className="flex flex-col gap-3" data-detail-part="actions">
      {entry.action === "readAhead" && (
        <p
          className="text-xs leading-relaxed text-muted-foreground"
          id={NOTE_ID}
        >
          {LESSON_COPY.previewNote}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
        <Button
          aria-describedby={READ_DESCRIPTIONS[entry.action]}
          data-start-action={entry.id}
          onClick={() => {
            onRead(entry.id);
          }}
        >
          {START_ACTION_LABELS[entry.action]}
        </Button>
        <Button onClick={onAnother} variant="secondary">
          {SIDE_TRIP_COPY.another}
        </Button>
        <Button
          aria-describedby={SIDE_TRIP_TITLE_ID}
          onClick={() => {
            onShowOnMap(entry.key);
          }}
          size="sm"
          variant="quiet"
        >
          {SIDE_TRIP_COPY.showOnMap}
        </Button>
      </div>
    </div>
  </article>
);
