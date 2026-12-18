import { String } from "effect";
import { describe, expect, it } from "vite-plus/test";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";

const ids = new Set(NODES.map((node) => node.id));
const below = (id: string) =>
  EDGES.filter((edge) => edge.from === id).map((edge) => edge.to);
const childrenOf = (id: string) => below(id).join(" ");
const kindsInto = (id: string) =>
  EDGES.filter((edge) => edge.to === id).map((edge) => edge.kind);
const categoryOfTrack = new Map(
  TRACKS.map((track) => [track.id, track.category])
);
const categoryOfNode = new Map(NODES.map((node) => [node.id, node.category]));

describe("the roadmap content", () => {
  it("should split the map into ability, society and self when the categories are listed", () => {
    expect(CATEGORIES.map((category) => category.id)).toStrictEqual([
      "start",
      "ability",
      "society",
      "self",
    ]);
  });

  it("should open every track with one lesson when the heads are listed", () => {
    expect(
      TRACKS.filter((track) => track.id !== "start").map((track) =>
        NODES.filter((node) => node.track === track.id && node.tier === 1).map(
          (node) => node.mode.kind
        )
      )
    ).toStrictEqual(
      TRACKS.filter((track) => track.id !== "start").map(() => ["dialog"])
    );
  });

  it("should lead from the start to each track's head once, in the tracks' order, when the edges are listed", () => {
    const nodeById = new Map(NODES.map((node) => [node.id, node]));
    expect(
      EDGES.filter((edge) => edge.from === "start").map((edge) => {
        const target = nodeById.get(edge.to);
        return `${target?.track} ${target?.tier}`;
      })
    ).toStrictEqual(
      TRACKS.filter((track) => track.id !== "start").map(
        (track) => `${track.id} 1`
      )
    );
  });

  it("should list each category's tracks side by side when the tracks are listed, so each category's sector holds only its own", () => {
    const order = TRACKS.filter((track) => track.id !== "start").map(
      (track) => track.category
    );
    expect(
      order.filter((category, index) => category !== order[index - 1])
    ).toStrictEqual([...new Set(order)]);
  });

  it("should give every node its track's category when the nodes are listed", () => {
    expect(
      NODES.filter((node) => categoryOfTrack.get(node.track) !== node.category)
    ).toStrictEqual([]);
  });

  it("should lead every step outward when the edges are listed, so no loop locks its items for good", () => {
    const tierOf = new Map(NODES.map((node) => [node.id, node.tier]));
    expect(
      EDGES.filter(
        (edge) => (tierOf.get(edge.from) ?? 0) >= (tierOf.get(edge.to) ?? 0)
      ).map((edge) => `${edge.from} -> ${edge.to}`)
    ).toStrictEqual([]);
  });

  it("should join only nodes that exist when the edges are listed", () => {
    expect(
      EDGES.filter((edge) => !ids.has(edge.from) || !ids.has(edge.to))
    ).toStrictEqual([]);
  });

  it("should give every node but the start a step before it when the nodes are listed", () => {
    expect(
      NODES.filter(
        (node) =>
          node.id !== "start" && !EDGES.some((edge) => edge.to === node.id)
      ).map((node) => node.id)
    ).toStrictEqual([]);
  });

  it("should keep each step inside one category when an edge leaves anywhere but the start", () => {
    expect(
      EDGES.filter(
        (edge) =>
          categoryOfNode.get(edge.from) !== "start" &&
          categoryOfNode.get(edge.from) !== categoryOfNode.get(edge.to)
      ).map((edge) => `${edge.from} -> ${edge.to}`)
    ).toStrictEqual([]);
  });

  it("should give every line of a lesson its own text when the dialog items are listed, so each bubble keeps its own key", () => {
    expect(
      NODES.flatMap((node) => {
        if (node.mode.kind !== "dialog") {
          return [];
        }
        const { lines } = node.mode;
        return lines.filter((line, index) => lines.indexOf(line) !== index);
      })
    ).toStrictEqual([]);
  });

  it("should write each title once in 技術を学ぶ, but for groups whose items differ, when the track is listed", () => {
    const expertise = NODES.filter((node) => node.track === "expertise");
    expect(
      expertise.filter((node) =>
        expertise.some(
          (other) =>
            other !== node &&
            other.title === node.title &&
            (String.isEmpty(childrenOf(other.id)) ||
              childrenOf(other.id) === childrenOf(node.id))
        )
      )
    ).toStrictEqual([]);
  });

  it("should open the seven groups of 対人・協働能力 from its opening lesson, each group a lesson over its own steps, when the track is listed", () => {
    const titleOf = new Map(NODES.map((node) => [node.id, node.title]));
    const modeOf = new Map(NODES.map((node) => [node.id, node.mode.kind]));
    expect(
      below("collaboration-intro").map((group) => ({
        group: `${titleOf.get(group)} ${modeOf.get(group)}`,
        steps: below(group).map(
          (step) => `${titleOf.get(step)} ${modeOf.get(step)}`
        ),
      }))
    ).toStrictEqual(
      (
        [
          [
            "相互理解",
            [
              "傾聴する",
              "相手に質問する",
              "相手の立場や背景を理解する",
              "自分と異なる価値観に触れる",
            ],
          ],
          [
            "言語化・伝達",
            [
              "自分の考えを言語化する",
              "技術的な内容を説明する",
              "相手の専門性に応じて説明する",
              "文章で情報を伝える",
              "人前で発表する",
            ],
          ],
          [
            "協働・チームワーク",
            [
              "共通の目的を理解する",
              "役割と責任を理解する",
              "他者に助けを求める",
              "他者の活動を支援する",
              "異なる専門性を持つ人と協働する",
            ],
          ],
          [
            "議論・合意形成",
            [
              "自分の意見と根拠を示す",
              "事実と意見を区別する",
              "異なる意見を比較する",
              "意見の対立を経験する",
              "合意形成・意思決定を行う",
            ],
          ],
          [
            "フィードバック",
            [
              "他者から評価を受ける",
              "他者にフィードバックを行う",
              "指摘の妥当性を考える",
              "フィードバックをもとに改善する",
            ],
          ],
          [
            "リーダーシップ・フォロワーシップ",
            [
              "自ら提案する",
              "他者を巻き込む",
              "意思決定に責任を持つ",
              "他者に仕事を任せる",
              "他者の意思決定を支援する",
              "チームの成長を支援する",
            ],
          ],
          [
            "信頼・責任",
            [
              "自分の能力と限界を伝える",
              "期待値を調整する",
              "問題や失敗を共有する",
              "約束や責任と向き合う",
              "自身の行動を振り返る",
            ],
          ],
        ] satisfies readonly (readonly [string, readonly string[]])[]
      ).map(([group, steps]) => ({
        group: `${group} dialog`,
        steps: steps.map((step) => `${step} progress`),
      }))
    );
  });

  it("should lead into an item listed under several parents by either edges alone, at least two of them, when the edges are listed", () => {
    expect(
      NODES.map((node) => kindsInto(node.id)).filter(
        (kinds) =>
          kinds.includes("either") &&
          (kinds.length < 2 || kinds.some((kind) => kind !== "either"))
      )
    ).toStrictEqual([]);
  });
});
