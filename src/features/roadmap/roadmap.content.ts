import { CAREER_EDGES, CAREER_NODES } from "./career-tree.ts";
import {
  COLLABORATION_EDGES,
  COLLABORATION_NODES,
} from "./collaboration-tree.ts";
import type {
  Category,
  NodeMode,
  RoadmapEdge,
  RoadmapNode,
  Track,
} from "./graph.ts";
import { INTELLECT_EDGES, INTELLECT_NODES } from "./intellect-tree.ts";
import { LIFE_EDGES, LIFE_NODES } from "./life-tree.ts";
import { withSharedEdges } from "./outline.ts";
import { START_LESSON_LINES } from "./start-lesson.content.ts";
import { TECH_EDGES, TECH_NODES } from "./tech-tree.ts";
import { TRACK_LESSON_LINES } from "./track-lessons.content.ts";

const PROGRESS: NodeMode = { kind: "progress" };

export const CATEGORIES: readonly Category[] = [
  { id: "start", label: "スタート" },
  { id: "ability", label: "能力形成" },
  { id: "society", label: "社会接続" },
  { id: "self", label: "自己形成" },
];

/**
 * The paths inside each category, in the order the map lays them clockwise
 * from the top: the ability paths first, then the society paths, then the
 * self paths.
 */
export const TRACKS: readonly Track[] = [
  { category: "start", id: "start", label: "スタート" },
  { category: "ability", id: "expertise", label: "技術を学ぶ", weight: 9 },
  {
    category: "ability",
    id: "collaboration",
    label: "対人・協働能力",
    weight: 5,
  },
  { category: "ability", id: "intellect", label: "教養・知的能力", weight: 8 },
  { category: "society", id: "career", label: "キャリア・社会理解", weight: 9 },
  { category: "society", id: "network", label: "人脈・社会的資産" },
  { category: "self", id: "life", label: "人生経験・自己形成" },
];

export const NODES: readonly RoadmapNode[] = [
  {
    category: "start",
    id: "start",
    mode: { kind: "dialog", lines: START_LESSON_LINES },
    summary:
      "案内役の話を聞いて、このロードマップをどんな心構えで進めてほしいかを知る。話し終えて「完了」を押すと、外側の最初の項目に着手できるようになる。",
    tier: 0,
    timing: "いつでも",
    title: "はじめに",
    track: "start",
  },
  // 能力形成・技術を学ぶ
  {
    category: "ability",
    id: "expertise-intro",
    mode: { kind: "dialog", lines: TRACK_LESSON_LINES.expertise },
    summary:
      "案内役の話を聞いて、技術を学ぶきっかけを、目的から始まるものと手段から始まるものの両方から捉え直す。話し終えて「完了」を押すと、この道の最初の項目に着手できるようになる。",
    tier: 1,
    timing: "いつでも",
    title: "志向の見方",
    track: "expertise",
  },
  ...TECH_NODES,
  // 能力形成・対人・協働能力
  ...COLLABORATION_NODES,
  // 能力形成・教養・知的能力
  ...INTELLECT_NODES,
  // 社会接続・キャリア・社会理解
  ...CAREER_NODES,
  // 社会接続・人脈・社会的資産
  {
    category: "society",
    id: "network-intro",
    mode: { kind: "dialog", lines: TRACK_LESSON_LINES.network },
    summary:
      "案内役と話しながら、「人脈・社会的資産」の道で何をするのかを知る。話し終えて「完了」を押すと、この道の最初の項目に着手できるようになる。",
    tier: 1,
    timing: "いつでも",
    title: "人脈・社会的資産",
    track: "network",
  },
  {
    category: "society",
    id: "ne-club",
    mode: PROGRESS,
    summary:
      "サークルや部活に入ると、学科の外にも知り合いができ、授業以外で定期的に人と会う場所ができる。新歓の時期にいくつか見学して、雰囲気の合うところを選ぶ。",
    tier: 2,
    timing: "1年の4〜5月",
    title: "サークルや部活に入る",
    track: "network",
  },
  {
    category: "society",
    id: "ne-senior",
    mode: PROGRESS,
    summary:
      "先輩は、履修の組み方やゼミの選び方、就職活動の進め方を実際に経験している。サークルや授業で知り合った先輩に、気になっていることを聞いてみる。",
    tier: 3,
    timing: "1年後期以降",
    title: "先輩とつながる",
    track: "network",
  },
  {
    category: "society",
    id: "ne-teacher",
    mode: PROGRESS,
    summary:
      "オフィスアワーは、先生が学生の質問や相談を受けるために空けている時間。授業の質問のほかに、進路や学び方の相談もできる。",
    tier: 3,
    timing: "オフィスアワーに",
    title: "先生に相談しに行く",
    track: "network",
  },
  {
    category: "society",
    id: "ne-outside",
    mode: PROGRESS,
    summary:
      "勉強会や地域の活動、趣味の集まりなど、大学の外のコミュニティには他大学の学生や社会人が集まる。大学の中だけでは会えない人と知り合える。",
    tier: 4,
    timing: "2年以降",
    title: "学外のコミュニティに参加する",
    track: "network",
  },
  // 自己形成・人生経験・自己形成
  ...LIFE_NODES,
];

export const EDGES: readonly RoadmapEdge[] = withSharedEdges([
  { from: "start", kind: "next", to: "expertise-intro" },
  { from: "start", kind: "next", to: "collaboration-intro" },
  { from: "start", kind: "next", to: "intellect-intro" },
  { from: "start", kind: "next", to: "career-intro" },
  { from: "start", kind: "next", to: "network-intro" },
  { from: "start", kind: "next", to: "life-intro" },
  // 能力形成・技術を学ぶ: a driver leads to each of its items at once, with no
  // 能力形成・技術を学ぶ
  ...TECH_EDGES,
  // 能力形成・対人・協働能力
  ...COLLABORATION_EDGES,
  // 能力形成・教養・知的能力
  ...INTELLECT_EDGES,
  // 社会接続・キャリア・社会理解
  ...CAREER_EDGES,
  // 社会接続・人脈・社会的資産
  { from: "network-intro", kind: "next", to: "ne-club" },
  { from: "ne-club", kind: "next", to: "ne-senior" },
  { from: "ne-club", kind: "next", to: "ne-teacher" },
  { from: "ne-senior", kind: "next", to: "ne-outside" },
  { from: "ne-teacher", kind: "next", to: "ne-outside" },
  // 自己形成・人生経験・自己形成
  ...LIFE_EDGES,
]);
