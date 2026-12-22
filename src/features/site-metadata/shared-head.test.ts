import { describe, expect, it } from "@effect/vitest";
import { Option } from "effect";
import { sharedHead } from "./shared-head.ts";

describe(sharedHead, () => {
  it("should introduce what is shared in place of the site when its link is posted", () => {
    expect(
      sharedHead(
        Option.some({
          description: "summary",
          imagePath: "/og/items/a",
          pageTitle: "A | site",
          path: "/items/a",
          title: "A",
        })
      )
    ).toStrictEqual({
      meta: [
        { content: "summary", name: "description" },
        { content: "A", property: "og:title" },
        { content: "summary", property: "og:description" },
        { content: "/items/a", property: "og:url" },
        { content: "/og/items/a", property: "og:image" },
        { content: "A: summary", property: "og:image:alt" },
      ],
      title: "A | site",
    });
  });

  it("should leave the site's own tags when there is nothing to introduce", () => {
    expect(sharedHead(Option.none())).toStrictEqual({});
  });
});
