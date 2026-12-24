import { Array, Option, Order, Predicate, Record, Schema, pipe } from "effect";
import type { MapItems, Progress } from "./progress.ts";
import { decodeProgress, StartedSchema } from "./progress.ts";
import type { ReadLater, SavedLessons } from "./read-later.ts";
import { decodeReadLater, encodeReadLater } from "./read-later.ts";

/** What a reader has saved on the map: each started item's status, and the lessons kept to read later. */
export interface Saves {
  readonly progress: Progress;
  readonly readLater: ReadLater;
}

/** What the map tells the reading of saves about the items they may name. */
export type SavesOnMap = MapItems & SavedLessons;

/**
 * An account's saves as the server keeps them: two JSON objects keyed by item,
 * one holding each status and one the time each lesson was saved.
 */
const SavesTextSchema = Schema.Struct({
  progress: Schema.String,
  readLater: Schema.String,
});

export type SavesText = typeof SavesTextSchema.Type;

export const NO_SAVES_TEXT: SavesText = { progress: "{}", readLater: "{}" };

/**
 * What a request is answered with: whose saves they are, which a page left
 * open while another account signed in tells from its own, and the saves.
 */
export const AccountAnswerSchema = Schema.Struct({
  account: Schema.String,
  ...SavesTextSchema.fields,
});

export type AccountAnswer = typeof AccountAnswerSchema.Type;

/**
 * What changed in a reader's saves, by item: the new status or the time a
 * lesson was saved, and none where the item's entry goes.
 */
export const SavesChangeSchema = Schema.Struct({
  progress: Schema.Record(
    Schema.String,
    Schema.OptionFromNullOr(StartedSchema)
  ),
  readLater: Schema.Record(Schema.String, Schema.OptionFromNullOr(Schema.Int)),
});

export type SavesChange = typeof SavesChangeSchema.Type;

/** A change to the saves of `account`, which the server refuses where another account is signed in. */
export const AccountChangeSchema = Schema.Struct({
  account: Schema.String,
  ...SavesChangeSchema.fields,
});

export type AccountChange = typeof AccountChangeSchema.Type;

const decodeSavedTimes = Schema.decodeOption(
  Schema.fromJsonString(Schema.Record(Schema.String, Schema.Finite))
);

/** Reads an account's saves as the items on this version of the map, the lesson saved last first. */
export const savesOf = (text: SavesText, onMap: SavesOnMap): Saves => {
  const times = Option.getOrElse(decodeSavedTimes(text.readLater), () =>
    Record.empty<string, number>()
  );
  const lastFirst = Array.sortWith(
    Record.toEntries(times),
    ([, savedAt]) => savedAt,
    Order.flip(Order.Number)
  ).map(([id]) => id);
  return {
    progress: decodeProgress(text.progress, onMap),
    readLater: decodeReadLater(encodeReadLater(lastFirst), onMap),
  };
};

const statusChanges = (from: Progress, to: Progress): SavesChange["progress"] =>
  Record.fromEntries(
    Array.dedupe([...from.keys(), ...to.keys()]).flatMap((id) => {
      if (from.get(id) === to.get(id)) {
        return [];
      }
      return [[id, Option.fromNullishOr(to.get(id))] as const];
    })
  );

const readLaterChanges = (
  from: ReadLater,
  to: ReadLater,
  now: number
): SavesChange["readLater"] => {
  const added = Array.difference(to, from);
  return Record.fromEntries([
    ...Array.difference(from, to).map(
      (id) => [id, Option.none<number>()] as const
    ),
    // A list is read back with the latest time first, so each lesson takes a
    // later time than the one listed after it.
    ...added.map(
      (id, index) => [id, Option.some(now + added.length - index)] as const
    ),
  ]);
};

/** What turns the saves `from` into `to`, with the lessons it adds saved at `now`. */
export const changeBetween = (
  from: Saves,
  to: Saves,
  now: number
): SavesChange => ({
  progress: statusChanges(from.progress, to.progress),
  readLater: readLaterChanges(from.readLater, to.readLater, now),
});

export const isEmptyChange = ({ progress, readLater }: SavesChange): boolean =>
  Record.isEmptyRecord(progress) && Record.isEmptyRecord(readLater);

/** `changes`, with the entry of every item folded into one of theirs taken away. */
const withoutFolded = <A>(
  changes: Readonly<Record<string, Option.Option<A>>>,
  mergedInto: ReadonlyMap<string, string>
): Readonly<Record<string, Option.Option<A>>> => ({
  ...Record.fromEntries(
    [...mergedInto].flatMap(([folded, into]) => {
      if (Record.has(changes, into)) {
        return [[folded, Option.none<A>()] as const];
      }
      return [];
    })
  ),
  ...changes,
});

const encodeChange = Schema.encodeSync(
  Schema.fromJsonString(AccountChangeSchema)
);

/**
 * `change` to the saves of `account` as the body of a request. An account may still hold an entry for an
 * item since folded into another, which would come back once the other item's
 * own entry goes, so a change to an item takes those entries away too.
 */
export const changeBody = (
  account: string,
  { progress, readLater }: SavesChange,
  mergedInto: ReadonlyMap<string, string>
): string =>
  encodeChange({
    account,
    progress: withoutFolded(progress, mergedInto),
    readLater: withoutFolded(readLater, mergedInto),
  });

/** `readLater` as `account` has it, with what changed `from` it `to` made again. */
const rebasedReadLater = (
  account: ReadLater,
  from: ReadLater,
  to: ReadLater
): ReadLater => {
  const [before, after] = [new Set(from), new Set(to)];
  const rebased = Array.dedupe([
    ...to.filter((id) => !before.has(id)),
    ...account.filter((id) => after.has(id) || !before.has(id)),
  ]);
  const ids = new Set(rebased);
  // A lesson put back in its place in the list keeps it, where the account
  // holds the same lessons.
  if (ids.size === after.size && to.every((id) => ids.has(id))) {
    return to;
  }
  return rebased;
};

/**
 * The saves an account answered with, and what the reader changed on this
 * device since the request left, when it had `sent`, made again on top.
 */
export const rebasedSaves = (
  account: Saves,
  sent: Saves,
  latest: Saves
): Saves => {
  const changed = statusChanges(sent.progress, latest.progress);
  const isChanged = ([id]: readonly [string, unknown]) =>
    Record.has(changed, id);
  return {
    progress: new Map([
      ...Array.filter([...account.progress], Predicate.not(isChanged)),
      ...Array.filter([...latest.progress], isChanged),
    ]),
    readLater: rebasedReadLater(
      account.readLater,
      sent.readLater,
      latest.readLater
    ),
  };
};

/**
 * The saves of an account and of a device it has not met, put together. An
 * item done on either is done, so linking a device takes no progress back.
 */
export const combinedSaves = (account: Saves, device: Saves): Saves => ({
  progress: new Map([
    ...account.progress,
    ...pipe(
      [...device.progress],
      Array.filter(
        ([id, status]) => status === "done" || !account.progress.has(id)
      )
    ),
  ]),
  readLater: Array.dedupe([...device.readLater, ...account.readLater]),
});
