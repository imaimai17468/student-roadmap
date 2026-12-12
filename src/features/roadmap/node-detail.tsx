import { XIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/shared/ui/button";
import { CategoryDot } from "./category-dot.tsx";
import type { RoadmapNode } from "./graph.ts";

/**
 * How much of the panel shows: everything, or the title alone, which is what
 * the panel keeps while it grows into a lesson or shrinks back from one.
 */
export type DetailContent = "full" | "title";

export interface NodeDetailProps {
  /** The control that marks the item or starts its lesson, under the summary. */
  readonly action: ReactNode;
  readonly categoryLabel: string;
  readonly content: DetailContent;
  /** Moves focus to the heading when the panel opens, for a keyboard user. */
  readonly focusesHeading: boolean;
  readonly node: RoadmapNode;
  readonly onClose: () => void;
  readonly trackLabel: string;
}

const focusOnAttach = (element: HTMLElement | null) => {
  element?.focus();
};

// A ref with one identity runs only when the heading is attached, where an
// inline one runs again on every render and pulls focus back from the
// control the reader moved to.
const HEADING_REF = {
  false: undefined,
  true: focusOnAttach,
} satisfies Record<
  `${boolean}`,
  ((element: HTMLElement | null) => void) | undefined
>;

/**
 * The open item: what it is, and the `action` that marks it or starts its
 * lesson.
 */
export const NodeDetail = ({
  action,
  categoryLabel,
  content,
  focusesHeading,
  node,
  onClose,
  trackLabel,
}: NodeDetailProps) => {
  const isFull = content === "full";
  return (
    <aside
      aria-labelledby="node-detail-title"
      className="pointer-events-auto flex max-h-full flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground"
      data-lesson-surface=""
    >
      <div className="flex items-start justify-between gap-3 px-5 pt-4 pb-3">
        <div className="flex min-w-0 flex-col gap-1">
          {isFull && (
            <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
              <CategoryDot category={node.category} />
              <span>
                {categoryLabel} / {trackLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>目安：{node.timing}</span>
            </p>
          )}
          <h2
            className="w-fit text-lg leading-snug font-bold tracking-tight outline-none"
            data-lesson-title=""
            id="node-detail-title"
            ref={HEADING_REF[`${focusesHeading}`]}
            tabIndex={-1}
          >
            {node.title}
          </h2>
        </div>
        {isFull && (
          <Button
            aria-label="詳細を閉じる"
            onClick={onClose}
            size="icon"
            variant="ghost"
          >
            <XIcon />
          </Button>
        )}
      </div>

      {isFull && (
        <div className="flex flex-col gap-5 overflow-y-auto overscroll-contain border-t px-5 pt-4 pb-6">
          <p className="text-sm leading-relaxed">{node.summary}</p>
          {action}
        </div>
      )}
    </aside>
  );
};
