import { describe, expect, it } from "vite-plus/test";
import type { NodeMode } from "./graph.ts";
import type { Progress, Status } from "./progress.ts";
import {
  decodeProgress,
  EMPTY_PROGRESS,
  encodeProgress,
  isItemComplete,
  STATUSES_OF_KIND,
  statusOf,
  withStatus,
} from "./progress.ts";
import { STATUS_LABELS } from "./roadmap-ui.content.ts";

const known = new Map<string, NodeMode["kind"]>([
  ["a", "progress"],
  ["b", "dialog"],
  ["c", "progress"],
  ["r", "reflection"],
  ["s", "reflection"],
  ["t", "reflection"],
]);

const onMap = { kinds: known, mergedInto: new Map<string, string>() };

const progressOf = (
  entries: Record<string, "doing" | "done" | "touched">
): Progress => new Map(Object.entries(entries));

describe(decodeProgress, () => {
  it("should read back what encodeProgress wrote when the text is a saved record", () => {
    const progress = progressOf({ a: "doing", b: "doing", r: "touched" });

    expect(decodeProgress(encodeProgress(progress), onMap)).toStrictEqual(
      progress
    );
  });

  it.each([
    ["text that is not JSON", "{oops"],
    ["JSON that is not a record", "[1, 2]"],
    ["an empty string", ""],
  ])("should read no progress when the text is %s", (_label, text) => {
    expect(decodeProgress(text, onMap)).toBe(EMPTY_PROGRESS);
  });

  it("should drop unknown items, unknown statuses and todo entries when the save holds them", () => {
    const text = '{"a":"done","b":"someday","c":"todo","gone":"done"}';

    expect(decodeProgress(text, onMap)).toStrictEqual(
      progressOf({ a: "done" })
    );
  });

  it("should read a reflection item saved as started or done as touched when the save predates its becoming one", () => {
    const text = '{"r":"doing","s":"done","t":"touched"}';

    expect(decodeProgress(text, onMap)).toStrictEqual(
      progressOf({ r: "touched", s: "touched", t: "touched" })
    );
  });

  it("should keep a lesson done when the save holds it done", () => {
    expect(decodeProgress('{"b":"done"}', onMap)).toStrictEqual(
      progressOf({ b: "done" })
    );
  });

  it("should drop a touched entry on a lesson or a progress item when the save holds one", () => {
    const text = '{"a":"touched","b":"touched","c":"done"}';

    expect(decodeProgress(text, onMap)).toStrictEqual(
      progressOf({ c: "done" })
    );
  });

  it("should carry an entry for a folded item over to the item that took it over, read as that item's kind, when the save holds one", () => {
    const merged = {
      kinds: known,
      mergedInto: new Map([
        ["old", "a"],
        ["gone", "b"],
        ["lost", "z"],
      ]),
    };

    expect(
      decodeProgress('{"old":"done","gone":"touched","lost":"done"}', merged)
    ).toStrictEqual(progressOf({ a: "done" }));
  });

  it("should keep the item's own entry over one carried from a folded item when the save holds both", () => {
    const merged = { kinds: known, mergedInto: new Map([["old", "a"]]) };

    expect({
      after: decodeProgress('{"a":"doing","old":"done"}', merged),
      before: decodeProgress('{"old":"done","a":"doing"}', merged),
    }).toStrictEqual({
      after: progressOf({ a: "doing" }),
      before: progressOf({ a: "doing" }),
    });
  });
});

describe("the status labels", () => {
  it.each(
    (["dialog", "progress", "reflection"] satisfies NodeMode["kind"][]).flatMap(
      (kind) =>
        (["doing", "done", "touched"] satisfies Status[]).map(
          (saved): readonly [NodeMode["kind"], Status] => [kind, saved]
        )
    )
  )(
    "should name a %s item saved as %s as the status it reads as when its kind reads it as another",
    (kind, saved) => {
      const read = statusOf(
        decodeProgress(`{"x":"${saved}"}`, {
          kinds: new Map([["x", kind]]),
          mergedInto: new Map(),
        }),
        "x"
      );

      expect(STATUS_LABELS[kind][saved]).toBe(STATUS_LABELS[kind][read]);
    }
  );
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

describe(isItemComplete, () => {
  it.each([
    ["a lesson done", { kind: "dialog", lines: ["一行"] }, "done", true],
    ["a lesson started", { kind: "dialog", lines: ["一行"] }, "doing", false],
    ["a progress item done", { kind: "progress" }, "done", true],
    ["a progress item started", { kind: "progress" }, "doing", false],
    ["a reflection item touched", { kind: "reflection" }, "touched", true],
    ["a reflection item not touched", { kind: "reflection" }, "todo", false],
  ] satisfies [string, NodeMode, Status, boolean][])(
    "should tell whether the item is complete when it is %s",
    (_, mode, status, complete) => {
      expect(
        isItemComplete(withStatus(EMPTY_PROGRESS, "x", status), {
          id: "x",
          mode,
        })
      ).toBe(complete);
    }
  );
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

describe("the status picker order", () => {
  it("should list not started first, then started and done, when a progress item's picker shows its statuses", () => {
    expect(STATUSES_OF_KIND.progress).toStrictEqual(["todo", "doing", "done"]);
  });

  it("should offer only not started and touched, never done, when a reflection item's picker shows its statuses", () => {
    expect(STATUSES_OF_KIND.reflection).toStrictEqual(["todo", "touched"]);
  });
});
