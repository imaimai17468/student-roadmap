import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { Saves } from "./account-saves.ts";
import {
  changeBetween,
  changeBody,
  combinedSaves,
  isEmptyChange,
  NO_SAVES_TEXT,
  rebasedSaves,
  savesOf,
} from "./account-saves.ts";
import type { NodeMode } from "./graph.ts";
import type { Progress } from "./progress.ts";

const onMap = {
  kinds: new Map<string, NodeMode["kind"]>([
    ["a", "dialog"],
    ["b", "dialog"],
    ["c", "progress"],
  ]),
  lessonIds: new Set(["a", "b"]),
  mergedInto: new Map([["old", "a"]]),
};

const NOW = 1000;

const saves = (
  progress: Readonly<Record<string, "doing" | "done">>,
  readLater: readonly string[] = []
): Saves => ({ progress: new Map(Object.entries(progress)), readLater });

const NONE = saves({});

describe(savesOf, () => {
  it("should read nothing when the account has saved nothing", () => {
    expect(savesOf(NO_SAVES_TEXT, onMap)).toStrictEqual(NONE);
  });

  it("should list the lesson saved last first when the account kept several", () => {
    expect(
      savesOf({ progress: '{"c":"done"}', readLater: '{"a":1,"b":2}' }, onMap)
    ).toStrictEqual(saves({ c: "done" }, ["b", "a"]));
  });

  it("should read an item folded into another as that item when the account still names it", () => {
    expect(
      savesOf({ progress: '{"old":"done"}', readLater: '{"old":1}' }, onMap)
    ).toStrictEqual(saves({ a: "done" }, ["a"]));
  });

  it("should read nothing to read later when that text is not a record of times", () => {
    expect(
      savesOf({ progress: "{}", readLater: "[]" }, onMap).readLater
    ).toStrictEqual([]);
  });
});

describe(changeBetween, () => {
  it("should name only the statuses that differ, and none for one that went, when progress changed", () => {
    expect(
      changeBetween(
        saves({ a: "done", b: "doing" }),
        saves({ b: "done", c: "doing" }),
        NOW
      ).progress
    ).toStrictEqual({
      a: Option.none(),
      b: Option.some("done"),
      c: Option.some("doing"),
    });
  });

  it("should leave out a status that stayed when another changed", () => {
    expect(
      changeBetween(saves({ a: "done" }), saves({ a: "done", b: "done" }), NOW)
        .progress
    ).toStrictEqual({ b: Option.some("done") });
  });

  it("should give the lesson listed first the latest time, later than now, when lessons were added", () => {
    expect(
      changeBetween(saves({}, ["c"]), saves({}, ["a", "b"]), NOW).readLater
    ).toStrictEqual({
      a: Option.some(NOW + 2),
      b: Option.some(NOW + 1),
      c: Option.none(),
    });
  });
});

describe(isEmptyChange, () => {
  it("should be empty only when neither the progress nor the lessons changed", () => {
    expect([
      isEmptyChange(changeBetween(NONE, NONE, NOW)),
      isEmptyChange(changeBetween(NONE, saves({ a: "done" }), NOW)),
      isEmptyChange(changeBetween(NONE, saves({}, ["a"]), NOW)),
    ]).toStrictEqual([true, false, false]);
  });
});

describe(changeBody, () => {
  it("should write null for an entry that goes when an item was taken back", () => {
    expect(
      changeBody(
        "reader",
        { progress: { c: Option.none() }, readLater: { b: Option.some(5) } },
        onMap.mergedInto
      )
    ).toBe('{"account":"reader","progress":{"c":null},"readLater":{"b":5}}');
  });

  it("should take away the entry of a folded item when the item that took it over changed", () => {
    expect(
      changeBody(
        "reader",
        {
          progress: { a: Option.some("doing") },
          readLater: { a: Option.none() },
        },
        onMap.mergedInto
      )
    ).toBe(
      '{"account":"reader","progress":{"old":null,"a":"doing"},"readLater":{"old":null,"a":null}}'
    );
  });
});

describe(rebasedSaves, () => {
  it("should take the account's saves when nothing changed on the device since", () => {
    const sent = saves({ a: "doing" }, ["a"]);

    expect(
      rebasedSaves(saves({ a: "done", c: "done" }, ["b"]), sent, sent)
    ).toStrictEqual(saves({ a: "done", c: "done" }, ["b"]));
  });

  it("should make the reader's changes again on top when they changed something since the request left", () => {
    expect(
      rebasedSaves(
        saves({ a: "done", c: "done" }, ["b"]),
        saves({ a: "done" }, ["b"]),
        saves({ b: "doing" }, ["a"])
      )
    ).toStrictEqual(saves({ b: "doing", c: "done" }, ["a"]));
  });

  it("should keep the device's own order when the account holds the same lessons", () => {
    expect(
      rebasedSaves(
        saves({}, ["b", "a"]),
        saves({}, ["a", "b"]),
        saves({}, ["a", "b"])
      ).readLater
    ).toStrictEqual(["a", "b"]);
  });

  it("should take in a lesson when another device added one to those this device holds", () => {
    expect(
      rebasedSaves(saves({}, ["b", "a"]), saves({}, ["a"]), saves({}, ["a"]))
        .readLater
    ).toStrictEqual(["b", "a"]);
  });

  it("should take the account's lessons when only some of as many are the same", () => {
    expect(
      rebasedSaves(
        saves({}, ["a", "c"]),
        saves({}, ["a", "b"]),
        saves({}, ["a", "b"])
      ).readLater
    ).toStrictEqual(["a", "c"]);
  });

  it("should take the account's lessons when it holds as many but not the same", () => {
    expect(
      rebasedSaves(saves({}, ["b"]), saves({}, ["a"]), saves({}, ["a"]))
        .readLater
    ).toStrictEqual(["b"]);
  });
});

const combinedProgress = (account: Progress, device: Progress): Progress =>
  combinedSaves(
    { progress: account, readLater: [] },
    { progress: device, readLater: [] }
  ).progress;

describe(combinedSaves, () => {
  it("should keep an item done when either side has it done", () => {
    const done: Progress = new Map([["a", "done"]]);
    const doing: Progress = new Map([["a", "doing"]]);

    expect([
      combinedProgress(done, doing),
      combinedProgress(doing, done),
    ]).toStrictEqual([done, done]);
  });

  it("should hold what only one side has, the device's lessons first, when they differ", () => {
    expect(
      combinedSaves(saves({ a: "doing" }, ["a"]), saves({ c: "doing" }, ["b"]))
    ).toStrictEqual(saves({ a: "doing", c: "doing" }, ["b", "a"]));
  });

  it("should list a lesson once when both sides kept it", () => {
    expect(
      combinedSaves(saves({}, ["a"]), saves({}, ["a"])).readLater
    ).toStrictEqual(["a"]);
  });
});
