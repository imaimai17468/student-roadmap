import { XIcon } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { CategoryDot } from "./category-dot.tsx";
import type { RoadmapNode } from "./graph.ts";
import type { LinkedGroup } from "./linked-items.ts";
import type { NodeState } from "./lock.ts";
import type { Status } from "./progress.ts";
import { STATUSES } from "./progress.ts";
import {
  LINK_HEADINGS,
  NODE_STATE_LABELS,
  PAGE_COPY,
  STATUS_LABELS,
} from "./roadmap-ui.content.ts";

export interface NodeDetailProps {
  /**
   * Titles of the steps before this item that are not done yet. While any is
   * left, the status picker is disabled and names them.
   */
  readonly blockers: readonly string[];
  readonly categoryLabel: string;
  /** Moves focus to the heading when the panel opens, for a keyboard user. */
  readonly focusesHeading: boolean;
  readonly groups: readonly LinkedGroup[];
  readonly node: RoadmapNode;
  readonly onClose: () => void;
  readonly onSelect: (id: string) => void;
  readonly onStatusChange: (status: Status) => void;
  readonly status: Status;
  readonly stateOf: (id: string) => NodeState;
  readonly trackLabel: string;
}

/**
 * The open item: what it is, the concrete actions it suggests, a status
 * picker that saves on this device, and the items linked to it.
 */
export const NodeDetail = ({
  blockers,
  categoryLabel,
  focusesHeading,
  groups,
  node,
  onClose,
  onSelect,
  onStatusChange,
  status,
  stateOf,
  trackLabel,
}: NodeDetailProps) => (
  <aside
    aria-labelledby="node-detail-title"
    className="pointer-events-auto flex max-h-full flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground"
  >
    <div className="flex items-start justify-between gap-3 border-b px-5 pt-4 pb-3">
      <div className="flex min-w-0 flex-col gap-1">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
          <CategoryDot category={node.category} />
          <span>
            {categoryLabel} / {trackLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span>目安：{node.timing}</span>
        </p>
        <h2
          className="text-lg leading-snug font-bold tracking-tight outline-none"
          id="node-detail-title"
          ref={(element) => {
            if (focusesHeading) {
              element?.focus();
            }
          }}
          tabIndex={-1}
        >
          {node.title}
        </h2>
      </div>
      <Button
        aria-label="詳細を閉じる"
        onClick={onClose}
        size="icon"
        variant="ghost"
      >
        <XIcon />
      </Button>
    </div>

    <div className="flex flex-col gap-5 overflow-y-auto overscroll-contain px-5 pt-4 pb-6">
      <p className="text-sm leading-relaxed">{node.summary}</p>

      <fieldset className="flex flex-col gap-2" disabled={blockers.length > 0}>
        <legend className="pb-2 text-xs font-semibold tracking-wider text-muted-foreground">
          進み具合（この端末に保存）
        </legend>
        {blockers.length > 0 && (
          <p className="text-sm text-muted-foreground">
            {blockers.map((title) => `「${title}」`).join("と")}
            {PAGE_COPY.lockedHintEnding}
          </p>
        )}
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
          {STATUSES.map((option) => (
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
                {STATUS_LABELS[option]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <section className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold">具体的な行動</h3>
        <ol className="flex list-decimal flex-col gap-2 pl-5 text-sm leading-relaxed marker:text-muted-foreground">
          {node.actions.map((action) => (
            <li key={action}>{action}</li>
          ))}
        </ol>
      </section>

      {groups.map((group) => (
        <section className="flex flex-col gap-2" key={group.kind}>
          <h3 className="text-sm font-semibold">{LINK_HEADINGS[group.kind]}</h3>
          <ul className="flex flex-col gap-1">
            {group.items.map((item) => (
              <li key={item.id}>
                <button
                  className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  onClick={() => {
                    onSelect(item.id);
                  }}
                  type="button"
                >
                  <CategoryDot category={item.category} />
                  <span className="flex-1">{item.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {NODE_STATE_LABELS[stateOf(item.id)]}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </aside>
);
