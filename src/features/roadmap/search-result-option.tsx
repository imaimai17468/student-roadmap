import { cn } from "@/shared/lib/utils";
import type { SearchResult } from "./search-result.ts";

interface SearchResultOptionProps {
  readonly id: string;
  readonly isActive: boolean;
  readonly onActivate: () => void;
  readonly onPick: () => void;
  readonly result: SearchResult;
}

/** One result in the list under the search field, which keeps focus while the list is read. */
export const SearchResultOption = ({
  id,
  isActive,
  onActivate,
  onPick,
  result,
}: SearchResultOptionProps) => (
  <div
    aria-selected={isActive}
    className={cn(
      "flex cursor-pointer flex-col gap-0.5 rounded-lg px-3 py-2",
      isActive && "bg-accent"
    )}
    id={id}
    onClick={onPick}
    onPointerMove={onActivate}
    role="option"
    tabIndex={-1}
  >
    <span className="flex items-baseline justify-between gap-3">
      <span className="text-sm font-medium">{result.title}</span>
      <span className="shrink-0 text-xs text-muted-foreground">
        {result.kindLabel}・{result.stateLabel}
      </span>
    </span>
    <span className="text-xs text-muted-foreground">
      {result.path.join(" › ")}
    </span>
  </div>
);
