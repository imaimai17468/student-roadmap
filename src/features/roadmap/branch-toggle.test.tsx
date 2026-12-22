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
        mark={mark}
        onToggle={onToggle}
        title="フロントエンド"
      />
    </svg>
  );
  return { onToggle, toggle: rendered.getByRole("link") };
};

describe(BranchToggle, () => {
  it("should read as collapsed and show the count when the branch is closed", () => {
    const { toggle } = renderToggle({ hidden: 22, kind: "closed" });

    expect([
      toggle.getAttribute("aria-expanded"),
      toggle.getAttribute("aria-label"),
      toggle.textContent,
    ]).toStrictEqual(["false", "フロントエンドの下の22項目", "+22項目"]);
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
    ]).toStrictEqual(["false", "simplified", "+5項目"]);
  });

  it("should read as expanded and show no text when the branch is open", () => {
    const { toggle } = renderToggle({ kind: "open" });

    expect([
      toggle.getAttribute("aria-expanded"),
      toggle.textContent,
    ]).toStrictEqual(["true", ""]);
  });

  it("should toggle the box's branch when it is clicked", () => {
    const { onToggle, toggle } = renderToggle({ kind: "open" });
    fireEvent.click(toggle);

    expect(onToggle).toHaveBeenCalledWith("tm-frontend");
  });
});
