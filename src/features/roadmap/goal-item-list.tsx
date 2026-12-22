import type { SearchResult } from "./search-result.ts";

/** One part of what leads to a goal: what it is headed with and its items. */
interface GoalSection {
  readonly items: readonly SearchResult[];
  readonly label: string;
}

interface GoalItemListProps {
  /** Called with the key of the box the item picked is opened at. */
  readonly onShowOnMap: (key: string) => void;
  readonly sections: readonly GoalSection[];
}

/**
 * The items that lead to a goal, under a heading for each part, close enough
 * together to be looked over at once: each is its title, the item it belongs
 * under, what it is and how far the reader has come with it. The parts flow
 * into two columns where there is room, and none is split between them.
 */
export const GoalItemList = ({ onShowOnMap, sections }: GoalItemListProps) => (
  <div className="gap-6 md:columns-2">
    {sections.map(({ items, label }) => (
      <section
        aria-label={label}
        className="break-inside-avoid pb-4"
        key={label}
      >
        <h3 className="py-1 text-sm font-bold">{label}</h3>
        <ul className="-mx-3 grid" data-goal-items="">
          {items.map((item) => (
            <li className="col-span-full grid grid-cols-subgrid" key={item.key}>
              <button
                aria-describedby={`goal-item-meta-${item.key}`}
                aria-labelledby={`goal-item-title-${item.key}`}
                className="col-span-full grid cursor-pointer grid-cols-subgrid items-baseline gap-x-3 rounded-lg px-3 py-1.5 text-left leading-snug outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:py-1"
                data-goal-item=""
                onClick={() => {
                  onShowOnMap(item.key);
                }}
                type="button"
              >
                <span
                  className="col-span-full text-sm font-medium text-balance sm:col-span-1"
                  id={`goal-item-title-${item.key}`}
                >
                  {item.title}
                </span>
                <span
                  className="col-span-full grid grid-cols-subgrid text-xs text-muted-foreground sm:col-span-2"
                  id={`goal-item-meta-${item.key}`}
                >
                  <span>{item.path.at(-1)}</span>
                  <span>
                    {item.kindLabel}・{item.stateLabel}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
);
