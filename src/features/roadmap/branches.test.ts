import { describe, expect, it } from "vite-plus/test";
import type { BoxCompletion, BranchView } from "./branches.ts";
import {
  closedBranches,
  completionOf,
  decodeBranches,
  encodeBranches,
  EXPANDED_BRANCHES,
  isBranchOpen,
  openedBranches,
  PROGRESS_BRANCHES,
  revealedBranches,
  toggledBranch,
} from "./branches.ts";
import type { NodeMode } from "./graph.ts";
import type { Status } from "./progress.ts";
import { EMPTY_PROGRESS, withStatus } from "./progress.ts";

const box = (key: string, ...parentKeys: string[]) => ({ key, parentKeys });

const root = box("root");
const area = box("area", "root");
const topic = box("topic", "area");

const boxes = new Map([root, area, topic].map((each) => [each.key, each]));

const NONE_COMPLETE: BoxCompletion = () => false;

/** Completes the items of the boxes keyed `keys` and no other. */
const completing =
  (...keys: string[]): BoxCompletion =>
  (shown) =>
    keys.includes(shown.key);

type Override = "none" | "open" | "closed";

const withOverride = (key: string, override: Override): BranchView => ({
  base: "progress",
  overrides: new Map(
    [key].flatMap((own): [string, "open" | "closed"][] => {
      if (override === "none") {
        return [];
      }
      return [[own, override]];
    })
  ),
});

describe(isBranchOpen, () => {
  it.each([
    { done: [], open: false, override: "none" },
    { done: ["area"], open: true, override: "none" },
    { done: [], open: true, override: "open" },
    { done: ["area"], open: true, override: "open" },
    { done: [], open: false, override: "closed" },
    { done: ["area"], open: false, override: "closed" },
  ] satisfies readonly {
    done: string[];
    open: boolean;
    override: Override;
  }[])(
    "should open the box as the reader chose, or else as its item's progress says, when the reader set $override and the complete items are $done",
    ({ done, open, override }) => {
      expect(
        isBranchOpen(withOverride("area", override), area, completing(...done))
      ).toBe(open);
    }
  );

  it("should close a box the reader never touched again when its item is no longer complete", () => {
    const branches = withOverride("area", "none");

    expect([
      isBranchOpen(branches, area, completing("area")),
      isBranchOpen(branches, area, NONE_COMPLETE),
    ]).toStrictEqual([true, false]);
  });

  it("should keep a box the reader opened open when its item is no longer complete", () => {
    const opened = toggledBranch(PROGRESS_BRANCHES, area, NONE_COMPLETE);

    expect(isBranchOpen(opened, area, NONE_COMPLETE)).toBeTruthy();
  });

  it("should open every box when the reader changed nothing after expanding all", () => {
    expect(isBranchOpen(EXPANDED_BRANCHES, area, NONE_COMPLETE)).toBeTruthy();
  });
});

describe(toggledBranch, () => {
  it("should close a box its complete item opens and keep that as the reader's choice when they toggle it", () => {
    expect(
      toggledBranch(PROGRESS_BRANCHES, root, completing("root")).overrides
    ).toStrictEqual(new Map([["root", "closed"]]));
  });

  it("should open a box whose item is not complete and keep that as the reader's choice when they toggle it", () => {
    expect(
      toggledBranch(PROGRESS_BRANCHES, area, NONE_COMPLETE).overrides
    ).toStrictEqual(new Map([["area", "open"]]));
  });

  it("should keep a box the reader closed again closed when its item becomes complete", () => {
    const closedAgain = toggledBranch(
      toggledBranch(PROGRESS_BRANCHES, area, NONE_COMPLETE),
      area,
      NONE_COMPLETE
    );

    expect(isBranchOpen(closedAgain, area, completing("area"))).toBeFalsy();
  });

  it("should leave the base as it was when the reader toggles a box", () => {
    expect(toggledBranch(EXPANDED_BRANCHES, area, NONE_COMPLETE).base).toBe(
      "expanded"
    );
  });
});

describe(openedBranches, () => {
  it("should open each box given when its item is not complete", () => {
    const opened = openedBranches(
      PROGRESS_BRANCHES,
      [area, topic],
      NONE_COMPLETE
    );

    expect(
      [root, area, topic].map((each) =>
        isBranchOpen(opened, each, NONE_COMPLETE)
      )
    ).toStrictEqual([false, true, true]);
  });

  it("should hand back the same branches when every box given is open already", () => {
    expect(openedBranches(PROGRESS_BRANCHES, [root], completing("root"))).toBe(
      PROGRESS_BRANCHES
    );
  });

  it("should drop the reader's choice rather than keep one when its complete item opens the box they closed", () => {
    expect(
      openedBranches(withOverride("root", "closed"), [root], completing("root"))
    ).toStrictEqual(PROGRESS_BRANCHES);
  });
});

