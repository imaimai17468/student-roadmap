import { LESSON_COPY } from "./roadmap-ui.content.ts";

/**
 * Says that a lesson can be read before it is unlocked, and names the items
 * to complete for it to count, each already in brackets and led by its
 * joining word.
 */
export const LessonPreviewHint = ({
  blockers,
  id,
}: {
  readonly blockers: readonly string[];
  readonly id: string;
}) => (
  <div
    className="flex flex-col gap-1 text-sm leading-relaxed text-muted-foreground"
    id={id}
  >
    <p>{LESSON_COPY.previewNote}</p>
    <p>
      {LESSON_COPY.previewBlockers}
      {blockers.join("")}
    </p>
  </div>
);
