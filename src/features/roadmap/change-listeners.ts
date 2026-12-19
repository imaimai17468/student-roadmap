/** The listeners a store tells when what it holds changes. */
export interface ChangeListeners {
  readonly notify: () => void;
  readonly subscribe: (listener: () => void) => () => void;
}

/**
 * Listeners for `useSyncExternalStore`, each told once per `notify` until it
 * unsubscribes. Each set of listeners has an event target of its own, so the
 * event's name tells nothing apart.
 */
export const createChangeListeners = (): ChangeListeners => {
  const changes = new EventTarget();
  return {
    notify: () => {
      changes.dispatchEvent(new Event("change"));
    },
    subscribe: (listener) => {
      changes.addEventListener("change", listener);
      return () => {
        changes.removeEventListener("change", listener);
      };
    },
  };
};
