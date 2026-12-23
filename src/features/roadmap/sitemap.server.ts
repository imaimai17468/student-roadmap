import { NODES } from "./roadmap.content.ts";
import { itemPath, MAP_PATH } from "./share-path.ts";

/**
 * The addresses under `origin` a search engine is asked to read, as a sitemap:
 * the map and each item on it. A lesson's slides are left out, because each
 * holds one paragraph of a lesson the item already introduces.
 */
const sitemapOf = (origin: string): string => {
  const paths = [MAP_PATH, ...NODES.map(({ id }) => itemPath(id))];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => `<url><loc>${origin}${path}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");
};

/** What crawlers may read under `origin`, which is every page, and where its sitemap is. */
const robotsOf = (origin: string): string =>
  ["User-agent: *", "Allow: /", "", `Sitemap: ${origin}/sitemap.xml`, ""].join(
    "\n"
  );

/** Answers a crawler with `body` as `contentType`, which it may keep for an hour. */
const crawlerResponse = (body: string, contentType: string): Response =>
  new Response(body, {
    headers: {
      "Cache-Control": "public, max-age=3600",
      "Content-Type": `${contentType}; charset=utf-8`,
    },
  });

/** The sitemap of the site that `requestUrl` asks for it. */
export const sitemapResponse = (requestUrl: string): Response =>
  crawlerResponse(sitemapOf(new URL(requestUrl).origin), "application/xml");

/** The robots.txt of the site that `requestUrl` asks for it. */
export const robotsResponse = (requestUrl: string): Response =>
  crawlerResponse(robotsOf(new URL(requestUrl).origin), "text/plain");
