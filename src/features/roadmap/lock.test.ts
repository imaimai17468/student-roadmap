import { describe, expect, it } from "vite-plus/test";
import type { RoadmapEdge } from "./graph.ts";
import type { Lock } from "./lock.ts";
import { lockedIds, lockOf, nodeStateOf } from "./lock.ts";
import type { Progress } from "./progress.ts";

const edges: readonly RoadmapEdge[] = [
  { from: "start", kind: "next", to: "a" },
  { from: "a", kind: "next", to: "c" },
  { from: "b", kind: "next", to: "c" },
  { from: "a", kind: "either", to: "shared" },
  { from: "b", kind: "either", to: "shared" },
  { from: "start", kind: "next", to: "mixed" },
  { from: "a", kind: "either", to: "mixed" },
];

const progressOf = (entries: Entries): Progress =>
  new Map(Object.entries(entries));

type Entries = Record<string, "doing" | "done">;

const cases: readonly (readonly [string, string, Entries, Lock])[] = [
  ["it has no step before it", "start", {}, { kind: "open" }],
  ["the step before it is done", "a", { start: "done" }, { kind: "open" }],
  [
    "the step before it is only in progress",
    "a",
    { start: "doing" },
    { blockers: ["start"], kind: "locked", needs: "every" },
  ],
  [
    "one of two steps before it is done",
    "c",
    { b: "done" },
    { blockers: ["a"], kind: "locked", needs: "every" },
  ],
  [
    "neither step before it is done",
    "c",
    {},
    { blockers: ["a", "b"], kind: "locked", needs: "every" },
  ],
  [
    "every step before it is done",
    "c",
    { a: "done", b: "done" },
    {
      kind: "open",
    },
  ],
  [
    "none of the parents it is listed under is done",
    "shared",
    { a: "doing" },
    { blockers: ["a", "b"], kind: "locked", needs: "one" },
  ],
  [
    "one of the parents it is listed under is done",
    "shared",
    { b: "done" },
    { kind: "open" },
  ],
  [
    "an either step is done though a next step is not",
    "mixed",
    { a: "done" },
    { kind: "open" },
  ],
  [
    "its next step is done but no either step is",
    "mixed",
    { start: "done" },
    { blockers: ["a"], kind: "locked", needs: "one" },
  ],
  [
    "it was started before a step before it went back",
    "c",
    { c: "doing" },
    { kind: "open" },
  ],
];

describe(lockOf, () => {
  it.each(cases)(
    "should decide whether the item can be started when %s",
    (_label, id, entries, lock) => {
      expect(lockOf(id, edges, progressOf(entries))).toStrictEqual(lock);
    }
  );
});

describe(lockedIds, () => {
  it("should list only the locked items when some steps are done", () => {
    expect([
      ...lockedIds(
        ["start", "a", "b", "c"],
        edges,
        progressOf({ start: "done" })
      ),
    ]).toStrictEqual(["c"]);
  });
});

describe(nodeStateOf, () => {
  it.each([
    ["the item is locked", "todo", true, "locked"],
    ["the item is open", "doing", false, "doing"],
  ] satisfies readonly (readonly [
    string,
    "todo" | "doing",
    boolean,
    string,
  ])[])(
    "should give the state the map shows when %s",
    (_label, status, isLocked, state) => {
      expect(nodeStateOf(status, isLocked)).toBe(state);
    }
  );
});
