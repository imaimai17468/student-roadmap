import { Function, Option, Schema } from "effect";
import type { TextEffect } from "./lesson.ts";
import type { ProgressStorage } from "./progress-store.ts";

/** The effect a reader who never chose one reads with. */
const DEFAULT_TEXT_EFFECT: TextEffect = "typing";

/**
 * The key that records the text effect the reader chose, beside the progress,
 * versioned so a new shape can move to a new key.
 */
export const TEXT_EFFECT_STORAGE_KEY = "student-roadmap:text-effect:v1";

/**
 * The saved text that reads as a choice. Turning the effect off is the one
 * choice that differs from the default, so a saved "typing" reads the same as
 * nothing saved.
 */
const decodeTextEffect = Schema.decodeUnknownOption(Schema.Literals(["none"]));

export interface TextEffectStore {
  /** The effect the reader chose last, or the default where they never chose one. */
  readonly current: () => TextEffect;
  /** Keeps `effect` as the reader's choice for every lesson from now on. */
  readonly keep: (effect: TextEffect) => void;
}

/** The effect as a page the server drew has it, before the browser can tell what the reader chose. */
export const UNREAD_TEXT_EFFECT: TextEffectStore = {
  current: () => DEFAULT_TEXT_EFFECT,
  keep: Function.constVoid,
};

/**
 * Keeps the text effect the reader chose in `storage`, so it holds across
 * lessons, visits and tabs: a choice saved in another tab wins over the one
 * this tab made.
 * Where storage refuses to save the reader's choice, the choice made during
 * this visit wins over whatever storage holds until a later choice is saved
 * or the page closes.
 */
export const createTextEffectStore = (
  storage: ProgressStorage
): TextEffectStore => {
  const read = Option.liftThrowable(() =>
    Option.fromNullishOr(storage.getItem(TEXT_EFFECT_STORAGE_KEY))
  );
  const write = Option.liftThrowable((effect: TextEffect) => {
    storage.setItem(TEXT_EFFECT_STORAGE_KEY, effect);
  });
  /** The choice storage refused to save during this visit, if any. */
  const state = { unsaved: Option.none<TextEffect>() };

  const readSaved = (): Option.Option<TextEffect> =>
    Option.flatMap(Option.flatten(read()), decodeTextEffect);

  return {
    current: () =>
      Option.getOrElse(
        Option.orElse(state.unsaved, readSaved),
        () => DEFAULT_TEXT_EFFECT
      ),
    keep: (effect) => {
      state.unsaved = Option.match(write(effect), {
        onNone: () => Option.some(effect),
        onSome: () => Option.none(),
      });
    },
  };
};
