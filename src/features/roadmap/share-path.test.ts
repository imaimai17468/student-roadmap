import { describe, expect, it } from "vite-plus/test";
import {
  imagePathOf,
  itemPath,
  pageTitle,
  slidePath,
  slideTitle,
} from "./share-path.ts";

describe("the addresses of what is shared", () => {
  it("should name the item, the slide and the picture of each when a link is made", () => {
    expect([
      itemPath("start"),
      slidePath("start", 2),
      imagePathOf(slidePath("start", 2)),
    ]).toStrictEqual(["/items/start", "/items/start/2", "/og/items/start/2"]);
  });
});

describe("the titles of what is shared", () => {
  it("should tell a slide's place and the site's name when a tab shows it", () => {
    expect(pageTitle(slideTitle("はじめに", 2, 10))).toBe(
      "はじめに（2 / 10） | いまいまいのエンジニアになるには"
    );
  });
});
