import { use } from "react";
import { Button } from "@/shared/ui/button";
import type { ShareImage } from "./share-image.ts";
import { sendImage } from "./share-image.ts";
import { SHARE_COPY } from "./share.content.ts";
import { SlideSharePending } from "./slide-share-pending.tsx";

interface SlideShareSendProps {
  readonly image: Promise<ShareImage>;
  readonly path: string;
  readonly title: string;
}

/** Hands the picture of a slide, with its link, to an app the reader picks, such as LINE. */
export const SlideShareSend = ({ image, path, title }: SlideShareSendProps) => {
  const loaded = use(image);
  if (loaded.kind === "failed") {
    return <SlideSharePending label={SHARE_COPY.sendImage} />;
  }
  return (
    <Button
      onClick={() => {
        sendImage(navigator, {
          files: [loaded.file],
          title,
          url: new URL(path, window.location.origin).href,
        });
      }}
      variant="outline"
    >
      {SHARE_COPY.sendImage}
    </Button>
  );
};
