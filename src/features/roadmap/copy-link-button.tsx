import { CheckIcon, LinkIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/ui/button";
import type { CopyState } from "./code-copy.ts";
import { copyLink } from "./copy-link.ts";
import { SHARE_COPY } from "./share.content.ts";

interface CopyLinkButtonProps {
  /** The path on this site the link leads to. */
  readonly path: string;
}

/** Copies the link to `path` and says so once the clipboard took it: the main button of the dialog that shares a slide. */
export const CopyLinkButton = ({ path }: CopyLinkButtonProps) => {
  const [copyState, setCopyState] = useState<CopyState>("ready");
  const Icon = { copied: CheckIcon, ready: LinkIcon }[copyState];
  return (
    <Button
      data-share-copy=""
      onClick={() => {
        copyLink(window, path, setCopyState);
      }}
    >
      <Icon aria-hidden="true" />
      <span aria-live="polite">
        {{ copied: SHARE_COPY.copied, ready: SHARE_COPY.copyLink }[copyState]}
      </span>
    </Button>
  );
};
