import { use } from "react";
import type { ShareImage } from "./share-image.ts";
import { SHARE_COPY } from "./share.content.ts";

interface SlideShareImageProps {
  readonly image: Promise<ShareImage>;
  readonly title: string;
}

/** The picture a shared slide is shown with, or word that it could not be had. */
export const SlideShareImage = ({ image, title }: SlideShareImageProps) => {
  const loaded = use(image);
  if (loaded.kind === "failed") {
    return (
      <p className="text-sm text-muted-foreground" role="alert">
        {SHARE_COPY.imageFailed}
      </p>
    );
  }
  return (
    <img
      alt={title}
      className="size-full"
      height={630}
      src={loaded.url}
      width={1200}
    />
  );
};
