import { describe, expect, it } from "vite-plus/test";
import { MAP_OPENING, openedPanel } from "./opening.ts";
import { INITIAL_PANEL } from "./panel.ts";

const boxKeyOf = (id: string) => `box of ${id}`;

const START_OPEN = {
  ...INITIAL_PANEL,
  boxKey: "box of start",
  nodeId: "start",
  state: "open",
};

describe(openedPanel, () => {
  it("should leave the panel put away when the address opens the map", () => {
    expect(openedPanel(MAP_OPENING, boxKeyOf)).toBe(INITIAL_PANEL);
  });

  it("should open the details with focus on their heading when the address names an item", () => {
    expect(openedPanel({ id: "start", kind: "item" }, boxKeyOf)).toStrictEqual({
      ...START_OPEN,
      focusesHeading: true,
    });
  });

  it("should open the lesson on its slide over the details when the address names a slide", () => {
    expect(
      openedPanel({ id: "start", kind: "slide", place: 3 }, boxKeyOf)
    ).toStrictEqual({
      ...START_OPEN,
      lessonArrival: { kind: "linked", place: 3 },
      lessonId: "start",
      lessonStage: "open",
    });
  });
});
