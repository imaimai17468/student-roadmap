import type { MarkedKind } from "./graph.ts";
import { LockHint } from "./lock-hint.tsx";
import type { Status } from "./progress.ts";
import { STATUSES_OF_KIND } from "./progress.ts";
import { PICKER_LEGENDS, STATUS_LABELS } from "./roadmap-ui.content.ts";

export interface StatusPickerProps {
  /**
   * Titles of the steps before this item that are not done yet. While any is
   * left, the control is disabled and names them.
   */
  readonly blockers: readonly string[];
  /** The kind of the item, which decides the statuses offered and their names. */
  readonly kind: MarkedKind;
  readonly onStatusChange: (status: Status) => void;
  readonly status: Status;
}

/** A progress or reflection item's control: the student picks its status. */
export const StatusPicker = ({
  blockers,
  kind,
  onStatusChange,
  status,
}: StatusPickerProps) => (
  <fieldset className="flex flex-col gap-2" disabled={blockers.length > 0}>
    <legend className="pb-2 text-xs font-semibold tracking-wider text-muted-foreground">
      {PICKER_LEGENDS[kind]}
    </legend>
    <LockHint blockers={blockers} kind={kind} />
    <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-lg bg-muted p-1">
      {STATUSES_OF_KIND[kind].map((option) => (
        <label className="relative" key={option}>
          <input
            checked={option === status}
            className="peer sr-only"
            name="node-status"
            onChange={() => {
              onStatusChange(option);
            }}
            type="radio"
            value={option}
          />
          <span className="flex min-h-10 cursor-pointer items-center justify-center rounded-md text-sm font-medium text-muted-foreground transition-colors peer-checked:bg-card peer-checked:text-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-not-allowed peer-disabled:opacity-50">
            {STATUS_LABELS[kind][option]}
          </span>
        </label>
      ))}
    </div>
  </fieldset>
);
