import { fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { standInForDialog } from "@/shared/testing/stand-in-for-dialog";
import type { RoadmapNode } from "./graph.ts";
import { NodeSearchDialog } from "./node-search-dialog.tsx";

const node = (id: string, title: string): RoadmapNode => ({
  category: "ability",
  id,
  mode: { kind: "progress" },
  summary: "",
  tier: 3,
  timing: "",
  title,
  track: "expertise",
});

const NODES = [node("react", "React"), node("router", "React Router")];

const renderSearch = () => {
  standInForDialog();
  const onClose = vi.fn<() => void>();
  const onPick = vi.fn<(key: string) => void>();
  const view = render(
    <NodeSearchDialog
      boxesById={new Map(NODES.map(({ id }) => [id, [{ key: `${id}-box` }]]))}
      locked={new Set()}
      nodes={NODES}
      onClose={onClose}
      onPick={onPick}
      onStartGuide={() => {}}
      places={{ boxes: new Map(), categories: [], tracks: [] }}
      progress={new Map()}
    />
  );
  const field = view.getByRole("combobox", { name: "ノードを探す" });
  return {
    ...view,
    field,
    onClose,
    onPick,
    type: (value: string) => {
      fireEvent.change(field, { target: { value } });
    },
  };
};

/** The title of the result the field names as the current one. */
const currentOf = ({ container, field }: ReturnType<typeof renderSearch>) =>
  container.querySelector(
    `[id="${field.getAttribute("aria-activedescendant")}"][aria-selected="true"]`
  )?.textContent;

describe(NodeSearchDialog, () => {
  it("should put focus in the field and list nothing when it opens", () => {
    const { field, queryByRole } = renderSearch();

    expect([
      document.activeElement === field,
      field.getAttribute("aria-expanded"),
      queryByRole("listbox"),
    ]).toStrictEqual([true, "false", null]);
  });

  it("should announce the count and make the first result the current one when items match", () => {
    const view = renderSearch();
    view.type("react");

    expect([
      view.getByRole("status").textContent,
      view.field.getAttribute("aria-expanded"),
      currentOf(view),
    ]).toStrictEqual(["2件", "true", "ReactToDo・未着手"]);
  });

  it("should suggest other words when nothing matches", () => {
    const view = renderSearch();
    view.type("zzz");

    expect(view.getByRole("status").textContent).toContain(
      "別の言葉か、もっと短い言葉"
    );
  });

  it("should open the current result when Enter is pressed after moving to it", () => {
    const view = renderSearch();
    view.type("react");
    fireEvent.keyDown(view.field, { key: "ArrowDown" });
    fireEvent.keyDown(view.field, { key: "Enter" });

    expect(view.onPick).toHaveBeenCalledExactlyOnceWith("router-box");
  });

  it("should open nothing when Enter confirms a Japanese conversion", () => {
    const view = renderSearch();
    view.type("react");
    fireEvent.keyDown(view.field, { isComposing: true, key: "Enter" });

    expect(view.onPick).not.toHaveBeenCalled();
  });

  it("should go back to the first result when the words change", () => {
    const view = renderSearch();
    view.type("react");
    fireEvent.keyDown(view.field, { key: "ArrowDown" });
    view.type("reac");

    expect(currentOf(view)).toBe("ReactToDo・未着手");
  });

  it("should open a result when it is pressed", () => {
    const view = renderSearch();
    view.type("router");
    fireEvent.click(view.getByRole("option"));

    expect(view.onPick).toHaveBeenCalledExactlyOnceWith("router-box");
  });

  it("should make a result the current one when the pointer moves over it", () => {
    const view = renderSearch();
    view.type("react");
    fireEvent.pointerMove(view.getByRole("option", { name: /Router/u }));

    expect(currentOf(view)).toBe("React RouterToDo・未着手");
  });

  it("should close without opening anything when the dialog is cancelled or its close button is pressed", () => {
    const view = renderSearch();
    fireEvent(
      view.getByRole("dialog"),
      new Event("cancel", { cancelable: true })
    );
    fireEvent.click(view.getByRole("button", { name: "検索を閉じる" }));

    expect([
      view.onClose.mock.calls.length,
      view.onPick.mock.calls.length,
    ]).toStrictEqual([2, 0]);
  });
});
