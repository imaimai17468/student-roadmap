import { defineHead } from "void";
import { PRIVACY_POLICY } from "@/features/privacy/privacy.content.ts";
import { SITE_NAME } from "@/shared/lib/site-name.content";

export const head = defineHead(() => ({
  meta: [
    { content: PRIVACY_POLICY.title, property: "og:title" },
    { content: "/privacy", property: "og:url" },
  ],
  title: `${PRIVACY_POLICY.title} | ${SITE_NAME}`,
}));
