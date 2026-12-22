import { describe, expect, it } from "vite-plus/test";
import type { BoxCompletion } from "./branches.ts";
import {
  EXPANDED_BRANCHES,
  isBranchOpen,
  PROGRESS_BRANCHES,
  toggledBranch,
} from "./branches.ts";
import type { FocusBox, FocusPlaces, FocusTarget, MapFocus } from "./focus.ts";
import {
  boxBoundsOf,
  branchesOf,
  canFocusOn,
  collapsedFor,
  focusedOn,
  fitViewOf,
  focusFrame,
  returnFocusKeysOf,
  scopeViewOf,
  sharedTargetOf,
  startsTarget,
  targetOf,
  trailOf,
  WHOLE_MAP,
  WHOLE_TARGET,
  widenedTowards,
  withShownBranches,
} from "./focus.ts";
import type { TrackId } from "./graph.ts";
import {
  FOCUS_FRAME,
  MIN_SCALE,
  NODE_SIZE,
  READABLE_PIXELS_PER_UNIT,
} from "./map.tuning.ts";
import type { View } from "./viewport.ts";
import { FIT_VIEW } from "./viewport.ts";

const box = (
  key: string,
  track: TrackId,
  ...parentKeys: string[]
): FocusBox => ({
  key,
  node: { title: `${key} の題` },
  parentKeys,
  track,
});

/*
 * Two categories: `ability` holds the track `expertise`, and `society` holds
 * `career` and `network`. `expertise` runs from `tech` to `means`, which
 * holds `frontend` and `backend`, and `frontend` holds `testing`.
 */
const MEANS = box("means", "expertise", "tech");
const FRONTEND = box("frontend", "expertise", "means");
const BACKEND = box("backend", "expertise", "means");

const BOXES = [
  box("tech", "expertise"),
  MEANS,
  FRONTEND,
  BACKEND,
  box("testing", "expertise", "frontend"),
  box("career", "career"),
  box("job", "career", "career"),
  box("network", "network"),
];

const PLACES: FocusPlaces = {
  boxes: new Map(BOXES.map((each) => [each.key, each])),
  categories: [
    { id: "ability", label: "能力形成" },
    { id: "society", label: "社会接続" },
  ],
  tracks: [
    { category: "ability", id: "expertise", label: "技術を学ぶ" },
    { category: "society", id: "career", label: "キャリア" },
    { category: "society", id: "network", label: "人脈" },
  ],
};

const VIEW = { scale: 2, x: 10, y: 20 };

/** Completes the items of the boxes laid out from no other, which opens them. */
const ROOTS_DONE: BoxCompletion = (shown) =>
  ["tech", "career", "network"].includes(shown.key);

const focusedOnMeans = focusedOn(
  WHOLE_MAP,
  { key: "means", kind: "box" },
  PROGRESS_BRANCHES,
  VIEW,
  PLACES
);

const startKeys = (target: FocusTarget) =>
  BOXES.flatMap((start) => {
    if (!startsTarget(target, PLACES)(start)) {
      return [];
    }
    return [start.key];
  });

const labels = (target: FocusTarget, places: FocusPlaces = PLACES) => {
  const { above, current } = trailOf(target, places);
  return [...above.map(({ label }) => label), current.label];
};

const SOCIETY: FocusTarget = { category: "society", kind: "category" };

const boxTarget = (key: string): FocusTarget => ({ key, kind: "box" });

describe(targetOf, () => {
  it("should draw the whole map when the map is not focused", () => {
    expect(targetOf(WHOLE_MAP)).toStrictEqual(WHOLE_TARGET);
  });

  it("should draw the focused scope when the map is focused", () => {
    expect(targetOf(focusedOnMeans)).toStrictEqual({
      key: "means",
      kind: "box",
    });
  });
});

describe(branchesOf, () => {
  it("should show the saved branches when the map is not focused", () => {
    expect(branchesOf(WHOLE_MAP, EXPANDED_BRANCHES)).toBe(EXPANDED_BRANCHES);
  });

  it("should show the focus's own branches when the map is focused", () => {
    expect(
      isBranchOpen(
        branchesOf(focusedOnMeans, EXPANDED_BRANCHES),
        FRONTEND,
        ROOTS_DONE
      )
    ).toBeFalsy();
  });
});

