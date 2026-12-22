import { Array } from "effect";
import { describe, expect, it } from "vite-plus/test";
import { GOAL_PARTS, START_CHOICES } from "./goals.content.ts";
import { NODES } from "./roadmap.content.ts";
import { goalsOf } from "./start-guide.ts";

const IDS = new Set(NODES.map((node) => node.id));

const GOALS = START_CHOICES.flatMap(goalsOf);

describe("the choices of where to start", () => {
  it("should be told apart by id, the goals inside a group included, when they are listed", () => {
    const ids = [
      ...START_CHOICES.filter((choice) => choice.kind === "group"),
      ...GOALS,
    ].map(({ id }) => id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(GOALS)(
    "should list ten to twenty items the map holds, each once and in a listed part that is not empty, when 「$label」 is chosen",
    ({ itemIds }) => {
      const parts = Object.values(itemIds);
      const ids = parts.flat();

      expect({
        empty: parts.filter((part) => Array.isReadonlyArrayEmpty(part)),
        isFocused: ids.length >= 10 && ids.length <= 20,
        missing: ids.filter((id) => !IDS.has(id)),
        repeated: ids.filter((id, index) => ids.indexOf(id) !== index),
        unlisted: Object.keys(itemIds).filter(
          (name) => !GOAL_PARTS.some(({ part }) => part === name)
        ),
      }).toStrictEqual({
        empty: [],
        isFocused: true,
        missing: [],
        repeated: [],
        unlisted: [],
      });
    }
  );
});
