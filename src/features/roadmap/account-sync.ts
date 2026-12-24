import { Effect, Option, Schema, Semaphore } from "effect";
import type { AccountAnswer, Saves, SavesOnMap } from "./account-saves.ts";
import {
  AccountAnswerSchema,
  changeBetween,
  changeBody,
  combinedSaves,
  isEmptyChange,
  rebasedSaves,
  savesOf,
} from "./account-saves.ts";
import { decodeProgress, encodeProgress } from "./progress.ts";
import { decodeReadLater, encodeReadLater } from "./read-later.ts";
import type { SavedStorage, SavedStore } from "./saved-store.ts";
import { createSavedStore } from "./saved-store.ts";

/**
 * The key of an account's saves as this device last saw them. What the
 * device's own saves differ from them in is what the account has yet to hear,
 * so a change made signed out or offline is sent once it can be.
 */
const ACCOUNT_SAVES_STORAGE_KEY = "student-roadmap:account-saves:v1";

/** The saves of `account` as this device last saw them. */
interface SeenAccount {
  readonly account: string;
  readonly saves: Saves;
}

type LastSeen = Option.Option<SeenAccount>;

const SeenTextSchema = Schema.fromJsonString(
  Schema.OptionFromNullOr(
    Schema.Struct({
      account: Schema.String,
      progress: Schema.String,
      readLater: Schema.String,
    })
  )
);
const decodeSeen = Schema.decodeOption(SeenTextSchema);
const encodeSeen = Schema.encodeSync(SeenTextSchema);

/**
 * Keeps the saves of the account this device last saw in `storage`. They are
 * kept as the map that saw them reads them, so an item that map did not hold
 * is missing here as it is on the device, and does not read as taken away
 * once a newer map holds it.
 */
export const createLastSeenStore = (
  storage: SavedStorage,
  onMap: SavesOnMap
): SavedStore<LastSeen> =>
  createSavedStore<LastSeen>(
    storage,
    ACCOUNT_SAVES_STORAGE_KEY,
    Option.none(),
    {
      decode: (text) =>
        Option.map(
          Option.flatten(decodeSeen(text)),
          ({ account, progress, readLater }) => ({
            account,
            saves: {
              progress: decodeProgress(progress, onMap),
              readLater: decodeReadLater(readLater, onMap),
            },
          })
        ),
      encode: (lastSeen) =>
        encodeSeen(
          lastSeen.pipe(
            Option.map(({ account, saves }) => ({
              account,
              progress: encodeProgress(saves.progress),
              readLater: encodeReadLater(saves.readLater),
            }))
          )
        ),
    }
  );

/** The address the account's saves are read and changed at. */
export const SAVES_PATH = "/api/saves";

/** The request that asks for the account's saves, after making the change in `body` where there is one. */
export const savesRequest = (body: Option.Option<string>): RequestInit =>
  Option.match(body, {
    onNone: () => ({ method: "GET" }),
    onSome: (change) => ({
      body: change,
      headers: { "Content-Type": "application/json" },
      method: "PATCH",
    }),
  });

/** What the sync reads and writes. */
interface AccountSyncHost {
  /** The time now, in milliseconds. */
  readonly now: () => number;
  /** Asks the server for the account's saves, after making the change in `body` where there is one. */
  readonly request: (body: Option.Option<string>) => Promise<Response>;
  /** This device's own saves. */
  readonly device: {
    readonly read: () => Saves;
    /** Saves them, and answers whether storage took them. */
    readonly save: (saves: Saves) => boolean;
  };
  readonly seen: Pick<SavedStore<LastSeen>, "getSnapshot" | "save">;
}

/** Keeps the saves of this device and of the account signed in on it the same. */
interface AccountSync {
  /** Takes in what the other devices of `account` saved, and sends what this one has yet to. */
  readonly pull: (account: string) => Promise<void>;
  /** Sends what this device has yet to, and asks for nothing where that is nothing. */
  readonly push: (account: string) => Promise<void>;
}

/** How an answer is settled with the device's saves, from the account the device had `seen` when it asked. */
const settlingFor = (seen: LastSeen): typeof rebasedSaves => {
  if (Option.isNone(seen)) {
    return (account, _sent, latest) => combinedSaves(account, latest);
  }
  return rebasedSaves;
};

