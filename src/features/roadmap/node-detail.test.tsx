import type { ComponentProps } from "react";
import { describe, expect, it } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { TooltipProvider } from "@/shared/ui/tooltip";
import type { RoadmapNode } from "./graph.ts";
import { NodeDetail } from "./node-detail.tsx";

const node: RoadmapNode = {
  category: "ability",
  id: "item",
  mode: { kind: "progress" },
  summary: "項目の説明",
  tier: 2,
  timing: "いつでも",
  title: "項目",
  track: "expertise",
};

const renderDetail = (
  shown: RoadmapNode,
  related: ComponentProps<typeof NodeDetail>["related"] = false
) =>
  render(
    <TooltipProvider>
      <NodeDetail
        action={null}
        category="ability"
        categoryLabel="能力形成"
        focusesHeading={false}
        node={shown}
        onClose={() => {}}
        onShowPlace={() => {}}
        otherPlaces={[]}
        related={related}
        returnControl={null}
        trackLabel="技術を学ぶ"
      />
    </TooltipProvider>
  );

describe(NodeDetail, () => {
  it("should list each link as one that opens its page in a new tab under the reading heading when the item has links", () => {
    const { getByRole } = renderDetail({
      ...node,
      links: [
        { label: "一つ目", url: "https://example.com/one" },
        { label: "二つ目", url: "https://example.com/two" },
      ],
    });

    expect(
      Array.from(
        getByRole("region", { name: "参考資料" }).querySelectorAll("a"),
        (link) => [
          link.textContent,
          link.getAttribute("href"),
          link.getAttribute("target"),
          link.getAttribute("rel"),
        ]
      )
    ).toStrictEqual([
      [
        "一つ目\u00A0（新しいタブで開きます）",
        "https://example.com/one",
        "_blank",
        "noopener noreferrer",
      ],
      [
        "二つ目\u00A0（新しいタブで開きます）",
        "https://example.com/two",
        "_blank",
        "noopener noreferrer",
      ],
    ]);
  });

  it("should show no reading heading and no link when the item has no links", () => {
    const { container, queryByRole } = renderDetail(node);

    expect([
      queryByRole("region", { name: "参考資料" }),
      container.querySelector("a"),
    ]).toStrictEqual([null, null]);
  });

  it("should draw a line over the related items when the item has any", () => {
    const { getByRole } = renderDetail(node, <p>関連</p>);

    expect(getByRole("separator").nextElementSibling?.textContent).toBe("関連");
  });

  it("should draw no line when the item has no related items", () => {
    const { queryByRole } = renderDetail(node);

    expect(queryByRole("separator")).toBeNull();
  });
});
