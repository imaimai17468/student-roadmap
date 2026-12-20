import type { OutlineEntry } from "./outline.ts";
import { TECH_LESSON_LINES } from "./tech-lessons.content.ts";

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
    summary:
      "設計とはどの複雑性をどこで引き受けるのかを決めることでもあり、アーキテクチャは正解となる構造を覚えるためではなくソフトウェアの複雑性と向き合うためのものであることを、案内役と話しながら知る。",
    timing: "ある程度の大きさのものを作ったら",
    title: "ソフトウェア設計",
    under: [
      {
        id: "tc-no-silver-bullet",
        lines: TECH_LESSON_LINES["tc-no-silver-bullet"],
        links: [
          {
            label:
              "No Silver Bullet — Essence and Accidents of Software Engineering（Fred Brooks）",
            url: "https://cin.ufpe.br/~java/graduacao/referencias/BrooksNoSilverBullet.html",
          },
        ],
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
        links: [
          {
            label: "Test Driven Development（Martin Fowler）",
            url: "https://martinfowler.com/bliki/TestDrivenDevelopment.html",
          },
        ],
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
    id: "tc-formal",
    lines: TECH_LESSON_LINES["tc-formal"],
    summary:
      "数学や論理学を用いてシステムの仕様を記述し、その性質を厳密に推論・検証する技術と、その価値を保証の範囲と費用対効果の中で評価することを、案内役と話しながら知る。",
    timing: "ある程度の大きさのものを作ったら",
    title: "形式手法",
    under: [
      {
        id: "tc-formal-what-proved",
        lines: TECH_LESSON_LINES["tc-formal-what-proved"],
        summary:
          "証明されたという事実と現実において正しいことを混同せず、何をモデル化し、何を前提とし、どの範囲について何が保証されたのかを確かめることを、案内役と話しながら知る。",
        timing: "ある程度の大きさのものを作ったら",
        title: "何を証明したのか",
      },
      {
        id: "tc-formal-spec-verification",
        summary:
          "システムの仕様を数学的に記述し、その仕様が求める性質を満たすかを検証する方法を学ぶ。自分のアプリケーションの小さな機能を一つ選び、守るべきことを仕様として書き出してみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "形式仕様・形式検証",
      },
      {
        id: "tc-formal-properties",
        summary:
          "常に守るべき性質（不変条件）、悪い状態に陥らないこと（安全性）、望ましい状態にいずれ到達すること（活性）の違いを学ぶ。身近なシステムについて、それぞれの例を一つずつ挙げてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "不変条件・安全性・活性",
      },
      {
        id: "tc-formal-pre-post",
        summary:
          "処理を実行する前に成り立つべき条件（事前条件）と、実行した後に成り立つべき条件（事後条件）を学ぶ。自分で書いた関数に、二つの条件を書き添えてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "事前条件・事後条件",
      },
      {
        id: "tc-formal-model-checking",
        summary:
          "システムが取り得る状態や振る舞いを探索し、性質に違反する場合がないかを調べる方法を学ぶ。違反が見つかったときに示される反例を読んでみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "モデル検査",
      },
      {
        id: "tc-formal-theorem-proving",
        summary:
          "論理的な推論を積み重ねて、命題が成り立つことを示す方法を学ぶ。証明支援系で、簡単な命題を一つ証明してみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "定理証明",
      },
      {
        id: "tc-formal-tla",
        summary:
          "並行処理や分散システムなどの仕様を記述し、モデル検査で確かめるための言語 TLA+ を学ぶ。公式サイトの例を動かし、複数の処理が同時に動くときの振る舞いを確かめる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "TLA+",
      },
      {
        id: "tc-formal-alloy",
        summary:
          "関係や制約をモデル化し、反例を探索するための言語 Alloy を学ぶ。権限やデータの関係を小さくモデル化し、意図しない状態が見つかるかを試してみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "Alloy",
      },
      {
        id: "tc-formal-lean",
        summary:
          "定理証明や数学的な形式化に使われる言語 Lean を学ぶ。『Theorem Proving in Lean 4』を読み進め、簡単な証明を書いてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "Lean",
      },
      {
        id: "tc-formal-dafny",
        summary:
          "プログラムと仕様を一緒に書き、プログラムが仕様を満たすことを検証できる言語 Dafny を学ぶ。公式チュートリアルに沿って、事前条件と事後条件を持つ関数を書いて検証する。",
        timing: "ある程度の大きさのものを作ったら",
        title: "Dafny",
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
