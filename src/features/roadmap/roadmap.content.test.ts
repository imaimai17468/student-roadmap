import { Array, Option, Predicate, String } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { LessonLine, MarkedKind, NodeMode } from "./graph.ts";
import type { BubbleContent } from "./lesson.ts";
import { classifyLine } from "./lesson.ts";
import { MERGED_ITEMS } from "./merged-items.content.ts";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";

const ids = new Set(NODES.map((node) => node.id));
const below = (id: string) =>
  EDGES.filter((edge) => edge.from === id).map((edge) => edge.to);
const childrenOf = (id: string) => below(id).join(" ");
const titleOf = new Map(NODES.map((node) => [node.id, node.title]));
const modeOf = new Map(NODES.map((node) => [node.id, node.mode.kind]));
const labelOf = (id: string) => `${titleOf.get(id)} ${modeOf.get(id)}`;
/** Each item below `id` as its title and mode, with the items below it the same way. */
const groupsBelow = (id: string) =>
  below(id).map((group) => ({
    group: labelOf(group),
    steps: below(group).map(labelOf),
  }));
/**
 * Each line of the lessons that `isPlaced` picks: its lesson, the line
 * itself, and the line said before it and after it, none where it opens or
 * closes the lesson.
 */
const placesOf = (isPlaced: (bubble: BubbleContent) => boolean) =>
  NODES.flatMap((node) => {
    if (node.mode.kind !== "dialog") {
      return [];
    }
    const { lines } = node.mode;
    return lines.flatMap((line, index) => {
      if (!isPlaced(classifyLine(line))) {
        return [];
      }
      return [
        {
          after: lines.slice(index + 1, index + 2),
          before: lines.slice(Math.max(index - 1, 0), index),
          lesson: node.id,
          line,
        },
      ];
    });
  });
/** The first characters of the line in `lines`, its kind in brackets where it is no paragraph, and nothing where there is no line. */
const openingOf = (lines: readonly LessonLine[]) =>
  lines
    .map((line) => {
      if (Predicate.isString(line)) {
        return line.slice(0, 16);
      }
      return `[${line.kind}]`;
    })
    .join("");
/** Each diagram in the lessons, as `lesson name: the line before … the line after`, with the note on it at the end where it has one. */
const DIAGRAM_PLACES = placesOf((bubble) => bubble.kind === "mermaid").flatMap(
  ({ after, before, lesson, line }) => {
    const bubble = classifyLine(line);
    if (bubble.kind !== "mermaid") {
      return [];
    }
    const place = `${lesson} ${bubble.name}: ${openingOf(before)} … ${openingOf(after)}`;
    return [[place, ...Option.toArray(Option.fromUndefinedOr(bubble.note))]];
  }
);
/** Each material in the lessons, with the lines around it. */
const INTERACTIVE_PLACES = placesOf((bubble) => bubble.kind === "interactive");
/** Each sentence set apart, quotation and comparison in the lessons, as `lesson kind: the line before … the line after`. */
const SET_APART_PLACES = placesOf((bubble) =>
  ["statement", "quote", "comparison"].includes(bubble.kind)
).map(
  ({ after, before, lesson, line }) =>
    `${lesson} ${classifyLine(line).kind}: ${openingOf(before)} … ${openingOf(after)}`
);

/** What `groupsBelow` gives for groups that are lessons over items of the kind `kind`. */
const asGroupsOf =
  (kind: MarkedKind) =>
  (groups: readonly (readonly [string, readonly string[]])[]) =>
    groups.map(([group, steps]) => ({
      group: `${group} dialog`,
      steps: steps.map((step) => `${step} ${kind}`),
    }));
/** What `groupsBelow` gives for groups that are lessons over steps to mark progress on. */
const asLessonGroups = asGroupsOf("progress");
const kindsInto = (id: string) =>
  EDGES.filter((edge) => edge.to === id).map((edge) => edge.kind);
const categoryOfTrack = new Map(
  TRACKS.map((track) => [track.id, track.category])
);
const categoryOfNode = new Map(NODES.map((node) => [node.id, node.category]));

/** The tree the owner wrote for 「AIの扱い方」, verbatim: each line an item, `[文章]` a lesson and `[ToDo]` a step. */
const AI_TREE = `
AIの扱い方
├─ AIとの向き合い方 [文章]
│
├─ AIモデル・利用環境 [文章]
│  ├─ クラウドモデル [文章]
│  │  ├─ GPT [ToDo]
│  │  ├─ Claude [ToDo]
│  │  ├─ Gemini [ToDo]
│  │  ├─ DeepSeek [ToDo]
│  │  ├─ Qwen [ToDo]
│  │  ├─ GLM [ToDo]
│  │  └─ Kimi [ToDo]
│  ├─ ローカル推論 [文章]
│  │  ├─ オープンウェイトモデル [ToDo]
│  │  ├─ Ollama [ToDo]
│  │  ├─ LM Studio [ToDo]
│  │  └─ llama.cpp [ToDo]
│  ├─ API・モデル提供基盤 [文章]
│  │  ├─ LLM API [ToDo]
│  │  ├─ OpenRouter [ToDo]
│  │  └─ セルフホスティング [ToDo]
│  └─ モデルの選択 [文章]
│     ├─ モデルをタスク単位で評価する [文章]
│     ├─ 推論能力・Effort [ToDo]
│     └─ タスクあたりのコスト [ToDo]
│
├─ エージェント・開発環境 [文章]
│  ├─ モデルとエージェントの違い [文章]
│  ├─ コーディングエージェント [文章]
│  │  ├─ Claude Code [ToDo]
│  │  ├─ Codex [ToDo]
│  │  ├─ Gemini CLI [ToDo]
│  │  ├─ OpenCode [ToDo]
│  │  └─ Pi [ToDo]
│  └─ AI統合開発環境 [文章]
│     ├─ Cursor [ToDo]
│     ├─ GitHub Copilot [ToDo]
│     └─ Antigravity [ToDo]
│
├─ タスク・コンテキスト設計 [文章]
│  ├─ 手順ではなく目的を伝える [文章]
│  ├─ 完了条件を定義する [文章]
│  ├─ ADRは何を残すためのものか [文章]
│  ├─ プロンプトエンジニアリング [ToDo]
│  ├─ コンテキストエンジニアリング [ToDo]
│  ├─ Progressive Disclosure [ToDo]
│  ├─ 仕様・設計資料の活用 [ToDo]
│  ├─ AGENTS.md・CLAUDE.md [ToDo]
│  ├─ Agent Skills [ToDo]
│  └─ メモリ・コンテキスト管理 [ToDo]
│
├─ ハーネスエンジニアリング [文章]
│  ├─ プロンプトよりも環境を整える [文章]
│  ├─ 最短経路を正しい経路にする [文章]
│  ├─ 制約と手順は異なる [文章]
│  ├─ 制約を増やしすぎない [文章]
│  ├─ Hard Constraints・Soft Constraints [文章]
│  ├─ MCP [ToDo]
│  ├─ Tool Calling [ToDo]
│  ├─ Hooks [ToDo]
│  ├─ エージェント向けCLIの設計 [ToDo]
│  ├─ アーキテクチャの制約 [ToDo]
│  ├─ Lint・静的解析 [ToDo]
│  └─ 品質ゲート [ToDo]
│
├─ Verification（成果物の検証）[文章]
│  ├─ AIが自身の成果を検証できるか [文章]
│  ├─ 検証は自己申告ではない [文章]
│  ├─ 検証機構は開発基盤である [文章]
│  ├─ Verification Skill [ToDo]
│  ├─ Feature Map [ToDo]
│  ├─ 実行・動作確認 [ToDo]
│  ├─ デバッグツールの提供 [ToDo]
│  ├─ E2Eテスト [ToDo]
│  ├─ Property-based Testing [ToDo]
│  ├─ Differential Testing [ToDo]
│  ├─ パフォーマンス計測 [ToDo]
│  ├─ 形式手法・形式検証 [ToDo]
│  └─ 検証機構の独立性 [文章]
│
├─ Evals（エージェントの評価）[文章]
│  ├─ 検証と評価は異なる [文章]
│  ├─ 評価指標そのものを疑う [文章]
│  ├─ 評価データセット [ToDo]
│  ├─ 評価基準・Rubric [ToDo]
│  ├─ モデル・ハーネスの比較 [ToDo]
│  ├─ Skillsの評価 [ToDo]
│  ├─ 回帰評価 [ToDo]
│  ├─ 評価への過適合を防ぐ [ToDo]
│  └─ 継続的な評価・改善 [ToDo]
│
├─ オーケストレーション・並列化 [文章]
│  ├─ 信頼できるようになってから並列化する [文章]
│  ├─ ボトルネックはどこにあるのか [文章]
│  ├─ Subagent [ToDo]
│  ├─ マルチエージェント [ToDo]
│  ├─ タスクの分割・依存関係 [ToDo]
│  ├─ Git Worktree [ToDo]
│  ├─ Orca [ToDo]
│  ├─ T3 Code [ToDo]
│  ├─ クラウドエージェント [ToDo]
│  └─ 長時間・非同期実行 [ToDo]
│
├─ AI時代の開発プロセス [文章]
│  ├─ 仕様駆動開発 [ToDo]
│  ├─ AIを用いたコードレビュー [ToDo]
│  ├─ リスクベースのレビュー [文章]
│  ├─ 人間をボトルネックにしない [文章]
│  ├─ CI/CDへの統合 [ToDo]
│  ├─ 承認ポリシー [ToDo]
│  ├─ カナリアリリース [ToDo]
│  ├─ ロールバック [ToDo]
│  └─ インシデントを開発基盤に還元する [文章]
│
├─ AIによる自動化 [文章]
│  ├─ ワークフローの自動化 [ToDo]
│  ├─ 定期実行・イベント駆動 [ToDo]
│  ├─ 外部サービスとの連携 [ToDo]
│  ├─ 構造化出力 [ToDo]
│  ├─ 実行状態・履歴の管理 [ToDo]
│  └─ 失敗時の復旧 [ToDo]
│
├─ AIの安全性・責任 [文章]
│  ├─ サンドボックス [ToDo]
│  ├─ 最小権限 [ToDo]
│  ├─ 承認・アクセス制御 [ToDo]
│  ├─ プロンプトインジェクション [ToDo]
│  ├─ 機密情報・個人情報 [ToDo]
│  ├─ 著作権・利用規約 [ToDo]
│  ├─ 観測可能性・監査ログ [ToDo]
│  └─ 実行時間・コストの制限 [ToDo]
│
├─ AIを用いた学習 [文章]
│  ├─ 答えを得ることと理解すること [文章]
│  ├─ 能力獲得の機会を失わない [文章]
│  ├─ AIによる肯定と思考の摩擦 [文章]
│  ├─ 思考の壁打ち [ToDo]
│  ├─ 自身の理解度の検証 [ToDo]
│  └─ 情報収集・調査 [ToDo]
│
└─ AI時代のものづくり [文章]
   ├─ AIは増幅器なのか [文章]
   ├─ コードそのものがメモリである [文章]
   ├─ 実装コストと理解コスト [文章]
   ├─ 人間のためのコード、AIのためのコード [文章]
   ├─ ソフトウェアファクトリーという言葉 [文章]
   ├─ 生産性と価値は異なる [文章]
   ├─ 仕事を委ねることと責任を委ねること [文章]
   └─ プログラミングの何を愛しているのか [文章]`;
