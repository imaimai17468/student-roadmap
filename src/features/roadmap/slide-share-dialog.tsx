import { Suspense } from "react";
import { CopyLinkButton } from "./copy-link-button.tsx";
import { DialogClose } from "./dialog-close.tsx";
import { MapDialog } from "./map-dialog.tsx";
import { showModalFocusing } from "./modal-dialog.ts";
import type { ShareImage } from "./share-image.ts";
import { SHARE_COPY } from "./share.content.ts";
import { SlideShareImage } from "./slide-share-image.tsx";
import { SlideSharePending } from "./slide-share-pending.tsx";
import { SlideShareSave } from "./slide-share-save.tsx";
import { SlideShareSend } from "./slide-share-send.tsx";
import { SlideShareWaiting } from "./slide-share-waiting.tsx";

interface SlideShareDialogProps {
  /** Whether this device hands a picture to another app. */
  readonly canSend: boolean;
  /** The picture of the slide, fetched since the reader asked to share it. */
  readonly image: Promise<ShareImage>;
  readonly onClose: () => void;
  /** The path on this site that opens the slide. */
  readonly path: string;
  /** What the slide is called, which describes its picture. */
  readonly title: string;
}

const HEADING_ID = "slide-share-heading";

const showModal = showModalFocusing("[data-share-copy]");

/** Shares a slide: its picture as a shared link shows it, and the ways to pass the link or the picture on. */
export const SlideShareDialog = ({
  canSend,
  image,
  onClose,
  path,
  title,
}: SlideShareDialogProps) => (
  <MapDialog
    aria-labelledby={HEADING_ID}
    data-slide-share=""
    onClose={onClose}
    ref={showModal}
  >
    <div className="flex flex-col gap-4 px-5 pt-3 pb-5">
      <header className="-mr-2 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold tracking-tight" id={HEADING_ID}>
          {SHARE_COPY.heading}
        </h2>
        <DialogClose label={SHARE_COPY.close} onClose={onClose} />
      </header>
      <div
        className="grid aspect-1200/630 place-items-center overflow-hidden rounded-lg border bg-muted"
        data-slide-share-image=""
      >
        <Suspense fallback={<SlideShareWaiting />}>
          <SlideShareImage image={image} title={title} />
        </Suspense>
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyLinkButton look="dialog" path={path} />
        <Suspense fallback={<SlideSharePending label={SHARE_COPY.saveImage} />}>
          <SlideShareSave image={image} />
        </Suspense>
        {canSend && (
          <Suspense
            fallback={<SlideSharePending label={SHARE_COPY.sendImage} />}
          >
            <SlideShareSend image={image} path={path} title={title} />
          </Suspense>
        )}
      </div>
    </div>
  </MapDialog>
);
