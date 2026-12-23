import { describe, expect, it } from "vite-plus/test";
import { siteHead } from "./site-head.ts";
import { SITE_METADATA } from "./site-metadata.content.ts";

const SITE = "https://site.example";

const headAt = (path: string) => siteHead(`${SITE}${path}`);

const contentOf = (path: string, property: string) =>
  headAt(path).meta?.find((tag) => tag.property === property)?.content;

describe(siteHead, () => {
  it("should give every page the site's title and summary when no page names its own", () => {
    const head = headAt("/");

    expect({
      description: head.meta?.find((tag) => tag.name === "description"),
      title: head.title,
    }).toStrictEqual({
      description: { content: SITE_METADATA.description, name: "description" },
      title: SITE_METADATA.title,
    });
  });

  it("should point a shared link's preview at the image route at the size it is drawn when the link is shared", () => {
    const head = headAt("/login");

    expect(
      head.meta?.filter(
        (tag) => tag.name !== "description" && tag.property !== "og:image:alt"
      )
    ).toStrictEqual([
      { content: "website", property: "og:type" },
      { content: SITE_METADATA.title, property: "og:title" },
      { content: SITE_METADATA.description, property: "og:description" },
      { content: "/login", property: "og:url" },
      { content: "/og", property: "og:image" },
      { content: "1200", property: "og:image:width" },
      { content: "630", property: "og:image:height" },
      { content: "summary_large_image", name: "twitter:card" },
    ]);
  });

  it("should read the image's name and summary out when a reader cannot see the preview", () => {
    const alt = contentOf("/", "og:image:alt");

    expect([
      alt?.includes(SITE_METADATA.title),
      alt?.includes(SITE_METADATA.description),
    ]).toStrictEqual([true, true]);
  });

  it("should preload the font subset holding the kana when any page loads", () => {
    expect(
      headAt("/")
        .link?.filter(({ rel }) => rel === "preload")
        .map(({ href, ...attributes }) => ({
          ...attributes,
          file: href.split("/").at(-1),
        }))
    ).toStrictEqual([
      {
        as: "font",
        crossorigin: "anonymous",
        file: "mplus3-119.woff2",
        rel: "preload",
        type: "font/woff2",
      },
    ]);
  });

  it.each([
    ["//evil.example/x"],
    [String.raw`/\evil.example/x`],
    ["///evil.example/x"],
  ])(
    "should keep the page's address on this site when the path %s opens like another host's",
    (path) => {
      expect(contentOf(path, "og:url")).toBe("/evil.example/x");
    }
  );

  it.each([
    ["/", "/"],
    ["/items/a", "/items/a"],
    ["/items/a/", "/items/a"],
    ["/items/a?from=x", "/items/a"],
    ["//evil.example/x", "/evil.example/x"],
  ])(
    "should name one address of the page for search engines when %s is opened",
    (path, page) => {
      expect(
        headAt(path).link?.filter(({ rel }) => rel === "canonical")
      ).toStrictEqual([{ href: `${SITE}${page}`, rel: "canonical" }]);
    }
  );
});
