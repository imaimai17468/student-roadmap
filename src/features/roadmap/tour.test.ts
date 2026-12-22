import type { Array } from "effect";
import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { PlacedNode, RoadmapNode } from "./graph.ts";
import { BRANCH_TOGGLE, NODE_SIZE, TOUR_GEOMETRY } from "./map.tuning.ts";
import type { ToggleShown, Tour, TourStep } from "./tour.ts";
import {
  cardPlacement,
  CLOSED_TOUR,
  dialogStageOf,
  nextTourChange,
  shownTourOf,
  startedTour,
  surfaceOf,
  toggleShownOf,
  tourBoxOf,
  tourFrame,
  tourLitOf,
  tourTargetsOf,
} from "./tour.ts";

const first: TourStep = { lit: "boxes", targets: ["a"], text: "一つ目" };
const second: TourStep = {
  lit: "boxes",
  targets: ["b", "c"],
  text: "二つ目",
};
const steps: Array.NonEmptyReadonlyArray<TourStep> = [first, second];

const node = (id: string): RoadmapNode => ({
  category: "ability",
  id,
  mode: { kind: "progress" },
  summary: "",
  tier: 2,
  timing: "",
  title: id,
  track: "expertise",
});

const placed = (id: string, x: number, y: number): PlacedNode => ({
  key: id,
  node: node(id),
  parentId: Option.none(),
  parentKeys: [],
  track: "expertise",
  x,
  y,
});

const halfWidth = NODE_SIZE.width / 2 + TOUR_GEOMETRY.holePadding;
const halfHeight = NODE_SIZE.height / 2 + TOUR_GEOMETRY.holePadding;

describe(shownTourOf, () => {
  it("should show the first step when the device has not seen the tour", () => {
    expect(shownTourOf(CLOSED_TOUR, false, steps)).toStrictEqual({
      index: 0,
      kind: "open",
      step: first,
    });
  });

  it("should keep the tour closed when the device has seen it", () => {
    expect(shownTourOf(CLOSED_TOUR, true, steps)).toStrictEqual(CLOSED_TOUR);
  });

  it("should keep the step the reader is on when the tour is open", () => {
    const open: Tour = { index: 1, kind: "open", step: second };

    expect(shownTourOf(open, false, steps)).toBe(open);
  });
});

describe(nextTourChange, () => {
  it("should show the next step when one is left", () => {
    expect(nextTourChange(0, steps)).toStrictEqual({
      kind: "show",
      tour: { index: 1, kind: "open", step: second },
    });
  });

  it("should finish the tour when the last step is on screen", () => {
    expect(nextTourChange(1, steps)).toStrictEqual({ kind: "finish" });
  });
});

describe(tourTargetsOf, () => {
  it("should light the step's items when the tour is open", () => {
    expect(tourTargetsOf(startedTour(steps))).toStrictEqual(["a"]);
  });

  it("should light nothing when the tour is closed", () => {
    expect(tourTargetsOf(CLOSED_TOUR)).toStrictEqual([]);
  });

  it("should hand back the same empty list each time when the tour stays closed", () => {
    expect(tourTargetsOf(CLOSED_TOUR)).toBe(tourTargetsOf(CLOSED_TOUR));
  });
});

describe(surfaceOf, () => {
  it("should give the keys to the tour when it is open, over a lesson", () => {
    expect(surfaceOf(startedTour(steps), "open", "closed")).toBe("tour");
  });

  it("should give the keys to the lesson's stage when the tour is closed", () => {
    expect([
      surfaceOf(CLOSED_TOUR, "open", "closed"),
      surfaceOf(CLOSED_TOUR, "closed", "closed"),
    ]).toStrictEqual(["lesson", "map"]);
  });

  it("should give the keys to a dialog when it is open over the map", () => {
    expect(surfaceOf(CLOSED_TOUR, "closed", "open")).toBe("dialog");
  });
});

describe(dialogStageOf, () => {
  it("should be open when any one dialog shows something and closed when none does", () => {
    expect([
      dialogStageOf(["choosing", "closed"]),
      dialogStageOf(["closed", "open"]),
      dialogStageOf(["closed", "closed"]),
    ]).toStrictEqual(["open", "open", "closed"]);
  });
});

describe(tourBoxOf, () => {
  const nodes = [
    placed("a", 100, 50),
    placed("b", -40, 300),
    placed("c", 0, 0),
  ];

  it("should cover the named items' boxes with room around them when a step names several", () => {
    expect(
      tourBoxOf(nodes, { lit: "boxes", targets: ["a", "b"] }, 1)
    ).toStrictEqual({
      height: 250 + halfHeight * 2,
      width: 140 + halfWidth * 2,
      x: -40 - halfWidth,
      y: 50 - halfHeight,
    });
  });

  it("should cover one item's box with room around it when the step names one", () => {
    expect(tourBoxOf(nodes, { lit: "boxes", targets: ["a"] }, 1)).toStrictEqual(
      {
        height: halfHeight * 2,
        width: halfWidth * 2,
        x: 100 - halfWidth,
        y: 50 - halfHeight,
      }
    );
  });

  it("should cover the first box of the item and the toggle hanging below it at the size it is drawn when the step lights the toggle", () => {
    const twice = [
      placed("a", 100, 50),
      { ...placed("a", 100, 400), key: "a@b" },
    ];

    expect(
      tourBoxOf(twice, { lit: "branch-toggle", targets: ["a"] }, 2)
    ).toStrictEqual({
      height: halfHeight * 2 + (BRANCH_TOGGLE.gap + BRANCH_TOGGLE.height) * 2,
      width: halfWidth * 2,
      x: 100 - halfWidth,
      y: 50 - halfHeight,
    });
  });

  it("should fall back to an item's box on the hub when no named item is on the map", () => {
    expect(
      tourBoxOf(nodes, { lit: "boxes", targets: ["gone"] }, 1)
    ).toStrictEqual({
      height: halfHeight * 2,
      width: halfWidth * 2,
      x: -halfWidth,
      y: -halfHeight,
    });
  });
});

