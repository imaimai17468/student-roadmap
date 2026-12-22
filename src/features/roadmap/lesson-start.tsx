import type { ReactNode, Ref } from "react";
import { Button } from "@/shared/ui/button";
import type { LessonAccess } from "./lesson-access.ts";
import { LessonPreviewHint } from "./lesson-preview-hint.tsx";
import type { Status } from "./progress.ts";
import { LESSON_COPY, STATUS_LABELS } from "./roadmap-ui.content.ts";

const PREVIEW_HINT_ID = "lesson-preview-hint";

/** The look, the name and the description of the button for each way of reading. */
const START_BUTTON = {
  preview: {
    describedBy: PREVIEW_HINT_ID,
    label: LESSON_COPY.readAhead,
    variant: "secondary",
  },
  recorded: {
    describedBy: undefined,
    label: LESSON_COPY.start,
    variant: "default",
  },
} as const satisfies Record<
  LessonAccess,
  {
    readonly describedBy: string | undefined;
    readonly label: string;
    readonly variant: "default" | "secondary";
  }
>;

interface LessonStartProps {
  /** Whether the lesson counts in the progress or is only read ahead. */
  readonly access: LessonAccess;
  /** Names of the steps to complete before the lesson counts, named under a preview. */
  readonly blockers: readonly string[];
  readonly onStart: () => void;
  /** The control that saves the lesson to read later, beside the one that opens it. */
  readonly readLaterControl: ReactNode;
  readonly startButtonRef: Ref<HTMLButtonElement>;
  readonly status: Status;
}

/**
 * A dialog item's control: the button that opens its lesson, to be completed
 * or, while the item is locked, to be read ahead.
 */
export const LessonStart = ({
  access,
  blockers,
  onStart,
  readLaterControl,
  startButtonRef,
  status,
}: LessonStartProps) => {
  const button = START_BUTTON[access];
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold tracking-wider text-muted-foreground">
        進み具合：{STATUS_LABELS.dialog[status]}
      </p>
      {access === "preview" && (
        <LessonPreviewHint blockers={blockers} id={PREVIEW_HINT_ID} />
      )}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          aria-describedby={button.describedBy}
          onClick={onStart}
          ref={startButtonRef}
          size="lg"
          variant={button.variant}
        >
          {button.label}
        </Button>
        {readLaterControl}
      </div>
    </div>
  );
};
