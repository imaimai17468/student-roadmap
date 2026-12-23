import { defineHandler } from "void";
import { OgImageResponse } from "void/image";
import {
  readSharedAddress,
  sharedPictureAt,
} from "@/features/roadmap/shared-item.server";
import { PREVIEW_IMAGE_RENDER_OPTIONS } from "@/features/site-metadata/preview-image-card";
import { serveSharedImage } from "@/features/site-metadata/shared-image.server";

export const GET = defineHandler((c) =>
  sharedPictureAt(readSharedAddress(c.req.param())).then((image) =>
    serveSharedImage(c.req.raw, image, {
      draw: (markup) =>
        new OgImageResponse(markup, PREVIEW_IMAGE_RENDER_OPTIONS),
      lifetime: c.executionCtx,
      notFound: () => c.notFound(),
    })
  )
);
