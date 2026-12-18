/** The listeners a store tells when what it holds changes. */
export interface ChangeListeners {
  readonly notify: () => void;
  readonly subscribe: (listener: () => void) => () => void;
}

const CHANGED = "change";

/** Listeners for `useSyncExternalStore`, each told once per `notify` until it unsubscribes. */
export const createChangeListeners = (): ChangeListeners => {
  const changes = new EventTarget();
  return {
    notify: () => {
      changes.dispatchEvent(new Event(CHANGED));
    },
    subscribe: (listener) => {
      changes.addEventListener(CHANGED, listener);
      return () => {
        changes.removeEventListener(CHANGED, listener);
      };
    },
  };
};
