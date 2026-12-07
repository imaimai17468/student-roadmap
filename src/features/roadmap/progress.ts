import { Option, Schema } from "effect";

/** The statuses that are saved. An item with neither has not been started. */
const StartedSchema = Schema.Literals(["doing", "done"]);

export type Status = "todo" | typeof StartedSchema.Type;

/** Every status, in the order a status picker lists them. */
export const STATUSES: readonly Status[] = ["todo", ...StartedSchema.literals];

/** Each item's status. An item missing from the map has not been started. */
export type Progress = ReadonlyMap<string, typeof StartedSchema.Type>;

export const EMPTY_PROGRESS: Progress = new Map();

const isStarted = Schema.is(StartedSchema);

const decodeStoredProgress = Schema.decodeOption(
  Schema.fromJsonString(Schema.Record(Schema.String, Schema.String))
);

const encodeStoredProgress = Schema.encodeOption(
  Schema.fromJsonString(Schema.Record(Schema.String, StartedSchema))
);

/**
 * Reads progress saved by `encodeProgress`. Text that is not such a record
 * reads as no progress, and an entry naming an item outside `knownIds` or a
 * status this version does not know is dropped, so a stale save from an older
 * map never breaks the page.
 */
export const decodeProgress = (
  text: string,
  knownIds: ReadonlySet<string>
): Progress =>
  Option.match(decodeStoredProgress(text), {
    onNone: () => EMPTY_PROGRESS,
    onSome: (record) =>
      new Map(
        Object.entries(record).flatMap(
          ([id, status]): readonly (readonly [
            string,
            typeof StartedSchema.Type,
          ])[] => {
            if (knownIds.has(id) && isStarted(status)) {
              return [[id, status]];
            }
            return [];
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

export interface ProgressSummary {
  readonly doing: number;
  readonly done: number;
  readonly total: number;
}

export const summarizeProgress = (
  progress: Progress,
  ids: readonly string[]
): ProgressSummary => ({
  doing: ids.filter((id) => statusOf(progress, id) === "doing").length,
  done: ids.filter((id) => statusOf(progress, id) === "done").length,
  total: ids.length,
});