describe(closedBranches, () => {
  it("should keep a choice only for the box that changes when a complete box and a closed one are closed", () => {
    expect(
      closedBranches(PROGRESS_BRANCHES, [root, area], completing("root"))
        .overrides
    ).toStrictEqual(new Map([["root", "closed"]]));
  });

  it("should open a box once its item is complete when it was closed while its item was not", () => {
    const closed = closedBranches(PROGRESS_BRANCHES, [area], NONE_COMPLETE);

    expect(isBranchOpen(closed, area, completing("area"))).toBeTruthy();
  });
});

describe(revealedBranches, () => {
  it("should open every box above the one shown and leave the shown box as it was when it sits inside closed branches", () => {
    const revealed = revealedBranches(
      PROGRESS_BRANCHES,
      ["topic"],
      boxes,
      NONE_COMPLETE
    );

    expect(
      [root, area, topic].map((each) =>
        isBranchOpen(revealed, each, NONE_COMPLETE)
      )
    ).toStrictEqual([true, true, false]);
  });

  it("should open a box above the one shown that the reader closed when it shows that box", () => {
    const closed = withOverride("root", "closed");

    expect(
      isBranchOpen(
        revealedBranches(closed, ["area"], boxes, completing("root")),
        root,
        completing("root")
      )
    ).toBeTruthy();
  });

  it("should hand back the same branches when every box above is open already", () => {
    expect(
      revealedBranches(PROGRESS_BRANCHES, ["area"], boxes, completing("root"))
    ).toBe(PROGRESS_BRANCHES);
  });

  it("should open nothing when the key names no box on the map", () => {
    expect(
      revealedBranches(PROGRESS_BRANCHES, ["gone"], boxes, NONE_COMPLETE)
    ).toBe(PROGRESS_BRANCHES);
  });

  it("should open nothing above a box when the map no longer holds its parent", () => {
    expect(
      revealedBranches(
        PROGRESS_BRANCHES,
        ["orphan"],
        new Map([["orphan", box("orphan", "gone")]]),
        NONE_COMPLETE
      )
    ).toBe(PROGRESS_BRANCHES);
  });
});

const placed = (id: string, mode: NodeMode) => ({ node: { id, mode } });

describe(completionOf, () => {
  const placedBoxes = new Map([
    ["lesson", placed("lesson", { kind: "dialog", lines: ["一行"] })],
    ["lesson@other", placed("lesson", { kind: "dialog", lines: ["一行"] })],
    ["step", placed("step", { kind: "progress" })],
    ["note", placed("note", { kind: "reflection" })],
  ]);

  it.each([
    ["a lesson done", "lesson", "lesson", "done", true],
    ["a lesson started", "lesson", "lesson", "doing", false],
    [
      "the box of a done lesson under another parent",
      "lesson@other",
      "lesson",
      "done",
      true,
    ],
    ["a progress item done", "step", "step", "done", true],
    ["a reflection item touched", "note", "note", "touched", true],
  ] satisfies [string, string, string, Status, boolean][])(
    "should tell whether the box's item is complete when it is %s",
    (_, key, id, status, complete) => {
      const progress = withStatus(EMPTY_PROGRESS, id, status);

      expect(completionOf(progress, placedBoxes)({ key })).toBe(complete);
    }
  );

  it("should not complete a box when the map does not hold it", () => {
    expect(
      completionOf(
        withStatus(EMPTY_PROGRESS, "gone", "done"),
        placedBoxes
      )({
        key: "gone",
      })
    ).toBeFalsy();
  });
});

describe(decodeBranches, () => {
  it("should read back the base and each box the reader opened and closed when encodeBranches wrote them", () => {
    const branches: BranchView = {
      base: "expanded",
      overrides: new Map([
        ["area", "closed"],
        ["topic", "open"],
      ]),
    };

    expect(decodeBranches(encodeBranches(branches))).toStrictEqual({
      base: "expanded",
      overrides: new Map([
        ["topic", "open"],
        ["area", "closed"],
      ]),
    });
  });

  it("should read back the branches progress opens when encodeBranches wrote them", () => {
    expect(decodeBranches(encodeBranches(PROGRESS_BRANCHES))).toStrictEqual(
      PROGRESS_BRANCHES
    );
  });

  it("should follow progress and keep the reader's choices when the save is from before the branches followed progress", () => {
    expect(
      decodeBranches('{"base":"outline","open":["area"],"closed":["root"]}')
    ).toStrictEqual({
      base: "progress",
      overrides: new Map([
        ["area", "open"],
        ["root", "closed"],
      ]),
    });
  });

  it.each([
    ["text that is not JSON", "{"],
    [
      "a base this version does not know",
      '{"base":"all","open":[],"closed":[]}',
    ],
  ])(
    "should read as the branches progress opens when the saved text is %s",
    (_, text) => {
      expect(decodeBranches(text)).toBe(PROGRESS_BRANCHES);
    }
  );
});
