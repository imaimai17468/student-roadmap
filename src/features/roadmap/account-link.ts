import type { endSession } from "@/shared/infrastructure/auth/client";
import type { SignIn } from "@/shared/infrastructure/auth/sign-in/outcome";

/** How linking or unlinking an account ended: the page is about to be left or loaded again, or nothing changed. */
export type LinkEnd = "failed" | "leaving";

/** What linking and unlinking an account act on. */
export interface AccountLinkHost {
  readonly endSession: typeof endSession;
  /** The page the reader is on. */
  readonly page: {
    readonly path: () => string;
    readonly reload: () => void;
  };
  /** Sends what this device saved to `account`, and settles whether or not it could. */
  readonly send: (account: string) => Promise<void>;
  readonly signIn: SignIn;
}

interface AccountLink {
  /** Signs in with Google and comes back to the page the reader is on. */
  readonly link: () => Promise<LinkEnd>;
  /** Signs out of `account` once it has what this device saved. */
  readonly unlink: (account: string) => Promise<LinkEnd>;
}

export const createAccountLink = ({
  endSession: end,
  page,
  send,
  signIn,
}: AccountLinkHost): AccountLink => {
  const reloaded = (): LinkEnd => {
    page.reload();
    return "leaving";
  };
  return {
    link: () => {
      const here = page.path();
      return signIn({ failed: here, signedIn: here }).then(
        ({ kind }): LinkEnd => {
          if (kind === "signed-in") {
            return reloaded();
          }
          if (kind === "failed") {
            return "failed";
          }
          return "leaving";
        }
      );
    },
    unlink: (account) =>
      send(account)
        .then(() => end())
        .then((ended): LinkEnd => {
          if (ended === "refused") {
            return "failed";
          }
          return reloaded();
        })
        .catch((): LinkEnd => "failed"),
  };
};
