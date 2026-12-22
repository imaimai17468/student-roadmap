import type { RelatedItem } from "./related-items.ts";
import { RELATED_COPY } from "./roadmap-ui.content.ts";

interface RelatedListProps {
  readonly items: readonly RelatedItem[];
  readonly onShowItem: (item: RelatedItem) => void;
}

/**
 * Other items that meet the one being read, each with where it stands and
 * how the two are connected.
 */
export const RelatedList = ({ items, onShowItem }: RelatedListProps) => (
  <section
    aria-labelledby="related-heading"
    className="flex w-full max-w-160 flex-col gap-1"
  >
    <h3
      className="text-xs font-semibold tracking-wider text-muted-foreground"
      id="related-heading"
    >
      {RELATED_COPY.heading}
    </h3>
    <ul className="flex flex-col">
      {items.map((item) => (
        <li key={item.id}>
          <button
            aria-describedby={`related-place-${item.id} related-reason-${item.id}`}
            aria-labelledby={`related-title-${item.id}`}
            className="group flex w-full cursor-pointer flex-col gap-0.5 py-2 text-left outline-none"
            data-related-id={item.id}
            onClick={() => {
              onShowItem(item);
            }}
            type="button"
          >
            <span
              className="text-xs text-muted-foreground"
              id={`related-place-${item.id}`}
            >
              {item.place.join(" › ")}
            </span>
            <span
              className="w-fit rounded-sm text-sm leading-snug font-medium text-primary underline-offset-4 group-hover:underline group-focus-visible:ring-2 group-focus-visible:ring-ring"
              id={`related-title-${item.id}`}
            >
              {item.title}
            </span>
            <span
              className="text-sm leading-relaxed"
              id={`related-reason-${item.id}`}
            >
              {item.reason}
            </span>
          </button>
        </li>
      ))}
    </ul>
  </section>
);
