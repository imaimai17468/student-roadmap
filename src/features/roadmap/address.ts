import { Option } from "effect";

/** The part of the browser that holds the address bar. */
interface AddressHost {
  readonly history: Pick<History, "replaceState" | "state">;
  readonly location: Pick<Location, "pathname">;
}

/**
 * Shows `path` in the address bar of `host` without adding to its history.
 * The entry keeps its state, where the router keeps the key of the entry's
 * scroll position. An address already on `path` keeps its query. A browser
 * that refuses the change, as Safari does after 100 within 30 seconds, keeps
 * the address it had.
 */
export const showAddress = (host: AddressHost, path: string): void => {
  if (host.location.pathname === path) {
    return;
  }
  Option.liftThrowable(() => {
    host.history.replaceState(host.history.state, "", path);
  })();
};
