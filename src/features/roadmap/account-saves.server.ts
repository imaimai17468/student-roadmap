import { roadmapSaves } from "@schema";
import {
  Context,
  DateTime,
  Effect,
  Layer,
  Option,
  Record,
  Schema,
} from "effect";
import { db, eq, sql } from "void/db";
import {
  dieOnPersistenceError,
  persistenceEffect,
} from "@/data/user/persistence";
import type { UserPersistenceError } from "@/data/user/persistence";
import { CurrentSession } from "@/shared/infrastructure/auth/session/current-session";
import { makeRunHandler } from "@/shared/infrastructure/runtime";
import type {
  AccountAnswer,
  AccountChange,
  SavesChange,
  SavesText,
} from "./account-saves.ts";
import {
  AccountChangeSchema,
  NO_SAVES_TEXT,
  SavesChangeSchema,
} from "./account-saves.ts";
import { MERGED_ITEMS } from "./merged-items.content.ts";
import { NODES } from "./roadmap.content.ts";

/** The body of a request that changes the caller's saves. */
export const SavesChangeBody = Schema.toStandardSchemaV1(AccountChangeSchema);

class SavesUnauthorized extends Schema.TaggedError<
  SavesUnauthorized,
  { readonly brand: unique symbol }
>()("SavesUnauthorized", {}) {}

/** A change to an account other than the one signed in, as a page left open while another account signed in sends. */
class SavesOfAnother extends Schema.TaggedError<
  SavesOfAnother,
  { readonly brand: unique symbol }
>()("SavesOfAnother", {}) {}

/** Every item an entry may name: the ones on the map, and the ones folded into them. */
const KNOWN_IDS: ReadonlySet<string> = new Set([
  ...NODES.map((node) => node.id),
  ...MERGED_ITEMS.keys(),
]);

/** The entries of `changes` that name an item, which bounds what a row can grow to. */
const knownOnly = <A>(
  changes: Readonly<Record<string, A>>
): Readonly<Record<string, A>> =>
  Record.fromEntries(
    Record.toEntries(changes).filter(([id]) => KNOWN_IDS.has(id))
  );

const encodeProgressChange = Schema.encodeEffect(
  Schema.fromJsonString(SavesChangeSchema.fields.progress)
);

const encodeReadLaterChange = Schema.encodeEffect(
  Schema.fromJsonString(SavesChangeSchema.fields.readLater)
);

/** The two texts to patch a row with. */
const patchOf = ({ progress, readLater }: SavesChange) =>
  Effect.all({
    progress: encodeProgressChange(knownOnly(progress)),
    readLater: encodeReadLaterChange(knownOnly(readLater)),
  }).pipe(Effect.orDie);

const SAVES_COLUMNS = {
  progress: roadmapSaves.progress,
  readLater: roadmapSaves.readLater,
};

/** The one row a query by reader finds, or none. */
const onlyRow = ([row]: readonly SavesText[]): Option.Option<SavesText> =>
  Option.fromNullishOr(row);

/**
 * The row of a reader's saves.
 *
 * A service rather than a direct query so a test drives the authorization
 * check without a D1 binding.
 */
export class ReaderSaves extends Context.Service<
  ReaderSaves,
  {
    readonly find: (
      userId: string
    ) => Effect.Effect<Option.Option<SavesText>, UserPersistenceError>;
    /** Changes the entries `patch` names, leaves the rest as they are, and answers the row it leaves. */
    readonly patch: (
      userId: string,
      patch: SavesText,
      updatedAt: DateTime.Utc
    ) => Effect.Effect<Option.Option<SavesText>, UserPersistenceError>;
  }
>()("student-roadmap/features/roadmap/account-saves.server/ReaderSaves") {
  static readonly layer = Layer.succeed(
    ReaderSaves,
    ReaderSaves.of({
      find: (userId) =>
        persistenceEffect(() =>
          db
            .select(SAVES_COLUMNS)
            .from(roadmapSaves)
            .where(eq(roadmapSaves.userId, userId))
            .then(onlyRow)
        ),
      // SQLite merges the patch inside the one statement, so of two devices
      // writing at once neither overwrites what the other changed.
      patch: (userId, { progress, readLater }, updatedAt) => {
        const changedAt = DateTime.toDateUtc(updatedAt);
        return persistenceEffect(() =>
          db
            .insert(roadmapSaves)
            .values({
              progress: sql`json_patch('{}', ${progress})`,
              readLater: sql`json_patch('{}', ${readLater})`,
              updatedAt: changedAt,
              userId,
            })
            .onConflictDoUpdate({
              set: {
                progress: sql`json_patch(${roadmapSaves.progress}, ${progress})`,
                readLater: sql`json_patch(${roadmapSaves.readLater}, ${readLater})`,
                updatedAt: changedAt,
              },
              target: roadmapSaves.userId,
            })
            .returning(SAVES_COLUMNS)
            .then(onlyRow)
        );
      },
    })
  );
}

