import { ExternalLinkIcon, XIcon } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import { Button } from "@/shared/ui/button";
import { CategoryDot } from "./category-dot.tsx";
import { formatPlaceLabel } from "./detail-meta.ts";
import type { CategoryId, RoadmapNode } from "./graph.ts";
import type { OtherPlace } from "./other-places.ts";
import { PAGE_COPY } from "./roadmap-ui.content.ts";
import { ShareItemButton } from "./share-item-button.tsx";
import { itemPath } from "./share-path.ts";

interface NodeDetailProps {
  /** The control that marks the item or starts its lesson, under the summary. */
  readonly action: ReactNode;
  /** The category of the track the open box sits in. */
  readonly category: CategoryId;
  readonly categoryLabel: string;
  /** Moves focus to the heading when the panel opens, for a keyboard user. */
  readonly focusesHeading: boolean;
  readonly node: RoadmapNode;
  readonly onClose: () => void;
  /** Moves the view to the box keyed by its argument. */
  readonly onShowPlace: (key: string) => void;
  /** The item's other boxes, under other parents. */
  readonly otherPlaces: readonly OtherPlace[];
  /** The items related to this one, under everything else, where it has any. */
  readonly related: ReactElement | false;
  /** The control that goes back to the item this one was followed from, over the heading, where it was. */
  readonly returnControl: ReactNode;
  readonly trackLabel: string;
}

// Keeps the external-link icon on the line of the label's last word.
const NO_BREAK_SPACE = "\u00A0";

const focusOnAttach = (element: HTMLElement | null) => {
  element?.focus({ preventScroll: true });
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
 * The open item: what it is, where else on the map it stands, and the
 * `action` that marks it or starts its lesson.
 */
export const NodeDetail = ({
  action,
  category,
  categoryLabel,
  focusesHeading,
  node,
  onClose,
  onShowPlace,
  otherPlaces,
  related,
  returnControl,
  trackLabel,
}: NodeDetailProps) => (
  <aside
    aria-labelledby="node-detail-title"
    className="pointer-events-auto flex max-h-full flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground"
    data-lesson-surface=""
  >
    <div className="flex flex-col px-5 pt-1.5 pb-1.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1 pt-2.5">
          {returnControl}
          <p
            className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground"
            data-detail-part="meta"
          >
            <CategoryDot category={category} />
            <span>
              {formatPlaceLabel(categoryLabel, trackLabel, node.title)}
            </span>
            <span aria-hidden="true">·</span>
            <span>目安：{node.timing}</span>
          </p>
        </div>
        <Button
          aria-label="詳細を閉じる"
          data-detail-part="close"
          onClick={onClose}
          size="icon"
          variant="ghost"
        >
          <XIcon />
        </Button>
      </div>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 pt-1.5">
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
        <div className="shrink-0" data-detail-part="share">
          <ShareItemButton path={itemPath(node.id)} />
        </div>
      </div>
    </div>

    <div
      className="flex flex-col gap-5 overflow-y-auto overscroll-contain border-t px-5 pt-4 pb-6"
      data-detail-part="body"
    >
      <p className="text-sm leading-relaxed">{node.summary}</p>
      {node.links && (
        <section
          aria-labelledby="node-detail-links"
          className="flex flex-col gap-2"
          data-detail-part="links"
        >
          <h3
            className="text-xs font-semibold tracking-wider text-muted-foreground"
            id="node-detail-links"
          >
            {PAGE_COPY.linksHeading}
          </h3>
          <ul className="flex flex-col gap-2 text-sm leading-snug">
            {node.links.map((link) => (
              <li key={link.url}>
                <a
                  className="rounded-sm box-decoration-clone font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                  href={link.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {link.label}
                  {NO_BREAK_SPACE}
                  <ExternalLinkIcon
                    aria-hidden="true"
                    className="inline size-3.5 align-text-bottom"
                  />
                  <span className="sr-only">{PAGE_COPY.opensInNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      {otherPlaces.length > 0 && (
        <ul className="flex flex-col gap-1" data-detail-part="elsewhere">
          {otherPlaces.map((place) => (
            <li key={place.key}>
              <Button
                className="h-auto text-left whitespace-normal"
                onClick={() => {
                  onShowPlace(place.key);
                }}
                variant="link"
              >
                {place.parentName}
                {PAGE_COPY.alsoUnderEnding}
              </Button>
            </li>
          ))}
        </ul>
      )}
      {action}
      {related !== false && (
        <>
          <hr className="-mx-5" />
          {related}
        </>
      )}
    </div>
  </aside>
);
