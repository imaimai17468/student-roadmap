import { defineHandler, defineHead } from "void";
import type { InferProps } from "void";
import {
  readSharedAddress,
  sharedPageOf,
  sharedPageProps,
} from "@/features/roadmap/shared-item.server.ts";
import { sharedHead } from "@/features/site-metadata/shared-head.ts";

export const loader = defineHandler((c) =>
  sharedPageProps(readSharedAddress(c.req.param()), {
    missing: () => c.notFound(),
    moved: (path) => c.redirect(path),
  })
);

export type Props = InferProps<typeof loader>;

export const head = defineHead<Props>((_c, { opening }) =>
  sharedHead(sharedPageOf(opening))
);
