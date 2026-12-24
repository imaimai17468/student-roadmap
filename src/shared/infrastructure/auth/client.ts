import { Option } from "effect";
import { createAuthClient } from "void/client";

// Built here rather than taken from `void/client`'s ready-made `auth`, so the
// client is created when this module is, against the `fetch` in place then.
const authClient = createAuthClient();

/** A failure the auth client reported, and the message it did or did not carry. */
export interface AuthClientFailure {
  readonly message: Option.Option<string>;
}

type AuthClientError = Awaited<ReturnType<typeof authClient.signOut>>["error"];

const reportedFailure = ({
  error,
}: {
  readonly error: AuthClientError;
}): Option.Option<AuthClientFailure> =>
  Option.fromNullOr(error).pipe(
    Option.map(({ message }) => ({ message: Option.fromUndefinedOr(message) }))
  );

export const signInWithEmail = (credentials: {
  readonly email: string;
  readonly password: string;
}) => authClient.signIn.email(credentials).then(reportedFailure);

// サインインと同じ形で別のエンドポイントを叩く。メソッドを引数にして 1 本に
// すると、呼び出し側からどちらを叩いているかが消える。
export const signUpWithEmail = (account: {
  readonly email: string;
  readonly name: string;
  readonly password: string;
}) => authClient.signUp.email(account).then(reportedFailure);

/** The paths Google hands the browser back to. */
export interface SignInReturn {
  /** Where a sign-in that failed or was called off ends, with an `error` in its query. */
  readonly failed: string;
  readonly signedIn: string;
}

export const startGoogleSignIn = ({ failed, signedIn }: SignInReturn) =>
  authClient.signIn
    .social({
      callbackURL: signedIn,
      errorCallbackURL: failed,
      provider: "google",
    })
    .then(reportedFailure);

/** Ends the session, and answers whether the server did. */
export const endSession = () =>
  authClient
    .signOut()
    .then(reportedFailure)
    .then(
      Option.match({
        onNone: () => "ended" as const,
        onSome: () => "refused" as const,
      })
    );
