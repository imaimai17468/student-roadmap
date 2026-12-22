import { describe, expect, it } from "vite-plus/test";
import { SEARCH_COPY } from "./node-search.content.ts";
import type { SearchOutcome } from "./node-search.ts";
import { searchMessageOf } from "./search-message.ts";

describe(searchMessageOf, () => {
  it.each<readonly [string, SearchOutcome<string>, string]>([
    ["nothing is asked", { kind: "idle" }, ""],
    ["nothing is found", { kind: "missed" }, SEARCH_COPY.missed],
    [
      "every match is listed",
      { kind: "found", nodes: ["a", "b"], total: 2 },
      "2件",
    ],
    [
      "one match is not listed",
      { kind: "found", nodes: ["a", "b"], total: 3 },
      "3件のうち2件を表示しています",
    ],
    [
      "more match than are listed",
      { kind: "found", nodes: ["a", "b"], total: 30 },
      "30件のうち2件を表示しています",
    ],
  ])("should tell the reader the outcome when %s", (_label, outcome, text) => {
    expect(searchMessageOf(outcome)).toBe(text);
  });
});
