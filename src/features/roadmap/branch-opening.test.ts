import { describe, expect, it } from "vite-plus/test";
import type { BranchOpenCause, BranchOpening } from "./branch-opening.ts";
import { NO_OPENING, openCauseOf, openingOf } from "./branch-opening.ts";
import type { BranchMark } from "./shown-map.ts";

const OPEN: BranchMark = { kind: "open" };
const CLOSED: BranchMark = { hidden: 2, kind: "closed" };
const SIMPLIFIED: BranchMark = { depth: 1, hidden: 2, kind: "simplified" };

const marks = (...entries: [string, BranchMark][]) => new Map(entries);

describe(openingOf, () => {
  it("should name with their cause the boxes drawn open after the change when they were not before it", () => {
    expect(
      openingOf(
        "completed",
        marks(["root", OPEN], ["area", CLOSED]),
        marks(["root", OPEN], ["area", OPEN], ["topic", OPEN])
      )
    ).toStrictEqual({
      cause: "completed",
      keys: new Set(["area", "topic"]),
      kind: "opened",
    });
  });

  it.each([
    ["nothing changed", marks(["area", OPEN]), marks(["area", OPEN])],
    ["a branch closed", marks(["area", OPEN]), marks(["area", CLOSED])],
    [
      "the zoom simplifies the branch that opened",
      marks(["area", CLOSED]),
      marks(["area", SIMPLIFIED]),
    ],
  ])("should open nothing when %s", (_, before, after) => {
    expect(openingOf("manual", before, after)).toBe(NO_OPENING);
  });

  it("should open nothing when the change had no cause", () => {
    expect(openingOf("none", marks(), marks(["area", OPEN]))).toBe(NO_OPENING);
  });
});

describe(openCauseOf, () => {
  const opening = openingOf("expanded", marks(), marks(["area", OPEN]));

  it.each([
    ["a box whose branch the change opened", opening, "area", "expanded"],
    ["a box whose branch the change left", opening, "topic", "none"],
    ["any box when nothing opened", NO_OPENING, "area", "none"],
  ] satisfies [string, BranchOpening, string, BranchOpenCause | "none"][])(
    "should tell what opened the branch when the box is %s",
    (_, shown, key, cause) => {
      expect(openCauseOf(shown, key)).toBe(cause);
    }
  );
});
