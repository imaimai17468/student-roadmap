import { describe, expect, it, vi } from "vite-plus/test";
import { showAddress } from "./address.ts";

const KEPT_STATE = { key: "scroll" };

const hostAt = (
  pathname: string,
  replaceState = vi.fn<History["replaceState"]>()
) => ({
  history: { replaceState, state: KEPT_STATE },
  location: { pathname },
});

describe(showAddress, () => {
  it("should replace the address and keep the entry's state when the page shows something else", () => {
    const host = hostAt("/");
    showAddress(host, "/items/start");

    expect(host.history.replaceState.mock.calls).toStrictEqual([
      [KEPT_STATE, "", "/items/start"],
    ]);
  });

  it("should leave the address with its query when it already shows the path", () => {
    const host = hostAt("/items/start");
    showAddress(host, "/items/start");

    expect(host.history.replaceState).not.toHaveBeenCalled();
  });

  it("should carry on when the browser refuses the change", () => {
    const refuse = vi.fn<History["replaceState"]>(() => {
      decodeURIComponent("%");
    });

    expect(() => {
      showAddress(hostAt("/", refuse), "/items/start");
    }).not.toThrow();
  });
});