/** The tree the owner wrote for 「学生生活・青春」, verbatim: each line an item, `[文章]` a lesson and `[ToDo]` a prompt for experience or reflection. */
const CAMPUS_TREE = `
学生生活・青春 [文章]
│
├─ 学業との向き合い方 [文章]
│  ├─ テックとアカデミック [文章]
│  ├─ 学業と技術活動の両立 [文章]
│  ├─ 単位を取るということ [文章]
│  ├─ 学校という環境を活用する [文章]
│  ├─ 専門外の授業を履修・聴講する [ToDo]
│  └─ 教員や研究室と交流する [ToDo]
│
├─ 進路の選択 [文章]
│  ├─ 進学するということ [文章]
│  ├─ 研究と開発の違い [文章]
│  ├─ 学歴と能力は異なる [文章]
│  ├─ 研究室について調べる [ToDo]
│  └─ 進学・就職した先輩と話す [ToDo]
│
├─ 友人と居場所 [文章]
│  ├─ 友人との関わり方 [文章]
│  ├─ コミュニケーションが苦手なとき [文章]
│  ├─ サークルとの向き合い方 [文章]
│  ├─ 飲みニケーションと飯コミュニケーション [文章]
│  ├─ 技術以外の場で人と過ごす [ToDo]
│  ├─ 友人と食事をする [ToDo]
│  └─ サークル・部活動に触れる [ToDo]
│
└─ 学生という時間 [文章]
   ├─ ギークであれ、青春を楽しめ [文章]
   ├─ 何者かになろうとしすぎない [文章]
   ├─ 目的のない時間の価値 [文章]
   ├─ 友人と目的のない時間を過ごす [ToDo]
   ├─ 旅行や遠出をする [ToDo]
   └─ 仲間との合宿・共同制作 [ToDo]`;
/**
 * Each item of a tree drawn with box-drawing branches, three characters a
 * level, as its depth, title and mode: a line ending in `[ToDo]` is the kind
 * `todoKind` names, and any other line, the untagged root included, a lesson.
 */
const linesOfDrawnTree = (drawn: string, todoKind: MarkedKind) => {
  const kindOfTodo = { false: "dialog", true: todoKind } satisfies Record<
    "false" | "true",
    NodeMode["kind"]
  >;
  return drawn
    .split("\n")
    .map((line) => ({ label: line.replace(/^[│├└─ ]*/u, ""), line }))
    .filter(({ label }) => String.isNonEmpty(label))
    .map(({ label, line }) => {
      const depth = (line.length - label.length) / 3;
      const title = label.replace(/\s*\[(?:文章|ToDo)\]$/u, "");
      const kind = kindOfTodo[`${label.endsWith("[ToDo]")}`];
      return `${depth} ${title} ${kind}`;
    });
};

/** `id` and every item below it, depth first in the edges' order, each with its depth. */
const itemsBelow = (
  id: string,
  depth = 0
): readonly { readonly depth: number; readonly id: string }[] => [
  { depth, id },
  ...below(id).flatMap((next) => itemsBelow(next, depth + 1)),
];

/** The groups of a bubble's words React keys by, so none may repeat inside its group. */
const keyedGroupsOf = (
  bubble: BubbleContent
): readonly (readonly string[])[] => {
  if (bubble.kind === "list") {
    return [bubble.items];
  }
  if (bubble.kind === "comparison") {
    return [
      bubble.sides.map((side) => side.heading),
      ...bubble.sides.map((side) => side.items),
    ];
  }
  if (bubble.kind === "question") {
    return [bubble.answer];
  }
  return [];
};

/** The words a structured bubble shows as a label or a caption, which an empty one would leave blank. */
const requiredWordsOf = (bubble: BubbleContent): readonly string[] => {
  if (bubble.kind === "example") {
    return [bubble.text];
  }
  if (bubble.kind === "comparison") {
    return [
      ...bubble.sides.map((side) => side.heading),
      ...Option.toArray(Option.fromUndefinedOr(bubble.note)),
    ];
  }
  if (bubble.kind === "code") {
    return [bubble.language, bubble.description, bubble.source];
  }
  if (bubble.kind === "question") {
    return [bubble.question, ...bubble.answer];
  }
  if (bubble.kind === "interactive") {
    return [
      bubble.description,
      ...Option.toArray(Option.fromUndefinedOr(bubble.note)),
    ];
  }
  return [];
};

