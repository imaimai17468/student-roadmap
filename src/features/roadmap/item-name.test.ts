import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { RoadmapEdge } from "./graph.ts";
import { quotedNameOf } from "./item-name.ts";

const titles = new Map([
  ["backend", "バックエンド"],
  ["be-lang", "プログラミング言語"],
  ["ga-lang", "プログラミング言語"],
  ["ai", "AI・機械学習"],
  ["field", "分野"],
]);

const edges: readonly RoadmapEdge[] = [
  { from: "field", kind: "next", to: "ai" },
  { from: "backend", kind: "next", to: "be-lang" },
  { from: "gone", kind: "next", to: "ga-lang" },
];

describe(quotedNameOf, () => {
  it.each([
    ["no other item shares its title", "ai", Option.some("「AI・機械学習」")],
    [
      "another item shares its title",
      "be-lang",
      Option.some("「バックエンド」の「プログラミング言語」"),
    ],
    [
      "it shares its title and the item before it has none",
      "ga-lang",
      Option.some("「プログラミング言語」"),
    ],
    ["the titles do not hold it", "missing", Option.none()],
  ] satisfies readonly (readonly [string, string, Option.Option<string>])[])(
    "should name the item as the reader tells it apart when %s",
    (_label, id, name) => {
      expect(quotedNameOf(id, titles, edges)).toStrictEqual(name);
    }
  );
});
