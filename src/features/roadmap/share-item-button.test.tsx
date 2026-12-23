import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, onTestFinished, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { ShareItemButton } from "./share-item-button.tsx";

const pressShare = (writeText: (text: string) => Promise<void>) => {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  onTestFinished(() => {
    Reflect.deleteProperty(navigator, "clipboard");
  });
  const view = render(
    <TooltipProvider>
      <ShareItemButton path="/items/start" />
    </TooltipProvider>
  );
  fireEvent.click(view.getByRole("button", { name: "共有" }));
  return view;
};

describe(ShareItemButton, () => {
  it("should show and announce that the link was copied when the clipboard took it", () => {
    const view = pressShare(
      vi.fn<(text: string) => Promise<void>>().mockResolvedValue()
    );

    return vi.waitFor(() => {
      expect({
        announced: view.getByRole("status").textContent,
        shown: screen.getByRole("tooltip").textContent,
      }).toStrictEqual({
        announced: "コピーしました",
        shown: "コピーしました",
      });
    });
  });

  it("should be named for sharing again when the reader leaves it after a copy", () => {
    const view = pressShare(
      vi.fn<(text: string) => Promise<void>>().mockResolvedValue()
    );

    return vi
      .waitFor(() => view.getByRole("button", { name: "コピーしました" }))
      .then((button) => {
        fireEvent.blur(button);

        expect({
          announced: view.getByRole("status").textContent,
          name: button.getAttribute("aria-label"),
        }).toStrictEqual({ announced: "", name: "共有" });
      });
  });

  it("should show and announce nothing when the clipboard refused the link", () => {
    const refused = vi
      .fn<(text: string) => Promise<void>>()
      .mockRejectedValue("refused");
    const view = pressShare(refused);

    return vi.waitFor(() => {
      expect({
        announced: view.getByRole("status").textContent,
        asked: refused.mock.settledResults.map(({ type }) => type),
        name: view.getByRole("button").getAttribute("aria-label"),
        shown: screen.queryByRole("tooltip"),
      }).toStrictEqual({
        announced: "",
        asked: ["rejected"],
        name: "共有",
        shown: null,
      });
    });
  });
});
