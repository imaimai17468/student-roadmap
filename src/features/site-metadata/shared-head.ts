import { Option } from "effect";
import type { HeadConfig } from "void";

/** How a shared address introduces itself where its link is posted. */
interface SharedPage {
  readonly description: string;
  readonly imagePath: string;
  readonly pageTitle: string;
  readonly path: string;
  readonly title: string;
}

/**
 * The head tags of `page`, which take the place of the site's own, or none
 * where there is no such page. The paths stay on this site, as `siteHead`'s do.
 */
export const sharedHead = (page: Option.Option<SharedPage>): HeadConfig =>
  Option.match(page, {
    onNone: () => ({}),
    onSome: ({ description, imagePath, pageTitle, path, title }) => ({
      meta: [
        { content: description, name: "description" },
        { content: title, property: "og:title" },
        { content: description, property: "og:description" },
        { content: path, property: "og:url" },
        { content: imagePath, property: "og:image" },
        { content: `${title}: ${description}`, property: "og:image:alt" },
      ],
      title: pageTitle,
    }),
  });