describe(startsTarget, () => {
  it.each([
    [WHOLE_TARGET, ["tech", "career", "network"]],
    [SOCIETY, ["career", "network"]],
    [boxTarget("frontend"), ["frontend"]],
  ] satisfies [FocusTarget, string[]][])(
    "should start the drawing at the boxes listed when %o is drawn",
    (target, expected) => {
      expect(startKeys(target)).toStrictEqual(expected);
    }
  );

  it("should start no category's drawing at a box when no category lists its track", () => {
    expect(
      startsTarget(
        { category: "ability", kind: "category" },
        PLACES
      )(box("stray", "life"))
    ).toBeFalsy();
  });
});

describe(trailOf, () => {
  it("should name the category, the track for its first box, and each box below down to the focused one when a box deep in a track is focused", () => {
    expect(labels({ key: "testing", kind: "box" })).toStrictEqual([
      "能力形成",
      "技術を学ぶ",
      "means の題",
      "frontend の題",
      "testing の題",
    ]);
  });

  it("should end on the track's name when the track's first box is focused", () => {
    expect(labels({ key: "career", kind: "box" })).toStrictEqual([
      "社会接続",
      "キャリア",
    ]);
  });

  it("should end on the whole map when the whole map is drawn", () => {
    expect(labels(WHOLE_TARGET)).toStrictEqual(["全体"]);
  });

  it("should end on the category when a category is focused", () => {
    expect(labels(SOCIETY)).toStrictEqual(["社会接続"]);
  });

  it("should end on the whole map when the focused box is not on the map", () => {
    expect(labels({ key: "gone", kind: "box" })).toStrictEqual(["全体"]);
  });

  it("should leave out the category and name the track blank when no category lists the track", () => {
    expect(
      labels(boxTarget("stray"), {
        ...PLACES,
        boxes: new Map([["stray", box("stray", "life")]]),
      })
    ).toStrictEqual([""]);
  });

  it("should name the category blank when the categories do not list it", () => {
    expect(labels(SOCIETY, { ...PLACES, categories: [] })).toStrictEqual([""]);
  });

  it("should give each part above the focused one the target that draws it when a box is focused", () => {
    expect(
      trailOf({ key: "frontend", kind: "box" }, PLACES).above.map(
        ({ target }) => target
      )
    ).toStrictEqual([
      { category: "ability", kind: "category" },
      { key: "tech", kind: "box" },
      { key: "means", kind: "box" },
    ]);
  });
});

describe(sharedTargetOf, () => {
  it.each([
    [
      "the box sits inside the focus",
      boxTarget("means"),
      "testing",
      boxTarget("means"),
    ],
    [
      "the box sits beside the focus",
      boxTarget("frontend"),
      "backend",
      boxTarget("means"),
    ],
    [
      "the box sits in another track of the category",
      boxTarget("job"),
      "network",
      SOCIETY,
    ],
    [
      "the box sits in another category",
      boxTarget("frontend"),
      "job",
      WHOLE_TARGET,
    ],
    ["the box is not on the map", boxTarget("frontend"), "gone", WHOLE_TARGET],
    [
      "the box sits in a track of the focused category",
      SOCIETY,
      "job",
      SOCIETY,
    ],
    ["the whole map is drawn", WHOLE_TARGET, "job", WHOLE_TARGET],
  ] satisfies [string, FocusTarget, string, FocusTarget][])(
    "should widen to the narrowest shared target when %s",
    (_, target, key, expected) => {
      expect(sharedTargetOf(target, key, PLACES)).toStrictEqual(expected);
    }
  );
});

