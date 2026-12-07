import { CategoryDot } from "./category-dot.tsx";
import type { RoadmapNode } from "./graph.ts";
import { PAGE_COPY } from "./roadmap-ui.content.ts";

const MAX_RESULTS = 6;

/** The items the search finds, each opening its detail when chosen. */
export const SearchResults = ({
  onSelect,
  results,
  showsResults,
}: {
  readonly onSelect: (id: string) => void;
  readonly results: readonly RoadmapNode[];
  readonly showsResults: boolean;
}) => (
  <div aria-live="polite" hidden={!showsResults}>
    <p className="sr-only">{results.length} 件見つかりました</p>
    <p className="text-sm text-muted-foreground" hidden={results.length > 0}>
      {PAGE_COPY.emptyResults}
    </p>
    <ul className="flex max-h-56 flex-col overflow-y-auto">
      {results.slice(0, MAX_RESULTS).map((node) => (
        <li key={node.id}>
          <button
            className="flex min-h-10 w-full items-center gap-2.5 rounded-md px-2 text-left text-sm transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            onClick={() => {
              onSelect(node.id);
            }}
            type="button"
          >
            <CategoryDot category={node.category} />
            {node.title}
          </button>
        </li>
      ))}
    </ul>
  </div>
);
