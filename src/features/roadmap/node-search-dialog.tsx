import { XIcon } from "lucide-react";
import type { KeyboardEvent } from "react";
import { useMemo, useRef, useState } from "react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import type { RoadmapNode } from "./graph.ts";
import { MapDialog } from "./map-dialog.tsx";
import { showModalFocusing } from "./modal-dialog.ts";
import { SEARCH_ALIASES, SEARCH_COPY } from "./node-search.content.ts";
import { searchIndexOf, searchNodes } from "./node-search.ts";
import { SEARCH_LIMIT } from "./node-search.tuning.ts";
import { searchKeyActionFor } from "./search-keys.ts";
import { searchMessageOf } from "./search-message.ts";
import { SearchResultOption } from "./search-result-option.tsx";
import type { ResultSources } from "./search-result.ts";
import { resultsOf } from "./search-result.ts";
import { START_GUIDE_COPY } from "./start-guide.content.ts";

interface NodeSearchDialogProps extends ResultSources {
  readonly nodes: readonly RoadmapNode[];
  readonly onClose: () => void;
  /** Opens the box keyed by its argument, once a result is picked. */
  readonly onPick: (key: string) => void;
  /** Leaves the search for the guide to where to start, offered where nothing matches. */
  readonly onStartGuide: () => void;
}

const LIST_ID = "node-search-results";

const optionIdOf = (index: number) => `node-search-result-${index}`;

const showModal = showModalFocusing("input");

/**
 * The search over the map: a field, and under it the items that match, of
 * which one is the current one while focus stays in the field. Escape and the
 * close button put it away, and so does a press outside the dialog where the
 * browser reads `closedby`.
 */
export const NodeSearchDialog = ({
  nodes,
  onClose,
  onPick,
  onStartGuide,
  ...sources
}: NodeSearchDialogProps) => {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement | null>(null);
  const index = useMemo(() => searchIndexOf(nodes, SEARCH_ALIASES), [nodes]);
  const outcome = useMemo(
    () => searchNodes(index, query, SEARCH_LIMIT),
    [index, query]
  );
  const results = resultsOf(outcome, sources);
  const hasResults = results.length > 0;

  const pick = (picked: number) => {
    const result = results[picked];
    if (result !== undefined) {
      onPick(result.key);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const action = searchKeyActionFor(
      event.nativeEvent,
      active,
      results.length
    );
    if (action.kind === "leave") {
      return;
    }
    event.preventDefault();
    if (action.kind === "pick") {
      pick(action.index);
      return;
    }
    setActive(action.index);
    listRef.current?.children[action.index]?.scrollIntoView({
      block: "nearest",
    });
  };

  return (
    <MapDialog
      aria-labelledby="node-search-label"
      data-node-search=""
      onClose={onClose}
      ref={showModal}
    >
      <div className="flex flex-col">
        <div className="flex items-center justify-between gap-3 pt-2 pr-2 pl-5">
          <label
            className="text-sm font-semibold"
            htmlFor="node-search-field"
            id="node-search-label"
          >
            {SEARCH_COPY.label}
          </label>
          <Button
            aria-label={SEARCH_COPY.close}
            onClick={onClose}
            size="icon"
            variant="ghost"
          >
            <XIcon />
          </Button>
        </div>
        <div className="px-5 pt-1 pb-5">
          <Input
            aria-autocomplete="list"
            aria-controls={LIST_ID}
            aria-expanded={hasResults}
            {...(hasResults && {
              "aria-activedescendant": optionIdOf(active),
            })}
            autoComplete="off"
            className="h-11"
            id="node-search-field"
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
              listRef.current?.scrollTo({ top: 0 });
            }}
            onKeyDown={handleKeyDown}
            placeholder={SEARCH_COPY.placeholder}
            role="combobox"
            spellCheck={false}
            value={query}
          />
        </div>
        <div
          className="flex flex-col"
          data-outcome={outcome.kind}
          data-search-results=""
        >
          <output className="px-5 text-xs text-muted-foreground not-empty:pt-3 not-empty:pb-1">
            {searchMessageOf(outcome)}
          </output>
          {outcome.kind === "missed" && (
            <div className="px-5 pt-2">
              <Button onClick={onStartGuide} size="sm" variant="secondary">
                {START_GUIDE_COPY.label}
              </Button>
            </div>
          )}
          {hasResults && (
            <div
              aria-label={SEARCH_COPY.resultsLabel}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2"
              id={LIST_ID}
              onMouseDown={(event) => {
                event.preventDefault();
              }}
              ref={listRef}
              role="listbox"
              tabIndex={-1}
            >
              {results.map((result, at) => (
                <SearchResultOption
                  id={optionIdOf(at)}
                  isActive={at === active}
                  key={result.key}
                  onActivate={() => {
                    setActive(at);
                  }}
                  onPick={() => {
                    pick(at);
                  }}
                  result={result}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </MapDialog>
  );
};