const decodeAnswer = Schema.decodeOption(
  Schema.fromJsonString(AccountAnswerSchema)
);

/** What `response` answers, or none where the server refused or failed, whose answer holds no saves. */
const answerIn = (
  response: Response
): Effect.Effect<Option.Option<AccountAnswer>> =>
  Effect.promise(() => response.text()).pipe(Effect.map(decodeAnswer));

/**
 * The sync of one page. A request that fails changes nothing on the device,
 * and the next `push` or `pull` sends the same change again. Requests go one
 * after another, so an answer never lands on saves a later one has changed.
 *
 * What the device has yet to send belongs to the account it last saw. Another
 * account that signs in is sent none of it and puts its own saves in its
 * place, so no reader's progress reaches somebody else's account.
 */
export const createAccountSync = (
  { device, now, request, seen }: AccountSyncHost,
  onMap: SavesOnMap
): AccountSync => {
  const lastSeenOf = (account: string): LastSeen =>
    Option.filter(seen.getSnapshot(), (last) => last.account === account);

  /** What `account` has yet to hear, as the body of a request, or none where that is nothing. */
  const unsentTo = (account: string): Option.Option<string> =>
    lastSeenOf(account).pipe(
      Option.map(({ saves }) => changeBetween(saves, device.read(), now())),
      Option.filter((change) => !isEmptyChange(change)),
      Option.map((change) => changeBody(account, change, onMap.mergedInto))
    );

  /** Saves `settled` on the device, and answers whether it holds them. Saves it already shows are left alone, which spares the map a redraw. */
  const keepOnDevice = (settled: Saves): boolean =>
    isEmptyChange(changeBetween(device.read(), settled, now())) ||
    device.save(settled);

  /** Settles `answer` with the device, which had `sent` when it asked, and answers whether both hold it. */
  const settleAnswer = (
    answer: AccountAnswer,
    settle: typeof rebasedSaves,
    sent: Saves
  ): boolean => {
    const saves = savesOf(answer, onMap);
    // Were the account's kept without the device's, what the device lacks of
    // them would read as taken away on it.
    if (!keepOnDevice(settle(saves, sent, device.read()))) {
      return false;
    }
    seen.save(Option.some({ account: answer.account, saves }));
    return true;
  };

  /** Sends `body` for `account`, and answers whether the device and the account hold the same as its answer. */
  const exchange = (
    account: string,
    body: Option.Option<string>
  ): Effect.Effect<boolean> => {
    const settle = settlingFor(seen.getSnapshot());
    const sent = device.read();
    return Effect.tryPromise(() => request(body)).pipe(
      Effect.flatMap(answerIn),
      Effect.catchCause(() => Effect.succeed(Option.none<AccountAnswer>())),
      Effect.map((given) =>
        given.pipe(
          Option.filter((answer) => answer.account === account),
          Option.exists((answer) => settleAnswer(answer, settle, sent))
        )
      )
    );
  };

  const sendOnce = (account: string): Effect.Effect<boolean> => {
    const body = unsentTo(account);
    if (Option.isNone(body) && Option.isSome(lastSeenOf(account))) {
      return Effect.succeed(false);
    }
    return exchange(account, body);
  };

  /** Meets the account where the device has not, and sends what is unsent until nothing is left or a request fails. */
  const push = (account: string): Effect.Effect<void> =>
    Effect.suspend(() => sendOnce(account)).pipe(
      Effect.repeat({ while: (hasSettled) => hasSettled }),
      Effect.asVoid
    );

  const pull = (account: string): Effect.Effect<void> =>
    Effect.suspend(() => exchange(account, unsentTo(account))).pipe(
      Effect.flatMap((hasSettled) =>
        Effect.when(push(account), Effect.succeed(hasSettled))
      ),
      Effect.asVoid
    );

  const oneAtATime = Semaphore.makeUnsafe(1);
  const inTurn =
    (step: (account: string) => Effect.Effect<void>) =>
    (account: string): Promise<void> =>
      Effect.runPromise(oneAtATime.withPermit(step(account)));

  return { pull: inTurn(pull), push: inTurn(push) };
};
