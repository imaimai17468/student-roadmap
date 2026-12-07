import { SearchIcon, XIcon } from "lucide-react";
import type { RefObject } from "react";
import { CategoryDot } from "./category-dot.tsx";
import type { Category, CategoryId, RoadmapNode } from "./graph.ts";
import type { ProgressSummary } from "./progress.ts";
import { PAGE_COPY } from "./roadmap-ui.content.ts";
import { SearchResults } from "./search-results.tsx";

export interface RoadmapToolbarProps {
  readonly activeCategories: ReadonlySet<CategoryId>;
  readonly categories: readonly Category[];
  readonly onQueryChange: (query: string) => void;
  readonly onSelect: (id: string) => void;
  readonly onToggleCategory: (category: CategoryId) => void;
  readonly query: string;
  readonly results: readonly RoadmapNode[];
  readonly searchRef: RefObject<HTMLInputElement | null>;
  readonly showsResults: boolean;
  readonly summary: ProgressSummary;
}

export const RoadmapToolbar = ({
  activeCategories,
  categories,
  onQueryChange,
  onSelect,
  onToggleCategory,
  query,
  results,
  searchRef,
  showsResults,
  summary,
}: RoadmapToolbarProps) => (
  <header className="pointer-events-auto flex w-full max-w-md flex-col gap-3 rounded-2xl border bg-card px-4 py-3 text-card-foreground">
    <div className="flex items-baseline justify-between gap-3">
      <h1 className="text-base font-bold tracking-tight sm:text-lg">
        {PAGE_COPY.title}
      </h1>
      <p className="font-mono text-xs text-muted-foreground tabular-nums">
        完了 {summary.done}・進行中 {summary.doing} / {summary.total}
      </p>
    </div>

    <div className="flex flex-col gap-2">
      <label className="sr-only" htmlFor="roadmap-search">
        {PAGE_COPY.searchLabel}
      </label>
      <div className="relative flex items-center">
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute left-3 size-4 text-muted-foreground"
        />
        <input
          autoComplete="off"
          className="h-10 w-full rounded-lg border border-input bg-background pr-10 pl-9 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
          enterKeyHint="search"
          id="roadmap-search"
          onChange={(event) => {
            onQueryChange(event.target.value);
          }}
          placeholder={PAGE_COPY.searchPlaceholder}
          ref={searchRef}
          type="text"
          value={query}
        />
        <button
          aria-label="検索語を消す"
          className="absolute right-1 flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:invisible"
          disabled={query === ""}
          onClick={() => {
            onQueryChange("");
            searchRef.current?.focus();
          }}
          type="button"
        >
          <XIcon className="size-4" />
        </button>
      </div>
      <SearchResults
        onSelect={onSelect}
        results={results}
        showsResults={showsResults}
      />
    </div>

    <ul
      aria-label="カテゴリで絞り込む"
      className="-mx-4 flex scrollbar-thin gap-1.5 overflow-x-auto px-4 pb-1"
    >
      {categories.map((category) => (
        <li className="shrink-0" key={category.id}>
          <button
            aria-pressed={activeCategories.has(category.id)}
            className="flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium whitespace-nowrap transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
            onClick={() => {
              onToggleCategory(category.id);
            }}
            type="button"
          >
            <CategoryDot category={category.id} />
            {category.label}
          </button>
        </li>
      ))}
    </ul>
  </header>
);
