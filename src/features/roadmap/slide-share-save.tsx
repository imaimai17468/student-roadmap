import { use } from "react";
import { Button } from "@/shared/ui/button";
import type { ShareImage } from "./share-image.ts";
import { SHARE_COPY } from "./share.content.ts";
import { SlideSharePending } from "./slide-share-pending.tsx";

/** Saves the picture of a slide on the device. A picture that could not be had leaves the button off. */
export const SlideShareSave = ({
  image,
}: {
  readonly image: Promise<ShareImage>;
}) => {
  const loaded = use(image);
  if (loaded.kind === "failed") {
    return <SlideSharePending label={SHARE_COPY.saveImage} />;
  }
  return (
    <Button asChild variant="outline">
      <a download={loaded.file.name} href={loaded.url}>
        {SHARE_COPY.saveImage}
      </a>
    </Button>
  );
};
