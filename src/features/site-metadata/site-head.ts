import type { HeadConfig } from "void";
import kanaFontPath from "@/shared/fonts/mplus3/mplus3-119.woff2?url";
import { PREVIEW_IMAGE } from "./preview-image.ts";
import { SITE_METADATA } from "./site-metadata.content.ts";

// Void reads a value opening with two slashes as another host's address and
// leaves it as written, where a single slash resolves against the request. A
// request's path opens with a slash, so the first run of them is the leading
// one.
const LEADING_SLASHES = /\/+/u;

/** The slash a link may carry after a page's address, which opens the same page. */
const TRAILING_SLASH = /(?<=.)\/$/u;

/** The one path of the page a request for `pathname` opens. */
const pagePathOf = (pathname: string): string =>
  pathname.replace(LEADING_SLASHES, "/").replace(TRAILING_SLASH, "");

/**
 * The head every page starts from when `requestUrl` is asked for: the site's
 * title and summary, and the Open Graph and X card tags that point a shared
 * link at the preview image. Their URLs stay paths on this site, which Void
 * makes absolute against the request's origin, so the tags name whichever host
 * served the page. The canonical link carries that origin itself, because Void
 * leaves a link as written, and drops the query, so a search engine reads the
 * addresses that open one page as that page.
 *
 * It also preloads the M PLUS 3 subset holding the kana and the Japanese
 * punctuation, which every page's text reaches, so that subset downloads
 * beside the stylesheet rather than after it. The kanji subsets a page needs
 * vary with its text and are left to the stylesheet's `unicode-range`.
 */
export const siteHead = (requestUrl: string): HeadConfig => {
  const { origin, pathname } = new URL(requestUrl);
  const path = pagePathOf(pathname);
  return {
    link: [
      { href: `${origin}${path}`, rel: "canonical" },
      {
        as: "font",
        crossorigin: "anonymous",
        href: kanaFontPath,
        rel: "preload",
        type: "font/woff2",
      },
    ],
    meta: [
      { content: SITE_METADATA.description, name: "description" },
      { content: "website", property: "og:type" },
      { content: SITE_METADATA.title, property: "og:title" },
      { content: SITE_METADATA.description, property: "og:description" },
      { content: path, property: "og:url" },
      { content: PREVIEW_IMAGE.path, property: "og:image" },
      { content: String(PREVIEW_IMAGE.width), property: "og:image:width" },
      { content: String(PREVIEW_IMAGE.height), property: "og:image:height" },
      {
        content: `${SITE_METADATA.title}: ${SITE_METADATA.description}`,
        property: "og:image:alt",
      },
      { content: "summary_large_image", name: "twitter:card" },
    ],
    title: SITE_METADATA.title,
  };
};
