import { describe, expect, it } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { standInForDialog } from "@/shared/testing/stand-in-for-dialog";
import { showModalFocusing } from "./modal-dialog.ts";

const renderDialog = (selector: string) => {
  standInForDialog();
  const view = render(
    <dialog ref={showModalFocusing(selector)}>
      <button type="button">閉じる</button>
      <button data-next="" type="button">
        次へ
      </button>
    </dialog>
  );
  return { ...view, dialog: view.getByRole("dialog") };
};

describe(showModalFocusing, () => {
  it("should show the dialog with focus on the control picked when it is attached", () => {
    renderDialog("[data-next]");

    expect(document.activeElement?.textContent).toBe("次へ");
  });

  it("should show the dialog when it holds no such control", () => {
    expect(renderDialog("[data-missing]").dialog).toHaveAttribute("open");
  });

  it("should close the dialog when it is detached", () => {
    const { dialog, unmount } = renderDialog("[data-next]");
    unmount();

    expect(dialog).not.toHaveAttribute("open");
  });
});
