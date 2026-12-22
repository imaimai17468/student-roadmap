import { describe, expect, it } from "vite-plus/test";
import { NODES } from "./roadmap.content.ts";
import { THEME_READS } from "./theme-reads.content.ts";

const IDS = new Set(NODES.map((node) => node.id));

describe("the themes to read by", () => {
  it("should be told apart by id when they are listed", () => {
    expect(new Set(THEME_READS.map((theme) => theme.id)).size).toBe(
      THEME_READS.length
    );
  });

  it.each(THEME_READS)(
    "should gather three to five items the map holds, each once, when 「$label」 is chosen",
    ({ itemIds }) => {
      expect({
        isSmall: itemIds.length >= 3 && itemIds.length <= 5,
        missing: itemIds.filter((id) => !IDS.has(id)),
        repeated: itemIds.filter((id, index) => itemIds.indexOf(id) !== index),
      }).toStrictEqual({ isSmall: true, missing: [], repeated: [] });
    }
  );
});
