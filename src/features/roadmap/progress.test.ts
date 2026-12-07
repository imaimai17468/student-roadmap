import { describe, expect, it } from "vite-plus/test";
import type { Progress } from "./progress.ts";
import {
  decodeProgress,
  EMPTY_PROGRESS,
  encodeProgress,
  STATUSES,
  statusOf,
  summarizeProgress,
  withStatus,
} from "./progress.ts";

const known = new Set(["a", "b", "c"]);

const progressOf = (entries: Record<string, "doing" | "done">): Progress =>
  new Map(Object.entries(entries));

describe(decodeProgress, () => {
  it("should read back what encodeProgress wrote when the text is a saved record", () => {
    const progress = progressOf({ a: "doing", b: "done" });
    expect(decodeProgress(encodeProgress(progress), known)).toStrictEqual(
      progress
    );
  });

  it.each([
    ["text that is not JSON", "{oops"],
    ["JSON that is not a record", "[1, 2]"],
    ["an empty string", ""],
  ])("should read no progress when the text is %s", (_label, text) => {
    expect(decodeProgress(text, known)).toBe(EMPTY_PROGRESS);
  });

  it("should drop unknown items, unknown statuses and todo entries when the save holds them", () => {
    const text = '{"a":"done","b":"someday","c":"todo","gone":"done"}';
    expect(decodeProgress(text, known)).toStrictEqual(
      progressOf({ a: "done" })
    );
  });
});

describe(encodeProgress, () => {
  it("should write an empty record when there is no progress", () => {
    expect(encodeProgress(EMPTY_PROGRESS)).toBe("{}");
  });
});

describe(statusOf, () => {
  it.each([
    ["has no entry", EMPTY_PROGRESS, "todo"],
    ["has an entry", progressOf({ a: "done" }), "done"],
  ])("should read the status when the item %s", (_label, progress, status) => {
    expect(statusOf(progress, "a")).toBe(status);
  });
});

describe(withStatus, () => {
  it("should add the entry when a status is set", () => {
    expect(withStatus(EMPTY_PROGRESS, "a", "doing")).toStrictEqual(
      progressOf({ a: "doing" })
    );
  });

  it("should leave the given map untouched when a status is set", () => {
    const progress = progressOf({ a: "done" });
    withStatus(progress, "b", "doing");
    expect(progress).toStrictEqual(progressOf({ a: "done" }));
  });

  it("should remove the entry when the status goes back to todo", () => {
    expect(withStatus(progressOf({ a: "done" }), "a", "todo")).toStrictEqual(
      EMPTY_PROGRESS
    );
  });
});

describe(summarizeProgress, () => {
  it("should count each status over the given items when some are started", () => {
    expect(
      summarizeProgress(progressOf({ a: "doing", b: "done", c: "done" }), [
        "a",
        "b",
        "c",
        "d",
      ])
    ).toStrictEqual({ doing: 1, done: 2, total: 4 });
  });
});

describe("the status picker order", () => {
  it("should list not started first when a picker shows the statuses", () => {
    expect(STATUSES).toStrictEqual(["todo", "doing", "done"]);
  });
});
