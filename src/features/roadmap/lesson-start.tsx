import type { Ref } from "react";
import { Button } from "@/shared/ui/button";
import type { Status } from "./progress.ts";
import {
  LESSON_COPY,
  PICKER_LEGENDS,
  STATUS_LABELS,
} from "./roadmap-ui.content.ts";

interface LessonStartProps {
  readonly onStart: () => void;
  readonly startButtonRef: Ref<HTMLButtonElement>;
  readonly status: Status;
}

/** A dialog item's control: how far it has got, and the button that opens its lesson. */
export const LessonStart = ({
  onStart,
  startButtonRef,
  status,
}: LessonStartProps) => (
  <div className="flex min-h-12 items-center justify-end gap-2.5">
    <p className="text-right text-xs font-semibold tracking-wider text-muted-foreground">
      <span className="inline-block whitespace-nowrap">
        {PICKER_LEGENDS.progress}：
      </span>
      <span className="inline-block whitespace-nowrap">
        {STATUS_LABELS.dialog[status]}
      </span>
    </p>
    <Button onClick={onStart} ref={startButtonRef} size="lg">
      {LESSON_COPY.start}
    </Button>
  </div>
);