describe(focusedOn, () => {
  it("should keep the focused box open when its item is no longer complete", () => {
    const means = focusedOn(
      WHOLE_MAP,
      boxTarget("means"),
      PROGRESS_BRANCHES,
      VIEW,
      PLACES
    );

    expect(
      isBranchOpen(branchesOf(means, PROGRESS_BRANCHES), MEANS, () => false)
    ).toBeTruthy();
  });

  it("should open the focused box, keep the saved branches below it, and return to the view on screen when the whole map is focused", () => {
    expect(
      focusedOnMeans.kind === "focused" && [
        isBranchOpen(focusedOnMeans.branches, MEANS, ROOTS_DONE),
        isBranchOpen(focusedOnMeans.branches, FRONTEND, ROOTS_DONE),
        focusedOnMeans.returnView,
      ]
    ).toStrictEqual([true, false, VIEW]);
  });

  it("should keep the focus's own branches and the view to return to when a focused map is narrowed further", () => {
    const opened = withShownBranches(
      { focus: focusedOnMeans, saved: PROGRESS_BRANCHES },
      toggledBranch(
        branchesOf(focusedOnMeans, PROGRESS_BRANCHES),
        BACKEND,
        ROOTS_DONE
      )
    ).focus;
    const narrowed = focusedOn(
      opened,
      { key: "frontend", kind: "box" },
      PROGRESS_BRANCHES,
      FIT_VIEW,
      PLACES
    );

    expect(
      narrowed.kind === "focused" && [
        isBranchOpen(narrowed.branches, BACKEND, ROOTS_DONE),
        isBranchOpen(narrowed.branches, FRONTEND, ROOTS_DONE),
        narrowed.returnView,
      ]
    ).toStrictEqual([true, true, VIEW]);
  });

  it("should open the start again when the map is focused on the target already and the reader closed it", () => {
    const closed = withShownBranches(
      { focus: focusedOnMeans, saved: PROGRESS_BRANCHES },
      toggledBranch(
        branchesOf(focusedOnMeans, PROGRESS_BRANCHES),
        MEANS,
        ROOTS_DONE
      )
    ).focus;
    const again = focusedOn(
      closed,
      boxTarget("means"),
      PROGRESS_BRANCHES,
      FIT_VIEW,
      PLACES
    );

    expect(
      isBranchOpen(branchesOf(again, PROGRESS_BRANCHES), MEANS, ROOTS_DONE)
    ).toBeTruthy();
  });

  it("should hand back the same focus when it is focused on the target already and its start is open", () => {
    expect(
      focusedOn(
        focusedOnMeans,
        boxTarget("means"),
        PROGRESS_BRANCHES,
        FIT_VIEW,
        PLACES
      )
    ).toBe(focusedOnMeans);
  });

  it("should focus anew when the target differs though every start is open already", () => {
    const tech = focusedOn(
      focusedOnMeans,
      boxTarget("tech"),
      PROGRESS_BRANCHES,
      FIT_VIEW,
      PLACES
    );

    expect(targetOf(tech)).toStrictEqual(boxTarget("tech"));
  });

  it("should drop the focus when the whole map is the target", () => {
    expect(
      focusedOn(focusedOnMeans, WHOLE_TARGET, PROGRESS_BRANCHES, VIEW, PLACES)
    ).toBe(WHOLE_MAP);
  });
});

describe(withShownBranches, () => {
  it("should hand back the same map when the branches it draws are the ones given", () => {
    const shown = { focus: focusedOnMeans, saved: PROGRESS_BRANCHES };

    expect(
      withShownBranches(shown, branchesOf(focusedOnMeans, PROGRESS_BRANCHES))
    ).toBe(shown);
  });

  it("should save the branches when the map is not focused", () => {
    expect(
      withShownBranches(
        { focus: WHOLE_MAP, saved: PROGRESS_BRANCHES },
        EXPANDED_BRANCHES
      )
    ).toStrictEqual({ focus: WHOLE_MAP, saved: EXPANDED_BRANCHES });
  });

  it("should keep the branches in the focus and leave the saved ones when the map is focused", () => {
    const shown = withShownBranches(
      { focus: focusedOnMeans, saved: PROGRESS_BRANCHES },
      EXPANDED_BRANCHES
    );

    expect([branchesOf(shown.focus, shown.saved), shown.saved]).toStrictEqual([
      EXPANDED_BRANCHES,
      PROGRESS_BRANCHES,
    ]);
  });
});

describe(collapsedFor, () => {
  it("should close every box, the complete ones too, when the whole map is collapsed", () => {
    const collapsed = collapsedFor(WHOLE_TARGET, PLACES, ROOTS_DONE);

    expect(
      BOXES.filter((each) => isBranchOpen(collapsed, each, ROOTS_DONE))
    ).toStrictEqual([]);
  });

  it("should open a box once its item is complete when it was collapsed while its item was not", () => {
    const collapsed = collapsedFor(WHOLE_TARGET, PLACES, ROOTS_DONE);

    expect(
      isBranchOpen(collapsed, MEANS, (shown) => shown.key === "means")
    ).toBeTruthy();
  });

  it("should keep the focused box open and close the rest when a focused box is collapsed", () => {
    const collapsed = collapsedFor(
      { key: "means", kind: "box" },
      PLACES,
      ROOTS_DONE
    );

    expect(
      [MEANS, FRONTEND].map((each) => isBranchOpen(collapsed, each, ROOTS_DONE))
    ).toStrictEqual([true, false]);
  });
});

