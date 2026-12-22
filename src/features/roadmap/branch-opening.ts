import { Array, Match, Option } from "effect";
import type { BranchMark } from "./shown-map.ts";

/**
 * Why a branch opened: its item became complete, the reader opened it, or
 * 「すべて展開」 opened every branch.
 */
export type BranchOpenCause = "completed" | "manual" | "expanded";

/** The branches the last change to the map opened, and what opened them. */
export type BranchOpening =
  | { readonly kind: "none" }
  | {
      readonly kind: "opened";
      readonly cause: BranchOpenCause;
      /** The keys of the boxes whose branches opened. */
      readonly keys: ReadonlySet<string>;
    };

export const NO_OPENING: BranchOpening = { kind: "none" };

/**
 * The branches the map draws open under the marks `after` and did not under
 * `before`, opened by `cause`, or no opening where none of them opened or
 * the change had no cause.
 */
export const openingOf = (
  cause: BranchOpenCause | "none",
  before: ReadonlyMap<string, BranchMark>,
  after: ReadonlyMap<string, BranchMark>
): BranchOpening => {
  if (cause === "none") {
    return NO_OPENING;
  }
  return Array.match(
    [...after].flatMap(([key, mark]) => {
      const wasOpen = Option.exists(
        Option.fromNullishOr(before.get(key)),
        (earlier) => earlier.kind === "open"
      );
      if (mark.kind === "open" && !wasOpen) {
        return [key];
      }
      return [];
    }),
    {
      onEmpty: () => NO_OPENING,
      onNonEmpty: (keys) => ({ cause, keys: new Set(keys), kind: "opened" }),
    }
  );
};

/** What opened the branch of the box keyed `key` in `opening`, or none. */
export const openCauseOf = (
  opening: BranchOpening,
  key: string
): BranchOpenCause | "none" =>
  Match.value(opening).pipe(
    Match.discriminatorsExhaustive("kind")({
      none: (): BranchOpenCause | "none" => "none",
      opened: ({ cause, keys }) => {
        if (keys.has(key)) {
          return cause;
        }
        return "none";
      },
    })
  );
