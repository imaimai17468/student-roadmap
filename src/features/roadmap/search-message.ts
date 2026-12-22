import { SEARCH_COPY } from "./node-search.content.ts";
import type { SearchOutcome } from "./node-search.ts";

/** What the line above the results says, and a screen reader hears, for `outcome`. */
export const searchMessageOf = (outcome: SearchOutcome<unknown>): string => {
  if (outcome.kind === "idle") {
    return "";
  }
  if (outcome.kind === "missed") {
    return SEARCH_COPY.missed;
  }
  const { nodes, total } = outcome;
  const unlistedCount = total - nodes.length;
  if (unlistedCount < 1) {
    return `${total}${SEARCH_COPY.countUnit}`;
  }
  return `${total}${SEARCH_COPY.limitedMiddle}${nodes.length}${SEARCH_COPY.limitedEnding}`;
};
