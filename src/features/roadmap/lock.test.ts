import { describe, expect, it } from "vite-plus/test";
import type { RoadmapEdge } from "./graph.ts";
import type { Lock } from "./lock.ts";
import { blockerTitles, lockedIds, lockOf, nodeStateOf } from "./lock.ts";
import type { Progress } from "./progress.ts";

const edges: readonly RoadmapEdge[] = [
  { from: "start", kind: "next", to: "a" },
  { from: "a", kind: "next", to: "c" },
  { from: "b", kind: "next", to: "c" },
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
    { blockers: ["start"], kind: "locked" },
  ],
  [
    "one of two steps before it is done",
    "c",
    { b: "done" },
    { blockers: ["a"], kind: "locked" },
  ],
  [
    "neither step before it is done",
    "c",
    {},
    { blockers: ["a", "b"], kind: "locked" },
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

describe(blockerTitles, () => {
  const titles = new Map([
    ["a", { title: "小さく作る" }],
    ["b", { title: "話しかける" }],
  ]);

  it("should name nothing when the item is open", () => {
    expect(blockerTitles({ kind: "open" }, titles)).toStrictEqual([]);
  });

  it("should name each blocker and skip an unknown id when the item is locked", () => {
    expect(
      blockerTitles({ blockers: ["a", "gone", "b"], kind: "locked" }, titles)
    ).toStrictEqual(["小さく作る", "話しかける"]);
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
