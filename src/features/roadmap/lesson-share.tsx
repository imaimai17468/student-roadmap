import { Share2Icon } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import { SHARE_COPY } from "./share.content.ts";

/** The icon button beside 「完了」, a square as tall as it, that shares the line the reader is on. */
export const LessonShare = ({ onShare }: { readonly onShare: () => void }) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <button
        aria-label={SHARE_COPY.share}
        className="flex shrink-0 items-center justify-center rounded-lg border border-strong bg-map-card text-strong hover:bg-accent"
        data-lesson-part="share"
        data-lesson-share=""
        onClick={onShare}
        type="button"
      >
        <Share2Icon aria-hidden="true" className="size-5" />
      </button>
    </TooltipTrigger>
    <TooltipContent side="top">{SHARE_COPY.share}</TooltipContent>
  </Tooltip>
);
