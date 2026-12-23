import { Array, Option, Predicate, Schema } from "effect";

/** The lessons kept to read later, by id, the one saved last first. */
export type ReadLater = readonly string[];

export const EMPTY_READ_LATER: ReadLater = [];

/** What the map tells `decodeReadLater` about the lessons a save may name. */
export interface SavedLessons {
  readonly lessonIds: ReadonlySet<string>;
  /** An item folded into another, mapped to the item that took it over. */
  readonly mergedInto: ReadonlyMap<string, string>;
}

const decodeStored = Schema.decodeOption(
  Schema.fromJsonString(Schema.Array(Schema.Unknown))
);

const encodeStored = Schema.encodeSync(
  Schema.fromJsonString(Schema.Array(Schema.String))
);

/**
 * Reads what `encodeReadLater` wrote. Text that is not a list reads as
 * nothing saved, and an entry that names no lesson on the map is dropped. An
 * item folded into another reads as the one that took it over, once where
 * both were saved.
 */
export const decodeReadLater = (
  text: string,
  { lessonIds, mergedInto }: SavedLessons
): ReadLater =>
  Array.dedupe(
    Array.filter(
      Array.flatten(Option.toArray(decodeStored(text))),
      Predicate.isString
    )
      .map((id) =>
        Option.getOrElse(Option.fromNullishOr(mergedInto.get(id)), () => id)
      )
      .filter((id) => lessonIds.has(id))
  );

export const encodeReadLater = (saved: ReadLater): string =>
  encodeStored(saved);

/**
 * What the list shows: the lessons saved, and those in `held`, which it showed
 * before, so one taken off it stays to be put back.
 */
export const listedReadLater = (
  saved: ReadLater,
  held: ReadLater
): ReadLater => {
  const heldIds = new Set(held);
  return [...saved.filter((id) => !heldIds.has(id)), ...held];
};

/**
 * `saved` without the lesson `id`, or with it where it was not saved. It goes
 * back to its place in `listed`, the list on screen, and first where no list
 * shows it.
 */
export const toggledReadLater = (
  saved: ReadLater,
  id: string,
  listed: ReadLater
): ReadLater => {
  if (saved.includes(id)) {
    return saved.filter((other) => other !== id);
  }
  if (!listed.includes(id)) {
    return [id, ...saved];
  }
  const kept = new Set([id, ...saved]);
  return listedReadLater(saved, listed).filter((other) => kept.has(other));
};

/** Whether every one of the lessons `ids` is saved. */
export const areAllSaved = (
  saved: ReadLater,
  ids: readonly string[]
): boolean => {
  const savedIds = new Set(saved);
  return ids.every((id) => savedIds.has(id));
};

/**
 * `saved` without the lessons `ids` where it holds them all, or with those it
 * lacks put first, in their order.
 */
export const allToggledReadLater = (
  saved: ReadLater,
  ids: readonly string[]
): ReadLater => {
  if (areAllSaved(saved, ids)) {
    const taken = new Set(ids);
    return saved.filter((id) => !taken.has(id));
  }
  const savedIds = new Set(saved);
  return [...ids.filter((id) => !savedIds.has(id)), ...saved];
};
