import { fireEvent } from "@testing-library/react";
import { describe, expect, it, onTestFinished, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { MapBreadcrumb } from "./map-breadcrumb.tsx";

const renderBreadcrumb = (
  onShowBox: (key: string) => void = () => {},
  onShowWhole: () => void = () => {}
) =>
  render(
    <MapBreadcrumb
      above={[
        { kind: "category", label: "能力形成" },
        { key: "tech", kind: "box", label: "技術を学ぶ" },
      ]}
      current={{ key: "means", kind: "box", label: "手段駆動" }}
      onShowBox={onShowBox}
      onShowWhole={onShowWhole}
    />
  );

describe(MapBreadcrumb, () => {
  it("should open the box a step names when that step is pressed", () => {
    const onShowBox = vi.fn<(key: string) => void>();
    fireEvent.click(
      renderBreadcrumb(onShowBox).getByRole("button", { name: "技術を学ぶ" })
    );

    expect(onShowBox).toHaveBeenCalledExactlyOnceWith("tech");
  });

  it("should show the whole map when the first step is pressed", () => {
    const onShowWhole = vi.fn<() => void>();
    fireEvent.click(
      renderBreadcrumb(undefined, onShowWhole).getByRole("button", {
        name: "全体を表示",
      })
    );

    expect(onShowWhole).toHaveBeenCalledOnce();
  });

  it("should show the category and the open box as text rather than buttons when the trail is drawn", () => {
    const { getAllByRole, getByText } = renderBreadcrumb();

    expect([
      getAllByRole("button").map((button) => button.textContent),
      getByText("能力形成").closest("button"),
      getByText("手段駆動").getAttribute("aria-current"),
    ]).toStrictEqual([["全体", "技術を学ぶ"], null, "location"]);
  });

  it("should start scrolled to its end so the open box shows when the trail is wider than the screen", () => {
    vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(480);
    onTestFinished(() => {
      vi.restoreAllMocks();
    });

    expect(renderBreadcrumb().getByRole("navigation").scrollLeft).toBe(480);
  });
});
