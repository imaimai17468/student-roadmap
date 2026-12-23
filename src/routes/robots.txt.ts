import { defineHandler } from "void";
import { robotsResponse } from "@/features/roadmap/sitemap.server";

export const GET = defineHandler((c) => robotsResponse(c.req.url));
