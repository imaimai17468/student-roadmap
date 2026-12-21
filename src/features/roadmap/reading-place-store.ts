import { Option, Schema } from "effect";
import type { ProgressStorage } from "./progress-store.ts";

/**
 * The key that records, for each lesson read partway, the line the reader
 * was on, beside the progress, versioned so a new shape can move to a new key.
 */
export const READING_PLACE_STORAGE_KEY = "student-roadmap:reading-place:v1";

const StoredPlaces = Schema.fromJsonString(
  Schema.Record(Schema.String, Schema.Int)
);
const decodeStoredPlaces = Schema.decodeUnknownOption(StoredPlaces);
const encodeStoredPlaces = Schema.encodeOption(StoredPlaces);

/** `places` with `lessonId` set to `place`, or left out where `place` is 1 or less. */
const withPlace = (
  places: Map<string, number>,
  lessonId: string,
  place: number
): Map<string, number> => {
  const next = new Map(places);
  if (place <= 1) {
    next.delete(lessonId);
  } else {
    next.set(lessonId, place);
  }
  return next;
};

export interface ReadingPlaceStore {
  /** Forgets where the reader was in `lessonId`, so it opens from its first line again. */
  readonly forget: (lessonId: string) => void;
  /** Keeps `place`, counted from 1, as the line the reader is on in `lessonId`; a place of 1 or less keeps nothing. */
  readonly keep: (lessonId: string, place: number) => void;
  /** The line, counted from 1, the reader was on in `lessonId`, or 1 where none is kept. */
  readonly placeOf: (lessonId: string) => number;
}

/**
 * Keeps the line the reader was on in each lesson in `storage`, so a lesson
 * left partway opens again where they left it. This is the reading position
 * alone: it neither starts nor completes the lesson's progress. A lesson on
 * its first line keeps no entry. Text that is not such a record reads as
 * none, and where storage refuses a read or a write, places are kept in
 * memory for this visit. Storage is read the first time a place is asked
 * for or kept, and again before each write.
 */
export const createReadingPlaceStore = (
  storage: ProgressStorage
): ReadingPlaceStore => {
  const read = Option.liftThrowable(() =>
    Option.fromNullishOr(storage.getItem(READING_PLACE_STORAGE_KEY))
  );
  const write = Option.liftThrowable((text: string) => {
    storage.setItem(READING_PLACE_STORAGE_KEY, text);
  });
  const readSaved = (): Option.Option<Map<string, number>> =>
    Option.map(
      Option.flatMap(Option.flatten(read()), decodeStoredPlaces),
      (record) => new Map(Object.entries(record))
    );
  const state = {
    places: Option.none<Map<string, number>>(),
  };

  /** The places this visit knows, read from storage the first time they are asked for. */
  const known = (): Map<string, number> =>
    Option.getOrElse(state.places, () => {
      const places = Option.getOrElse(readSaved(), () => new Map());
      state.places = Option.some(places);
      return places;
    });

  // Another tab may have saved places since this one read them, so the
  // write starts from what storage holds now and changes only this lesson.
  const keep = (lessonId: string, place: number): void => {
    state.places = Option.some(withPlace(known(), lessonId, place));
    const saved = withPlace(
      Option.getOrElse(readSaved(), known),
      lessonId,
      place
    );
    Option.map(encodeStoredPlaces(Object.fromEntries(saved)), write);
  };

  return {
    forget: (lessonId) => {
      keep(lessonId, 1);
    },
    keep,
    placeOf: (lessonId) =>
      Option.getOrElse(Option.fromNullishOr(known().get(lessonId)), () => 1),
  };
};
