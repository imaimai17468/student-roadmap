import { fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { BranchToggle } from "./branch-toggle.tsx";
import type { BranchMark } from "./shown-map.ts";

const renderToggle = (
  mark: BranchMark,
  onToggle = vi.fn<(key: string) => void>()
) => {
  const rendered = render(
    <svg>
      <BranchToggle
        at={{ x: 0, y: 0 }}
        boxKey="tm-frontend"
        category="ability"
        growth={2}
        mark={mark}
        motion="instant"
        onToggle={onToggle}
        title="フロントエンド"
      />
    </svg>
  );
  return { onToggle, toggle: rendered.getByRole("link") };
};

describe(BranchToggle, () => {
  it("should read as collapsed with the count it hides and show that count when the branch is closed", () => {
    const { toggle } = renderToggle({ hidden: 22, kind: "closed" });

    expect([
      toggle.getAttribute("aria-expanded"),
      toggle.getAttribute("aria-label"),
      toggle.textContent,
    ]).toStrictEqual(["false", "フロントエンドの下の22項目", "+22"]);
  });

  it("should read as collapsed and show the count when the zoom simplifies the open branch", () => {
    const { toggle } = renderToggle({
      depth: 2,
      hidden: 5,
      kind: "simplified",
    });

    expect([
      toggle.getAttribute("aria-expanded"),
      toggle.dataset.branch,
      toggle.textContent,
    ]).toStrictEqual(["false", "simplified", "+5"]);
  });

  it("should read as expanded and show the word for closing it when the branch is open", () => {
    const { toggle } = renderToggle({ kind: "open" });

    expect([
      toggle.getAttribute("aria-expanded"),
      toggle.textContent,
    ]).toStrictEqual(["true", "閉じる"]);
  });

  it("should toggle the box's branch when Space is pressed on it", () => {
    const { onToggle, toggle } = renderToggle({ kind: "open" });
    fireEvent.keyDown(toggle, { key: " " });

    expect(onToggle).toHaveBeenCalledWith("tm-frontend");
  });

  it("should toggle the box's branch once when Space is held down on it", () => {
    const { onToggle, toggle } = renderToggle({ kind: "open" });
    fireEvent.keyDown(toggle, { key: " " });
    fireEvent.keyDown(toggle, { key: " ", repeat: true });

    expect(onToggle).toHaveBeenCalledOnce();
  });

  it("should leave the branch as it is when another key is pressed on it", () => {
    const { onToggle, toggle } = renderToggle({ kind: "open" });
    fireEvent.keyDown(toggle, { key: "a" });

    expect(onToggle).not.toHaveBeenCalled();
  });

  it("should toggle the box's branch when it is clicked", () => {
    const { onToggle, toggle } = renderToggle({ kind: "open" });
    fireEvent.click(toggle);

    expect(onToggle).toHaveBeenCalledWith("tm-frontend");
  });
});