describe(tourFrame, () => {
  it("should bring the items to the upper part of the map's box, centred across it, when a step is framed", () => {
    expect(
      tourFrame({ height: 1000, left: 10, top: 20, width: 400 })
    ).toStrictEqual({
      anchor: {
        x: 210,
        y: 20 + 1000 * TOUR_GEOMETRY.anchorShare,
      },
      room: {
        height: 1000 * TOUR_GEOMETRY.roomShare,
        width: 400 - TOUR_GEOMETRY.screenMargin * 2,
      },
    });
  });
});

describe(cardPlacement, () => {
  const { cardGap, screenMargin } = TOUR_GEOMETRY;
  const card = { height: 200, width: 300 };
  const screen = { height: 900, width: 1400 };

  it("should place the card centred under the hole when it fits below", () => {
    expect(
      cardPlacement(
        { height: 100, left: 600, top: 200, width: 200 },
        card,
        screen
      )
    ).toStrictEqual({ x: 550, y: 300 + cardGap });
  });

  it("should place the card right up to the bottom margin when it just fits below", () => {
    const top = screen.height - screenMargin - card.height - cardGap - 100;

    expect(
      cardPlacement({ height: 100, left: 600, top, width: 200 }, card, screen)
    ).toStrictEqual({ x: 550, y: top + 100 + cardGap });
  });

  it("should place the card above the hole when it would run into the bottom margin below", () => {
    const top = screen.height - screenMargin - card.height - cardGap - 100 + 1;

    expect(
      cardPlacement({ height: 100, left: 600, top, width: 200 }, card, screen)
    ).toStrictEqual({ x: 550, y: top - cardGap - card.height });
  });

  it("should place the card above the hole when it does not fit below", () => {
    expect(
      cardPlacement(
        { height: 100, left: 600, top: 700, width: 200 },
        card,
        screen
      )
    ).toStrictEqual({ x: 550, y: 700 - cardGap - 200 });
  });

  it("should place the card right down to the top margin when it just fits above", () => {
    const top = screenMargin + card.height + cardGap;

    expect(
      cardPlacement(
        { height: screen.height, left: 600, top, width: 200 },
        card,
        screen
      )
    ).toStrictEqual({ x: 550, y: screenMargin });
  });

  it("should pin the card to the bottom of the screen when it fits neither below nor above", () => {
    expect(
      cardPlacement(
        { height: 800, left: 600, top: 50, width: 200 },
        card,
        screen
      )
    ).toStrictEqual({ x: 550, y: screen.height - screenMargin - card.height });
  });

  it("should keep the card inside the top margin when the screen is shorter than the card", () => {
    expect(
      cardPlacement({ height: 100, left: 0, top: 0, width: 100 }, card, {
        height: 150,
        width: 1400,
      })
    ).toStrictEqual({ x: screenMargin, y: screenMargin });
  });

  it("should keep the card off the right edge when the hole is near it", () => {
    expect(
      cardPlacement(
        { height: 100, left: 1300, top: 200, width: 100 },
        card,
        screen
      )
    ).toStrictEqual({
      x: screen.width - screenMargin - card.width,
      y: 300 + cardGap,
    });
  });
});

describe(toggleShownOf, () => {
  const nodes = [
    placed("z", 0, -200),
    placed("a", 0, 0),
    { ...placed("a", 0, 200), key: "a@b" },
  ];
  const selected: ToggleShown = { key: "picked", motion: "move" };
  const toggleStep: TourStep = {
    lit: "branch-toggle",
    targets: ["a"],
    text: "開閉",
  };
  const onToggleStep: Tour = { index: 0, kind: "open", step: toggleStep };

  it("should draw the toggle at once below the first box of the step's item, past other items' boxes, when the step lights the toggle", () => {
    expect(toggleShownOf(onToggleStep, nodes, selected)).toStrictEqual({
      key: "a",
      motion: "instant",
    });
  });

  it.each([
    ["the tour is closed", CLOSED_TOUR, nodes],
    ["the step lights boxes alone", startedTour(steps), nodes],
    ["the step's item is not on the map", onToggleStep, []],
  ] satisfies [string, Tour, PlacedNode[]][])(
    "should draw the open item's toggle as it comes when %s",
    (_, tour, shownNodes) => {
      expect(toggleShownOf(tour, shownNodes, selected)).toBe(selected);
    }
  );
});

describe(tourLitOf, () => {
  it("should light what the step lights when the tour is open", () => {
    expect(
      tourLitOf({
        index: 0,
        kind: "open",
        step: { lit: "branch-toggle", targets: ["a"], text: "開閉" },
      })
    ).toBe("branch-toggle");
  });

  it("should light the boxes alone when the tour is closed", () => {
    expect(tourLitOf(CLOSED_TOUR)).toBe("boxes");
  });
});
