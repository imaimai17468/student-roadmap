import { describe, expect, it, vi } from "@effect/vitest";
import { Effect } from "effect";
import { DriverFailed } from "@/shared/testing/defect";
import type { AccountLinkHost } from "./account-link.ts";
import { createAccountLink } from "./account-link.ts";

/** An account link on the page `/items/start`, recording what it does in order. */
const openLink = () => {
  const done: string[] = [];
  const endSession = vi.fn<AccountLinkHost["endSession"]>();
  const signIn = vi.fn<AccountLinkHost["signIn"]>();
  const send = vi.fn<AccountLinkHost["send"]>().mockResolvedValue();
  const link = createAccountLink({
    endSession: () => {
      done.push("end session");
      return endSession();
    },
    page: {
      path: () => "/items/start",
      reload: () => {
        done.push("reload");
      },
    },
    send: (account) => {
      done.push(`send to ${account}`);
      return send(account);
    },
    signIn,
  });
  return { done, endSession, link, signIn };
};

describe("linking an account", () => {
  it.effect(
    "should come back to the page the reader is on when Google has answered",
    () =>
      Effect.gen(function* () {
        const { link, signIn } = openLink();
        signIn.mockResolvedValue({ kind: "redirecting" });

        yield* Effect.promise(() => link.link());

        expect(signIn).toHaveBeenCalledExactlyOnceWith({
          failed: "/items/start",
          signedIn: "/items/start",
        });
      })
  );

  it.effect.each([
    [
      "the page is on its way to Google",
      { kind: "redirecting" },
      "leaving",
      [],
    ],
    [
      "the session exists already",
      { kind: "signed-in" },
      "leaving",
      ["reload"],
    ],
    ["nobody was signed in", { kind: "failed", message: "x" }, "failed", []],
  ] as const)("should end as it did when %s", ([, outcome, end, effects]) =>
    Effect.gen(function* () {
      const { done, link, signIn } = openLink();
      signIn.mockResolvedValue(outcome);

      expect([yield* Effect.promise(() => link.link()), done]).toStrictEqual([
        end,
        effects,
      ]);
    })
  );
});

describe("unlinking an account", () => {
  it.effect(
    "should send what the device saved, then end the session and load the page again, when it can",
    () =>
      Effect.gen(function* () {
        const { done, endSession, link } = openLink();
        endSession.mockResolvedValue("ended");

        const end = yield* Effect.promise(() => link.unlink("reader"));

        expect([end, done]).toStrictEqual([
          "leaving",
          ["send to reader", "end session", "reload"],
        ]);
      })
  );

  it.effect("should fail and stay on the page when the server refuses", () =>
    Effect.gen(function* () {
      const { done, endSession, link } = openLink();
      endSession.mockResolvedValue("refused");

      const end = yield* Effect.promise(() => link.unlink("reader"));

      expect([end, done]).toStrictEqual([
        "failed",
        ["send to reader", "end session"],
      ]);
    })
  );

  it.effect("should fail when the request never reaches the server", () =>
    Effect.gen(function* () {
      const { endSession, link } = openLink();
      endSession.mockRejectedValue(DriverFailed.make({ message: "offline" }));

      expect(yield* Effect.promise(() => link.unlink("reader"))).toBe("failed");
    })
  );
});
