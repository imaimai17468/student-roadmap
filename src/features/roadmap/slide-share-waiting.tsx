import { Loader2 } from "lucide-react";
import { SHARE_COPY } from "./share.content.ts";

/** What stands in the picture's place while it is being made. */
export const SlideShareWaiting = () => (
  <output>
    <Loader2
      aria-hidden="true"
      className="size-6 text-muted-foreground motion-safe:animate-spin"
    />
    <span className="sr-only">{SHARE_COPY.imageWaiting}</span>
  </output>
);
