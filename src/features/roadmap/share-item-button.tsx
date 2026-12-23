import { CheckIcon, Share2Icon } from "lucide-react";
import { useState } from "react";
import type { CopyState } from "./code-copy.ts";
import { copyLink } from "./copy-link.ts";
import { HintedIconButton } from "./hinted-icon-button.tsx";
import { SHARE_COPY } from "./share.content.ts";

interface ShareItemButtonProps {
  /** The path on this site that opens the item. */
  readonly path: string;
}

const LABELS = {
  copied: SHARE_COPY.copied,
  ready: SHARE_COPY.share,
} satisfies Record<CopyState, string>;

const ANNOUNCEMENTS = {
  copied: SHARE_COPY.copied,
  ready: "",
} satisfies Record<CopyState, string>;

/**
 * Copies the link to an item. The tooltip opens by itself once the clipboard
 * took it, so a touch screen, which has no hover, says so too.
 */
export const ShareItemButton = ({ path }: ShareItemButtonProps) => {
  const [copyState, setCopyState] = useState<CopyState>("ready");
  const [isHinted, setIsHinted] = useState(false);
  const Icon = { copied: CheckIcon, ready: Share2Icon }[copyState];
  return (
    <>
      <HintedIconButton
        hint={{
          onOpenChange: (open) => {
            setIsHinted(open);
            setCopyState("ready");
          },
          open: isHinted,
        }}
        label={LABELS[copyState]}
        onPress={() => {
          copyLink(window, path, (state) => {
            setCopyState(state);
            setIsHinted(state === "copied");
          });
        }}
        side="bottom"
      >
        <Icon aria-hidden="true" />
      </HintedIconButton>
      <output className="sr-only">{ANNOUNCEMENTS[copyState]}</output>
    </>
  );
};
