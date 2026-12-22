import { describe, expect, it } from "vite-plus/test";
import type { BranchView } from "./branches.ts";
import {
  decodeBranches,
  encodeBranches,
  EXPANDED_BRANCHES,
  isBranchOpen,
  openedBranches,
  OUTLINE_BRANCHES,
  revealedBranches,
  toggledBranch,
} from "./branches.ts";

const box = (key: string, ...parentKeys: string[]) => ({ key, parentKeys });

const root = box("root");
const area = box("area", "root");
const topic = box("topic", "area");

const boxes = new Map([root, area, topic].map((each) => [each.key, each]));

describe(isBranchOpen, () => {
  it.each([
    ["a box laid out from no other", root, true],
    ["a box laid out from another", area, false],
  ])(
    "should open only the boxes laid out from no other when the reader changed nothing in the outline: %s",
    (_, shown, open) => {
      expect(isBranchOpen(OUTLINE_BRANCHES, shown)).toBe(open);
    }
  );

  it("should open every box when the reader changed nothing after expanding all", () => {
    expect(isBranchOpen(EXPANDED_BRANCHES, area)).toBeTruthy();
  });

  it.each([
    { open: true, override: "open" },
    { open: false, override: "closed" },
  ] satisfies readonly { open: boolean; override: "open" | "closed" }[])(
    "should follow what the reader chose over the base when they set a box $override",
    ({ open, override }) => {
      const branches: BranchView = {
        base: "outline",
        overrides: new Map([["root", override]]),
      };

      expect(isBranchOpen(branches, root)).toBe(open);
    }
  );
});

describe(toggledBranch, () => {
  it("should close a box the base opens and keep that as the reader's choice when they toggle it", () => {
    expect(toggledBranch(OUTLINE_BRANCHES, root).overrides).toStrictEqual(
      new Map([["root", "closed"]])
    );
  });

  it("should open a box the base closes and keep that as the reader's choice when they toggle it", () => {
    expect(toggledBranch(OUTLINE_BRANCHES, area).overrides).toStrictEqual(
      new Map([["area", "open"]])
    );
  });

  it("should drop the reader's choice when a second toggle brings the box back to its base", () => {
    expect(
      toggledBranch(toggledBranch(EXPANDED_BRANCHES, area), area)
    ).toStrictEqual(EXPANDED_BRANCHES);
  });
});

describe(openedBranches, () => {
  it("should open each box given when the base closes it", () => {
    const opened = openedBranches(OUTLINE_BRANCHES, [area, topic]);

    expect(
      [root, area, topic].map((each) => isBranchOpen(opened, each))
    ).toStrictEqual([true, true, true]);
  });

  it("should hand back the same branches when every box given is open already", () => {
    expect(openedBranches(OUTLINE_BRANCHES, [root])).toBe(OUTLINE_BRANCHES);
  });
});

describe(revealedBranches, () => {
  it("should open every box above the one shown and leave the shown box as it was when it sits inside closed branches", () => {
    const revealed = revealedBranches(
      toggledBranch(OUTLINE_BRANCHES, root),
      ["topic"],
      boxes
    );

    expect(
      [root, area, topic].map((each) => isBranchOpen(revealed, each))
    ).toStrictEqual([true, true, false]);
  });

  it("should open a box above the one shown that the reader closed when it shows that box", () => {
    const closed = toggledBranch(OUTLINE_BRANCHES, root);

    expect(
      isBranchOpen(revealedBranches(closed, ["area"], boxes), root)
    ).toBeTruthy();
  });

  it("should hand back the same branches when every box above is open already", () => {
    expect(revealedBranches(OUTLINE_BRANCHES, ["area"], boxes)).toBe(
      OUTLINE_BRANCHES
    );
  });

  it("should open nothing when the key names no box on the map", () => {
    expect(revealedBranches(OUTLINE_BRANCHES, ["gone"], boxes)).toBe(
      OUTLINE_BRANCHES
    );
  });

  it("should open nothing above a box when the map no longer holds its parent", () => {
    expect(
      revealedBranches(
        OUTLINE_BRANCHES,
        ["orphan"],
        new Map([["orphan", box("orphan", "gone")]])
      )
    ).toBe(OUTLINE_BRANCHES);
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

  it.each([
    ["text that is not JSON", "{"],
    [
      "a base this version does not know",
      '{"base":"all","open":[],"closed":[]}',
    ],
  ])("should read as the outline when the saved text is %s", (_, text) => {
    expect(decodeBranches(text)).toBe(OUTLINE_BRANCHES);
  });
});
