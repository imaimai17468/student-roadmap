import { CAREER_EDGES, CAREER_NODES } from "./career-tree.ts";
import {
  COLLABORATION_EDGES,
  COLLABORATION_NODES,
} from "./collaboration-tree.ts";
import type { Category, RoadmapEdge, RoadmapNode, Track } from "./graph.ts";
import { INTELLECT_EDGES, INTELLECT_NODES } from "./intellect-tree.ts";
import { LIFE_EDGES, LIFE_NODES } from "./life-tree.ts";
import { NETWORK_EDGES, NETWORK_NODES } from "./network-tree.ts";
import { withSharedEdges } from "./outline.ts";
import { START_LESSON_LINES } from "./start-lesson.content.ts";
import { TECH_EDGES, TECH_NODES } from "./tech-tree.ts";
import { TRACK_LESSON_LINES } from "./track-lessons.content.ts";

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
  { category: "society", id: "career", label: "キャリア・社会理解", weight: 7 },
  { category: "society", id: "network", label: "人脈・社会的資産", weight: 6 },
  { category: "self", id: "life", label: "人生経験・自己形成", weight: 4 },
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
  ...NETWORK_NODES,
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
  ...NETWORK_EDGES,
  // 自己形成・人生経験・自己形成
  ...LIFE_EDGES,
]);
