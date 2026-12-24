import type { Array } from "effect";
import { describe, expect, it } from "vite-plus/test";
import { TOUR_GEOMETRY } from "./map.tuning.ts";
import type { Tour, TourStep } from "./tour.ts";
import {
  cardPlacement,
  centredPlacement,
  CLOSED_TOUR,
  dialogStageOf,
  nextTourChange,
  shownTourOf,
  startedTour,
  surfaceOf,
  tourFrame,
  tourSpotOf,
  tourTargetsOf,
} from "./tour.ts";

const first: TourStep = { spot: { ids: ["a"], kind: "items" }, text: "一つ目" };
const second: TourStep = {
  spot: { ids: ["b", "c"], kind: "items" },
  text: "二つ目",
};
const steps: Array.NonEmptyReadonlyArray<TourStep> = [first, second];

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

describe(tourSpotOf, () => {
  it("should name what the tour lights up when it is open, and nothing when it is closed", () => {
    const guide = startedTour([
      { spot: { ids: ["a"], kind: "guide" }, text: "看板" },
    ]);

    expect([
      tourSpotOf(guide),
      tourSpotOf(startedTour(steps)),
      tourSpotOf(CLOSED_TOUR),
    ]).toStrictEqual(["guide", "items", "none"]);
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

describe(centredPlacement, () => {
  const { screenMargin } = TOUR_GEOMETRY;
  const card = { height: 200, width: 300 };
  const screen = { height: 900, width: 1400 };

  it("should place the card in the middle of the screen when it fits", () => {
    expect(centredPlacement(card, screen)).toStrictEqual({
      x: 550,
      y: 350,
    });
  });

  it("should keep the card inside the margins when the screen is smaller than it", () => {
    expect(centredPlacement(card, { height: 100, width: 100 })).toStrictEqual({
      x: screenMargin,
      y: screenMargin,
    });
  });
});
