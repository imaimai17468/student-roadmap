import type { ReactNode, Ref } from "react";
import { Button } from "@/shared/ui/button";
import type { Status } from "./progress.ts";
import { LESSON_COPY, STATUS_LABELS } from "./roadmap-ui.content.ts";

interface LessonStartProps {
  readonly onStart: () => void;
  /** The control that saves the lesson to read later, beside the one that opens it. */
  readonly readLaterControl: ReactNode;
  /** The control that shares the item, beside the one that saves it. */
  readonly shareControl: ReactNode;
  readonly startButtonRef: Ref<HTMLButtonElement>;
  readonly status: Status;
}

/** A dialog item's control: how far it has got, and the button that opens its lesson. */
export const LessonStart = ({
  onStart,
  readLaterControl,
  shareControl,
  startButtonRef,
  status,
}: LessonStartProps) => (
  <div className="flex flex-col gap-2">
    <p className="text-xs font-semibold tracking-wider text-muted-foreground">
      進み具合：{STATUS_LABELS.dialog[status]}
    </p>
    <Button
      className="self-start"
      onClick={onStart}
      ref={startButtonRef}
      size="lg"
    >
      {LESSON_COPY.start}
    </Button>
    <div className="-ml-4 flex flex-wrap items-center">
      {readLaterControl}
      {shareControl}
    </div>
  </div>
);
