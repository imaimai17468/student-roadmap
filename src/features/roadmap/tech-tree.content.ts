import type { RoadmapNode } from "./graph.ts";
import { AI_LESSON_LINES } from "./tech-ai-lessons.content.ts";
import {
  DRIVER_LESSON_LINES,
  TECH_LESSON_LINES,
} from "./tech-lessons.content.ts";
import { OPENS_BELOW } from "./track-lessons.content.ts";

/**
 * The items of 「技術を学ぶ」 right below its opening lesson: the three ways
 * in, and 共通技術 and 「AIの扱い方」 beside them.
 */
export const TECH_DRIVERS = {
  ai: {
    branches: "wide-comb",
    category: "ability",
    id: "tech-ai",
    mode: { kind: "dialog", lines: AI_LESSON_LINES["tech-ai"] },
    summary: `目的駆動、手段駆動、探索駆動を横断する領域として、AIという外部の知能をどのように扱うのかを考えることと、この領域の目的はAIを使いこなすこと自体ではなく、自分が選択できる学び方やものづくりのあり方を広げることであることを、案内役と話しながら知る。${OPENS_BELOW}`,
    tier: 2,
    timing: "いつでも",
    title: "AIの扱い方",
    track: "expertise",
  } satisfies RoadmapNode,
  common: {
    branches: "comb",
    category: "ability",
    id: "tech-common",
    mode: { kind: "dialog", lines: TECH_LESSON_LINES["tech-common"] },
    summary:
      "どの分野でもソフトウェア開発に共通して使う技術のことを、案内役と話しながら知る。話し終えて「完了」を押すと、この下の項目にどれからでも着手できるようになる。",
    tier: 2,
    timing: "いつでも",
    title: "共通技術",
    track: "expertise",
  } satisfies RoadmapNode,
  explore: {
    branches: "wide-comb",
    category: "ability",
    id: "tech-explore",
    mode: { kind: "dialog", lines: DRIVER_LESSON_LINES.explore },
    summary:
      "まだ目的も手段も定まっていないところから、いろいろなものに触れて興味を見つけていく進め方を、案内役と話しながら知る。話し終えて「完了」を押すと、この下の項目にどれからでも着手できるようになる。",
    tier: 2,
    timing: "まだ決まっていないとき",
    title: "探索駆動",
    track: "expertise",
  } satisfies RoadmapNode,
  means: {
    branches: "wide-comb",
    category: "ability",
    id: "tech-means",
    mode: { kind: "dialog", lines: DRIVER_LESSON_LINES.means },
    summary:
      "興味を持った技術や仕組みを起点に学んでいく進め方を、案内役と話しながら知る。話し終えて「完了」を押すと、この下の項目にどれからでも着手できるようになる。",
    tier: 2,
    timing: "気になる技術があるとき",
    title: "手段駆動",
    track: "expertise",
  } satisfies RoadmapNode,
  purpose: {
    branches: "wide-comb",
    category: "ability",
    id: "tech-purpose",
    mode: { kind: "dialog", lines: DRIVER_LESSON_LINES.purpose },
    summary:
      "実現したいことを起点に、そのために要る技術を学んでいく進め方を、案内役と話しながら知る。話し終えて「完了」を押すと、この下の項目にどれからでも着手できるようになる。",
    tier: 2,
    timing: "作りたいものがあるとき",
    title: "目的駆動",
    track: "expertise",
  } satisfies RoadmapNode,
};
