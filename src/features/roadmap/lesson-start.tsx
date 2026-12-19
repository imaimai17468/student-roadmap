import type { Ref } from "react";
import { Button } from "@/shared/ui/button";
import { LockHint } from "./lock-hint.tsx";
import type { Status } from "./progress.ts";
import { LESSON_COPY, STATUS_LABELS } from "./roadmap-ui.content.ts";

export interface LessonStartProps {
  /**
   * Titles of the steps before this item that are not done yet. While any is
   * left, the control is disabled and names them.
   */
  readonly blockers: readonly string[];
  readonly onStart: () => void;
  readonly startButtonRef: Ref<HTMLButtonElement>;
  readonly status: Status;
}

/** A dialog item's control: the button that opens its lesson. */
export const LessonStart = ({
  blockers,
  onStart,
  startButtonRef,
  status,
}: LessonStartProps) => (
  <div className="flex flex-col gap-2">
    <p className="text-xs font-semibold tracking-wider text-muted-foreground">
      進み具合：{STATUS_LABELS.dialog[status]}
    </p>
    <LockHint blockers={blockers} kind="dialog" />
    <Button
      className="self-start"
      disabled={blockers.length > 0}
      onClick={onStart}
      ref={startButtonRef}
      size="lg"
    >
      {LESSON_COPY.start}
    </Button>
  </div>
);
