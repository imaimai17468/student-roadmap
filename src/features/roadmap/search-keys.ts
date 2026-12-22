/** The part of a key press in the search field that decides what it does. */
interface FieldKey {
  readonly isComposing: boolean;
  readonly key: string;
  readonly keyCode: number;
}

/** What a key pressed in the search field does to the list under it. */
export type SearchKeyAction =
  | { readonly kind: "activate"; readonly index: number }
  | { readonly kind: "pick"; readonly index: number }
  /** The field, or the dialog round it, handles the key itself. */
  | { readonly kind: "leave" };

const LEAVE: SearchKeyAction = { kind: "leave" };

/**
 * The key code of a key an input method takes. Safari ends the composition
 * before it reports the Enter that confirmed it, so that Enter is told apart
 * by this code alone.
 */
const INPUT_METHOD_KEY_CODES: ReadonlySet<number> = new Set([229]);

/**
 * What `pressed` does while the result at `active` of `count` results is the
 * current one: ↑ and ↓ move to the result before and after it, going round at
 * the ends, and Enter picks it. A key the input method takes to convert
 * Japanese is left to it.
 */
export const searchKeyActionFor = (
  pressed: FieldKey,
  active: number,
  count: number
): SearchKeyAction => {
  if (
    pressed.isComposing ||
    INPUT_METHOD_KEY_CODES.has(pressed.keyCode) ||
    count < 1
  ) {
    return LEAVE;
  }
  const actions: ReadonlyMap<string, SearchKeyAction> = new Map<
    string,
    SearchKeyAction
  >([
    ["ArrowDown", { index: (active + 1) % count, kind: "activate" }],
    ["ArrowUp", { index: (active - 1 + count) % count, kind: "activate" }],
    ["Enter", { index: active, kind: "pick" }],
  ]);
  return actions.get(pressed.key) ?? LEAVE;
};
