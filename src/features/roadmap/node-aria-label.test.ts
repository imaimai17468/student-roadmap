import { describe, expect, it } from "vite-plus/test";
import { nodeAriaLabel } from "./node-aria-label.ts";

describe(nodeAriaLabel, () => {
  it("should name the track and then the state when the title differs from the track", () => {
    expect(
      nodeAriaLabel("資格や検定に挑戦する", "技術・専門性", "未着手", [])
    ).toBe("資格や検定に挑戦する（技術・専門性・未着手）");
  });

  it("should name the state alone when the item is titled after its track", () => {
    expect(nodeAriaLabel("技術・専門性", "技術・専門性", "未着手", [])).toBe(
      "技術・専門性（未着手）"
    );
  });

  it("should name the notes after the state when the box carries some", () => {
    expect(
      nodeAriaLabel("Python", "技術を学ぶ", "未着手", [
        "ほかの場所にもあります",
      ])
    ).toBe("Python（技術を学ぶ・未着手・ほかの場所にもあります）");
  });
});