describe("the roadmap content", () => {
  it("should list reading under steps alone and under no lesson when the nodes are listed", () => {
    expect(
      NODES.filter(
        (node) => node.mode.kind === "dialog" && "links" in node
      ).map((node) => node.id)
    ).toStrictEqual([]);
  });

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

  it("should put 技術を学ぶ alone in 能力形成, and 対人・協働能力 and 教養・知的能力 in 自己形成 before 人生経験・自己形成, when the tracks are listed", () => {
    expect(
      Object.fromEntries(
        CATEGORIES.map((category) => [
          category.label,
          TRACKS.filter((track) => track.category === category.id).map(
            (track) => track.label
          ),
        ])
      )
    ).toStrictEqual({
      スタート: ["スタート"],
      社会接続: ["キャリア・社会理解", "人脈・社会的資産"],
      能力形成: ["技術を学ぶ"],
      自己形成: ["対人・協働能力", "教養・知的能力", "人生経験・自己形成"],
    });
  });

  it("should give every example, comparison heading, piece of code, question and its thinking in a lesson its words when the dialog items are listed", () => {
    expect(
      NODES.flatMap((node) => {
        if (node.mode.kind !== "dialog") {
          return [];
        }
        return node.mode.lines
          .map(classifyLine)
          .flatMap(requiredWordsOf)
          .filter((words) => String.isEmpty(words.trim()));
      })
    ).toStrictEqual([]);
  });

  it("should name who every quotation in a lesson is from when the dialog items are listed", () => {
    expect(
      NODES.flatMap((node) => {
        if (node.mode.kind !== "dialog") {
          return [];
        }
        return node.mode.lines
          .map(classifyLine)
          .filter(
            (bubble) =>
              bubble.kind === "quote" && String.isEmpty(bubble.source.trim())
          );
      })
    ).toStrictEqual([]);
  });

  it("should give every link an absolute https URL and a label to read when the nodes are listed", () => {
    const links = NODES.flatMap((node) => node.links ?? []);

    expect([
      Array.isReadonlyArrayNonEmpty(links),
      links.filter(
        (link) =>
          !URL.canParse(link.url) ||
          new URL(link.url).protocol !== "https:" ||
          String.isEmpty(link.label.trim())
      ),
    ]).toStrictEqual([true, []]);
  });

  it("should list each URL once under an item when the nodes are listed, so each link keeps its own key", () => {
    expect(
      NODES.filter((node) => {
        const urls = (node.links ?? []).map((link) => link.url);
        return new Set(urls).size !== urls.length;
      }).map((node) => node.id)
    ).toStrictEqual([]);
  });

  it("should give every node its track's category when the nodes are listed", () => {
    expect(
      NODES.filter((node) => categoryOfTrack.get(node.track) !== node.category)
    ).toStrictEqual([]);
  });

  it("should lead every step outward when the edges are listed, so the order never leads back to an item", () => {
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

  it("should keep each step inside one category, but for the items shared on purpose across categories, when an edge leaves anywhere but the start", () => {
    expect(
      EDGES.filter(
        (edge) =>
          categoryOfNode.get(edge.from) !== "start" &&
          categoryOfNode.get(edge.from) !== categoryOfNode.get(edge.to)
      ).map((edge) => `${edge.from} -> ${edge.to}`)
    ).toStrictEqual(["nw-community -> te-community-students"]);
  });

  it("should carry each folded item over to an item on the map and keep no folded item on it, when the merged items are listed", () => {
    const onMap = new Set(NODES.map((node) => node.id));

    expect(
      [...MERGED_ITEMS].filter(
        ([folded, kept]) => onMap.has(folded) || !onMap.has(kept)
      )
    ).toStrictEqual([]);
  });

  it("should give every item hung on a comb a comb of its own when it leads on to items in its track, since the map lays such items out on combs alone", () => {
    const nodeOf = new Map(NODES.map((node) => [node.id, node]));
    const hangsCombs = (id: string) =>
      (nodeOf.get(id)?.branches ?? "ring") !== "ring";

    expect(
      NODES.filter(
        (node) =>
          !hangsCombs(node.id) &&
          EDGES.some((edge) => edge.to === node.id && hangsCombs(edge.from)) &&
          below(node.id).some((next) => nodeOf.get(next)?.track === node.track)
      ).map((node) => node.id)
    ).toStrictEqual([]);
  });

  it("should give every line of a lesson its own text when the dialog items are listed, so no two bubbles of a lesson repeat each other", () => {
    expect(
      NODES.flatMap((node) => {
        if (node.mode.kind !== "dialog") {
          return [];
        }
        const texts = node.mode.lines.map((line) => {
          const bubble = classifyLine(line);
          if (bubble.kind === "mermaid" || bubble.kind === "code") {
            return bubble.source;
          }
          if (bubble.kind === "interactive") {
            return bubble.description;
          }
          if (bubble.kind === "comparison") {
            return [
              ...bubble.sides.map((side) =>
                [side.heading, ...side.items].join("\n")
              ),
              ...Option.toArray(Option.fromUndefinedOr(bubble.note)),
            ].join("\n\n");
          }
          if (bubble.kind === "list") {
            return bubble.items.join("\n");
          }
          if (bubble.kind === "question") {
            return [bubble.question, ...bubble.answer].join("\n");
          }
          return bubble.text;
        });
        return texts.filter((text, index) => texts.indexOf(text) !== index);
      })
    ).toStrictEqual([]);
  });

  it("should give every item of a list, every side of a comparison, every item of a side and every paragraph of a question's thinking its own text when the dialog items are listed, so each keeps its own key", () => {
    expect(
      NODES.flatMap((node) => {
        if (node.mode.kind !== "dialog") {
          return [];
        }
        return node.mode.lines.flatMap((line) => {
          const bubble = classifyLine(line);
          const groups = keyedGroupsOf(bubble);
          return groups.flatMap((group) =>
            group.filter((item, index) => group.indexOf(item) !== index)
          );
        });
      })
    ).toStrictEqual([]);
  });

  it("should draw each diagram name from one pair of sources when the diagrams are listed, so the steps of a diagram share its file and no two diagrams do", () => {
    const diagrams = NODES.flatMap((node) => {
      if (node.mode.kind !== "dialog") {
        return [];
      }
      return node.mode.lines
        .map(classifyLine)
        .filter((bubble) => bubble.kind === "mermaid");
    });
    const sources = Map.groupBy(diagrams, (diagram) => diagram.name);

    expect(
      [...sources].filter(
        ([, named]) =>
          new Set(
            named.map(
              ({ narrowSource, source }) => `${source}\n\n${narrowSource}`
            )
          ).size > 1
      )
    ).toStrictEqual([]);
  });

  it("should show each diagram, with the owner's note on it where it has one, between the paragraphs the owner placed it between when the lessons with diagrams are listed, so no paragraph shifts around it", () => {
    expect(DIAGRAM_PLACES).toStrictEqual([
      [
        "tm-fe-ui tm-fe-ui: 例えば、入力欄を持つ行が並ぶ一覧 … また、コンポーネントという抽象化",
      ],
      [
        "tm-fe-a11y-tree tm-fe-a11y-tree: ただし、アクセシビリティツリーが … アクセシビリティツリーは、視覚だ",
      ],
      [
        "tm-fe-fvsa tm-fe-fvsa: 機能内部では、商品の料金計算や状 … 注文機能に固有の純粋関数は、注文",
      ],
      [
        "tm-fe-reactive tm-fe-reactive: 例えば、一覧の件数と一覧そのもの … この違いは単に記述量や好みの違い",
      ],
      [
        "tm-ux-service tm-ux-service: サービスデザインでは、利用者が直 … また、すべてをアプリケーションで",
      ],
      [
        "tm-backend tm-backend: 二人の利用者がほぼ同時に購入ボタ … 一人ずつ操作しているときには正し",
      ],
      [
        "tm-be-web-framework tm-be-web-framework: フレームワークが提供する安全性と … 例えば、ルーティングやデータベー",
      ],
      [
        "tm-be-layers-dip tm-be-layers-dip: これが、依存性逆転の原則を利用し … Hexagonal Archit",
      ],
      [
        "tm-be-consistency-cost tm-be-consistency-cost: プロフィールを作成して、作成に成 … データベースが提供していない保証",
      ],
      [
        "tm-be-unknown-outcome tm-be-unknown-outcome: イベントへの申し込みを送信した直 … この状態で何も考えずに再試行する",
        "通信が失敗したように見えても、業務処理の結果は複数あり得る。結果不明のまま再試行する場合、同一操作を識別する仕組みが必要になる。",
      ],
      [
        "tm-be-unknown-outcome tm-be-unknown-outcome-retry: 冪等性（Idempotency） … 重要なのは、同じパラメータと同じ",
      ],
      [
        "tm-in-virtualization tm-in-virtualization: 仮想マシンは、仮想的なコンピュー … それぞれ、隔離の方法やリソース消",
      ],
      [
        "tm-in-components tm-in-components: 画像の変換を非同期にすると、画像 … 特にサーバーレスという考え方にお",
      ],
      [
        "tm-in-fewer-failover-parts tm-in-fewer-failover-parts: 障害が発生しても追加の構成変更を … 平常時だけを見れば、使われていな",
      ],
      [
        "tm-mo-async-concurrency tm-mo-async-concurrency: さらに、データ競合を防ぐことと、 … Androidなど、別の実行モデ",
      ],
      [
        "tm-mo-ffi-boundaries tm-mo-ffi-boundaries: 例えば、ターミナルの設定を変更し … ただし、GObjectを利用すれ",
      ],
      [
        "tm-ga-netcode-fairness tm-ga-netcode-fairness: ロールバックとは、他のプレイヤー … しかし、ロールバックを導入したと",
      ],
      [
        "tm-ga-end-of-service tm-ga-end-of-service: この事例で採用された方法は、.N … この事例から、オンラインゲームを",
      ],
      [
        "tm-xr-shared-view tm-xr-shared-view: 2025年には、MR空間で共同作 … この仕組みを使えば、同じ部屋にい",
      ],
      [
        "tm-em-protocol tm-em-protocol: 基板上の部品間通信と、無線による … 通信の選択には、速度だけでなく、",
      ],
      [
        "tm-em-timing tm-em-timing: また、処理の優先度を高く設定する … RTOSによって優先度付きのスケ",
      ],
      [
        "tm-em-safe-updates tm-em-safe-updates: A/B更新などの仕組みでは、複数 … また、セキュリティの観点では、常",
      ],
      [
        "tm-se-human-error tm-se-human-error: 利用者の判断に誤りがあったとして … 一方で、パスキーに対応することに",
      ],
      [
        "tm-se-patch-delivery tm-se-patch-delivery: ソフトウェアの脆弱性に対する対応 … 脆弱性に関する情報をいつ公開する",
      ],
      [
        "tm-de-bitemporal tm-de-bitemporal: この二つの問いに答えられるように … 単にcreated_atやupd",
      ],
      [
        "tm-de-open-formats tm-de-open-formats: Apache Icebergのよ … 複数の計算エンジンから同じテーブ",
      ],
      [
        "ai-agent-vs-model ai-agent-vs-model: モデルがファイルを読みたいと判断 … このように、モデルによる判断と、",
      ],
      [
        "ai-verification ai-verification: 型システムによって表現できる性質 … たとえば、金額を計算するプログラ",
      ],
      [
        "ai-self-verification ai-self-verification: 新しい情報が得られなくなった場合 … 自律的に仕事を行うことには、解決",
      ],
      [
        "ai-automation ai-automation: 一方で、記事の内容を理解し、利用 … すべての処理をAIに任せるよりも",
      ],
      [
        "ai-safety ai-safety: サンドボックスによってアクセスで … AI自身の判断によらずに成立する",
      ],
      [
        "tc-git-remote tc-git-remote: origin/mainという名前 … GitHubでは、あるブランチの",
      ],
      [
        "tc-git-combine tc-git-combine: どちらを使うか考えるときには、そ … 変更を取り込む途中で、Gitが二",
      ],
      [
        "tc-git-undo tc-git-undo: また、間違ってブランチを以前の位 … いざというときには、急いで次のコ",
      ],
      [
        "tc-tdd tc-tdd: これらは、Red・Green・R … テスト駆動開発の価値は、単にテス",
      ],
      [
        "tc-formal-what-proved tc-formal-what-proved: 仕様と実装が整合していることを保 … また、AIに検証を通過することだ",
      ],
      [
        "cw-work-between-roles cw-work-between-roles: 一時的に問題を解決することに価値 … 反対に、役割の境界をなくし、誰も",
      ],
      [
        "il-logic il-logic: 論理的に考えるには、何を事実とし … この能力を、他者の誤りを指摘する",
      ],
      [
        "il-structural-problems il-structural-problems: また、開発に余裕がないことで技術 … このように、ある問題の結果が、再",
      ],
      [
        "il-science il-science: 科学では、観測から説明を作り、そ … 物理学、化学、生物学、地球科学な",
      ],
    ]);
  });

  it("should put each material, with its description and the owner's note on it, between the paragraphs the owner placed it between when the lessons are listed, so no paragraph shifts around it", () => {
    expect(INTERACTIVE_PLACES).toStrictEqual([
      {
        after: [
          "これらを一つのコンポーネントにまとめれば、実装するコードの量を減らすことができます。しかし、それぞれが異なる目的で使用され、異なる理由によって変更されるものであれば、将来的にその共通コンポーネントには、個別の要件を満たすための条件分岐やPropsが増えていくことになります。",
        ],
        before: [
          "例えば、フロントエンドにおいて、見た目がほとんど同じ二つのコンポーネントが存在しているとします。",
        ],
        lesson: "tm-fe-sharing",
        line: {
          description:
            "例の説明：顧客登録フォームと管理者登録フォームは、初めは同じ見た目である。フォーム全体を共通化した場合、管理者側だけ承認欄が必要になると、共通フォームの変更と顧客側への影響確認が必要になる（条件分岐やPropsで分けられる）。フォームを分離し、入力欄だけを共通化した場合は、管理者フォームを変更すればよい。入力欄共通の不具合を直すときは、基礎要素を共通化している両案で修正を共有できる。",
          kind: "interactive",
          name: "sharing",
          note: "同じ見た目だからではなく、同じ理由で変更されるものを共通化する。抽象化の境界によって、変更の影響範囲が変わる。",
        },
      },
    ]);
  });

  it("should set apart each sentence, quotation and comparison between the paragraphs the owner placed it between when the lessons are listed, so no paragraph shifts around it", () => {
    expect(SET_APART_PLACES).toStrictEqual([
      "start statement: 道に迷ったり、寄り道をしたり、一 … どの道を通るか、どこで立ち止まる",
      "expertise-intro comparison: このロードマップでは、それぞれを … 近年は、技術はあくまで手段であり",
      "tm-fe-hypermedia comparison: オフラインでも編集できるツールや … HTMLを中心に開発する場合も、",
      "tm-ux-synthetic-users comparison: AIを利用したユーザーリサーチに … 一方で、疑似ユーザーの活用に価値",
      "tm-be-db-analytics comparison: こうした違いから、データを行単位 … DuckDBやClickHous",
      "tm-be-db-search comparison: 例えば、古い法律や廃止された社内 … また、近似最近傍探索を利用する場",
      "tm-be-architecture comparison: さらに、Event-Driven … 例えば、業務上のルールを適切に表",
      "tm-be-monolith-distributed comparison: 反対に、複数のサービスに分割して … システムを分散させることには、独",
      "tm-ai-abstain comparison: 例えば、100件の質問に対して、 … 機械学習では、予測の信頼度を数値",
      "tm-ai-predict-vs-change comparison: このように、ある条件で起こりそう … ランダムに介入対象を割り当てて、",
      "tm-mo-cross comparison: これらの技術は、複数のOSに対応 … 例えば、入力したフォームの値を検",
      "tm-mo-native-behavior comparison: 例えば、メールを読むアプリケーシ … また、2026年6月には、mac",
      "tm-em-datasheet comparison: また、データシートに代表値として … 問題を解決するときにも、その区別",
      "tm-em-hardware-in-loop comparison: 例えば、センサーから情報を取得し … さらに、モデル化した装置では、意",
      "tm-cs-meaning-of-optimal comparison: 同研究では、空きの割合をδとした … また、ある条件において可能なアル",
      "tm-se-crypto comparison: 暗号技術は、情報を読めない形に変 … 広く利用されている暗号方式を採用",
      "tm-se-whom-encryption-protects comparison: 例えば、メッセージの内容を端末か … 例えば、鍵を複数のサーバーに分け",
      "tm-de-platform comparison: 例えば商品の購入履歴だけでなく、 … 新しい基盤への移行は、現在どの作",
      "ai-ide comparison: さらに、複数のエージェントを同時 … ただし、これらは単純な進化の段階",
      "ai-hard-soft-constraints comparison: そのような思想については、背景や … Hard Constraints",
      "ai-verification-vs-evaluation comparison: Evalsは、今後もこの仕組みに … 成果物への信頼と、成果物を生み出",
      "ai-bottleneck comparison: AIによって実装時間を十分の一に … さらに、複数のエージェントによっ",
      "tc-no-silver-bullet comparison: 優れたフレームワークや開発ツール … アーキテクチャについても同様です",
      "tc-placement-dependency-behavior comparison: また、純粋な計算と副作用を分けた … ディレクトリ構成は、アーキテクチ",
      "cr-whose-productivity comparison: しかし、後輩が独立して仕事を進め … 開発基盤を整備すること、テストを",
      "lf-going-on comparison: どちらか一方の利益だけを見るので … もちろん、大学院へ進学する理由が",
      "lf-research-vs-dev comparison: しかし、研究という観点では、その … 何かを成功させることと、何かにつ",
      "lf-letting-go-effort comparison: 過去に費やした時間それ自体と、そ … また、ある領域を離れたとしても、",
      "lf-not-becoming-engineer statement: このロードマップを通じて技術や社 … ",
      "lf-happiness comparison: 自分が最も望んでいる未来を、唯一 … また、将来に対する期待を考える中",
    ]);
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

  it("should open the seven groups of 対人・協働能力 from its opening lesson, each group a lesson over its own steps and, in 相互理解, 協働・チームワーク, 議論・合意形成, リーダーシップ・フォロワーシップ and 信頼・責任, over lessons too, when the track is listed", () => {
    expect(groupsBelow("collaboration-intro")).toStrictEqual([
      {
        group: "相互理解 dialog",
        steps: [
          "傾聴する progress",
          "相手に質問する progress",
          "相手の立場や背景を理解する progress",
          "協働する相手の価値観や背景の違いを知る progress",
          "態度と能力 dialog",
          "専門性に耳を傾ける dialog",
        ],
      },
      ...asLessonGroups([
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
      ]),
      {
        group: "協働・チームワーク dialog",
        steps: [
          "共通の目的を理解する progress",
          "役割と責任を理解する progress",
          "他者に助けを求める progress",
          "他者の活動を支援する progress",
          "異なる専門性を持つ人と協働する progress",
          "任されることと、一人で解決すること dialog",
          "役割の境界に落ちる仕事 dialog",
          "期待される役割をすり合わせる dialog",
        ],
      },
      {
        group: "議論・合意形成 dialog",
        steps: [
          "自分の意見と根拠を示す progress",
          "事実と意見を区別する progress",
          "異なる意見を比較する progress",
          "意見が食い違ったときに前提を確かめる progress",
          "合意形成・意思決定を行う progress",
          "正しさと、人を動かすこと dialog",
          "意見が異なる理由 dialog",
        ],
      },
      ...asLessonGroups([
        [
          "フィードバック",
          [
            "他者にフィードバックを行う",
            "指摘の妥当性を考える",
            "フィードバックをもとに改善する",
          ],
        ],
      ]),
      {
        group: "リーダーシップ・フォロワーシップ dialog",
        steps: [
          "自ら提案する progress",
          "他者を巻き込む progress",
          "意思決定に責任を持つ progress",
          "他者に仕事を任せる progress",
          "他者の意思決定を支援する progress",
          "チームの成長を支援する progress",
          "指摘から提案へ dialog",
        ],
      },
      {
        group: "信頼・責任 dialog",
        steps: [
          "自分の能力と限界を伝える progress",
          "期待値を調整する progress",
          "問題や失敗を共有する progress",
          "約束や責任と向き合う progress",
          "自身の行動を振り返る progress",
          "悪い知らせを伝えること、受け取ること dialog",
        ],
      },
    ]);
  });

  it("should open the nine groups of 教養・知的能力 from its opening lesson, each group a lesson over its own steps and, in 論理的思考・推論, 問い・探究 and 言語・読解, over lessons too, when the track is listed", () => {
    expect(groupsBelow("intellect-intro")).toStrictEqual([
      {
        group: "論理的思考・推論 dialog",
        steps: [
          "事実と解釈を区別する progress",
          "主張の前提と根拠を考える progress",
          "因果関係と相関関係を区別する progress",
          "自分の主張に対する反例を考える progress",
          "異なる推論方法を知る progress",
          "似ていることと、同じであること dialog",
          "構造によって生まれる問題 dialog",
        ],
      },
      {
        group: "問い・探究 dialog",
        steps: [
          "日常の疑問を書き留める progress",
          "当たり前だと思っていることを疑う progress",
          "問いの前提を見直す progress",
          "一つの問いを時間をかけて調べる progress",
          "答えの出ない問いについて考える progress",
          "思考の蓄積 dialog",
          "問いを獲得するということ dialog",
        ],
      },
      ...asLessonGroups([
        [
          "情報リテラシー",
          [
            "情報の出典を確かめ、一次情報に触れる",
            "複数の情報源を比較する",
            "情報発信者の立場や利害を考える",
            "自身の認知バイアスについて知る",
          ],
        ],
        [
          "定量的思考",
          [
            "物事を数値で捉えてみる",
            "統計データを読み解く",
            "概算によって規模を推定する",
            "指標の妥当性を考える",
            "数値では捉えられない価値を考える",
          ],
        ],
      ]),
      {
        group: "言語・読解 dialog",
        steps: [
          "普段読まないジャンルの本を読む progress",
          "文章の背景や文脈を考える progress",
          "自分の知らない概念や言葉を調べる progress",
          "外国語の情報に触れる progress",
          "読んだ内容を自分の言葉で表現する progress",
          "要約することで失われるもの dialog",
          "書くことと考えること dialog",
        ],
      },
      ...asLessonGroups([
        [
          "人文科学・社会科学",
          [
            "哲学・思想に触れる",
            "歴史に触れる",
            "経済学・経営学に触れる",
            "法律・政治・社会制度に触れる",
            "心理学・社会学に触れる",
            "現代の社会課題を調べる",
          ],
        ],
        [
          "自然科学",
          [
            "物理学に触れる",
            "化学・生物学に触れる",
            "地球科学・宇宙科学に触れる",
            "科学的な仮説検証の方法を知る",
            "科学の歴史や未解決問題を調べる",
          ],
        ],
        [
          "芸術・文化",
          [
            "美術館や博物館を訪れる",
            "文学・音楽・映像作品に触れる",
            "作品の時代背景や思想を調べる",
            "異なる文化や生活様式に触れる",
            "自分なりの表現活動をしてみる",
          ],
        ],
        [
          "倫理・価値判断",
          [
            "異なる倫理観について学ぶ",
            "技術が社会に与える影響を考える",
            "利害が対立する問題について考える",
            "合法性と倫理性の違いを考える",
            "自身の判断基準を振り返る",
          ],
        ],
      ]),
    ]);
  });

  it("should open 組み込み・ハードウェア over its language, microcontroller, circuit, firmware, protocol, FPGA and PCB lessons, its steps and eight lessons on designing for the physical world, when the track is listed", () => {
    expect({
      fields: below("tm-embedded").map(labelOf),
      sizes: below("tm-embedded").map((id) => below(id).length),
    }).toStrictEqual({
      fields: [
        "プログラミング言語 dialog",
        "マイクロコントローラ dialog",
        "電子回路・計測 dialog",
        "ファームウェア・RTOS dialog",
        "通信プロトコル dialog",
        "FPGA・デジタル設計 dialog",
        "PCB設計・製造 dialog",
        "CAD・機構設計 progress",
        "IoT progress",
        "制御工学 progress",
        "ロボティクス progress",
        "自動配線は設計の一部 dialog",
        "データシートの外側 dialog",
        "測定を疑う dialog",
        "時間も仕様である dialog",
        "電池の寿命を設計する dialog",
        "実機で確かめるべきこと dialog",
        "更新に失敗しても dialog",
        "試作と量産の壁 dialog",
      ],
      sizes: [3, 5, 6, 8, 4, 3, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    });
  });

  it("should lead from バックエンド to JavaScriptランタイム and Webフレームワーク・HTTPライブラリ, each a lesson over the tools under it, when the track is listed", () => {
    expect({
      frameworks: below("tm-be-web-framework").map(labelOf),
      runtimes: below("tm-be-js-runtime").map(labelOf),
    }).toStrictEqual({
      frameworks: [
        "Express progress",
        "Fastify progress",
        "NestJS progress",
        "Hono progress",
        "Elysia progress",
        "Django progress",
        "Flask progress",
        "FastAPI progress",
        "Spring Boot progress",
        "Quarkus progress",
        "Ktor progress",
        "ASP.NET Core progress",
        "Ruby on Rails progress",
        "Sinatra progress",
        "Laravel progress",
        "Symfony progress",
        "net/http（Go標準ライブラリ） progress",
        "Gin progress",
        "Echo progress",
        "chi progress",
        "Axum progress",
        "Actix Web progress",
        "Rocket progress",
      ],
      runtimes: [
        "Node.js progress",
        "Deno progress",
        "Bun progress",
        "workerd progress",
      ],
    });
  });

  it("should open セキュリティ over its basics, risk, Web, crypto, assessment and supply-chain lessons, with 認証・認可 from the backend and インシデント対応 and クラウドセキュリティ from インフラ・クラウド, and seven lessons on designing for people and evidence, when the track is listed", () => {
    expect({
      fields: below("tm-security").map(labelOf),
      sizes: below("tm-security").map((id) => below(id).length),
    }).toStrictEqual({
      fields: [
        "セキュリティの基礎 progress",
        "リスク・脅威モデリング dialog",
        "Webアプリケーションセキュリティ dialog",
        "ネットワークセキュリティ progress",
        "暗号技術 dialog",
        "脆弱性診断・管理 dialog",
        "CTF progress",
        "ソフトウェアサプライチェーン dialog",
        "デジタルフォレンジック progress",
        "インシデント対応 progress",
        "クラウドセキュリティ dialog",
        "安全を利用者任せにしない dialog",
        "脆弱性を根から減らす dialog",
        "人は間違えるもの dialog",
        "誰を信頼するのか？ dialog",
        "修正を届けるまで dialog",
        "脆弱性発見のその先 dialog",
        "沈黙は安全ではない dialog",
      ],
      sizes: [0, 2, 5, 0, 4, 4, 0, 4, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0],
    });
  });

  it("should open インフラ・クラウド over Linux, シェルスクリプト, ten lessons, each over the steps under it, and six lessons on judging infrastructure, with ロールバック and 最小権限 also under 「AIの扱い方」, when the track is listed", () => {
    expect({
      lessons: below("tm-infra").map(labelOf),
      shared: ["ai-rollback", "ai-least-privilege"].map(
        (id) => EDGES.filter((edge) => edge.to === id).length
      ),
      sizes: below("tm-infra").map((id) => below(id).length),
    }).toStrictEqual({
      lessons: [
        "Linux progress",
        "シェルスクリプト progress",
        "ネットワーク dialog",
        "仮想化・コンテナ dialog",
        "クラウドサービス dialog",
        "クラウドの構成要素 dialog",
        "ホスティング・BaaS dialog",
        "CI/CD dialog",
        "Infrastructure as Code dialog",
        "オブザーバビリティ dialog",
        "クラウドセキュリティ dialog",
        "SRE dialog",
        "クラウドに残る理由 dialog",
        "障害時に仕事を増やさない dialog",
        "小さく失敗する dialog",
        "復旧で終わらない dialog",
        "運用は他人事ではない dialog",
        "開発者も利用者である dialog",
      ],
      shared: [2, 2],
      sizes: [0, 0, 10, 7, 9, 10, 8, 8, 7, 8, 8, 9, 0, 0, 0, 0, 0, 0],
    });
  });

  it("should open データエンジニアリング over SQL, データモデリング, its pipeline, platform, analytics database, processing and quality lessons, データ可視化 and seven lessons on what data is trusted to mean, when the track is listed", () => {
    expect({
      fields: below("tm-data").map(labelOf),
      sizes: below("tm-data").map((id) => below(id).length),
    }).toStrictEqual({
      fields: [
        "SQL progress",
        "データモデリング progress",
        "データパイプライン dialog",
        "データ基盤 dialog",
        "分析向けデータベース dialog",
        "バッチ・ストリーム処理 dialog",
        "データ品質・ガバナンス dialog",
        "データ可視化 progress",
        "データモデリングは要るのか？ dialog",
        "データ契約の限界 dialog",
        "本当に分散が必要か？ dialog",
        "データが届くまで dialog",
        "いつの事実か？ dialog",
        "オープン形式の限界 dialog",
        "指標に共通の意味を dialog",
      ],
      sizes: [0, 0, 7, 6, 4, 7, 5, 0, 0, 0, 0, 0, 0, 0, 0],
    });
  });

  it("should open AI・機械学習 over its fields, with 機械学習, 深層学習, モデルの評価, 推論の最適化 and MLOps as lessons over their steps and seven lessons on how models learn and are studied, when the track is listed", () => {
    expect({
      fields: below("tm-ai").map(labelOf),
      sizes: below("tm-ai").map((id) => below(id).length),
    }).toStrictEqual({
      fields: [
        "数学的基礎 dialog",
        "Python progress",
        "データ分析・前処理 progress",
        "機械学習 dialog",
        "深層学習 dialog",
        "学習フレームワーク dialog",
        "応用領域 dialog",
        "生成AI dialog",
        "モデルの評価 dialog",
        "推論の最適化 dialog",
        "AIの安全性・倫理 progress",
        "MLOps dialog",
        "何を学ばせるか dialog",
        "学習で何が変わる？ dialog",
        "答えない能力 dialog",
        "予測と介入 dialog",
        "学び方を学べるか？ dialog",
        "演算だけが計算ではない dialog",
        "実験から何を知るか dialog",
      ],
      sizes: [4, 0, 0, 9, 7, 4, 6, 12, 8, 8, 0, 7, 0, 0, 0, 0, 0, 0, 0],
    });
  });

  it("should open Web標準 and Webアクセシビリティ under フロントエンド and アクセシビリティとインクルーシブデザイン under UI/UX as lessons over their lessons and steps, when the track is listed", () => {
    expect({
      a11y: below("tm-fe-a11y").map(labelOf),
      standards: below("tm-fe-web-standards").map(labelOf),
      ux: below("tm-ux-a11y").map(labelOf),
    }).toStrictEqual({
      a11y: [
        "WCAGと適合性 dialog",
        "セマンティクスとWAI-ARIA dialog",
        "アクセシビリティツリー dialog",
        "アクセシビリティの検証 dialog",
        "アクセシビリティを構造で担保する dialog",
        "W3C WAI progress",
        "WCAG 2.2 progress",
        "WCAG 3 progress",
        "JIS X 8341-3 progress",
        "WAI-ARIA progress",
        "ARIA Authoring Practices Guide progress",
        "Accessibility API Mappings progress",
        "ATAG・UAAG progress",
        "Accessible Name progress",
        "キーボード操作・フォーカス管理 progress",
        "スクリーンリーダー progress",
        "コントラスト・色覚特性 progress",
        "リフロー・文字サイズ progress",
        "モーション・ユーザー設定 progress",
        "フォーム・エラーメッセージ progress",
        "axe-core progress",
        "Lighthouse progress",
        "アクセシビリティ試験 progress",
      ],
      standards: [
        "W3C progress",
        "WHATWG progress",
        "Ecma International・TC39 progress",
        "IETF・RFC progress",
        "HTML Living Standard progress",
        "CSS Specifications progress",
        "DOM Standard progress",
        "Web Platform Tests progress",
        "Baseline・ブラウザ互換性 progress",
      ],
      ux: [
        "ユニバーサルデザイン progress",
        "インクルーシブデザイン progress",
        "当事者参加・ユーザビリティ評価 progress",
      ],
    });
  });

  it("should open モバイル・デスクトップ over iOS, Android, cross-platform, desktop, device and distribution lessons, each over the steps under it, and seven lessons on building for the device, when the track is listed", () => {
    expect({
      fields: below("tm-mobile").map(labelOf),
      sizes: below("tm-mobile").map((id) => below(id).length),
    }).toStrictEqual({
      fields: [
        "iOS dialog",
        "Android dialog",
        "クロスプラットフォーム dialog",
        "デスクトップ dialog",
        "デバイスAPI・ライフサイクル dialog",
        "アプリケーション配信 dialog",
        "共通化の前提は変わる dialog",
        "非同期と並行は別物 dialog",
        "利用者の経路を速くする dialog",
        "データは誰のもの？ dialog",
        "ネイティブらしさとは？ dialog",
        "OSと協調する dialog",
        "描画しないという最適化 dialog",
      ],
      sizes: [4, 4, 7, 9, 8, 5, 0, 0, 0, 0, 0, 0, 0],
    });
  });

  it("should open データベース as a lesson over its steps and five lessons on kinds of database, each over the products under it, with 分析向けデータベース also under データエンジニアリング, when the track is listed", () => {
    expect({
      analytics: below("tm-be-db-analytics").map(labelOf),
      db: below("tm-be-db").map(labelOf),
      nosql: below("tm-be-nosql").map(labelOf),
      rdbms: below("tm-be-rdbms").map(labelOf),
      search: below("tm-be-db-search").map(labelOf),
      timeseries: below("tm-be-db-timeseries").map(labelOf),
      underData: below("tm-data").includes("tm-be-db-analytics"),
    }).toStrictEqual({
      analytics: [
        "DuckDB progress",
        "ClickHouse progress",
        "BigQuery progress",
        "Snowflake progress",
      ],
      db: [
        "SQL progress",
        "インデックス progress",
        "クエリ実行計画 progress",
        "トランザクション・ACID progress",
        "トランザクション分離レベル progress",
        "レプリケーション・シャーディング progress",
        "整合性モデル progress",
        "RDBMS dialog",
        "NoSQL dialog",
        "分析向けデータベース dialog",
        "時系列データベース dialog",
        "検索・ベクトルデータベース dialog",
      ],
      nosql: [
        "Redis（キー・バリュー） progress",
        "Valkey（キー・バリュー） progress",
        "MongoDB（ドキュメント） progress",
        "Firestore（ドキュメント） progress",
        "DynamoDB（キー・バリュー／ドキュメント） progress",
        "Cassandra（ワイドカラム） progress",
        "Neo4j（グラフ） progress",
      ],
      rdbms: [
        "PostgreSQL progress",
        "MySQL progress",
        "MariaDB progress",
        "SQLite progress",
        "SQL Server progress",
        "Oracle Database progress",
        "分散SQL（CockroachDB・Spannerなど） progress",
      ],
      search: [
        "Elasticsearch progress",
        "OpenSearch progress",
        "Meilisearch progress",
        "pgvector progress",
        "Qdrant progress",
        "Milvus progress",
      ],
      timeseries: ["InfluxDB progress", "TimescaleDB progress"],
      underData: true,
    });
  });

  it("should open ソフトウェア設計, フロントエンドアーキテクチャ and バックエンドアーキテクチャ as lessons over their own lessons and steps, when the track is listed", () => {
    expect({
      backend: below("tm-be-architecture").map(labelOf),
      common: below("tc-design").map(labelOf),
      frontend: below("tm-fe-architecture").map(labelOf),
      kinds: ["tc-design", "tm-fe-architecture", "tm-be-architecture"].map(
        labelOf
      ),
    }).toStrictEqual({
      backend: [
        "レイヤーと依存性逆転 dialog",
        "レイヤードアーキテクチャ progress",
        "Clean Architecture progress",
        "Onion Architecture progress",
        "Hexagonal Architecture progress",
        "ドメイン駆動設計（DDD） dialog",
        "モノリスと分散 dialog",
        "モジュラーモノリス progress",
        "マイクロサービス progress",
        "Event-Driven Architecture progress",
        "CQRS progress",
        "Event Sourcing progress",
      ],
      common: [
        "銀の弾丸はない dialog",
        "配置・依存関係・振る舞い dialog",
        "凝集度・結合度 progress",
        "関心の分離 progress",
        "SOLID原則 progress",
        "Functional Core, Imperative Shell progress",
        "テスト駆動開発（TDD） dialog",
        "振る舞い駆動開発（BDD） progress",
      ],
      frontend: [
        "Package by Layer progress",
        "Package by Feature progress",
        "Vertical Slice Architecture progress",
        "Feature-Sliced Design progress",
        "Functional Vertical Slice Architecture dialog",
        "MVC・MVVM progress",
      ],
      kinds: [
        "ソフトウェア設計 dialog",
        "フロントエンドアーキテクチャ dialog",
        "バックエンドアーキテクチャ dialog",
      ],
    });
  });

  it("should open ゲーム・グラフィックス over its language, engine, graphics, design, networking and asset lessons and eight lessons on designing play, when the track is listed", () => {
    expect({
      fields: below("tm-game").map(labelOf),
      sizes: below("tm-game").map((id) => below(id).length),
    }).toStrictEqual({
      fields: [
        "プログラミング言語 dialog",
        "ゲームエンジン・フレームワーク dialog",
        "コンピュータグラフィックス dialog",
        "グラフィックスAPI dialog",
        "ゲームの設計と実行 dialog",
        "リアルタイム通信 dialog",
        "アセット制作 dialog",
        "選ぶ意味を作る dialog",
        "勝率だけでは測れない dialog",
        "生成で世界を描く dialog",
        "平均FPSの罠 dialog",
        "通信と公平性 dialog",
        "制作環境もゲームの一部 dialog",
        "何を難しくするのか？ dialog",
        "運営終了のその先 dialog",
      ],
      sizes: [3, 8, 7, 5, 6, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0],
    });
  });

  it("should open XR as a field of its own under 手段駆動, keeping the id its saved progress is under, over six lessons that each lead to steps and seven on what makers and researchers of XR found, when the track is listed", () => {
    expect({
      fields: below("tm-ga-xr").map(labelOf),
      isField: below("tech-means").includes("tm-ga-xr"),
      sizes: below("tm-ga-xr").map((id) => below(id).length),
    }).toStrictEqual({
      fields: [
        "XRの開発環境 dialog",
        "トラッキングと座標系 dialog",
        "空間認識と重ね合わせ dialog",
        "空間インタラクション dialog",
        "知覚・快適性とリアルタイム描画 dialog",
        "現実空間への責任 dialog",
        "人に似た姿は必要なのか？ dialog",
        "手を伸ばし続ける代償 dialog",
        "酔いを一つの点数で測る？ dialog",
        "同じ模型を見ているか？ dialog",
        "見えない作業場所の共有 dialog",
        "使うための工夫は誰がする？ dialog",
        "触れなくても物語にいられる dialog",
      ],
      isField: true,
      sizes: [4, 4, 3, 3, 4, 3, 0, 0, 0, 0, 0, 0, 0],
    });
  });

  it("should open Git・GitHub as a lesson over five lessons that each lead to steps, from recording a change to a secret left in the history, when the track is listed", () => {
    expect(
      Object.fromEntries(
        below("tc-git").map((id) => [labelOf(id), below(id).map(labelOf)])
      )
    ).toStrictEqual({
      "リモートとGitHub dialog": [
        "リモートとorigin progress",
        "fetch・pull・push progress",
        "プルリクエスト progress",
      ],
      "取り消しと復元 dialog": [
        "未コミットの変更の取り消し progress",
        "コミットの取り消し progress",
        "stash progress",
        "reflog progress",
      ],
      "変更を記録する dialog": [
        "リポジトリ progress",
        "コミット progress",
        "差分と履歴の確認 progress",
        ".gitignore progress",
        "ブランチ progress",
      ],
      "履歴に残った秘密情報 dialog": [
        "鍵の無効化・再発行 progress",
        "履歴からの除去 progress",
        "コミット前の検査 progress",
      ],
      "履歴をまとめる dialog": [
        "merge・rebase progress",
        "コンフリクトの解消 progress",
        "rebase -i progress",
        "cherry-pick progress",
      ],
    });
  });

  it("should open 形式手法 under 共通技術 as a lesson over its lesson and steps, when the track is listed", () => {
    expect(below("tc-formal").map(labelOf)).toStrictEqual([
      "何を証明したのか dialog",
      "形式仕様・形式検証 progress",
      "不変条件・安全性・活性 progress",
      "事前条件・事後条件 progress",
      "モデル検査 progress",
      "定理証明 progress",
      "TLA+ progress",
      "Alloy progress",
      "Lean progress",
      "Dafny progress",
    ]);
  });

  it("should open UI/UX over UIデザイン, its steps, ユーザーリサーチ・評価 and デザインシステム, with the frontend's Webアクセシビリティ also under it, and eight lessons on design judgments, when the track is listed", () => {
    expect({
      fields: below("tm-uiux").map(labelOf),
      sizes: below("tm-uiux").map((id) => below(id).length),
    }).toStrictEqual({
      fields: [
        "UIデザイン dialog",
        "UXデザイン progress",
        "情報設計 progress",
        "アクセシビリティとインクルーシブデザイン dialog",
        "Webアクセシビリティ dialog",
        "インタラクションデザイン progress",
        "ユーザーリサーチ・評価 dialog",
        "デザインシステム dialog",
        "摩擦にも意味がある dialog",
        "動きで変化を伝える dialog",
        "情報に文脈を与える dialog",
        "AIは利用者になれるか？ dialog",
        "指標は体験ではない dialog",
        "画面の外まで設計する dialog",
        "主導権は誰にある？ dialog",
        "デザインは出力ではない dialog",
      ],
      sizes: [3, 0, 0, 3, 23, 0, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0],
    });
  });

  it("should open ハッカソン of 目的駆動 as a lesson over its steps to take part and four lessons that each lead to steps, when the track is listed", () => {
    expect(
      below("tp-hackathon").map((id) => [labelOf(id), below(id).map(labelOf)])
    ).toStrictEqual([
      ["ハッカソンを探す progress", []],
      ["ハッカソンに参加する progress", []],
      [
        "ハッカソンに対する批判との向き合い方 dialog",
        ["小さなハッカソンを開く progress"],
      ],
      [
        "ハッカソンの評価は何を示すのか dialog",
        [
          "限られた時間で成果物を作る progress",
          "過去作品を模擬審査する progress",
        ],
      ],
      [
        "AI時代に技術力をどう見せるか dialog",
        [
          "AIあり・なしで作り比べる progress",
          "過去作品の発表とコードを読む progress",
          "成果物を発表する progress",
        ],
      ],
      [
        "ハッカソンの成果とプロダクトの違い dialog",
        ["数時間だけ何かを作る progress"],
      ],
    ]);
  });

  it("should lead from チーム開発 of 目的駆動 to its lessons on development processes before its steps, when the track is listed", () => {
    expect(below("tp-team").map(labelOf)).toStrictEqual([
      "ウォーターフォールとアジャイル dialog",
      "スクラム dialog",
      "カンバンを試してみる progress",
      "XPの実践を試してみる progress",
      "チームを組む progress",
      "開発方針を決める progress",
      "タスクを管理する progress",
      "共同で実装する progress",
      "コードレビューを行う progress",
      "開発を振り返る progress",
    ]);
  });

  it("should open コンピュータサイエンス over its algorithm and theory lessons, its fields and seven lessons on what research in computing asks, when the track is listed", () => {
    expect({
      fields: below("tm-cs").map(labelOf),
      sizes: below("tm-cs").map((id) => below(id).length),
    }).toStrictEqual({
      fields: [
        "アルゴリズム・データ構造 dialog",
        "計算の原理 dialog",
        "コンピュータアーキテクチャ progress",
        "オペレーティングシステム progress",
        "コンピュータネットワーク progress",
        "プログラミング言語理論 progress",
        "コンパイラ・インタプリタ progress",
        "型理論 progress",
        "情報理論 progress",
        "暗号理論 progress",
        "並行・並列計算 progress",
        "形式手法・形式検証 progress",
        "データベース理論 progress",
        "分散計算 progress",
        "人間とコンピュータの相互作用（HCI） progress",
        "計算の限界を探る dialog",
        "何について最適か？ dialog",
        "言語が定める約束 dialog",
        "有限精度の世界 dialog",
        "何を捨てられるか？ dialog",
        "秘密のまま証明する dialog",
        "誰のためのプログラミング？ dialog",
      ],
      sizes: [2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    });
  });

  it("should lead from フロントエンド to UIライブラリ・フレームワーク, Webアプリケーションフレームワーク and HTML・ハイパーメディア中心の開発, each a lesson over the tools under it, when the track is listed", () => {
    expect({
      hypermedia: below("tm-fe-hypermedia").map(labelOf),
      ui: below("tm-fe-ui").map(labelOf),
      webapp: below("tm-fe-webapp").map(labelOf),
    }).toStrictEqual({
      hypermedia: [
        "Vanilla JavaScript progress",
        "Web Components progress",
        "htmx progress",
        "Datastar progress",
        "jQuery progress",
      ],
      ui: [
        "React progress",
        "Vue progress",
        "Svelte progress",
        "Angular progress",
        "Solid progress",
        "Preact progress",
        "Qwik progress",
        "Lit progress",
        "Alpine.js progress",
      ],
      webapp: [
        "Next.js progress",
        "Nuxt progress",
        "SvelteKit progress",
        "React Router progress",
        "TanStack Start progress",
        "Remix 3 progress",
        "Astro progress",
        "Qwik City progress",
        "Fresh progress",
      ],
    });
  });

  it("should lead from each lesson of 探索駆動 to its steps, with the essays under 勉強の始め方 and 自分の興味・関心を知る kept as lessons, when the track is listed", () => {
    expect(
      below("tech-explore").map((id) => [labelOf(id), below(id).map(labelOf)])
    ).toStrictEqual([
      [
        "勉強の始め方 dialog",
        [
          "上達するということ dialog",
          "下手である時間 dialog",
          "学び捨てるということ dialog",
          "入門教材を探してみる progress",
          "公式ドキュメントを読んでみる progress",
          "エラーメッセージから原因を調べる progress",
          "分からないことを言語化する progress",
          "異なる学習方法を試してみる progress",
        ],
      ],
      [
        "技術の世界を知る dialog",
        [
          "エンジニアの職種を調べる progress",
          "ソフトウェアの種類を調べる progress",
          "ソフトウェアが動く仕組みを調べる progress",
          "技術と社会の関係を調べる progress",
          "身近なサービスの技術を調べる progress",
        ],
      ],
      [
        "技術に触れてみる dialog",
        [
          "プログラミングを体験する progress",
          "Webサイトを作ってみる progress",
          "APIを使ってみる progress",
          "サーバーを動かしてみる progress",
          "AIを使った開発をしてみる progress",
          "ゲームを作ってみる progress",
          "電子工作をしてみる progress",
          "アルゴリズム問題を解いてみる progress",
          "モバイルアプリを作ってみる progress",
          "データを分析してみる progress",
          "クラウドサービスを使ってみる progress",
          "CTFに挑戦してみる progress",
        ],
      ],
      [
        "他者の成果に触れる dialog",
        [
          "技術記事を読んでみる progress",
          "技術書を読んでみる progress",
          "技術登壇を見てみる progress",
          "OSSを触ってみる progress",
          "他の学生の成果物を見てみる progress",
          "企業の技術ブログを読んでみる progress",
          "興味のある研究論文を読んでみる progress",
        ],
      ],
      [
        "技術コミュニティに触れる dialog",
        [
          "技術イベントに参加する progress",
          "勉強会に参加する progress",
          "学生コミュニティに参加する progress",
          "エンジニアと話してみる progress",
          "他者の学び方を知る progress",
        ],
      ],
      [
        "技術以外の世界に触れる dialog",
        [
          "異なる学問に触れてみる progress",
          "異なる産業について調べる progress",
          "身近な社会課題を調べる progress",
          "異なる専門性を持つ人と話す progress",
        ],
      ],
      [
        "自分の興味・関心を知る dialog",
        [
          "他者の興味に便乗する dialog",
          "面白いと感じたことを振り返る progress",
          "疑問に思ったことを深掘りする progress",
          "今まで触れてこなかった技術に触れる progress",
        ],
      ],
    ]);
  });

  it("should open the nine groups of キャリア・社会理解 from its opening lesson, each group a lesson over its own steps or, in 働くということ, over lessons, and 長期的なキャリア形成 over both, when the track is listed", () => {
    expect(groupsBelow("career-intro")).toStrictEqual([
      ...asLessonGroups([
        [
          "産業・業界理解",
          [
            "IT産業の構造を調べる",
            "異なる業界のビジネスモデルを知る",
            "産業における価値の流れを調べる",
            "IT以外の産業に触れる",
            "技術革新が産業に与える影響を考える",
          ],
        ],
        [
          "企業・組織理解",
          [
            "企業が利益を生み出す仕組みを知る",
            "企業の規模や成長段階による違いを知る",
            "組織構造と意思決定の仕組みを知る",
            "企業の文化や評価制度を調べる",
            "企業で働く人の話を聞く",
          ],
        ],
        [
          "労働市場・採用の仕組み",
          [
            "企業が人を採用する理由を考える",
            "人材の需要と供給について知る",
            "給与が決まる仕組みを知る",
            "新卒採用と中途採用の違いを知る",
            "技術革新による労働市場の変化を調べる",
          ],
        ],
        [
          "キャリア選択",
          [
            "さまざまな職種について調べる",
            "インターンシップを経験する",
            "自分が働く上で大切にしたいことを考える",
            "仕事内容と労働条件を比較する",
            "就職以外の選択肢について知る",
            "キャリア選択の可逆性を考える",
          ],
        ],
        [
          "自己提示・選考",
          [
            "自身の経験や成果を整理する",
            "履歴書・職務経歴書の書き方を知る",
            "ポートフォリオを作成する",
            "面接を経験する",
            "技術選考を経験する",
            "他者から自身の評価を聞く",
          ],
        ],
        [
          "就職活動の戦略",
          [
            "採用のスケジュールを把握する",
            "自身の選択基準を整理する",
            "複数の企業や選考に触れる",
            "選考結果やフィードバックを振り返る",
            "内定先の労働条件を確かめる",
            "就職活動の終わり方を考える",
          ],
        ],
      ]),
      {
        group: "長期的なキャリア形成 dialog",
        steps: [
          "専門性と市場価値の違いを考える progress",
          "異なるキャリアを歩む人の話を聞く progress",
          "スペシャリストとマネジメントの違いを知る progress",
          "転職・独立・起業について知る progress",
          "キャリア選択を見直す progress",
          "専門性の向こう側 dialog",
        ],
      },
      {
        group: "働くということ dialog",
        steps: [
          "仕事と個人開発は異なる dialog",
          "好きなことを仕事にするということ dialog",
          "企業から評価されるということ dialog",
          "給与は何に対して支払われるのか dialog",
          "インターンシップと労働 dialog",
          "働く環境を選ぶ dialog",
          "自分の欲求と組織の目的 dialog",
          "誰の、いつの生産性なのか dialog",
        ],
      },
      ...asLessonGroups([
        [
          "働くことと社会",
          [
            "労働と所得の関係を知る",
            "雇用形態や労働契約について学ぶ",
            "税金・社会保険・社会保障について学ぶ",
            "労働者の権利について知る",
            "仕事と生活の関係を考える",
            "経済的価値と社会的価値の違いを考える",
          ],
        ],
      ]),
    ]);
  });

  it("should open the twelve groups of 人生経験・自己形成 from its opening lesson, each group a lesson over its own prompts for experience or reflection or, in 学生生活・青春, 生活基盤・自立, 選択を変えるということ and 自分を守ること, over lessons too, and in 自己理解・自己認識 and 時間・挑戦・失敗, over one lesson, when the track is listed", () => {
    expect(groupsBelow("life-intro")).toStrictEqual([
      {
        group: "自己理解・自己認識 dialog",
        steps: [
          "自分の得意なことと苦手なことを考える reflection",
          "他者から見た自分を知る reflection",
          "自分が抑圧している側面について考える reflection",
          "過去の自分を振り返る reflection",
          "自責と他責 dialog",
        ],
      },
      ...asGroupsOf("reflection")([
        [
          "価値観・人生観",
          [
            "自分にとっての価値とは何かを考える",
            "無価値だと思っていたものを振り返る",
            "異なる人生観や思想に触れる",
            "自分が抱えている「べき論」を見直す",
            "自分にとっての成功とは何かを考える",
          ],
        ],
        [
          "感情・内面との向き合い方",
          [
            "自分の感情を言語化してみる",
            "劣等感や焦燥感の背景を考える",
            "自分が冷笑する理由を考える",
            "悩みを誰かに話してみる",
          ],
        ],
        [
          "他者との距離・敬意",
          [
            "尊敬する人の人間的な側面を知る",
            "苦手な人との関係を振り返る",
            "他者に対する過度な権威視を見直す",
            "自分とは異なる生き方を知る",
            "他者との適切な距離について考える",
          ],
        ],
        [
          "余裕・健康・生活",
          [
            "自分の生活習慣を振り返る",
            "何もしない時間を過ごす",
            "自分が安心できる環境を知る",
            "無理をしていることから距離を置く",
            "食事や生活そのものを楽しむ",
            "自分の心身の状態に目を向ける",
          ],
        ],
      ]),
      {
        group: "時間・挑戦・失敗 dialog",
        steps: [
          "時間や年齢に対する価値観を考える reflection",
          "挑戦に判断するための区切りを設ける reflection",
          "失敗した経験を振り返る reflection",
          "挑戦をやめるという選択について考える reflection",
          "現在の能力を超えた挑戦 dialog",
        ],
      },
      ...asGroupsOf("reflection")([
        [
          "好奇心・遊び",
          [
            "役に立たないことに没頭する",
            "興味の赴くままに寄り道する",
            "新しい趣味を始めてみる",
            "夢中になったものを思い出す",
            "成果を求めず何かを作ってみる",
          ],
        ],
      ]),
      {
        group: "学生生活・青春 dialog",
        steps: [
          "学業との向き合い方 dialog",
          "進路の選択 dialog",
          "友人と居場所 dialog",
          "学生という時間 dialog",
        ],
      },
      {
        group: "生活基盤・自立 dialog",
        steps: [
          "生活を成立させるということ dialog",
          "お金と自由の関係 dialog",
          "家族との距離・経済的な自立 dialog",
          "成長できる環境は平等ではない dialog",
          "自分の生活費を把握する reflection",
          "奨学金・支援制度を知る reflection",
          "家事や生活管理を経験する reflection",
        ],
      },
      {
        group: "選択を変えるということ dialog",
        steps: [
          "好きだったものを好きでなくなる dialog",
          "向いていないという感覚 dialog",
          "これまでの努力を手放す dialog",
          "エンジニアにならなくてもいい dialog",
        ],
      },
      {
        group: "自分を守ること dialog",
        steps: [
          "尊敬と服従は異なる dialog",
          "不合理な環境から離れる dialog",
          "善意を搾取されない dialog",
          "相談できる場所を知る reflection",
        ],
      },
      ...asGroupsOf("reflection")([
        [
          "不安・期待・幸福",
          [
            "自分の不安の背景を考える",
            "自分や他者への期待値を見直す",
            "日常の嬉しかったことを振り返る",
            "平穏な生活そのものの価値を考える",
            "自分にとっての幸福について考える",
          ],
        ],
      ]),
    ]);
  });

  it("should make prompts for experience or reflection of the items of 人生経験・自己形成 alone when the nodes are listed", () => {
    expect(
      new Set(
        NODES.filter((node) => node.mode.kind === "reflection").map(
          (node) => node.track
        )
      )
    ).toStrictEqual(new Set(["life"]));
  });

  it("should lead from no prompt for experience or reflection to another item when the edges are listed, because such a prompt is never done and the item after it would never open", () => {
    expect(
      EDGES.filter((edge) => modeOf.get(edge.from) === "reflection")
    ).toStrictEqual([]);
  });

  it("should open the six groups of 人脈・社会的資産 from its opening lesson, each group a lesson over its own steps and, in コミュニティ and 社会的信用・認知, over lessons too, when the track is listed", () => {
    expect(groupsBelow("network-intro")).toStrictEqual([
      ...asLessonGroups([
        [
          "人とのつながり",
          [
            "異なる世代の人と関わる",
            "異なる専門性を持つ人と関わる",
            "興味や価値観を共有する",
          ],
        ],
      ]),
      {
        group: "コミュニティ dialog",
        steps: [
          "学生コミュニティに参加する progress",
          "技術コミュニティに参加する progress",
          "オンラインコミュニティに参加する progress",
          "イベントで人と話してみる progress",
          "イベントの運営に関わる progress",
          "自らコミュニティを立ち上げる progress",
          "技術コミュニティというお祭り dialog",
        ],
      },
      ...asLessonGroups([
        [
          "発信・アウトプット",
          [
            "自分の考えや取り組みを発信する",
            "技術記事を書く",
            "成果物を公開する",
            "LT・技術登壇を経験する",
            "他者の発信に反応する",
          ],
        ],
      ]),
      {
        group: "社会的信用・認知 dialog",
        steps: [
          "自身の活動を記録する progress",
          "ポートフォリオを公開する progress",
          "自身に対する他者の認識を知る progress",
          "知名度と能力は異なる dialog",
          "飾らないことによって得られる信頼 dialog",
        ],
      },
      ...asLessonGroups([
        [
          "機会の獲得・創出",
          [
            "興味のある活動を探す",
            "自ら機会を求める",
            "できることと挑戦したいことを伝える",
            "他者からの誘いに応じる",
            "自ら新しい活動を企画する",
            "人と人をつなぐ",
          ],
        ],
        [
          "他者・社会への還元",
          [
            "自身の知識を共有する",
            "他者の学習を支援する",
            "後輩の相談に乗る",
            "他者に機会を提供する",
            "OSS・コミュニティに貢献する",
          ],
        ],
      ]),
    ]);
  });

  it("should hang the owner's tree of 「AIの扱い方」 beside the three ways in, each title once with its parent and kind, when the track is listed", () => {
    expect({
      lines: itemsBelow("tech-ai").map(
        ({ depth, id }) => `${depth} ${labelOf(id)}`
      ),
      underIntro: below("expertise-intro").includes("tech-ai"),
    }).toStrictEqual({
      lines: linesOfDrawnTree(AI_TREE, "progress"),
      underIntro: true,
    });
  });

  it("should write each title of 「AIの扱い方」 once on the whole map, an item elsewhere of the same title listed under it by its id, when the nodes are listed", () => {
    expect(
      itemsBelow("tech-ai").filter(
        ({ id }) =>
          NODES.filter((node) => node.title === titleOf.get(id)).length !== 1
      )
    ).toStrictEqual([]);
  });

  it("should hang the owner's tree of 「学生生活・青春」 under 人生経験・自己形成, each title once with its parent and kind, when the track is listed", () => {
    expect({
      lines: itemsBelow("lf-campus").map(
        ({ depth, id }) => `${depth} ${labelOf(id)}`
      ),
      underIntro: below("life-intro").includes("lf-campus"),
    }).toStrictEqual({
      lines: linesOfDrawnTree(CAMPUS_TREE, "reflection"),
      underIntro: true,
    });
  });

  it("should write each title of 「学生生活・青春」 once on the whole map when the nodes are listed", () => {
    expect(
      itemsBelow("lf-campus").filter(
        ({ id }) =>
          NODES.filter((node) => node.title === titleOf.get(id)).length !== 1
      )
    ).toStrictEqual([]);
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
