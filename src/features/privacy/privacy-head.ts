import type { HeadConfig } from "void";
import { SITE_NAME } from "@/shared/lib/site-name.content";
import { PRIVACY_POLICY } from "./privacy.content.ts";

/** The head tags of the privacy policy, which take the place of the site's own. */
export const PRIVACY_HEAD: HeadConfig = {
  meta: [
    { content: PRIVACY_POLICY.title, property: "og:title" },
    { content: "/privacy", property: "og:url" },
  ],
  title: `${PRIVACY_POLICY.title} | ${SITE_NAME}`,
};