describe(canFocusOn, () => {
  it.each([
    ["a box with boxes below it on the whole map", WHOLE_MAP, "means", true],
    ["a box with nothing below it", WHOLE_MAP, "testing", false],
    ["the box the map is focused on", focusedOnMeans, "means", false],
    [
      "a box below the one the map is focused on",
      focusedOnMeans,
      "frontend",
      true,
    ],
    [
      "a box inside a focused category",
      focusedOn(WHOLE_MAP, SOCIETY, PROGRESS_BRANCHES, VIEW, PLACES),
      "career",
      true,
    ],
  ] satisfies [string, MapFocus, string, boolean][])(
    "should tell whether the reader can focus on a box when it is %s",
    (_, focus, key, expected) => {
      expect(canFocusOn(focus, key, PLACES)).toBe(expected);
    }
  );
});

describe(widenedTowards, () => {
  it("should leave the whole map as it is when it is not focused", () => {
    expect(
      widenedTowards(WHOLE_MAP, "job", PROGRESS_BRANCHES, VIEW, PLACES)
    ).toBe(WHOLE_MAP);
  });

  it("should widen to the shared scope and keep the view to return to when the box sits outside the focus", () => {
    const frontend = focusedOn(
      WHOLE_MAP,
      { key: "frontend", kind: "box" },
      PROGRESS_BRANCHES,
      VIEW,
      PLACES
    );
    const widened = widenedTowards(
      frontend,
      "backend",
      PROGRESS_BRANCHES,
      FIT_VIEW,
      PLACES
    );

    expect([
      targetOf(widened),
      widened.kind === "focused" && widened.returnView,
    ]).toStrictEqual([{ key: "means", kind: "box" }, VIEW]);
  });

  it("should drop the focus when the box sits in another category", () => {
    expect(
      widenedTowards(focusedOnMeans, "job", PROGRESS_BRANCHES, VIEW, PLACES)
    ).toBe(WHOLE_MAP);
  });
});

describe(boxBoundsOf, () => {
  const fallback = { height: 1, width: 1, x: 0, y: 0 };

  it("should span every box with the padding round them when there are boxes", () => {
    const halfWidth = NODE_SIZE.width / 2 + FOCUS_FRAME.padding;
    const halfHeight = NODE_SIZE.height / 2 + FOCUS_FRAME.padding;

    expect(
      boxBoundsOf(
        [
          { x: 0, y: 0 },
          { x: 100, y: -50 },
        ],
        fallback
      )
    ).toStrictEqual({
      height: 50 + halfHeight * 2,
      width: 100 + halfWidth * 2,
      x: -halfWidth,
      y: -50 - halfHeight,
    });
  });

  it("should hand back the fallback when there are no boxes", () => {
    expect(boxBoundsOf([], fallback)).toBe(fallback);
  });
});

describe(focusFrame, () => {
  it("should keep the trail's room at the top and a margin round the rest when the map is larger than both", () => {
    const { screenMargin } = FOCUS_FRAME;
    const topClearance = 60;

    expect(
      focusFrame({ height: 800, left: 10, top: 20, width: 1000 }, topClearance)
    ).toStrictEqual({
      anchor: {
        x: 510,
        y: 20 + topClearance + (800 - topClearance - screenMargin) / 2,
      },
      room: {
        height: 800 - topClearance - screenMargin,
        width: 1000 - screenMargin * 2,
      },
    });
  });

  it("should leave at least one pixel of room when the map is smaller than its margins", () => {
    expect(
      focusFrame({ height: 10, left: 0, top: 0, width: 10 }, 60).room
    ).toStrictEqual({
      height: 1,
      width: 1,
    });
  });
});

// The graph point drawn at the viewBox point (1000, 1000), where a client
// point (500, 500) lands in a viewBox twice the screen's size, to two places.
const graphPointAtAnchor = (view: View) => ({
  x: Math.round(((1000 - view.x) / view.scale) * 100) / 100,
  y: Math.round(((1000 - view.y) / view.scale) * 100) / 100,
});

