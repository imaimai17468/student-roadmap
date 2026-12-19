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

/**
 * Reads progress saved by `encodeProgress`, given the kind of each item on the
 * map. Text that is not such a record reads as no progress, an entry naming an
 * item outside `kinds` or a status this version does not know is dropped, so a
 * stale save from an older map never breaks the page, and each status reads
 * as `READ_AS` says for its item's kind.
 */
export const decodeProgress = (
  text: string,
  kinds: ReadonlyMap<string, NodeMode["kind"]>
): Progress =>
  Option.match(decodeStoredProgress(text), {
    onNone: () => EMPTY_PROGRESS,
    onSome: (record) =>
      new Map(
        Object.entries(record).flatMap(
          ([id, status]): readonly (readonly [string, Started])[] => {
            if (!isStarted(status)) {
              return [];
            }
            return Option.toArray(
              Option.fromNullishOr(kinds.get(id)).pipe(
                Option.flatMap((kind) => READ_AS[kind][status]),
                Option.map((read): readonly [string, Started] => [id, read])
              )
            );
          }
        )
      ),
  });

/** Writes progress as the JSON record `decodeProgress` reads. */
export const encodeProgress = (progress: Progress): string =>
  Option.getOrThrow(encodeStoredProgress(Object.fromEntries(progress)));

export const statusOf = (progress: Progress, id: string): Status =>
  Option.getOrElse(Option.fromNullishOr(progress.get(id)), () => "todo");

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
