/** The listeners a store tells when what it holds changes. */
export interface ChangeListeners {
  readonly notify: () => void;
  readonly subscribe: (listener: () => void) => () => void;
}

/**
 * Listeners for `useSyncExternalStore`, each told once per `notify` until it
 * unsubscribes, through an event named `name`.
 */
export const createChangeListeners = (name: string): ChangeListeners => {
  const changes = new EventTarget();
  return {
    notify: () => {
      changes.dispatchEvent(new Event(name));
    },
    subscribe: (listener) => {
      changes.addEventListener(name, listener);
      return () => {
        changes.removeEventListener(name, listener);
      };
    },
  };
};
