import { Option } from "effect";
import { createChangeListeners } from "./change-listeners.ts";

/** The part of the Web Storage API a saved store reads and writes through. */
export type SavedStorage = Pick<Storage, "getItem" | "setItem">;

/** A value kept in storage as text under one key, for `useSyncExternalStore`. */
export interface SavedStore<A> {
  readonly getSnapshot: () => A;
  /** Shows `value` at once and saves it, and answers whether storage took the write. */
  readonly save: (value: A) => boolean;
  readonly subscribe: (listener: () => void) => () => void;
}

/** How a saved value is read from its text and written back. */
interface SavedText<A> {
  readonly decode: (text: string) => A;
  readonly encode: (value: A) => string;
}

interface StoreState<A> {
  current: A;
  /** The saved text `current` was last read from, if any. */
  saved: Option.Option<string>;
}

/**
 * Keeps one value in `storage` under `key`, starting from `initial` where
 * nothing is saved.
 *
 * Storage can refuse a read or a write (a private window, a full quota, site
 * data turned off). The store then keeps the value in memory for the rest of
 * the visit rather than failing the page, and a snapshot is only rebuilt when
 * the saved text changes, so React sees the same object until then.
 */
export const createSavedStore = <A>(
  storage: SavedStorage,
  key: string,
  initial: A,
  { decode, encode }: SavedText<A>
): SavedStore<A> => {
  const read = Option.liftThrowable(() =>
    Option.fromNullishOr(storage.getItem(key))
  );
  const write = Option.liftThrowable((text: string) => {
    storage.setItem(key, text);
  });
  const changes = createChangeListeners();
  const state: StoreState<A> = { current: initial, saved: Option.none() };

  const getSnapshot = (): A => {
    Option.map(Option.flatten(read()), (text) => {
      if (!Option.contains(state.saved, text)) {
        state.saved = Option.some(text);
        state.current = decode(text);
      }
    });
    return state.current;
  };

  const save = (value: A): boolean => {
    state.current = value;
    const written = write(encode(value));
    changes.notify();
    return Option.isSome(written);
  };

  return { getSnapshot, save, subscribe: changes.subscribe };
};
