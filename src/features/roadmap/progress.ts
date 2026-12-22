import { Option, Schema } from "effect";
import type { MarkedKind, NodeMode } from "./graph.ts";

/**
 * The statuses that are saved: a lesson or a progress item is started and then
 * done, and a reflection item is touched. An item with none has not been
 * started.
 */
const StartedSchema = Schema.Literals(["doing", "done", "touched"]);

type Started = typeof StartedSchema.Type;

export type Status = "todo" | Started;

/** The statuses each kind of marked item offers, in the order its status picker lists them. */
export const STATUSES_OF_KIND = {
  progress: ["todo", "doing", "done"],
  reflection: ["todo", "touched"],
} satisfies Record<MarkedKind, readonly Status[]>;

/** How a lesson's or a progress item's saved status reads. */
const STEP_READ = {
  doing: Option.some("doing"),
  done: Option.some("done"),
  touched: Option.none(),
} satisfies Record<Started, Option.Option<Started>>;

/**
 * How a saved status reads for each kind of item. A lesson or a progress item
 * is never touched, so that entry is dropped, and a reflection item is never
 * done, so a status saved before its item became one reads as touched.
 */
const READ_AS = {
  dialog: STEP_READ,
  progress: STEP_READ,
  reflection: {
    doing: Option.some("touched"),
    done: Option.some("touched"),
    touched: Option.some("touched"),
  },
} satisfies Record<NodeMode["kind"], Record<Started, Option.Option<Started>>>;

/** Each item's status. An item missing from the map has not been started. */
export type Progress = ReadonlyMap<string, Started>;

export const EMPTY_PROGRESS: Progress = new Map();

const isStarted = Schema.is(StartedSchema);

const decodeStoredProgress = Schema.decodeOption(
  Schema.fromJsonString(Schema.Record(Schema.String, Schema.String))
);

const encodeStoredProgress = Schema.encodeOption(
  Schema.fromJsonString(Schema.Record(Schema.String, StartedSchema))
);

/** What the map tells `decodeProgress` about the items a save may name. */
export interface MapItems {
  /** The kind of each item on the map. */
  readonly kinds: ReadonlyMap<string, NodeMode["kind"]>;
  /** An item folded into another, mapped to the item that took it over. */
  readonly mergedInto: ReadonlyMap<string, string>;
}

/**
 * Reads progress saved by `encodeProgress`. Text that is not such a record
 * reads as no progress, an entry naming an item outside `items.kinds` or a
 * status this version does not know is dropped, so a stale save from an older
 * map never breaks the page, and each status reads as `READ_AS` says for its
 * item's kind. An entry for an item folded into another carries over to that
 * item, unless the save already holds an entry for it.
 */
const readEntry =
  (items: MapItems) =>
  ([saved, status]: readonly [string, string]): readonly (readonly [
    string,
    Started,
  ])[] =>
    Option.toArray(
      Option.filter(Option.some(status), isStarted).pipe(
        Option.flatMap((started) => {
          const id = Option.getOrElse(
            Option.fromNullishOr(items.mergedInto.get(saved)),
            () => saved
          );
          return Option.fromNullishOr(items.kinds.get(id)).pipe(
            Option.flatMap((kind) => READ_AS[kind][started]),
            Option.map((as): readonly [string, Started] => [id, as])
          );
        })
      )
    );

export const decodeProgress = (text: string, items: MapItems): Progress =>
  Option.match(decodeStoredProgress(text), {
    onNone: () => EMPTY_PROGRESS,
    onSome: (record) =>
      // A Map keeps the last entry for an id, so carried entries go first and
      // an item's own entry wins over one carried from a folded item.
      new Map(
        Object.entries(record)
          .toSorted(
            ([one], [other]) =>
              Number(items.mergedInto.has(other)) -
              Number(items.mergedInto.has(one))
          )
          .flatMap(readEntry(items))
      ),
  });

/** Writes progress as the JSON record `decodeProgress` reads. */
export const encodeProgress = (progress: Progress): string =>
  Option.getOrThrow(encodeStoredProgress(Object.fromEntries(progress)));

export const statusOf = (progress: Progress, id: string): Status =>
  Option.getOrElse(Option.fromNullishOr(progress.get(id)), () => "todo");

/**
 * The status at which an item of each kind is complete: a lesson or a
 * progress item once done, and a reflection item, which is never done, once
 * touched.
 */
const COMPLETE_STATUS = {
  dialog: "done",
  progress: "done",
  reflection: "touched",
} satisfies Record<NodeMode["kind"], Started>;

/** Whether `item` has reached the status that completes an item of its kind. */
export const isItemComplete = (
  progress: Progress,
  item: { readonly id: string; readonly mode: NodeMode }
): boolean => statusOf(progress, item.id) === COMPLETE_STATUS[item.mode.kind];

/** Sets one item's status, dropping the entry when it goes back to `todo`. */
export const withStatus = (
  progress: Progress,
  id: string,
  status: Status
): Progress => {
  const next = new Map(progress);
  next.delete(id);
  if (isStarted(status)) {
    next.set(id, status);
  }
  return next;
};