describe(scopeViewOf, () => {
  // A viewBox twice the screen, so a graph unit takes half a CSS pixel at
  // scale 1, a label is readable from twice READABLE_PIXELS_PER_UNIT's scale,
  // and FOCUS_FRAME's least share of that is above the least scale.
  const rect = { height: 1000, left: 0, top: 0, width: 1000 };
  const viewBox = { height: 2000, width: 2000, x: 0, y: 0 };
  const frame = {
    anchor: { x: 500, y: 500 },
    room: { height: 1000, width: 1000 },
  };
  const readable = READABLE_PIXELS_PER_UNIT * 2;
  const least = readable * FOCUS_FRAME.leastReadableShare;
  const start = { height: 10, width: 10, x: 0, y: 0 };

  it("should zoom in no further than a label is readable at and centre the scope when the scope fits at the readable scale", () => {
    const scope = { height: 100, width: 100, x: 200, y: 200 };
    const view = scopeViewOf(scope, start, "readable", frame, viewBox, rect);

    expect([view.scale, graphPointAtAnchor(view)]).toStrictEqual([
      readable,
      { x: 250, y: 250 },
    ]);
  });

  it("should fit the scope below the readable scale when it fits at the least share", () => {
    const scope = { height: 2500, width: 2500, x: 0, y: 0 };
    const view = scopeViewOf(scope, start, "readable", frame, viewBox, rect);

    expect([view.scale, graphPointAtAnchor(view)]).toStrictEqual([
      0.8,
      { x: 1250, y: 1250 },
    ]);
  });

  it("should stay at the least share and centre on the start when the scope does not fit at it", () => {
    const scope = { height: 4000, width: 4000, x: 0, y: 0 };
    const view = scopeViewOf(scope, start, "readable", frame, viewBox, rect);

    expect([view.scale, graphPointAtAnchor(view)]).toStrictEqual([
      least,
      { x: 5, y: 5 },
    ]);
  });

  it("should fit the scope round its centre when it fits at exactly the least share", () => {
    const narrow = {
      anchor: { x: 500, y: 500 },
      room: { height: 310, width: 310 },
    };
    const scope = { height: 1000, width: 1000, x: 0, y: 0 };
    const view = scopeViewOf(scope, start, "readable", narrow, viewBox, rect);

    expect([view.scale, graphPointAtAnchor(view)]).toStrictEqual([
      least,
      { x: 500, y: 500 },
    ]);
  });

  it("should zoom out past the least share to fit the whole scope round its centre when the whole scope is framed", () => {
    const scope = { height: 4000, width: 4000, x: 0, y: 0 };
    const view = scopeViewOf(scope, start, "whole", frame, viewBox, rect);

    expect([view.scale, graphPointAtAnchor(view)]).toStrictEqual([
      MIN_SCALE,
      { x: 2000, y: 2000 },
    ]);
  });
});

const scopeView = () => VIEW;

const drawnOnly =
  (...keys: string[]) =>
  (key: string) =>
    keys.includes(key);

describe(fitViewOf, () => {
  it("should fit the whole map when the map is not focused", () => {
    expect(fitViewOf(WHOLE_MAP, scopeView)).toBe(FIT_VIEW);
  });

  it("should fit the focused part when the map is focused", () => {
    expect(fitViewOf(focusedOnMeans, scopeView)).toBe(VIEW);
  });
});

describe(returnFocusKeysOf, () => {
  it("should return to the deepest box on the trail the whole map draws when a box is focused", () => {
    expect(
      returnFocusKeysOf(
        { key: "testing", kind: "box" },
        drawnOnly("tech", "means"),
        PLACES
      )
    ).toStrictEqual(["means"]);
  });

  it("should return to the first box a category starts at that the whole map draws when a category is focused", () => {
    expect(
      returnFocusKeysOf(
        { category: "society", kind: "category" },
        drawnOnly("job", "network"),
        PLACES
      )
    ).toStrictEqual(["network"]);
  });

  it("should return nowhere when the whole map draws none of them", () => {
    expect(
      returnFocusKeysOf({ key: "means", kind: "box" }, drawnOnly(), PLACES)
    ).toStrictEqual([]);
  });
});
