import { Loader2Icon } from "lucide-react";
import type { ReactNode, Ref } from "react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { displayName } from "@/domain/user";
import type { UserWithEmail } from "@/domain/user";
import { UserAvatar } from "@/shared/ui/user-avatar/user-avatar";
import type { LinkEnd } from "./account-link.ts";
import { AccountMenu } from "./account-menu.tsx";
import { ACCOUNT_COPY } from "./account.content.ts";
import { GoogleMark } from "./google-mark.tsx";
import { HintedIconButton } from "./hinted-icon-button.tsx";
import type { ControlHintSide } from "./map-controls.tsx";

interface AccountControlProps {
  /** The control's box, which the tour's explanation sits beside. */
  readonly controlRef: Ref<HTMLDivElement>;
  /** Where the button's name and menu show, on the side no other button stands. */
  readonly hintSide: ControlHintSide;
  readonly onLink: () => Promise<LinkEnd>;
  /** Signs the reader out of `account`. */
  readonly onUnlink: (account: string) => Promise<LinkEnd>;
  /** Who is signed in, or nobody. */
  readonly user: Pick<
    UserWithEmail,
    "avatarUrl" | "email" | "id" | "name"
  > | null;
}

/**
 * The button that links a Google account, and, once one is linked, the
 * reader's own picture, which opens a menu to sign out from.
 */
export const AccountControl = ({
  controlRef,
  hintSide,
  onLink,
  onUnlink,
  user,
}: AccountControlProps) => {
  const [stage, setStage] = useState<"idle" | "busy">("idle");

  // A page left for Google can come back from the back/forward cache as it was
  // left, with nothing under way any more.
  useEffect(() => {
    const settle = () => {
      setStage("idle");
    };
    window.addEventListener("pageshow", settle);
    return () => {
      window.removeEventListener("pageshow", settle);
    };
  }, []);

  // Google hands a sign-in that failed or was called off back with the reason
  // in the address, which goes so that a reload does not tell of it again. The
  // page draws its messages once every part of it has mounted.
  useEffect(() => {
    const { pathname, search } = window.location;
    const frame = requestAnimationFrame(() => {
      if (new URLSearchParams(search).has("error")) {
        window.history.replaceState(window.history.state, "", pathname);
        toast.error(ACCOUNT_COPY.linkFailed);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  const run = (step: () => Promise<LinkEnd>, failure: string) => {
    if (stage === "busy") {
      return;
    }
    setStage("busy");
    void step().then((end) => {
      if (end === "failed") {
        setStage("idle");
        toast.error(failure);
      }
    });
  };

  const drawIcon = (icon: ReactNode) => {
    if (stage === "busy") {
      return <Loader2Icon className="motion-safe:animate-spin" />;
    }
    return icon;
  };

  return (
    <div
      className="pointer-events-auto rounded-xl border bg-card p-1"
      data-account-control=""
      ref={controlRef}
    >
      {user === null && (
        <HintedIconButton
          label={ACCOUNT_COPY.link}
          onPress={() => {
            run(onLink, ACCOUNT_COPY.linkFailed);
          }}
          side={hintSide}
        >
          {drawIcon(<GoogleMark />)}
        </HintedIconButton>
      )}
      {user !== null && (
        <AccountMenu
          email={user.email}
          side={hintSide}
          onUnlink={() => {
            run(() => onUnlink(user.id), ACCOUNT_COPY.unlinkFailed);
          }}
        >
          {drawIcon(
            <UserAvatar
              avatarUrl={user.avatarUrl}
              name={displayName(user.name)}
              size="sm"
            />
          )}
        </AccountMenu>
      )}
    </div>
  );
};
