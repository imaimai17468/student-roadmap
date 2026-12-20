import type { OutlineEntry } from "./outline.ts";
import { TECH_LESSON_LINES } from "./tech-lessons.content.ts";
import { OPENS_BELOW } from "./track-lessons.content.ts";

/** The items under 共通技術, which every field uses. */
export const TECH_COMMON_OUTLINE: readonly OutlineEntry[] = [
  {
    id: "tc-git",
    summary:
      "Git で変更の履歴を残し、GitHub で人とコードを共有してみる。前の状態に戻したり、別々に進めた変更をまとめたりできるようになる。",
    timing: "いつでも",
    title: "Git・GitHub",
  },
  {
    id: "tc-cli",
    summary:
      "ターミナルでコマンドを打って、ファイルの操作やプログラムの実行をしてみる。画面を操作するより、同じ作業を速く、繰り返し行えることが分かる。",
    timing: "いつでも",
    title: "コマンドライン",
  },
  {
    id: "tc-editor",
    summary:
      "エディタと、言語や道具を手元にそろえる。補完やエラーの表示、書式の自動整形など、エディタの機能を一つずつ使ってみる。",
    timing: "いつでも",
    title: "開発環境・エディタ",
  },
  {
    id: "tc-debug",
    summary:
      "エラーメッセージを読み、ログやデバッガで値を確かめながら、問題の原因を絞り込んでいく。思い込みではなく、確かめた事実から原因を探す習慣をつける。",
    timing: "プログラムを書き始めたら",
    title: "デバッグ",
  },
  {
    id: "tc-test",
    summary:
      "書いたプログラムが期待どおりに動くことを、自動で確かめるテストを書いてみる。変更したあとも壊れていないことを、すぐに確かめられるようになる。",
    timing: "プログラムを書けるようになったら",
    title: "ソフトウェアテスト",
  },
  {
    id: "tc-design",
    lines: TECH_LESSON_LINES["tc-design"],
    summary: `設計とはどの複雑性をどこで引き受けるのかを決めることでもあり、アーキテクチャは正解となる構造を覚えるためではなくソフトウェアの複雑性と向き合うためのものであることを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "ある程度の大きさのものを作ったら",
    title: "ソフトウェア設計",
    under: [
      {
        id: "tc-no-silver-bullet",
        lines: TECH_LESSON_LINES["tc-no-silver-bullet"],
        summary:
          "Fred Brooks の『No Silver Bullet』が分けた本質的な複雑性と偶発的な複雑性と、一つの技術にあらゆる問題の解決を期待するべきではないことを、案内役と話しながら知る。",
        timing: "ある程度の大きさのものを作ったら",
        title: "銀の弾丸はない",
      },
      {
        id: "tc-placement-dependency-behavior",
        lines: TECH_LESSON_LINES["tc-placement-dependency-behavior"],
        summary:
          "アプリケーション内部のアーキテクチャを配置・依存関係・振る舞いの三つの観点に分けて考え、一つの観点での改善が他の観点での改善を保証しないことを、案内役と話しながら知る。",
        timing: "ある程度の大きさのものを作ったら",
        title: "配置・依存関係・振る舞い",
      },
      {
        id: "tc-cohesion-coupling",
        summary:
          "モジュールの中の要素が一つの目的にどれだけまとまっているか（凝集度）と、モジュール同士がどれだけ互いに依存しているか（結合度）を学ぶ。自分のコードで、一つの変更がどこまで波及するかを確かめてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "凝集度・結合度",
      },
      {
        id: "tc-separation-of-concerns",
        summary:
          "画面の表示、データの取得、業務上のルールのように、異なる関心ごとをコードの中で分けて扱う考え方を学ぶ。混ざっている処理を一つ選んで、分けてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "関心の分離",
      },
      {
        id: "tc-solid",
        summary:
          "単一責任、開放閉鎖、リスコフの置換、インターフェース分離、依存性逆転の五つの原則を学ぶ。それぞれが何の変更から何を守ろうとしているのかを、例を書いて確かめる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "SOLID原則",
      },
      {
        id: "tc-fcis",
        summary:
          "計算や判断を行う純粋な関数と、通信や保存のような副作用を行う処理を分けて書く考え方を学ぶ。純粋な部分だけを、外部に依存しないテストで確かめてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "Functional Core, Imperative Shell",
      },
      {
        id: "tc-tdd",
        lines: TECH_LESSON_LINES["tc-tdd"],
        summary:
          "テスト駆動開発は、何を実現するのかを検証可能な形で表現し、その基準をもとに実装し設計を改善していくための方法であり、テストが通ることとソフトウェアが正しいことは異なることを、案内役と話しながら知る。",
        timing: "ある程度の大きさのものを作ったら",
        title: "テスト駆動開発（TDD）",
      },
      {
        id: "tc-bdd",
        summary:
          "テスト駆動開発から発展した、関係者が共有する期待される振る舞いを起点に開発する方法を学ぶ。機能の振る舞いを「〜のとき、〜すると、〜になる」の形で書き出し、ほかの人と認識を合わせてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "振る舞い駆動開発（BDD）",
      },
    ],
  },
  {
    id: "tc-review",
    summary:
      "ほかの人が書いたコードを読んで意見を伝え、自分のコードにも意見をもらう。読む人に伝わる書き方と、伝わる指摘の仕方を知る。",
    timing: "人とコードを共有したら",
    title: "コードレビュー",
  },
  {
    id: "tc-docs",
    summary:
      "使い方や設計の理由を、ほかの人が読んで分かる文章に残す。半年後の自分が読んでも分かるかを考えて書いてみる。",
    timing: "人に使ってもらうものを作ったら",
    title: "ドキュメンテーション",
  },
  {
    id: "tc-ai",
    summary:
      "AI にコードを書かせたり、説明させたりしながら開発してみる。生成されたコードが正しいかを、読んで、動かして確かめる。",
    timing: "プログラムを書き始めたら",
    title: "AIによる開発支援",
  },
];
