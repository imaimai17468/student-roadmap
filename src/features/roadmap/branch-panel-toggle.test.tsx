import { fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { BranchPanelToggle } from "./branch-panel-toggle.tsx";

describe(BranchPanelToggle, () => {
  it("should read as collapsed with the count it hides when the branch is closed", () => {
    const toggle = render(
      <BranchPanelToggle
        mark={{ hidden: 22, kind: "closed" }}
        onToggle={vi.fn<() => void>()}
        title="フロントエンド"
      />
    ).getByRole("button");

    expect([
      toggle.getAttribute("aria-expanded"),
      toggle.textContent,
    ]).toStrictEqual(["false", "フロントエンドの下の22項目"]);
  });

  it("should read as expanded when the branch is open", () => {
    const toggle = render(
      <BranchPanelToggle
        mark={{ kind: "open" }}
        onToggle={vi.fn<() => void>()}
        title="フロントエンド"
      />
    ).getByRole("button");

    expect(toggle.getAttribute("aria-expanded")).toBe("true");
  });

  it("should toggle the branch when it is pressed", () => {
    const onToggle = vi.fn<() => void>();
    const toggle = render(
      <BranchPanelToggle
        mark={{ kind: "open" }}
        onToggle={onToggle}
        title="フロントエンド"
      />
    ).getByRole("button");
    fireEvent.click(toggle);

    expect(onToggle).toHaveBeenCalledOnce();
  });
});
