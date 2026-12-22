import { describe, expect, it } from "vite-plus/test";
import type { Panel, Pick, TrailStop } from "./panel.ts";
import {
  closedPanel,
  INITIAL_PANEL,
  lessonAskedPanel,
  lessonOpenedPanel,
  pickedPanel,
} from "./panel.ts";
import { followedPanel, returnedPanel, stopIdOf } from "./trail.ts";

const pickOf = (id: string): Pick => ({
  boxKey: id,
  focusesHeading: true,
  motion: "move",
  nodeId: id,
});

const detailsOf = (panel: Panel): TrailStop => ({
  panel,
  reading: { kind: "details" },
  view: { scale: 2, x: 1, y: 1 },
});

const lessonOf = (panel: Panel): TrailStop => ({
  ...detailsOf(panel),
  reading: {
    guide: { kind: "closed" },
    kind: "lesson",
    mode: "whole",
    place: 4,
  },
});

const onA = pickedPanel(INITIAL_PANEL, pickOf("a"));

/** The panel on `panel`'s item with the lesson of `id` open over it. */
const readingOf = (panel: Panel, id: string) =>
  lessonOpenedPanel(lessonAskedPanel(panel, { id, opener: "start-guide" }));

describe(stopIdOf, () => {
  it("should name the item whose lesson was open when the reader left a lesson, and the item in the panel otherwise", () => {
    const reading = readingOf(onA, "b");

    expect([
      stopIdOf(lessonOf(reading)),
      stopIdOf(detailsOf(reading)),
    ]).toStrictEqual(["b", "a"]);
  });
});

describe(followedPanel, () => {
  it("should open the related item with the lesson put away and add the stop to the end when the reader follows it", () => {
    const first = detailsOf(onA);
    const reading = readingOf(followedPanel(onA, first, pickOf("b")), "b");
    const second = lessonOf(reading);

    expect(followedPanel(reading, second, pickOf("a"))).toStrictEqual({
      ...pickedPanel(reading, pickOf("a")),
      trail: [first, second],
    });
  });

  it("should leave the panel as it is when it has changed since the item was pressed", () => {
    const closed = closedPanel(onA, "instant");

    expect(followedPanel(closed, detailsOf(onA), pickOf("b"))).toBe(closed);
  });
});

describe(returnedPanel, () => {
  it("should go back one stop at a time and end with none when the reader went round to the first item", () => {
    const first = detailsOf(onA);
    const onB = followedPanel(onA, first, pickOf("b"));
    const second = detailsOf(onB);
    const round = followedPanel(onB, second, pickOf("a"));
    const backOnB = returnedPanel(round, second, "fade");
    const backOnA = returnedPanel(backOnB, first, "fade");

    expect([backOnB, backOnA]).toStrictEqual([
      {
        ...onB,
        focusesHeading: false,
        motion: "fade",
        pickCount: 4,
      },
      {
        ...onA,
        focusesHeading: false,
        motion: "fade",
        pickCount: 5,
      },
    ]);
  });

  it("should open the lesson again, laid out as it was left, over the same panel when the reader left a lesson", () => {
    const reading = readingOf(closedPanel(onA, "instant"), "b");
    const stop = lessonOf(reading);

    expect(
      returnedPanel(followedPanel(reading, stop, pickOf("c")), stop, "fade")
    ).toMatchObject({
      lessonArrival: { kind: "returned", mode: "whole" },
      lessonId: "b",
      lessonOpener: "start-guide",
      lessonStage: "open",
      nodeId: "a",
      state: "closed",
    });
  });

  it("should open no lesson when one was only asked for as the reader left the details", () => {
    const asked = lessonAskedPanel(onA, {
      id: "a",
      opener: "detail",
    });
    const stop = detailsOf(asked);

    expect(
      returnedPanel(followedPanel(asked, stop, pickOf("b")), stop, "fade")
    ).toMatchObject({ lessonStage: "closed" });
  });

  it("should leave the panel as it is when it was closed since or the stop is not the last one", () => {
    const first = detailsOf(onA);
    const onB = followedPanel(onA, first, pickOf("b"));
    const closed = closedPanel(onB, "instant");

    expect([
      returnedPanel(closed, first, "fade") === closed,
      returnedPanel(onB, detailsOf(onA), "fade") === onB,
    ]).toStrictEqual([true, true]);
  });
});