/** The answer to `account` over the row it has, where it has one. */
const answerFor = (
  account: string,
  row: Option.Option<SavesText>
): AccountAnswer => ({
  account,
  ...Option.getOrElse(row, () => NO_SAVES_TEXT),
});

/** The authorization boundary between a caller and the row of their own saves. */
export class AccountSaves extends Context.Service<
  AccountSaves,
  {
    readonly change: (
      change: AccountChange
    ) => Effect.Effect<
      AccountAnswer,
      SavesOfAnother | SavesUnauthorized | UserPersistenceError
    >;
    readonly read: Effect.Effect<
      AccountAnswer,
      SavesUnauthorized | UserPersistenceError
    >;
  }
>()("student-roadmap/features/roadmap/account-saves.server/AccountSaves") {
  static readonly layerNoDeps = Layer.effect(
    AccountSaves,
    Effect.gen(function* () {
      const currentSession = yield* CurrentSession;
      const saves = yield* ReaderSaves;

      const callerId = currentSession.read.pipe(
        Effect.flatMap(Effect.fromOption),
        Effect.mapBoth({
          onFailure: () => SavesUnauthorized.make(),
          onSuccess: ({ id }) => id,
        })
      );

      const read = Effect.gen(function* () {
        const id = yield* callerId;
        return answerFor(id, yield* saves.find(id));
      });

      const change = Effect.fn("AccountSaves.change")(function* (
        asked: AccountChange
      ) {
        const id = yield* callerId;
        if (asked.account !== id) {
          return yield* SavesOfAnother.make();
        }
        const patch = yield* patchOf(asked);
        return answerFor(
          id,
          yield* saves.patch(id, patch, yield* DateTime.now)
        );
      });

      return AccountSaves.of({ change, read });
    })
  );

  static readonly layer = AccountSaves.layerNoDeps.pipe(
    Layer.provide(CurrentSession.layer),
    Layer.provide(ReaderSaves.layer)
  );
}

// The answer is one reader's own, so no cache may keep it.
const PRIVATE = { headers: { "Cache-Control": "private, no-store" } };

const jsonError = (status: number, error: string): Response =>
  Response.json({ error }, { ...PRIVATE, status });

/** `saves` as a response, with a caller they are not for answered as a JSON error. */
const savesResponse = <R>(
  saves: Effect.Effect<
    AccountAnswer,
    SavesOfAnother | SavesUnauthorized | UserPersistenceError,
    R
  >
): Effect.Effect<Response, never, R> =>
  saves.pipe(
    Effect.map((answer) => Response.json(answer, PRIVATE)),
    Effect.catchTags({
      SavesOfAnother: () =>
        Effect.succeed(jsonError(409, "Another account is signed in")),
      SavesUnauthorized: () => Effect.succeed(jsonError(401, "Unauthorized")),
      ...dieOnPersistenceError,
    })
  );

/** The response to a request for the caller's saves. */
export const readSavesResponse: Effect.Effect<Response, never, AccountSaves> =
  Effect.gen(function* () {
    const saves = yield* AccountSaves;
    return yield* saves.read;
  }).pipe(savesResponse);

/** The response to a request that changes the caller's saves: the saves as the change leaves them. */
export const changeSavesResponse: (
  change: AccountChange
) => Effect.Effect<Response, never, AccountSaves> = Effect.fn(
  "changeSavesResponse"
)(function* (change: AccountChange) {
  const saves = yield* AccountSaves;
  return yield* saves.change(change);
}, savesResponse);

const runSavesHandler = makeRunHandler(AccountSaves.layer);

/** Answers the caller's saves. */
export const serveSaves = (): Promise<Response> =>
  runSavesHandler(readSavesResponse);

/** Changes the caller's saves and answers them as the change leaves them. */
export const serveSavesChange = (change: AccountChange): Promise<Response> =>
  runSavesHandler(changeSavesResponse(change));
