import { defineHandler } from "void";
import { OgImageResponse } from "void/image";
import {
  PREVIEW_IMAGE_CACHE_VERSION,
  PREVIEW_IMAGE_RENDER_OPTIONS,
  previewImageCard,
} from "@/features/site-metadata/preview-image-card";
import { serveEdgeCached } from "@/shared/infrastructure/edge-cache";

export const GET = defineHandler((c) =>
  serveEdgeCached(c.req.raw, {
    render: () =>
      new OgImageResponse(previewImageCard(), PREVIEW_IMAGE_RENDER_OPTIONS),
    version: PREVIEW_IMAGE_CACHE_VERSION,
    waitUntil: (pending) => {
      c.executionCtx.waitUntil(pending);
    },
  })
);
