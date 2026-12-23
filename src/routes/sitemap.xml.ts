import { defineHandler } from "void";
import { sitemapResponse } from "@/features/roadmap/sitemap.server";

export const GET = defineHandler((c) => sitemapResponse(c.req.url));
