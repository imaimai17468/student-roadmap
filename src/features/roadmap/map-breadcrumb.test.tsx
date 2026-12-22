import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, onTestFinished, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { MapBreadcrumb } from "./map-breadcrumb.tsx";

/** A step is 30 wide and 20 more for each character of its name, and the list 10 wider than its steps. */
const widthOf = (element: Element): number => {
  if (element.tagName === "OL") {
    return [...element.children].reduce(
      (total, item) => total + widthOf(item),
      10
    );
  }
  return 30 + 20 * element.textContent.length;
};

/**
 * Stands in for the browser's layout and `ResizeObserver`, which jsdom lacks:
 * the trail has `room`, and everything in it the width `widthOf` gives.
 * Hands back `resizeTo`, which gives the trail another room and reports it.
 */
const layOutTrail = (room: number) => {
  const widths = new Map([["NAV", room]]);
  const connected = new Set<() => void>();
  class ResizeObserverDouble implements ResizeObserver {
    readonly #report: () => void;
    constructor(report: () => void) {
      this.#report = report;
    }
    observe = () => {
      connected.add(this.#report);
    };
    unobserve = () => {
      connected.delete(this.#report);
    };
    disconnect = () => {
      connected.delete(this.#report);
    };
  }
  vi.stubGlobal("ResizeObserver", ResizeObserverDouble);
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
    function rectOf(this: Element) {
      return new DOMRect(0, 0, widths.get(this.tagName) ?? widthOf(this), 40);
    }
  );
  onTestFinished(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
  return {
    resizeTo: (width: number) => {
      widths.set("NAV", width);
      act(() => {
        [...connected].map((report) => {
          report();
          return report;
        });
      });
    },
  };
};

const renderBreadcrumb = ({
  onShowBox = () => {},
  onShowWhole = () => {},
  room = 1000,
}: {
  readonly onShowBox?: (key: string) => void;
  readonly onShowWhole?: () => void;
  readonly room?: number;
} = {}) => {
  const { resizeTo } = layOutTrail(room);
  const view = render(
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
  return { ...view, resizeTo };
};

/** What the trail reads as, a step at a time. */
const stepsOf = ({ getAllByRole }: ReturnType<typeof renderBreadcrumb>) =>
  getAllByRole("listitem").map((item) => item.textContent);

const openMenu = ({ getByRole }: ReturnType<typeof renderBreadcrumb>) => {
  fireEvent.keyDown(getByRole("button", { name: "省いた位置を表示" }), {
    key: "Enter",
  });
  return screen.getByRole("menu");
};

describe(MapBreadcrumb, () => {
  it("should open the box a step names when that step is pressed", () => {
    const onShowBox = vi.fn<(key: string) => void>();
    fireEvent.click(
      renderBreadcrumb({ onShowBox }).getByRole("button", {
        name: "技術を学ぶ",
      })
    );

    expect(onShowBox).toHaveBeenCalledExactlyOnceWith("tech");
  });

  it("should show the whole map when the first step is pressed", () => {
    const onShowWhole = vi.fn<() => void>();
    fireEvent.click(
      renderBreadcrumb({ onShowWhole }).getByRole("button", {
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

  it("should put a button in place of the steps nearest the whole map when the trail is wider than its room", () => {
    expect(stepsOf(renderBreadcrumb({ room: 360 }))).toStrictEqual([
      "全体",
      "",
      "技術を学ぶ",
      "手段駆動",
    ]);
  });

  it("should list the steps left out in order when their button is pressed", () => {
    expect(openMenu(renderBreadcrumb({ room: 300 })).textContent).toBe(
      "能力形成技術を学ぶ"
    );
  });

  it("should open the box a step left out names when it is chosen from the list", () => {
    const onShowBox = vi.fn<(key: string) => void>();
    const view = renderBreadcrumb({ onShowBox, room: 300 });
    openMenu(view);
    fireEvent.click(screen.getByRole("menuitem", { name: "技術を学ぶ" }));

    expect(onShowBox).toHaveBeenCalledExactlyOnceWith("tech");
  });

  it("should fit the trail to its room again when another box opens", () => {
    const view = renderBreadcrumb({ room: 360 });
    view.rerender(
      <MapBreadcrumb
        above={[{ key: "tech", kind: "box", label: "技術を学ぶ" }]}
        current={{ key: "purpose", kind: "box", label: "目的駆動" }}
        onShowBox={() => {}}
        onShowWhole={() => {}}
      />
    );

    expect(stepsOf(view)).toStrictEqual(["全体", "技術を学ぶ", "目的駆動"]);
  });

  it("should show every step again when its room grows", () => {
    const view = renderBreadcrumb({ room: 300 });
    view.resizeTo(1000);

    expect(stepsOf(view)).toStrictEqual([
      "全体",
      "能力形成",
      "技術を学ぶ",
      "手段駆動",
    ]);
  });
});
