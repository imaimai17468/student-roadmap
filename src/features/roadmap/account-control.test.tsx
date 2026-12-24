import { fireEvent, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { describe, expect, it, onTestFinished, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { AccountControl } from "./account-control.tsx";
import type { LinkEnd } from "./account-link.ts";
import { ACCOUNT_COPY } from "./account.content.ts";

const READER = {
  avatarUrl: null,
  email: "reader@example.com",
  id: "reader",
  name: "Reader",
};

/** The button for `user` on the page at `address`, whose every press ends in `end`. */
const openControl = (
  user: typeof READER | null,
  end: LinkEnd,
  address = "/items/start"
) => {
  window.history.replaceState(null, "", address);
  onTestFinished(() => {
    window.history.replaceState(null, "", "/");
  });
  const told = vi.spyOn(toast, "error").mockReturnValue("");
  const onLink = vi.fn<() => Promise<LinkEnd>>().mockResolvedValue(end);
  const onUnlink = vi
    .fn<(account: string) => Promise<LinkEnd>>()
    .mockResolvedValue(end);
  const page = render(
    <TooltipProvider>
      <AccountControl
        controlRef={null}
        hintSide="right"
        onLink={onLink}
        onUnlink={onUnlink}
        user={user}
      />
    </TooltipProvider>
  );
  return {
    onLink,
    onUnlink,
    openMenu: () =>
      fireEvent.keyDown(page.getByRole("button"), { key: "Enter" }),
    press: () => fireEvent.click(page.getByRole("button")),
    told,
  };
};

describe(AccountControl, () => {
  it("should link once when it is pressed again before the page is left", () => {
    const { onLink, press } = openControl(null, "leaving");
    press();
    press();

    expect(onLink).toHaveBeenCalledOnce();
  });

  it("should tell the reader and take another press when linking failed", () => {
    const { onLink, press, told } = openControl(null, "failed");
    press();

    return waitFor(() => {
      expect(told).toHaveBeenCalledWith(ACCOUNT_COPY.linkFailed);
    }).then(() => {
      press();

      expect(onLink).toHaveBeenCalledTimes(2);
    });
  });

  it("should tell the reader once and clear the reason from the address when Google hands a failed sign-in back", () => {
    const { told } = openControl(
      null,
      "leaving",
      "/items/start?error=access_denied"
    );

    return waitFor(() => {
      expect([told.mock.calls, window.location.search]).toStrictEqual([
        [[ACCOUNT_COPY.linkFailed]],
        "",
      ]);
    });
  });

  it("should name the account and sign nobody out when the reader's picture is pressed", () => {
    const { onUnlink, openMenu } = openControl(READER, "leaving");
    openMenu();

    expect([
      screen.getByRole("menu").textContent,
      onUnlink.mock.calls,
    ]).toStrictEqual([`${READER.email}${ACCOUNT_COPY.unlink}`, []]);
  });

  it("should sign the reader out of their own account, and tell them when it failed", () => {
    const { onUnlink, openMenu, told } = openControl(READER, "failed");
    openMenu();
    fireEvent.click(screen.getByRole("menuitem"));

    return waitFor(() => {
      expect([onUnlink.mock.calls, told.mock.calls]).toStrictEqual([
        [["reader"]],
        [[ACCOUNT_COPY.unlinkFailed]],
      ]);
    });
  });
});
