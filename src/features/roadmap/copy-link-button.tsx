import { CheckIcon, LinkIcon, Share2Icon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/ui/button";
import type { CopyState } from "./code-copy.ts";
import { copyToClipboard } from "./code-copy.ts";
import { SHARE_COPY } from "./share.content.ts";

/** The button beside an item's other controls, or the main one of the dialog that shares a slide. */
const LOOKS = {
  detail: {
    button: { size: "lg", variant: "quiet" },
    icon: Share2Icon,
    label: SHARE_COPY.share,
  },
  dialog: {
    button: { size: "default", variant: "default" },
    icon: LinkIcon,
    label: SHARE_COPY.copyLink,
  },
} as const;

interface CopyLinkButtonProps {
  readonly look: keyof typeof LOOKS;
  /** The path on this site the link leads to. */
  readonly path: string;
}

/** Copies the link to `path` and says so once the clipboard took it. */
export const CopyLinkButton = ({ look, path }: CopyLinkButtonProps) => {
  const [copyState, setCopyState] = useState<CopyState>("ready");
  const { button, icon, label } = LOOKS[look];
  const Icon = { copied: CheckIcon, ready: icon }[copyState];
  return (
    <Button
      {...button}
      data-share-copy={look}
      onClick={() => {
        copyToClipboard(
          navigator,
          new URL(path, window.location.origin).href,
          setCopyState
        );
      }}
    >
      <Icon aria-hidden="true" />
      <span aria-live="polite">
        {{ copied: SHARE_COPY.copied, ready: label }[copyState]}
      </span>
    </Button>
  );
};
