import { describe, expect, it } from "vite-plus/test";
import type { BranchBase, BranchView } from "./branches.ts";
import {
  COLLAPSED_BRANCHES,
  decodeBranches,
  encodeBranches,
  EXPANDED_BRANCHES,
  isBranchOpen,
  OPEN_BRANCHES,
  openedBranches,
  revealedBranches,
  toggledBranch,
} from "./branches.ts";

const box = (key: string, ...parentKeys: string[]) => ({ key, parentKeys });

const root = box("root");
const area = box("area", "root");
const topic = box("topic", "area");

const boxes = new Map([root, area, topic].map((each) => [each.key, each]));

type Override = "none" | "open" | "closed";

const withOverride = (
  base: BranchBase,
  key: string,
  override: Override
): BranchView => ({
  base,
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
    { base: "open", open: true, override: "none" },
    { base: "open", open: false, override: "closed" },
    { base: "collapsed", open: false, override: "none" },
    { base: "collapsed", open: true, override: "open" },
    { base: "expanded", open: true, override: "none" },
    { base: "expanded", open: false, override: "closed" },
  ] satisfies readonly {
    base: BranchBase;
    open: boolean;
    override: Override;
  }[])(
    "should open the box as the reader chose, or else as the base says, when the base is $base and the reader set $override",
    ({ base, open, override }) => {
      expect(isBranchOpen(withOverride(base, "area", override), area)).toBe(
        open
      );
    }
  );
});

describe(toggledBranch, () => {
  it("should close a box and keep that as the reader's choice when they toggle it on a first visit", () => {
    expect(toggledBranch(OPEN_BRANCHES, root).overrides).toStrictEqual(
      new Map([["root", "closed"]])
    );
  });

  it("should drop the reader's choice when they open again a box they closed", () => {
    expect(
      toggledBranch(toggledBranch(OPEN_BRANCHES, root), root)
    ).toStrictEqual(OPEN_BRANCHES);
  });

  it("should open a box and keep that as the reader's choice when they toggle it after collapsing all", () => {
    expect(toggledBranch(COLLAPSED_BRANCHES, area).overrides).toStrictEqual(
      new Map([["area", "open"]])
    );
  });

  it("should leave the base as it was when the reader toggles a box", () => {
    expect(toggledBranch(EXPANDED_BRANCHES, area).base).toBe("expanded");
  });
});

describe(openedBranches, () => {
  it("should open each box given and leave the rest closed when every box is collapsed", () => {
    const opened = openedBranches(COLLAPSED_BRANCHES, [area, topic]);

    expect(
      [root, area, topic].map((each) => isBranchOpen(opened, each))
    ).toStrictEqual([false, true, true]);
  });

  it("should hand back the same branches when every box given is open already", () => {
    expect(openedBranches(OPEN_BRANCHES, [root, area])).toBe(OPEN_BRANCHES);
  });

  it("should drop the reader's choice rather than keep one when it opens a box they closed", () => {
    expect(
      openedBranches(withOverride("open", "root", "closed"), [root])
    ).toStrictEqual(OPEN_BRANCHES);
  });
});

describe(revealedBranches, () => {
  it("should open every box above the one shown and leave the shown box as it was when it sits inside closed branches", () => {
    const revealed = revealedBranches(COLLAPSED_BRANCHES, ["topic"], boxes);

    expect(
      [root, area, topic].map((each) => isBranchOpen(revealed, each))
    ).toStrictEqual([true, true, false]);
  });

  it("should open a box above the one shown when the reader closed it", () => {
    const closed = withOverride("open", "root", "closed");

    expect(
      isBranchOpen(revealedBranches(closed, ["area"], boxes), root)
    ).toBeTruthy();
  });

  it("should hand back the same branches when every box above is open already", () => {
    expect(revealedBranches(OPEN_BRANCHES, ["topic"], boxes)).toBe(
      OPEN_BRANCHES
    );
  });

  it("should open nothing when the key names no box on the map", () => {
    expect(revealedBranches(COLLAPSED_BRANCHES, ["gone"], boxes)).toBe(
      COLLAPSED_BRANCHES
    );
  });

  it("should open nothing above a box when the map no longer holds its parent", () => {
    expect(
      revealedBranches(
        COLLAPSED_BRANCHES,
        ["orphan"],
        new Map([["orphan", box("orphan", "gone")]])
      )
    ).toBe(COLLAPSED_BRANCHES);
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

  it.each([OPEN_BRANCHES, COLLAPSED_BRANCHES])(
    "should read back the base $base when encodeBranches wrote it",
    (branches) => {
      expect(decodeBranches(encodeBranches(branches))).toStrictEqual(branches);
    }
  );

  it.each(["outline", "progress"])(
    "should open every box but those the reader closed, keeping their choices, when the save holds the base %s from before every branch opened by default",
    (base) => {
      expect(
        decodeBranches(`{"base":"${base}","open":["area"],"closed":["root"]}`)
      ).toStrictEqual({
        base: "open",
        overrides: new Map([
          ["area", "open"],
          ["root", "closed"],
        ]),
      });
    }
  );

  it.each([
    ["text that is not JSON", "{"],
    [
      "a base this version does not know",
      '{"base":"all","open":[],"closed":[]}',
    ],
  ])(
    "should read as the branches a first visit shows when the saved text is %s",
    (_, text) => {
      expect(decodeBranches(text)).toBe(OPEN_BRANCHES);
    }
  );
});
