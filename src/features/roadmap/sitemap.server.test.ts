import { describe, expect, it } from "@effect/vitest";
import { Effect } from "effect";
import { NODES } from "./roadmap.content.ts";
import { robotsResponse, sitemapResponse } from "./sitemap.server.ts";

const ORIGIN = "https://site.example";

const readBody = (response: Response) => Effect.promise(() => response.text());

const readSitemap = () => readBody(sitemapResponse(`${ORIGIN}/sitemap.xml`));

const headersOf = ({ headers }: Response) => Object.fromEntries(headers);

describe(sitemapResponse, () => {
  it.effect(
    "should list the map and every item once under the site's origin when a search engine asks for it",
    () =>
      Effect.gen(function* () {
        const sitemap = yield* readSitemap();
        const listed = [
          ...sitemap.matchAll(/<url><loc>(?<url>[^<]*)<\/loc><\/url>/gu),
        ].map(({ groups }) => groups?.url);

        expect(listed).toStrictEqual([
          `${ORIGIN}/`,
          ...NODES.map(({ id }) => `${ORIGIN}/items/${id}`),
        ]);
      })
  );

  it.effect(
    "should be a sitemap from its first line to its last when it is read as XML",
    () =>
      Effect.gen(function* () {
        const sitemap = yield* readSitemap();
        const lines = sitemap.split("\n");

        expect([...lines.slice(0, 2), ...lines.slice(-2)]).toStrictEqual([
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          "</urlset>",
          "",
        ]);
      })
  );

  it("should need no escaping when an item's id is written into an address", () => {
    expect(NODES.filter(({ id }) => !/^[a-z0-9-]+$/u.test(id))).toStrictEqual(
      []
    );
  });

  it("should be XML a crawler may keep for an hour when it is answered", () => {
    expect(headersOf(sitemapResponse(`${ORIGIN}/sitemap.xml`))).toStrictEqual({
      "cache-control": "public, max-age=3600",
      "content-type": "application/xml; charset=utf-8",
    });
  });
});

describe(robotsResponse, () => {
  it.effect(
    "should let a crawler read every page and lead it to the sitemap when it asks what it may read",
    () =>
      Effect.gen(function* () {
        expect(yield* readBody(robotsResponse(`${ORIGIN}/robots.txt`))).toBe(
          `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`
        );
      })
  );

  it("should be plain text a crawler may keep for an hour when it is answered", () => {
    expect(headersOf(robotsResponse(`${ORIGIN}/robots.txt`))).toStrictEqual({
      "cache-control": "public, max-age=3600",
      "content-type": "text/plain; charset=utf-8",
    });
  });
});
