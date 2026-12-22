import { describe, expect, it } from "vite-plus/test";
import type { NodeMode } from "./graph.ts";
import type { Status } from "./progress.ts";
import { decodeProgress, STATUSES_OF_KIND, statusOf } from "./progress.ts";
import { statusMarkOf } from "./status-mark.ts";

/** The statuses each kind of item can show on the map. */
const SHOWN_STATUSES = {
  dialog: ["todo", "doing", "done"],
  ...STATUSES_OF_KIND,
} satisfies Record<NodeMode["kind"], readonly Status[]>;

const KINDS = ["dialog", "progress", "reflection"] satisfies NodeMode["kind"][];

const marksOf = (kind: NodeMode["kind"]) =>
  SHOWN_STATUSES[kind].map((status) => statusMarkOf(kind, status));

describe(statusMarkOf, () => {
  it.each([
    ["bubble-empty", "dialog", "todo"],
    ["bubble-half", "dialog", "doing"],
    ["bubble-full", "dialog", "done"],
    ["box-empty", "progress", "todo"],
    ["box-half", "progress", "doing"],
    ["box-full", "progress", "done"],
    ["ring-empty", "reflection", "todo"],
    ["ring-dot", "reflection", "touched"],
  ] satisfies [string, NodeMode["kind"], Status][])(
    "should draw the %s mark when a %s item shows %s",
    (mark, kind, status) => {
      expect(statusMarkOf(kind, status)).toBe(mark);
    }
  );

  it.each(KINDS)(
    "should give each status its own mark when a %s item shows it",
    (kind) => {
      const marks = marksOf(kind);

      expect(new Set(marks).size).toBe(marks.length);
    }
  );

  it("should draw a mark no other kind shares when items differ in kind", () => {
    const marks = KINDS.flatMap(marksOf);

    expect(new Set(marks).size).toBe(marks.length);
  });

  it.each(
    KINDS.flatMap((kind) =>
      (["doing", "done", "touched"] satisfies Status[]).map(
        (status): [Status, NodeMode["kind"]] => [status, kind]
      )
    )
  )(
    "should draw the mark of the status a saved %s reads as when a %s item holds it",
    (status, kind) => {
      const read = statusOf(
        decodeProgress(`{"item":"${status}"}`, {
          kinds: new Map([["item", kind]]),
          mergedInto: new Map(),
        }),
        "item"
      );

      expect(statusMarkOf(kind, status)).toBe(statusMarkOf(kind, read));
    }
  );
});
