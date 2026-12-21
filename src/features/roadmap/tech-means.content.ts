import type { OutlineEntry } from "./outline.ts";
import { TECH_LESSON_LINES } from "./tech-lessons.content.ts";

/**
 * The fields under 手段駆動, each with the items listed under it. An item
 * listed under several parents is written once, under one of them, and
 * referenced by its id under the others.
 */
export const TECH_MEANS_OUTLINE: readonly OutlineEntry[] = [
  {
    id: "tm-frontend",
    lines: TECH_LESSON_LINES["tm-frontend"],
    summary:
      "ブラウザで動き、利用者が直接操作する部分を作る分野のことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "フロントエンド",
    under: [
      {
        id: "tm-fe-html",
        summary:
          "ページの内容と構造を HTML で書いてみる。見出しやリストなど、意味に合った要素を選ぶと、読み上げや検索にも伝わる。",
        timing: "いつでも",
        title: "HTML",
      },
      {
        id: "tm-fe-css",
        summary:
          "CSS で色や配置、文字の大きさを整える。画面の幅が変わっても崩れないレイアウトの組み方を学ぶ。",
        timing: "HTML を書いたら",
        title: "CSS",
      },
      {
        id: "tm-fe-js",
        summary:
          "JavaScript で、ボタンを押したときの動きや、画面の書き換えを作ってみる。ブラウザで動くプログラムの基本が分かる。",
        timing: "HTML を書いたら",
        title: "JavaScript",
      },
      { also: "tm-fe-ts" },
      {
        id: "tm-fe-browser",
        summary:
          "ブラウザがページを受け取ってから画面に表示するまでに何をしているのかを調べる。開発者ツールで実際の動きを確かめてみる。",
        timing: "いつでも",
        title: "ブラウザの仕組み",
      },
      {
        id: "tm-fe-ui",
        lines: TECH_LESSON_LINES["tm-fe-ui"],
        summary:
          "UI ライブラリやフレームワークの使い方より、それがどんな課題を解決するために生まれたのかを意識することと、フレームワークの機能の一部はブラウザが本来持つ機能を抽象化したもので、Web 標準だけで実現できることもあることを、案内役と話しながら知る。",
        timing: "JavaScript に慣れたら",
        title: "UIライブラリ・フレームワーク",
        under: [
          {
            id: "tm-fe-react",
            summary:
              "React で、画面を部品に分けて組み立ててみる。状態が変わると表示がどう更新されるのかを確かめる。",
            timing: "いつでも",
            title: "React",
          },
          {
            id: "tm-fe-vue",
            summary:
              "Vue で、画面を部品に分けて組み立ててみる。テンプレートとデータのつながり方を確かめる。",
            timing: "いつでも",
            title: "Vue",
          },
          {
            id: "tm-fe-svelte",
            summary:
              "Svelte で、画面を部品に分けて組み立ててみる。ほかの道具と書き方や考え方がどう違うのかを比べてみる。",
            timing: "いつでも",
            title: "Svelte",
          },
          {
            id: "tm-fe-angular",
            summary:
              "Angular で、画面を部品に分けて組み立ててみる。画面の部品だけでなく、通信や画面遷移の道具まで一式そろっていることを確かめる。",
            timing: "いつでも",
            title: "Angular",
          },
          {
            id: "tm-fe-solid",
            summary:
              "Solid の公式チュートリアルで、画面を部品に分けて組み立ててみる。状態が変わったときに、部品全体ではなく変わった箇所だけが更新される細粒度リアクティビティを確かめる。",
            timing: "いつでも",
            title: "Solid",
          },
          {
            id: "tm-fe-preact",
            summary:
              "Preact の公式チュートリアルで、画面を部品に分けて組み立ててみる。React と同じ書き方で動くところと、互換性の境界になるところを確かめる。",
            timing: "いつでも",
            title: "Preact",
          },
          {
            id: "tm-fe-qwik",
            summary:
              "Qwik の公式チュートリアルで、画面を部品に分けて組み立ててみる。サーバーで描画した状態をブラウザで作り直さずに続きから動かす Resumability を確かめる。",
            timing: "いつでも",
            title: "Qwik",
          },
          {
            id: "tm-fe-lit",
            summary:
              "Lit の公式チュートリアルで、Web Components として動く部品を作ってみる。作った部品を、ほかのフレームワークの画面の中でも使えるかを確かめる。",
            timing: "いつでも",
            title: "Lit",
          },
          {
            id: "tm-fe-alpine",
            summary:
              "Alpine.js の公式ドキュメントに沿って、既存の HTML に属性を書き足して、開閉や切り替えのような小さな動きを付けてみる。画面全体をフレームワークで作らなくても動きを足せることを確かめる。",
            timing: "いつでも",
            title: "Alpine.js",
          },
        ],
      },
      {
        id: "tm-fe-webapp",
        lines: TECH_LESSON_LINES["tm-fe-webapp"],
        summary:
          "UI を構築するだけでなくアプリケーション全体の問題を扱うフレームワークと、フレームワークを使うことは他者が行った設計上の意思決定を引き受けることでもあることを、案内役と話しながら知る。",
        timing: "UIライブラリ・フレームワークに触れたら",
        title: "Webアプリケーションフレームワーク",
        under: [
          {
            id: "tm-fe-nextjs",
            summary:
              "Next.js の公式チュートリアルでアプリケーションを作ってみる。React Server Components で、どのコードがサーバーで動き、どのコードがブラウザで動くのかという境界を確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "Next.js",
          },
          {
            id: "tm-fe-nuxt",
            summary:
              "Nuxt の公式チュートリアルで、Vue を基盤にしたアプリケーションを作ってみる。画面遷移やデータの取得を、フレームワークがどう引き受けているかを確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "Nuxt",
          },
          {
            id: "tm-fe-sveltekit",
            summary:
              "SvelteKit の公式チュートリアルで、Svelte を基盤にしたアプリケーションを作ってみる。画面遷移やデータの取得、フォームの送信をどう書くかを確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "SvelteKit",
          },
          {
            id: "tm-fe-react-router",
            summary:
              "React Router の公式チュートリアルで、画面遷移とデータの取得、フォームの送信を組み合わせたアプリケーションを作ってみる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "React Router",
          },
          {
            id: "tm-fe-tanstack-start",
            summary:
              "TanStack Start の公式ドキュメントに沿ってアプリケーションを作ってみる。型安全なルーティングとサーバー関数で、画面とサーバーの処理をどうつなぐかを確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "TanStack Start",
          },
          {
            id: "tm-fe-remix3",
            summary:
              "Remix 3 の公式ドキュメントに沿ってアプリケーションを作ってみる。Web 標準を土台にした考え方と、ほかのフレームワークとは異なる画面の更新のしかたを確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "Remix 3",
          },
          {
            id: "tm-fe-astro",
            summary:
              "Astro の公式チュートリアルでサイトを作ってみる。ページの大部分を HTML のまま届け、動きが必要な部分だけで JavaScript を動かす Islands Architecture を確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "Astro",
          },
          {
            id: "tm-fe-qwik-city",
            summary:
              "Qwik City の公式ドキュメントに沿ってアプリケーションを作ってみる。Resumability を土台に、画面遷移やデータの取得をどう扱うかを確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "Qwik City",
          },
          {
            id: "tm-fe-fresh",
            summary:
              "Fresh の公式ドキュメントに沿って、Deno で動くアプリケーションを作ってみる。動きが必要な部分だけをブラウザで動かす Islands Architecture を確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "Fresh",
          },
        ],
      },
      {
        id: "tm-fe-hypermedia",
        lines: TECH_LESSON_LINES["tm-fe-hypermedia"],
        summary:
          "リンクやフォーム、サーバーから返す HTML といった Web 本来の仕組みから開発を考えることと、フレームワークが提供しているものとブラウザがもともと提供しているものを区別することを、案内役と話しながら知る。",
        timing: "JavaScript に慣れたら",
        title: "HTML・ハイパーメディア中心の開発",
        under: [
          {
            id: "tm-fe-vanilla-js",
            summary:
              "ライブラリを使わずに、JavaScript だけで画面に小さな動きを付けてみる。ブラウザが本来持っている機能で、どこまでできるのかを確かめる。",
            timing: "いつでも",
            title: "Vanilla JavaScript",
          },
          {
            id: "tm-fe-web-components",
            summary:
              "Custom Elements や Shadow DOM を使って、ブラウザ標準の仕組みだけで部品を作ってみる。作った部品をほかのページでも使えるかを確かめる。",
            timing: "いつでも",
            title: "Web Components",
          },
          {
            id: "tm-fe-htmx",
            summary:
              "htmx の公式ドキュメントに沿って、サーバーから返した HTML で画面の一部を書き換えてみる。JSON を受け取って画面を組み立てる場合と、書くコードがどう違うかを比べる。",
            timing: "いつでも",
            title: "htmx",
          },
          {
            id: "tm-fe-datastar",
            summary:
              "Datastar の公式ドキュメントに沿って、サーバーから SSE で送った内容で画面を更新してみる。サーバー駆動の画面とリアクティビティがどう組み合わさるかを確かめる。",
            timing: "いつでも",
            title: "Datastar",
          },
          {
            id: "tm-fe-jquery",
            summary:
              "jQuery で、DOM を直接選んで書き換える動きを作ってみる。今のフレームワークが生まれる前に、フロントエンド開発がどう行われていたのかを知る。",
            timing: "いつでも",
            title: "jQuery",
          },
        ],
      },
      {
        id: "tm-fe-web-standards",
        lines: TECH_LESSON_LINES["tm-fe-web-standards"],
        summary:
          "Web 標準が複数の団体によって策定されていることと、仕様に書かれていること、実装されていること、利用者の環境で使えることがそれぞれ異なることを、案内役と話しながら知る。",
        timing: "HTML を書いたら",
        title: "Web標準",
        under: [
          {
            id: "tm-fe-w3c",
            summary:
              "Web の多くの仕様を策定している W3C の活動と、仕様が勧告に至るまでの段階を調べる。",
            timing: "HTML を書いたら",
            title: "W3C",
          },
          {
            id: "tm-fe-whatwg",
            summary:
              "HTML や DOM などの仕様を Living Standard として更新し続けている WHATWG の進め方を調べる。",
            timing: "HTML を書いたら",
            title: "WHATWG",
          },
          {
            id: "tm-fe-tc39",
            summary:
              "JavaScript の仕様 ECMAScript を策定する Ecma International の TC39 と、提案が採用されるまでの段階を調べる。",
            timing: "HTML を書いたら",
            title: "Ecma International・TC39",
          },
          {
            id: "tm-fe-ietf",
            summary:
              "HTTP など通信の仕様を RFC として定める IETF の活動を調べ、RFC を一つ読んでみる。",
            timing: "HTML を書いたら",
            title: "IETF・RFC",
          },
          {
            id: "tm-fe-html-ls",
            summary:
              "HTML Living Standard で、普段使っている要素の定義を一つ読んでみる。",
            timing: "HTML を書いたら",
            title: "HTML Living Standard",
          },
          {
            id: "tm-fe-css-specs",
            summary:
              "CSS の仕様が多くのモジュールに分かれていることと、それぞれの策定段階を調べる。",
            timing: "HTML を書いたら",
            title: "CSS Specifications",
          },
          {
            id: "tm-fe-dom-standard",
            summary:
              "DOM Standard で、要素やイベントの扱いがどう定義されているかを読んでみる。",
            timing: "HTML を書いたら",
            title: "DOM Standard",
          },
          {
            id: "tm-fe-wpt",
            summary:
              "ブラウザ間の相互運用性を確かめる Web Platform Tests で、ある機能のテスト結果を見てみる。",
            timing: "HTML を書いたら",
            title: "Web Platform Tests",
          },
          {
            id: "tm-fe-baseline",
            summary:
              "Baseline で、使いたい機能がどのブラウザで使えるようになっているかを確かめる。仕様にあることと、利用者の環境で使えることの違いを知る。",
            timing: "HTML を書いたら",
            title: "Baseline・ブラウザ互換性",
          },
        ],
      },
      {
        id: "tm-fe-a11y",
        lines: TECH_LESSON_LINES["tm-fe-a11y"],
        summary:
          "機能が存在することと利用できることは異なり、アクセシビリティは善意ではなくソフトウェアの価値を届けるための品質の一つであることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "Webアクセシビリティ",
        under: [
          {
            id: "tm-fe-a11y-wcag",
            lines: TECH_LESSON_LINES["tm-fe-a11y-wcag"],
            summary:
              "WCAG が判断のための達成基準を提供することと、規格への適合と利用者が目的を達成できることは同じではないことを、案内役と話しながら知る。",
            timing: "画面を作れるようになったら",
            title: "WCAGと適合性",
          },
          {
            id: "tm-fe-a11y-semantics",
            lines: TECH_LESSON_LINES["tm-fe-a11y-semantics"],
            summary:
              "見た目としてボタンに見えるものとボタンとして機能するものは異なり、ARIA で伝えた役割に対応する振る舞いは開発者が実現する必要があることを、案内役と話しながら知る。",
            timing: "画面を作れるようになったら",
            title: "セマンティクスとWAI-ARIA",
          },
          {
            id: "tm-fe-a11y-tree",
            lines: TECH_LESSON_LINES["tm-fe-a11y-tree"],
            summary:
              "ブラウザが支援技術のために意味や構造を変換したアクセシビリティツリーと、それが想定どおりに見えることと実際に操作できることは同じではないことを、案内役と話しながら知る。",
            timing: "画面を作れるようになったら",
            title: "アクセシビリティツリー",
          },
          {
            id: "tm-fe-a11y-testing",
            lines: TECH_LESSON_LINES["tm-fe-a11y-testing"],
            summary:
              "自動検査で問題が検出されなかったことはすべての問題がないことを意味せず、何を確認できていないのかを把握して改善につなげることを、案内役と話しながら知る。",
            timing: "画面を作れるようになったら",
            title: "アクセシビリティの検証",
          },
          {
            id: "tm-fe-a11y-structure",
            lines: TECH_LESSON_LINES["tm-fe-a11y-structure"],
            summary:
              "アクセシビリティを個人の規律だけに依存させず、コンポーネントや Lint、CI などの仕組みで望ましい実装を選びやすくすることと、その境界を、案内役と話しながら知る。",
            timing: "画面を作れるようになったら",
            title: "アクセシビリティを構造で担保する",
          },
          {
            id: "tm-fe-wai",
            summary:
              "W3C WAI の資料で、アクセシビリティに関する規格やガイドラインの全体像を知る。",
            timing: "いつでも",
            title: "W3C WAI",
          },
          {
            id: "tm-fe-wcag22",
            summary:
              "WCAG 2.2 の達成基準を一つ選び、Understanding 文書で目的と例を読んでみる。",
            timing: "画面を作れるようになったら",
            title: "WCAG 2.2",
          },
          {
            id: "tm-fe-wcag3",
            summary:
              "策定中の WCAG 3 の紹介を読み、WCAG 2 と何が変わろうとしているのかを知る。現行の規格として扱わない。",
            timing: "画面を作れるようになったら",
            title: "WCAG 3",
          },
          {
            id: "tm-fe-jis-x8341",
            summary:
              "日本の規格 JIS X 8341-3 と WCAG の版の対応関係を、WAIC などの公式情報で確かめる。",
            timing: "画面を作れるようになったら",
            title: "JIS X 8341-3",
          },
          {
            id: "tm-fe-wai-aria",
            summary:
              "WAI-ARIA の仕様で、ロールや状態、プロパティがどう定義されているかを読んでみる。",
            timing: "画面を作れるようになったら",
            title: "WAI-ARIA",
          },
          {
            id: "tm-fe-apg",
            summary:
              "ARIA Authoring Practices Guide で、タブやダイアログなどの部品の実装パターンとキーボード操作を確かめる。",
            timing: "画面を作れるようになったら",
            title: "ARIA Authoring Practices Guide",
          },
          {
            id: "tm-fe-aam",
            summary:
              "HTML の要素がアクセシビリティ API の何に対応するのかを、Accessibility API Mappings で調べる。",
            timing: "画面を作れるようになったら",
            title: "Accessibility API Mappings",
          },
          {
            id: "tm-fe-atag-uaag",
            summary:
              "作成ツールのための ATAG と、ブラウザなどのための UAAG が何を対象にしているのかを知る。",
            timing: "画面を作れるようになったら",
            title: "ATAG・UAAG",
          },
          {
            id: "tm-fe-accname",
            summary:
              "要素のアクセシブルな名前がどう計算されるのかを学び、アイコンだけのボタンに名前が付いているかを確かめる。",
            timing: "画面を作れるようになったら",
            title: "Accessible Name",
          },
          {
            id: "tm-fe-keyboard-focus",
            summary:
              "キーボードだけで自分の画面を操作し、フォーカスの順序や見え方、モーダルの中へのフォーカスの閉じ込めを確かめる。",
            timing: "画面を作れるようになったら",
            title: "キーボード操作・フォーカス管理",
          },
          {
            id: "tm-fe-screen-reader",
            summary:
              "OS に入っているスクリーンリーダーで、自分の画面を読み上げて操作してみる。",
            timing: "画面を作れるようになったら",
            title: "スクリーンリーダー",
          },
          {
            id: "tm-fe-contrast",
            summary:
              "文字と背景のコントラスト比を測り、色だけで情報を区別している所がないかを確かめる。",
            timing: "画面を作れるようになったら",
            title: "コントラスト・色覚特性",
          },
          {
            id: "tm-fe-reflow",
            summary:
              "画面を拡大したり文字サイズを大きくしたりして、内容が欠けたり横に溢れたりしないかを確かめる。",
            timing: "画面を作れるようになったら",
            title: "リフロー・文字サイズ",
          },
          {
            id: "tm-fe-motion-prefs",
            summary:
              "動きを減らす設定などの利用者の設定を読み取り、アニメーションを控えるようにしてみる。",
            timing: "画面を作れるようになったら",
            title: "モーション・ユーザー設定",
          },
          {
            id: "tm-fe-forms-errors",
            summary:
              "フォームの入力欄に名前と説明を付け、エラーをどこに何が起きたのか分かる形で伝えてみる。",
            timing: "画面を作れるようになったら",
            title: "フォーム・エラーメッセージ",
          },
          {
            id: "tm-fe-axe",
            summary:
              "axe-core で、自分の画面を自動検査してみる。検出されたものと、検査できないものを分けて考える。",
            timing: "画面を作れるようになったら",
            title: "axe-core",
          },
          {
            id: "tm-fe-lighthouse",
            summary:
              "Lighthouse のアクセシビリティ監査を実行し、点数ではなく個々の指摘の内容を読む。",
            timing: "画面を作れるようになったら",
            title: "Lighthouse",
          },
          {
            id: "tm-fe-a11y-audit",
            summary:
              "WAI の評価方法などを参考に、自分の画面のアクセシビリティを手順に沿って試験してみる。",
            timing: "画面を作れるようになったら",
            title: "アクセシビリティ試験",
          },
        ],
      },
      {
        id: "tm-fe-perf",
        summary:
          "ページが表示されるまでの時間や、操作への反応の速さを測る。何が遅くしているのかを調べ、改善してみる。",
        timing: "画面を作れるようになったら",
        title: "Webパフォーマンス",
      },
      {
        id: "tm-fe-security",
        summary:
          "入力欄から悪意のあるスクリプトを埋め込まれるなど、Webの画面で起こりやすい攻撃を知る。自分の画面で防げているかを確かめる。",
        timing: "画面を作れるようになったら",
        title: "Webセキュリティ",
      },
      {
        id: "tm-fe-wasm",
        summary:
          "C や Rust などで書いたプログラムを、ブラウザの中で動かす WebAssembly を試す。JavaScript だけでは重い処理をどう速くできるのかを確かめる。",
        timing: "JavaScript に慣れたら",
        title: "WebAssembly",
      },
      {
        id: "tm-fe-test",
        summary:
          "画面の部品や操作の流れを、自動で確かめるテストを書いてみる。変更したときに、前と同じように動くかをすぐに確かめられるようになる。",
        timing: "画面を作れるようになったら",
        title: "フロントエンドテスト",
      },
      {
        id: "tm-fe-architecture",
        lines: TECH_LESSON_LINES["tm-fe-architecture"],
        summary:
          "フロントエンドの責務をどのような単位で分割するのかという設計思想と、利用するフレームワークの設計思想がアーキテクチャに与える影響を、案内役と話しながら知る。",
        timing: "ある程度の大きさのものを作ったら",
        title: "フロントエンドアーキテクチャ",
        under: [
          {
            id: "tm-fe-package-by-layer",
            summary:
              "components、hooks、api のように、コードを技術的な役割ごとにディレクトリへ分ける構成を学ぶ。一つの機能を変更するとき、いくつのディレクトリを触ることになるかを確かめる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Package by Layer",
          },
          {
            id: "tm-fe-package-by-feature",
            summary:
              "注文や検索のように、機能ごとにコードをまとめる構成を学ぶ。複数の機能が使う部品をどこに置くかを考えてみる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Package by Feature",
          },
          {
            id: "tm-fe-vsa",
            links: [
              {
                label: "Vertical Slice Architecture（Jimmy Bogard）",
                url: "https://www.jimmybogard.com/vertical-slice-architecture/",
              },
            ],
            summary:
              "Jimmy Bogard が提唱した、ユースケースごとに入力から出力までの処理を縦に切り出してまとめる構成を学ぶ。レイヤーごとに分けた場合と、変更の単位がどう変わるかを比べる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Vertical Slice Architecture",
          },
          {
            id: "tm-fe-fsd",
            links: [
              {
                label: "Feature-Sliced Design 公式ドキュメント",
                url: "https://feature-sliced.design/",
              },
            ],
            summary:
              "レイヤーとスライスによる分割、公開 API、依存方向の制約を組み合わせたフロントエンドの方法論を学ぶ。公式ドキュメントのレイヤーの規則を読み、小さなアプリで試してみる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Feature-Sliced Design",
          },
          {
            id: "tm-fe-fvsa",
            lines: TECH_LESSON_LINES["tm-fe-fvsa"],
            links: [
              {
                label:
                  "Functional Vertical Slice Architecture というフロントエンドアーキテクチャのすすめ",
                url: "https://zenn.dev/imaimai17468/articles/c786a7991bc272",
              },
            ],
            summary:
              "配置はColocation、依存関係はLayering、振る舞いはFunctional Core, Imperative Shellという異なる原則を組み合わせた設計と、既存のアーキテクチャを組み合わせたり捨てたりする選択肢があることを、案内役と話しながら知る。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Functional Vertical Slice Architecture",
          },
          {
            id: "tm-fe-mvc-mvvm",
            summary:
              "画面の表示、状態、操作の処理を分けるMVCとMVVMのパターンを学ぶ。使っているフレームワークのどの仕組みが、どの役割に当たるのかを考えてみる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "MVC・MVVM",
          },
        ],
      },
      {
        id: "tm-fe-mechanism",
        lines: TECH_LESSON_LINES["tm-fe-mechanism"],
        summary:
          "仮想 DOM や Signal、宣言的であることといった、技術が掲げる特徴や思想だけでなく、その思想が実装の構造にどこまで反映され、技術が何を可能にし、何を制約し、何を保証しているのかを見ることを、案内役と話しながら知る。",
        timing: "フレームワークを比べるとき",
        title: "ラベルよりも仕組みを見る",
      },
      {
        id: "tm-fe-declarative",
        lines: TECH_LESSON_LINES["tm-fe-declarative"],
        summary:
          "宣言的 UI がどのような画面であってほしいのかを記述する考え方であることと、React を使っているだけでアプリケーション全体が宣言的に設計されるわけではなく、useEffect の使い方のように構造が守らない領域もあることを、案内役と話しながら知る。",
        timing: "UIライブラリ・フレームワークを使ってみたら",
        title: "宣言は願望である",
      },
      {
        id: "tm-fe-reactive",
        lines: TECH_LESSON_LINES["tm-fe-reactive"],
        summary:
          "状態の変更と画面の更新は本来別の操作で、必要なときに明示的に画面を更新する設計でも UI は成り立つことと、自動的なリアクティビティを採用することにも採用しないことにも、それぞれ引き受ける責任があることを、案内役と話しながら知る。",
        timing: "UIライブラリ・フレームワークを使ってみたら",
        title: "リアクティブでなくてもいい",
      },
      {
        id: "tm-fe-predict",
        lines: TECH_LESSON_LINES["tm-fe-predict"],
        summary:
          "画面がどのような条件で更新されるのかを、限られた範囲のコードから理解できるようにすることと、TypeScript の any を明示的に書くように、保証から外れる箇所を見える形にしておく設計を、案内役と話しながら知る。",
        timing: "UIライブラリ・フレームワークを使ってみたら",
        title: "更新を予測できるか？",
      },
      {
        id: "tm-fe-inside",
        lines: TECH_LESSON_LINES["tm-fe-inside"],
        summary:
          "「Rust で実装されているから速い」「React と互換性があるから同じように使える」といった言葉より、どのような設計で性能が出ているのか、同じ名前の API が同じ意味を持つのかを確かめることと、技術の新しさを技術選定の根拠にしないことを、案内役と話しながら知る。",
        timing: "新しい技術を見かけたとき",
        title: "技術の中身を見る",
      },
      {
        id: "tm-fe-selection",
        lines: TECH_LESSON_LINES["tm-fe-selection"],
        summary:
          "フレームワークの制約が、レンダリングの一貫性やデータの整合性などを保証するために存在している場合があることと、技術を選ぶときは、得られるものと失われるもの、引き受けるトレードオフを理解することを、案内役と話しながら知る。",
        timing: "技術を選ぶとき",
        title: "技術選定を目的にしない",
      },
      {
        id: "tm-fe-sharing",
        lines: TECH_LESSON_LINES["tm-fe-sharing"],
        summary:
          "共通化は複数の実装の間に新たな依存関係を作る行為でもあることと、共通化するべきなのは、現在の実装が似ているものではなく、同じ理由で変更されるべきものであることを、案内役と話しながら知る。",
        timing: "似たコードをまとめようとするとき",
        title: "共通化の罠",
      },
    ],
  },
  {
    id: "tm-uiux",
    lines: TECH_LESSON_LINES["tm-uiux"],
    summary:
      "UI/UX がデザイナーだけでなくエンジニアも学び、互いの専門性を持ち寄って体験を設計する分野であること、個々の画面の美しさに加えてプロダクト全体のトーン＆マナーに目を向け、その判断基準をデザインシステムで共有すること、「直感的」かどうかは誰にとってどんな文脈で使うのかで変わること、モーダルという言葉が画面中央の見た目の名前ではなく他の操作を制限する振る舞いを表すように、UI を役割や振る舞いで理解すること、技術的に正しく動くことと人間にとって適切に機能することは別であることを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "UI/UX",
    under: [
      {
        id: "tm-ux-ui",
        lines: TECH_LESSON_LINES["tm-ux-ui"],
        summary:
          "UI は情報の重要度や操作できるものを視覚的な構造として表現する仕事であり、見栄えが整っていることと分かりやすいことは同じではなく、静止画では見えない状態まで考えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "UIデザイン",
        under: [
          {
            id: "tm-ux-hierarchy",
            summary:
              "余白や大きさ、並び順で、どの情報を先に認識してほしいのかを表す視覚階層とレイアウトを学ぶ。自分の画面で、最初に目に入るものが意図どおりかを確かめる。",
            timing: "いつでも",
            title: "視覚階層・レイアウト",
          },
          {
            id: "tm-ux-type-color",
            summary:
              "文字の大きさや太さ、行間、色の組み合わせで、情報の関係や重要度を伝える方法を学ぶ。文字の読みやすさと色のコントラストを確かめる。",
            timing: "いつでも",
            title: "タイポグラフィ・配色",
          },
          {
            id: "tm-ux-figma",
            summary:
              "Figma で、画面の構成を作ってみる。操作中や失敗時、空の状態など、静止画の一枚では見えない状態も描いてみる。",
            timing: "いつでも",
            title: "Figma",
          },
        ],
      },
      {
        id: "tm-ux-ux",
        summary:
          "使う人が何をしたくて、どんな場面で使うのかを調べてから画面を考える。身近な人に自分の作った画面を使ってもらい、どこで迷ったのかを聞いてみる。",
        timing: "いつでも",
        title: "UXデザイン",
      },
      {
        id: "tm-ux-ia",
        summary:
          "画面に載せる情報を分類し、どの順に並べ、どこから辿れるようにするのかを決める。よく使うサイトのメニューを書き出して、情報がどう分けられているのかを調べてみる。",
        timing: "いつでも",
        title: "情報設計",
      },
      {
        id: "tm-ux-a11y",
        lines: TECH_LESSON_LINES["tm-ux-a11y"],
        summary:
          "利用できるかどうかは人の特性だけでなく環境や設計との関係で決まることと、誰を利用者として想定し誰が意思決定に参加できているのかを問い直すことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "アクセシビリティとインクルーシブデザイン",
        under: [
          {
            id: "tm-ux-universal",
            summary:
              "年齢や能力、状況にかかわらず使いやすいことを目指すユニバーサルデザインの原則を学ぶ。",
            timing: "いつでも",
            title: "ユニバーサルデザイン",
          },
          {
            id: "tm-ux-inclusive",
            summary:
              "これまで想定されてこなかった人を設計の過程に含めるインクルーシブデザインの考え方を学ぶ。自分の設計の前提になっている利用者像を書き出してみる。",
            timing: "いつでも",
            title: "インクルーシブデザイン",
          },
          {
            id: "tm-ux-participatory",
            summary:
              "当事者に設計や評価へ参加してもらい、ユーザビリティを評価する方法を学ぶ。",
            timing: "いつでも",
            title: "当事者参加・ユーザビリティ評価",
          },
        ],
      },
      { also: "tm-fe-a11y" },
      {
        id: "tm-ux-interaction",
        summary:
          "ボタンを押したときの反応や、画面の切り替わり方など、操作と結果のつながりを設計する。モーダルのように、見た目ではなく振る舞いで部品を見分けて、使う場面を考えてみる。",
        timing: "画面を作れるようになったら",
        title: "インタラクションデザイン",
      },
      {
        id: "tm-ux-research",
        lines: TECH_LESSON_LINES["tm-ux-research"],
        summary:
          "作り手が理解できることと利用者が理解できることは異なり、要望をそのまま実装するのではなく、発言と行動の両方を観察して何を解決するべきかを捉えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ユーザーリサーチ・評価",
        under: [
          {
            id: "tm-ux-interview",
            summary:
              "利用者に話を聞き、実際に使っている様子を観察してみる。発言と行動の違いから、何を解決するべきかを考える。",
            timing: "いつでも",
            title: "ユーザーインタビュー・観察",
          },
          {
            id: "tm-ux-prototyping",
            summary:
              "作り込む前に、紙や簡単な画面で試作品を作り、使ってもらって確かめる。仮説を安く確かめ直せる方法を考える。",
            timing: "いつでも",
            title: "プロトタイピング",
          },
          {
            id: "tm-ux-usability-test",
            summary:
              "利用者に課題を渡して画面を使ってもらい、どこで迷うのかを観察するユーザビリティテストを行ってみる。",
            timing: "画面を作れるようになったら",
            title: "ユーザビリティテスト",
          },
        ],
      },
      {
        id: "tm-ux-design-system",
        lines: TECH_LESSON_LINES["tm-ux-design-system"],
        summary:
          "デザインシステムは見た目を統一する部品集というより、複数の作り手が共通の判断を行うための仕組みであり、変更や例外、廃止の運用も設計の一部であることを、案内役と話しながら知る。",
        timing: "画面を作れるようになったら",
        title: "デザインシステム",
        under: [
          {
            id: "tm-ux-tokens",
            summary:
              "色や余白、文字の大きさを、意味を持った名前の値（デザイントークン）として定義してみる。値ではなく意味を共通化すると、変更がどう楽になるかを確かめる。",
            timing: "画面を作れるようになったら",
            title: "デザイントークン",
          },
          {
            id: "tm-ux-components",
            summary:
              "ボタンなどの部品を、用途に応じたバリアントを持つコンポーネントとして作ってみる。設定を増やしすぎると理解する費用が増えることを確かめる。",
            timing: "画面を作れるようになったら",
            title: "コンポーネント・バリアント",
          },
          {
            id: "tm-ux-storybook",
            summary:
              "Storybook で、部品をさまざまな状態ごとに並べて確かめられるようにしてみる。",
            timing: "画面を作れるようになったら",
            title: "Storybook",
          },
        ],
      },
    ],
  },
  {
    id: "tm-backend",
    lines: TECH_LESSON_LINES["tm-backend"],
    summary:
      "利用者から見えない部分で、現実のルールを扱い、異常が起きても正しく処理できる仕組みを作る分野のことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "バックエンド",
    under: [
      {
        id: "tm-be-lang",
        lines: TECH_LESSON_LINES["tm-be-lang"],
        summary:
          "バックエンドの言語を、学習の容易さや実行速度だけでなく型システムや並行処理、デプロイ方法なども見て選ぶことと、言語とフレームワークを切り分け、フレームワークが裏側で何を肩代わりしているのかを理解することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "プログラミング言語",
        under: [
          {
            id: "tm-be-go",
            summary:
              "Go で小さなサーバーを書いてみる。標準の機能だけでも多くのことができる言語だと分かる。",
            timing: "いつでも",
            title: "Go",
          },
          { also: "tm-be-rust" },
          {
            id: "tm-be-python",
            summary:
              "Python で小さなプログラムを書いてみる。短いコードで動くものを作りやすく、Web からデータ分析、機械学習まで使われている言語だと分かる。",
            timing: "いつでも",
            title: "Python",
          },
          {
            id: "tm-be-java",
            summary:
              "Java で小さなプログラムを書いてみる。大きなシステムで長く使われてきた言語の書き方に触れられる。",
            timing: "いつでも",
            title: "Java",
          },
          { also: "tm-be-kotlin" },
          { also: "tm-be-csharp" },
          {
            id: "tm-be-ruby",
            summary:
              "Ruby で小さなプログラムを書いてみる。読みやすさを大切にした書き方と、Web アプリケーションを素早く作るための道具に触れられる。",
            timing: "いつでも",
            title: "Ruby",
          },
          {
            id: "tm-be-php",
            summary:
              "PHP で小さな Web ページを動かしてみる。多くの Web サイトを支えてきた言語の書き方に触れられる。",
            timing: "いつでも",
            title: "PHP",
          },
          {
            id: "tm-fe-ts",
            summary:
              "JavaScript に型を足した TypeScript で書いてみる。値の種類の取り違えを動かす前に見つけられ、ブラウザでもサーバーでも同じ言語で書けることが分かる。",
            timing: "JavaScript に慣れたら",
            title: "TypeScript",
          },
        ],
      },
      {
        id: "tm-be-js-runtime",
        lines: TECH_LESSON_LINES["tm-be-js-runtime"],
        summary:
          "プログラミング言語とその言語を実行する環境は別であり、ランタイムの違いは実行速度だけでなく処理の単位やリソース管理、提供する API といった設計に関わる違いであることを、案内役と話しながら知る。",
        timing: "JavaScript に慣れたら",
        title: "JavaScriptランタイム",
        under: [
          {
            id: "tm-be-nodejs",
            summary:
              "Node.js の公式ドキュメントに沿って、小さな HTTP サーバーを動かしてみる。長い歴史の中で育ったエコシステムと、ブラウザにはないファイルやプロセスを扱う機能に触れる。",
            timing: "JavaScript に慣れたら",
            title: "Node.js",
          },
          {
            id: "tm-be-deno",
            summary:
              "Deno の公式ドキュメントに沿って、小さな HTTP サーバーを動かしてみる。ファイルやネットワークへのアクセスに許可が要る権限管理と、Web 標準の API を確かめる。",
            timing: "JavaScript に慣れたら",
            title: "Deno",
          },
          {
            id: "tm-be-bun",
            summary:
              "Bun の公式ドキュメントに沿って、小さな HTTP サーバーを動かしてみる。実行環境にパッケージ管理やテストの道具がまとまっていることを確かめる。",
            timing: "JavaScript に慣れたら",
            title: "Bun",
          },
          {
            id: "tm-be-workerd",
            summary:
              "Cloudflare Workers の基盤である workerd の上で、リクエストごとに処理を実行するアプリケーションを動かしてみる。長く起動し続けるサーバーとの違いを確かめる。",
            timing: "JavaScript に慣れたら",
            title: "workerd",
          },
        ],
      },
      {
        id: "tm-be-web-framework",
        lines: TECH_LESSON_LINES["tm-be-web-framework"],
        summary:
          "フレームワークによって提供する機能の範囲や設計上の規律が異なり、フレームワークが設計を制約することにも制約しないことにも価値と責任があることを、案内役と話しながら知る。",
        timing: "プログラミング言語に慣れたら",
        title: "Webフレームワーク・HTTPライブラリ",
        under: [
          {
            id: "tm-be-express",
            summary:
              "Express の公式ガイドに沿って、ルーティングとミドルウェアで小さな API を作ってみる。長く使われてきた JavaScript のフレームワークの書き方に触れる。",
            timing: "プログラミング言語に慣れたら",
            title: "Express",
          },
          {
            id: "tm-be-fastify",
            summary:
              "Fastify の公式ドキュメントに沿って、小さな API を作ってみる。スキーマによる入力の検証と、プラグインで機能を組み合わせる仕組みを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Fastify",
          },
          {
            id: "tm-be-nestjs",
            summary:
              "NestJS の公式ドキュメントに沿って、小さな API を作ってみる。TypeScript で規約、モジュール、依存性注入を使ってアプリケーションを組み立てる考え方を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "NestJS",
          },
          {
            id: "tm-be-hono",
            summary:
              "Hono の公式ドキュメントに沿って、小さな API を作ってみる。Web 標準を土台にして、異なる実行環境で同じコードが動くことを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Hono",
          },
          {
            id: "tm-be-elysia",
            summary:
              "Elysia の公式ドキュメントに沿って、小さな API を作ってみる。サーバーからクライアントまで型がつながるエンドツーエンドの型安全性と、Bun との関係を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Elysia",
          },
          {
            id: "tm-be-django",
            summary:
              "Django の公式チュートリアルで、データベースや管理画面まで含むアプリケーションを作ってみる。必要な機能がはじめからそろっている Batteries Included の考え方を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Django",
          },
          {
            id: "tm-be-flask",
            summary:
              "Flask の公式チュートリアルで、小さなアプリケーションを作ってみる。最小限の機能から始めて、必要なものを組み合わせていく設計を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Flask",
          },
          {
            id: "tm-be-fastapi",
            summary:
              "FastAPI の公式チュートリアルで、小さな API を作ってみる。型情報から入力の検証や API の仕様書が作られることを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "FastAPI",
          },
          {
            id: "tm-be-spring-boot",
            summary:
              "Spring Boot の公式ガイドで、小さな API を作ってみる。依存性注入を中心に大規模なアプリケーションを組み立てる考え方に触れる。",
            timing: "プログラミング言語に慣れたら",
            title: "Spring Boot",
          },
          {
            id: "tm-be-quarkus",
            summary:
              "Quarkus の公式ガイドで、小さな API を作ってみる。コンテナやクラウド環境での起動時間やメモリ消費を意識した Java の開発を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Quarkus",
          },
          {
            id: "tm-be-ktor",
            summary:
              "Ktor の公式ドキュメントに沿って、小さな API を作ってみる。Kotlin のコルーチンを使った非同期処理の書き方を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Ktor",
          },
          {
            id: "tm-be-aspnet-core",
            summary:
              "ASP.NET Core の公式チュートリアルで、小さな API を作ってみる。C# と .NET で Web アプリケーションを組み立てる仕組みに触れる。",
            timing: "プログラミング言語に慣れたら",
            title: "ASP.NET Core",
          },
          {
            id: "tm-be-rails",
            summary:
              "Ruby on Rails の公式ガイドで、小さなアプリケーションを作ってみる。設定より規約を優先する Convention over Configuration で、決まった形に沿うと書く量が減ることを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Ruby on Rails",
          },
          {
            id: "tm-be-sinatra",
            summary:
              "Sinatra の公式ドキュメントに沿って、小さなアプリケーションを作ってみる。最小限の機能から必要なものを組み合わせる設計を、Rails と比べてみる。",
            timing: "プログラミング言語に慣れたら",
            title: "Sinatra",
          },
          {
            id: "tm-be-laravel",
            summary:
              "Laravel の公式ドキュメントに沿って、小さなアプリケーションを作ってみる。PHP で必要な機能を統合的に提供するフレームワークの構成に触れる。",
            timing: "プログラミング言語に慣れたら",
            title: "Laravel",
          },
          {
            id: "tm-be-symfony",
            summary:
              "Symfony の公式ドキュメントに沿って、小さなアプリケーションを作ってみる。部品として個別にも使えるコンポーネントを組み合わせる構成を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Symfony",
          },
          {
            id: "tm-be-go-net-http",
            summary:
              "Go の標準ライブラリ net/http だけで、小さな HTTP サーバーを作ってみる。フレームワークに頼らずに、ルーティングやミドルウェアをどこまで書けるかを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "net/http（Go標準ライブラリ）",
          },
          {
            id: "tm-be-gin",
            summary:
              "Gin の公式ドキュメントに沿って、小さな API を作ってみる。net/http だけで書いた場合と、何が楽になり何が隠れるのかを比べる。",
            timing: "プログラミング言語に慣れたら",
            title: "Gin",
          },
          {
            id: "tm-be-echo",
            summary:
              "Echo の公式ドキュメントに沿って、小さな API を作ってみる。ルーティングやミドルウェア、入力の検証をどう提供しているかを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Echo",
          },
          {
            id: "tm-be-chi",
            summary:
              "chi の公式ドキュメントに沿って、小さな API を作ってみる。標準ライブラリの net/http と互換性を保ったまま、ミドルウェアを合成する仕組みを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "chi",
          },
          {
            id: "tm-be-axum",
            summary:
              "Axum の公式ドキュメントに沿って、小さな API を作ってみる。Rust の型システムと、Tower を使った処理の合成を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Axum",
          },
          {
            id: "tm-be-actix-web",
            summary:
              "Actix Web の公式ドキュメントに沿って、小さな API を作ってみる。Rust で Web サーバーを書くときの、Axum とは異なる書き方を比べる。",
            timing: "プログラミング言語に慣れたら",
            title: "Actix Web",
          },
          {
            id: "tm-be-rocket",
            summary:
              "Rocket の公式ガイドに沿って、小さな API を作ってみる。属性を使ってルーティングや入力の取り出しを宣言的に書く方法を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Rocket",
          },
        ],
      },
      {
        id: "tm-be-http",
        summary:
          "ブラウザとサーバーがやり取りする HTTP の仕組みを学ぶ。リクエストとレスポンスの中身を実際に見てみる。",
        timing: "いつでも",
        title: "HTTP",
      },
      {
        id: "tm-be-api",
        summary:
          "ほかのプログラムから使える API を設計して作ってみる。使う側にとって分かりやすい形を考える。",
        timing: "HTTP を学んだら",
        title: "API設計",
      },
      {
        id: "tm-be-db",
        lines: TECH_LESSON_LINES["tm-be-db"],
        summary:
          "データベースがデータを表現し、検索し、変更し、その整合性を維持する技術であることと、アプリケーションの都合だけでデータを設計せず、データの性質やアクセスパターンから適切なデータベースを選ぶことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "データベース",
        under: [
          {
            id: "tm-be-sql",
            summary:
              "SQL で、表からデータを取り出したり、集計したりしてみる。欲しいデータを、どう書けば正しく取り出せるのかを確かめる。",
            timing: "いつでも",
            title: "SQL",
          },
          {
            id: "tm-be-index",
            summary:
              "検索を速くするためのインデックスの仕組みを学ぶ。インデックスを付ける前と後で検索の速さを比べ、書き込みやストレージへの負担も確かめる。",
            timing: "SQL を書いたら",
            title: "インデックス",
          },
          {
            id: "tm-be-query-plan",
            summary:
              "データベースがクエリをどの順序で、どのインデックスを使って実行するのかを示す実行計画を読んでみる。同じ結果を返すクエリで、実行コストがどう違うかを比べる。",
            timing: "SQL を書いたら",
            title: "クエリ実行計画",
          },
          {
            id: "tm-be-acid",
            summary:
              "複数の更新を一つのまとまりとして扱うトランザクションと、原子性・一貫性・独立性・永続性（ACID）を学ぶ。途中で失敗したときに、更新がどう取り消されるかを確かめる。",
            timing: "SQL を書いたら",
            title: "トランザクション・ACID",
          },
          {
            id: "tm-be-isolation",
            summary:
              "同時に実行されるトランザクションが互いにどこまで影響するのかを決める分離レベルを学ぶ。二つの接続から同じデータを同時に更新し、分離レベルで結果がどう変わるかを確かめる。",
            timing: "トランザクションを学んだら",
            title: "トランザクション分離レベル",
          },
          {
            id: "tm-be-replication-sharding",
            summary:
              "データを複数のサーバーに複製するレプリケーションと、分けて置くシャーディングを学ぶ。それぞれが何を解決し、どんな問題を新しく生むのかを考える。",
            timing: "RDBMS に慣れたら",
            title: "レプリケーション・シャーディング",
          },
          {
            id: "tm-be-consistency",
            summary:
              "分散したデータが、いつ、どの程度そろって見えるのかを表す整合性モデルを学ぶ。強い整合性と結果整合性で、利用者に見えるものがどう違うかを考える。",
            timing: "RDBMS に慣れたら",
            title: "整合性モデル",
          },
          {
            id: "tm-be-rdbms",
            lines: TECH_LESSON_LINES["tm-be-rdbms"],
            summary:
              "リレーショナルデータベースはデータ同士の関係や満たすべき制約をデータベース自体に表現できることと、コードよりもデータのほうが長い寿命を持つ場合があることを、案内役と話しながら知る。",
            timing: "SQL を書いたら",
            title: "RDBMS",
            under: [
              {
                id: "tm-be-postgresql",
                summary:
                  "PostgreSQL の公式チュートリアルで、データベースを手元で動かしてみる。制約や豊富なデータ型、拡張機能でデータの性質を表現できることを確かめる。",
                timing: "SQL を書いたら",
                title: "PostgreSQL",
              },
              {
                id: "tm-be-mysql",
                summary:
                  "MySQL の公式チュートリアルで、データベースを手元で動かしてみる。広く使われてきたクライアント・サーバー型のデータベースの扱い方に触れる。",
                timing: "SQL を書いたら",
                title: "MySQL",
              },
              {
                id: "tm-be-mariadb",
                summary:
                  "MariaDB の公式ドキュメントに沿って、データベースを手元で動かしてみる。MySQL から分かれて発展したデータベースで、何が共通し何が異なるのかを確かめる。",
                timing: "SQL を書いたら",
                title: "MariaDB",
              },
              {
                id: "tm-be-sqlite",
                summary:
                  "SQLite で、サーバーを立てずにアプリケーションに組み込んだデータベースを使ってみる。一つのファイルにデータを保存する仕組みと、向いている場面を確かめる。",
                timing: "SQL を書いたら",
                title: "SQLite",
              },
              {
                id: "tm-be-sqlserver",
                summary:
                  "SQL Server の公式チュートリアルで、データベースを動かしてみる。Microsoft の製品群と組み合わせて使われるデータベースに触れる。",
                timing: "SQL を書いたら",
                title: "SQL Server",
              },
              {
                id: "tm-be-oracle",
                summary:
                  "Oracle Database の公式ドキュメントに沿って、データベースを動かしてみる。大規模な業務システムで長く使われてきたデータベースに触れる。",
                timing: "SQL を書いたら",
                title: "Oracle Database",
              },
              {
                id: "tm-be-distributed-sql",
                summary:
                  "CockroachDB や Spanner など、複数のサーバーに分散しながらリレーショナルモデルとトランザクションを扱うデータベースを学ぶ。分散環境で整合性を保つ仕組みと、その代わりに引き受けるものを考える。",
                timing: "RDBMS に慣れたら",
                title: "分散SQL（CockroachDB・Spannerなど）",
              },
            ],
          },
          {
            id: "tm-be-nosql",
            lines: TECH_LESSON_LINES["tm-be-nosql"],
            summary:
              "NoSQL という一つの設計思想があるわけではなく、データモデルごとに異なる問題を解決していることと、スキーマを強制しないこととスキーマが存在しないことは異なることを、案内役と話しながら知る。",
            timing: "RDBMS に慣れたら",
            title: "NoSQL",
            under: [
              {
                id: "tm-be-redis",
                summary:
                  "Redis の公式ドキュメントに沿って、キーを指定して値やデータ構造を読み書きしてみる。キャッシュとして使うときに、古いデータの扱いをどうするかを考える。",
                timing: "RDBMS に慣れたら",
                title: "Redis（キー・バリュー）",
              },
              {
                id: "tm-be-valkey",
                summary:
                  "Valkey の公式ドキュメントに沿って、キーを指定して値を読み書きしてみる。Redis から分かれて発展したデータベースで、何が共通しているのかを確かめる。",
                timing: "RDBMS に慣れたら",
                title: "Valkey（キー・バリュー）",
              },
              {
                id: "tm-be-mongodb",
                summary:
                  "MongoDB の公式チュートリアルで、関連する情報を一つのドキュメントにまとめて保存してみる。柔軟なスキーマと、スキーマを検証する仕組みの両方を確かめる。",
                timing: "RDBMS に慣れたら",
                title: "MongoDB（ドキュメント）",
              },
              {
                id: "tm-be-firestore",
                summary:
                  "Firestore の公式ドキュメントに沿って、ドキュメントとコレクションでデータを保存してみる。どのような取り出し方を想定してデータを並べるかを考える。",
                timing: "RDBMS に慣れたら",
                title: "Firestore（ドキュメント）",
              },
              {
                id: "tm-be-dynamodb",
                summary:
                  "DynamoDB の公式ドキュメントに沿って、キーを中心にデータを保存してみる。先にアクセスパターンを決めてからテーブルを設計する考え方を確かめる。",
                timing: "RDBMS に慣れたら",
                title: "DynamoDB（キー・バリュー／ドキュメント）",
              },
              {
                id: "tm-be-cassandra",
                summary:
                  "Cassandra の公式ドキュメントに沿って、データを保存してみる。分散環境でのデータの配置と、アクセスパターンを前提にしたデータ設計を確かめる。",
                timing: "RDBMS に慣れたら",
                title: "Cassandra（ワイドカラム）",
              },
              {
                id: "tm-be-neo4j",
                summary:
                  "Neo4j の公式ドキュメントに沿って、データ同士の関係をグラフとして保存してみる。関係をたどる検索が、表を結合する場合とどう違うかを比べる。",
                timing: "RDBMS に慣れたら",
                title: "Neo4j（グラフ）",
              },
            ],
          },
          {
            id: "tm-be-db-analytics",
            lines: TECH_LESSON_LINES["tm-be-db-analytics"],
            summary:
              "同じデータでも利用の仕方によって適した保存方法が異なり、分析の技術は答えを得る費用を小さくしても問いそのものの妥当性は保証しないことを、案内役と話しながら知る。",
            timing: "SQL を書いたら",
            title: "分析向けデータベース",
            under: [
              {
                id: "tm-be-duckdb",
                summary:
                  "DuckDB で、手元のファイルに対して集計のクエリを実行してみる。リレーショナルデータベースでありながら分析を重視した設計を確かめる。",
                timing: "SQL を書いたら",
                title: "DuckDB",
              },
              {
                id: "tm-be-clickhouse",
                summary:
                  "ClickHouse の公式チュートリアルで、大量のデータを集計してみる。列指向のストレージで、必要な列だけを読む仕組みを確かめる。",
                timing: "SQL を書いたら",
                title: "ClickHouse",
              },
              {
                id: "tm-be-bigquery",
                summary:
                  "BigQuery の公式チュートリアルで、公開データセットを集計してみる。サーバーを管理せずに大規模な分析を行うサービスの仕組みと、料金の決まり方を確かめる。",
                timing: "SQL を書いたら",
                title: "BigQuery",
              },
              {
                id: "tm-be-snowflake",
                summary:
                  "Snowflake の公式チュートリアルで、データを読み込んで集計してみる。保存と計算を分けて扱うデータウェアハウスの仕組みを確かめる。",
                timing: "SQL を書いたら",
                title: "Snowflake",
              },
            ],
          },
          {
            id: "tm-be-db-timeseries",
            lines: TECH_LESSON_LINES["tm-be-db-timeseries"],
            summary:
              "時間という性質を持つデータに対して、何を保存し、何を集計し、何を失ってもよいのかを判断することを、案内役と話しながら知る。",
            timing: "RDBMS に慣れたら",
            title: "時系列データベース",
            under: [
              {
                id: "tm-be-influxdb",
                summary:
                  "InfluxDB の公式ドキュメントに沿って、時刻つきのデータを書き込み、期間を指定して集計してみる。",
                timing: "RDBMS に慣れたら",
                title: "InfluxDB",
              },
              {
                id: "tm-be-timescaledb",
                summary:
                  "TimescaleDB の公式ドキュメントに沿って、PostgreSQL の上で時系列データを扱ってみる。普通のテーブルとの違いと、古いデータを集約して残す方法を確かめる。",
                timing: "RDBMS に慣れたら",
                title: "TimescaleDB",
              },
            ],
          },
          {
            id: "tm-be-db-search",
            lines: TECH_LESSON_LINES["tm-be-db-search"],
            summary:
              "全文検索とベクトル検索の仕組みと、検索の目的は類似した情報ではなく必要な情報を見つけることであり、AI を使うからといって専用のベクトルデータベースが必要なわけではないことを、案内役と話しながら知る。",
            timing: "RDBMS に慣れたら",
            title: "検索・ベクトルデータベース",
            under: [
              {
                id: "tm-be-elasticsearch",
                summary:
                  "Elasticsearch の公式ドキュメントに沿って、文書を登録して全文検索してみる。転置インデックスと、関連度による並べ替えを確かめる。",
                timing: "RDBMS に慣れたら",
                title: "Elasticsearch",
              },
              {
                id: "tm-be-opensearch",
                summary:
                  "OpenSearch の公式ドキュメントに沿って、文書を登録して検索してみる。Elasticsearch から分かれて発展した検索エンジンで、何が共通しているのかを確かめる。",
                timing: "RDBMS に慣れたら",
                title: "OpenSearch",
              },
              {
                id: "tm-be-meilisearch",
                summary:
                  "Meilisearch の公式ドキュメントに沿って、検索機能を作ってみる。入力の誤りに強い検索や、すぐに結果を返す検索をどう提供しているかを確かめる。",
                timing: "RDBMS に慣れたら",
                title: "Meilisearch",
              },
              {
                id: "tm-be-pgvector",
                summary:
                  "PostgreSQL に pgvector を追加して、ベクトルを保存し、類似度で検索してみる。独立したデータベースではなく、既存のデータベースの拡張であることを確かめる。",
                timing: "RDBMS に慣れたら",
                title: "pgvector",
              },
              {
                id: "tm-be-qdrant",
                summary:
                  "Qdrant の公式ドキュメントに沿って、ベクトルを登録して類似検索してみる。条件による絞り込みと類似検索を組み合わせる方法を確かめる。",
                timing: "RDBMS に慣れたら",
                title: "Qdrant",
              },
              {
                id: "tm-be-milvus",
                summary:
                  "Milvus の公式ドキュメントに沿って、ベクトルを登録して類似検索してみる。近似最近傍探索で、検索の速さと結果の正確さがどう引き換えになるかを確かめる。",
                timing: "RDBMS に慣れたら",
                title: "Milvus",
              },
            ],
          },
        ],
      },
      { also: "tm-be-auth" },
      {
        id: "tm-be-modeling",
        summary:
          "扱う物事と、その関係をデータの形に書き表してみる。最初に決めた形が、あとで変えにくいことや、取り出しやすさを左右することが分かる。",
        timing: "データベースを使ったら",
        title: "データモデリング",
      },
      {
        id: "tm-be-cache",
        summary:
          "一度計算した結果や取り出したデータを、手元に置いて使い回す仕組みを学ぶ。速くなる代わりに、古いデータを返してしまう場面があることを知る。",
        timing: "API を作れるようになったら",
        title: "キャッシュ",
      },
      {
        id: "tm-be-async",
        summary:
          "時間のかかる処理を待たずに進める非同期処理の書き方を学ぶ。複数の処理を同時に扱うときの注意点を知る。",
        timing: "API を作れるようになったら",
        title: "非同期処理",
      },
      {
        id: "tm-be-distributed",
        summary:
          "複数のコンピュータが協力して一つのサービスを動かす仕組みを学ぶ。通信が途切れたり、一部が止まったりしたときに何が起こるのかを考える。",
        timing: "サーバーを動かしたら",
        title: "分散システム",
      },
      {
        id: "tm-be-architecture",
        lines: TECH_LESSON_LINES["tm-be-architecture"],
        links: [
          {
            label:
              "Patterns of Enterprise Application Architecture（Martin Fowler）",
            url: "https://www.martinfowler.com/eaaCatalog/",
          },
          {
            label: "Architecture styles（Microsoft）",
            url: "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/",
          },
        ],
        summary:
          "バックエンドのアーキテクチャが、アプリケーション内部の構造、業務領域のモデル、システムの構成や処理の方法といった異なる粒度の問題を含んでいることを、案内役と話しながら知る。",
        timing: "ある程度の大きさのものを作ったら",
        title: "バックエンドアーキテクチャ",
        under: [
          {
            id: "tm-be-layers-dip",
            lines: TECH_LESSON_LINES["tm-be-layers-dip"],
            summary:
              "責務をレイヤーに分けることと依存関係を制御することは異なり、依存性逆転は何を安定させ何の変化から守りたいのかを考えるための原則であることを、案内役と話しながら知る。",
            timing: "ある程度の大きさのものを作ったら",
            title: "レイヤーと依存性逆転",
          },
          {
            id: "tm-be-layered",
            links: [
              {
                label: "Common web application architectures（Microsoft）",
                url: "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures",
              },
            ],
            summary:
              "受け付け、業務上のルール、データの操作のように、アプリケーションを責務ごとのレイヤーに分ける構成を学ぶ。各レイヤーがどのレイヤーに依存してよいのかを確かめる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "レイヤードアーキテクチャ",
          },
          {
            id: "tm-be-clean",
            summary:
              "Robert C. Martin が提唱した、業務上のルールを中心に置き、依存の向きを外側から内側へそろえる構成を学ぶ。小さな機能で、外側の詳細を入れ替えられるかを試してみる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Clean Architecture",
          },
          {
            id: "tm-be-onion",
            summary:
              "Jeffrey Palermo が提唱した、ドメインモデルを中心に同心円状のレイヤーを重ねる構成を学ぶ。Clean Architecture と何が共通し、何が異なるのかを比べる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Onion Architecture",
          },
          {
            id: "tm-be-hexagonal",
            links: [
              {
                label: "Hexagonal Architecture（Alistair Cockburn）",
                url: "https://alistair.cockburn.us/hexagonal-architecture",
              },
            ],
            summary:
              "Alistair Cockburn が提唱した、アプリケーションをポートとアダプターで外部から切り離す構成を学ぶ。データベースや外部 API をアダプターとして差し替えられるかを試してみる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Hexagonal Architecture",
          },
          {
            id: "tm-be-ddd",
            lines: TECH_LESSON_LINES["tm-be-ddd"],
            links: [
              {
                label: "Domain-Driven Design Reference（Eric Evans）",
                url: "https://www.domainlanguage.com/ddd/reference/",
              },
              {
                label: "Bounded Context（Martin Fowler）",
                url: "https://martinfowler.com/bliki/BoundedContext.html",
              },
            ],
            summary:
              "ドメイン駆動設計は対象となる業務領域への理解を設計の中心に据える考え方であり、実装パターンを作ること自体ではなく、その理解がソフトウェアに反映されていることが大切であることを、案内役と話しながら知る。",
            timing: "ある程度の大きさのものを作ったら",
            title: "ドメイン駆動設計（DDD）",
          },
          {
            id: "tm-be-monolith-distributed",
            lines: TECH_LESSON_LINES["tm-be-monolith-distributed"],
            summary:
              "コードを分割することと実行環境やデプロイの単位まで分割することは異なり、分散によって複雑性の一部がコードの内部からサービス間の関係へ移動することを、案内役と話しながら知る。",
            timing: "ある程度の大きさのものを作ったら",
            title: "モノリスと分散",
          },
          {
            id: "tm-be-modular-monolith",
            summary:
              "一つのデプロイ単位のまま、アプリケーションの中に明確なモジュールの境界を設ける構成を学ぶ。モジュール同士が公開した部分だけを通して関わっているかを確かめる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "モジュラーモノリス",
          },
          {
            id: "tm-be-microservices",
            summary:
              "異なる責務を持つサービスを、独立して開発、デプロイ、運用できるようにする構成を学ぶ。サービス間の通信が失敗したときに何が起こるのかを考えてみる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "マイクロサービス",
          },
          {
            id: "tm-be-eda",
            summary:
              "処理の結果をイベントとして発行し、それを受け取った別の処理が動く構成を学ぶ。処理の順番や失敗をどう扱うのかを考えてみる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Event-Driven Architecture",
          },
          {
            id: "tm-be-cqrs",
            summary:
              "データを更新する処理と読み取る処理を、別のモデルとして分ける考え方を学ぶ。読み取りと書き込みで求められるものがどう違うのかを考える。",
            timing: "ある程度の大きさのものを作ったら",
            title: "CQRS",
          },
          {
            id: "tm-be-event-sourcing",
            summary:
              "現在の状態ではなく、状態を変えた出来事を順に記録し、その記録から状態を組み立てる方法を学ぶ。過去のある時点の状態をどう再現できるかを考える。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Event Sourcing",
          },
        ],
      },
      {
        id: "tm-be-test",
        summary:
          "API やデータベースの処理を、自動で確かめるテストを書いてみる。異常な入力や失敗したときの動きも確かめる。",
        timing: "API を作れるようになったら",
        title: "バックエンドテスト",
      },
      {
        id: "tm-be-constraints",
        lines: TECH_LESSON_LINES["tm-be-constraints"],
        links: [
          {
            label: "曽根壮大「制約を設計する - 非決定性との境界線」（2026年）",
            url: "https://speakerdeck.com/soudai/designing-constraints",
          },
        ],
        summary:
          "何ができないようになっているかもソフトウェアの性質であり、型・API・データベースの制約がそれぞれ何を保証しているのかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "制約を設計する",
      },
      {
        id: "tm-be-consistency-cost",
        lines: TECH_LESSON_LINES["tm-be-consistency-cost"],
        links: [
          {
            label: "Marc Brooker, Why Strong Consistency?（2025-11-18）",
            url: "https://brooker.co.za/blog/2025/11/18/consistency.html",
          },
        ],
        summary:
          "データベースが整合性の保証を手放したとき、その代償をアプリケーションや利用者の誰が引き受けているのかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "整合性の代償は誰が払うのか？",
      },
      {
        id: "tm-be-unknown-outcome",
        lines: TECH_LESSON_LINES["tm-be-unknown-outcome"],
        links: [
          {
            label:
              "Brandur Leach, メール送信APIと安全な再試行についての発信（2025-03-25）",
            url: "https://brandur.org/atoms/gzlhtcs",
          },
          {
            label:
              "Brandur Leach, Implementing Stripe-like Idempotency Keys in Postgres（2017年、実装面の補足）",
            url: "https://brandur.org/idempotency-keys",
          },
        ],
        summary:
          "タイムアウトした呼び出しは失敗したとは限らず、結果が分からない状態をAPIがどう扱うべきかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "失敗したとは限らない",
      },
      {
        id: "tm-be-error-handling",
        lines: TECH_LESSON_LINES["tm-be-error-handling"],
        links: [
          {
            label:
              "Marc Brooker, What Now? Handling Errors in Large Systems（2025-11-20）",
            url: "https://brooker.co.za/blog/2025/11/20/what-now.html",
          },
        ],
        summary:
          "エラーで止まるか処理を続けるかは、エラーが起きた箇所だけでは決められず、システム全体の振る舞いで判断することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "エラー処理は局所的に判断できない",
      },
      {
        id: "tm-be-safety-liveness",
        lines: TECH_LESSON_LINES["tm-be-safety-liveness"],
        links: [
          {
            label:
              "Marc Brooker, A Correctness Approach for Modern Systems Software（2026-11-30）",
            url: "https://brooker.co.za/blog/2026/11/30/correctness.html",
          },
          {
            label:
              "Marc Brooker, Correct Software II: What Went Wrong（2026-12-08）",
            url: "https://brooker.co.za/blog/2026/12/08/incorrectness.html",
          },
        ],
        summary:
          "不正な状態を作らないことと、利用者が目的を達成できることは別の性質であり、その両方を設計で扱うことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "正しいことと、処理が進むことは異なる",
      },
      {
        id: "tm-be-performance",
        lines: TECH_LESSON_LINES["tm-be-performance"],
        links: [
          {
            label: "Marc Brooker, Good Performance for Bad Days（2025-05-20）",
            url: "https://brooker.co.za/blog/2025/05/20/icpe.html",
          },
          {
            label: "Marc Brooker, Traffic mix matters（2026-11-18）",
            url: "https://brooker.co.za/blog/2026/11/18/workload-mix.html",
          },
        ],
        summary:
          "ベンチマークの数字だけでは自分たちのサービスの速さは決まらず、性能は仕事・成功の定義・悪い状況での振る舞いとともに語られることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "速さは数字だけでは語れない",
      },
      {
        id: "tm-be-api-contract",
        lines: TECH_LESSON_LINES["tm-be-api-contract"],
        links: [
          {
            label:
              "Phil Sturgeon, Breaking Change Detection in OpenAPI（2026-10-19）",
            url: "https://apisyouwonthate.com/blog/breaking-change-detection-in-openapi/",
          },
        ],
        summary:
          "APIは使う人が現れた時点で実装者だけでは自由に決められない部分が生まれ、変更する自由と責任を分ける境界になることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "APIは実装者だけのものではない",
      },
      {
        id: "tm-be-observability",
        lines: TECH_LESSON_LINES["tm-be-observability"],
        links: [
          {
            label:
              "Charity Majors, Have you heard? Clickhouse is winning the observability wars!（2026-07-08）",
            url: "https://charity.wtf/p/have-you-heard-clickhouse-is-winning",
          },
        ],
        summary:
          "ログを出力していることと、システムで何が起きているのかを後から問えることは異なり、観測できるように作ることも実装の仕事であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ログを取ることと、観測できることは異なる",
      },
    ],
  },
  {
    id: "tm-infra",
    lines: TECH_LESSON_LINES["tm-infra"],
    summary:
      "アプリケーションを動かすためのサーバーやネットワークのことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "インフラ・クラウド",
    under: [
      {
        id: "tm-in-linux",
        summary:
          "Linux のコマンドで、ファイルの操作やプログラムの実行をしてみる。多くのサーバーで使われている環境に慣れる。",
        timing: "いつでも",
        title: "Linux",
      },
      {
        id: "tm-in-shell",
        summary:
          "何度も手で打っているコマンドを、シェルスクリプトにまとめて動かしてみる。決まった作業を毎回同じ手順で行えるようになる。",
        timing: "Linux に慣れたら",
        title: "シェルスクリプト",
      },
      {
        id: "tm-in-network",
        lines: TECH_LESSON_LINES["tm-in-network"],
        summary:
          "ネットワークを介した処理は通常の関数呼び出しと同じようには扱えないことと、抽象化されていても通信の仕組みや物理的な制約はなくならないことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ネットワーク",
        under: [
          {
            id: "tm-in-tcpip",
            summary:
              "インターネットの通信を支える TCP/IP の階層を学ぶ。ページを開いたときに、どの層で何が行われているのかを順に追ってみる。",
            timing: "いつでも",
            title: "TCP/IP",
          },
          {
            id: "tm-in-tcp-udp-quic",
            summary:
              "確実に届けることを優先する TCP、速さを優先する UDP、UDP の上で動く QUIC の違いを学ぶ。それぞれがどんな用途で使われているかを調べる。",
            timing: "ネットワークを学んだら",
            title: "TCP・UDP・QUIC",
          },
          {
            id: "tm-in-dns",
            summary:
              "ドメイン名から接続先の IP アドレスを調べる DNS の仕組みを学ぶ。自分でドメインを設定し、名前で接続できることを確かめる。",
            timing: "ネットワークを学んだら",
            title: "DNS",
          },
          {
            id: "tm-in-tls",
            summary:
              "HTTPS の通信を暗号化する TLS と、接続先が本物であることを示す証明書の仕組みを学ぶ。自分のサイトに証明書を設定してみる。",
            timing: "ネットワークを学んだら",
            title: "TLS・証明書",
          },
          {
            id: "tm-in-ip-subnet",
            summary:
              "IP アドレスの表し方と、ネットワークを分けるサブネットの仕組みを学ぶ。自分のコンピュータの IP アドレスとサブネットを確かめる。",
            timing: "いつでも",
            title: "IPアドレス・サブネット",
          },
          {
            id: "tm-in-routing-nat",
            summary:
              "通信が宛先までどの経路で届くのかを決めるルーティングと、IP アドレスを付け替える NAT を学ぶ。自宅のネットワークから外へ出るときに何が起きているかを考える。",
            timing: "ネットワークを学んだら",
            title: "ルーティング・NAT",
          },
          {
            id: "tm-in-proxy-lb",
            summary:
              "利用者とアプリケーションの間に立って通信を受け渡すリバースプロキシと、複数のサーバーに通信を振り分けるロードバランサーを学ぶ。振り分け先が一台止まったときの動きを確かめる。",
            timing: "ネットワークを学んだら",
            title: "リバースプロキシ・ロードバランサー",
          },
          {
            id: "tm-in-nginx",
            summary:
              "Nginx をリバースプロキシとして動かし、手元のアプリケーションへ通信を受け渡してみる。設定ファイルの書き方に触れる。",
            timing: "ネットワークを学んだら",
            title: "Nginx",
          },
          {
            id: "tm-in-caddy",
            summary:
              "Caddy でサイトを公開し、証明書が自動で取得・更新される仕組みを確かめる。Nginx と設定の書き方を比べる。",
            timing: "ネットワークを学んだら",
            title: "Caddy",
          },
          {
            id: "tm-in-cdn",
            summary:
              "利用者に近い場所にコンテンツを置いて配信する CDN の仕組みを学ぶ。何をキャッシュしてよく、何をキャッシュしてはいけないのかを考える。",
            timing: "ネットワークを学んだら",
            title: "CDN",
          },
        ],
      },
      {
        id: "tm-in-virtualization",
        lines: TECH_LESSON_LINES["tm-in-virtualization"],
        summary:
          "仮想化やコンテナが実行環境を分離し再現しやすくする仕組みと、環境を抽象化することは環境の制約を消すことではなくその扱い方を変えることであることを、案内役と話しながら知る。",
        timing: "Linux に慣れたら",
        title: "仮想化・コンテナ",
        under: [
          {
            id: "tm-in-vm",
            summary:
              "一台のコンピュータの上で独立した OS を動かす仮想マシンを作ってみる。起動にかかる時間や、使うメモリの量を確かめる。",
            timing: "Linux に慣れたら",
            title: "仮想マシン",
          },
          {
            id: "tm-in-container-internals",
            summary:
              "コンテナが OS のカーネルを共有しながら、プロセスやファイルシステムを隔離する仕組み（namespace や cgroup）を学ぶ。仮想マシンとの違いを比べる。",
            timing: "Linux に慣れたら",
            title: "コンテナの仕組み",
          },
          {
            id: "tm-in-docker",
            summary:
              "Docker で、アプリケーションと動く環境をまとめて動かしてみる。どこでも同じように動かせる理由が分かる。",
            timing: "Linux に慣れたら",
            title: "Docker",
          },
          {
            id: "tm-in-compose",
            summary:
              "Docker Compose で、アプリケーションとデータベースなど複数のコンテナをまとめて起動してみる。構成をファイルに書いて共有できることを確かめる。",
            timing: "Docker に慣れたら",
            title: "Docker Compose",
          },
          {
            id: "tm-in-podman",
            summary:
              "Podman でコンテナを動かしてみる。常駐するデーモンを使わない仕組みや、管理者権限なしで動かせることを Docker と比べる。",
            timing: "Docker に慣れたら",
            title: "Podman",
          },
          {
            id: "tm-in-k8s",
            summary:
              "Kubernetes で、たくさんのコンテナをまとめて動かす仕組みを学ぶ。止まったときに自動で立て直す動きを確かめる。",
            timing: "Docker に慣れたら",
            title: "Kubernetes",
          },
          {
            id: "tm-in-helm",
            summary:
              "Kubernetes の上で動かすアプリケーションの設定一式を、Helm のチャートとしてまとめて配置してみる。",
            timing: "Kubernetes に触れたら",
            title: "Helm",
          },
        ],
      },
      {
        id: "tm-in-cloud",
        lines: TECH_LESSON_LINES["tm-in-cloud"],
        summary:
          "クラウドを学ぶときは個々のサービス名を暗記するより各サービスが提供する能力を理解することと、自分の作ったものを公開して運用する経験を通じて、クラウドによって何を実現し、どんな責任を引き受けるのかを理解することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "クラウドサービス",
        under: [
          {
            id: "tm-in-iaas-paas-saas",
            summary:
              "クラウドが提供するものを、仮想マシンなどの基盤（IaaS）、アプリケーションの実行環境（PaaS）、完成したソフトウェア（SaaS）に分けて学ぶ。それぞれで自分が管理する範囲がどう変わるかを考える。",
            timing: "いつでも",
            title: "IaaS・PaaS・SaaS",
          },
          {
            id: "tm-in-aws",
            summary:
              "AWS で、サーバーやストレージを用意して動かしてみる。無料で使える範囲と料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "AWS",
          },
          {
            id: "tm-in-gcp",
            summary:
              "Google Cloud で、サーバーやストレージを用意して動かしてみる。無料で使える範囲と料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "Google Cloud",
          },
          {
            id: "tm-in-azure",
            summary:
              "Azure で、サーバーやストレージを用意して動かしてみる。無料で使える範囲と料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "Microsoft Azure",
          },
          {
            id: "tm-in-cloudflare",
            summary:
              "Cloudflare で、小さなプログラムや Web サイトを公開してみる。利用者に近い場所で処理を動かす仕組みに触れられる。無料で使える範囲を先に確かめる。",
            timing: "いつでも",
            title: "Cloudflare",
          },
          {
            id: "tm-in-oci",
            summary:
              "Oracle Cloud Infrastructure で、サーバーやストレージを用意して動かしてみる。無料で使える範囲と料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "Oracle Cloud Infrastructure",
          },
          {
            id: "tm-in-sakura",
            summary:
              "さくらのクラウドで、サーバーを用意して動かしてみる。国内の事業者が提供するクラウドの特徴と、料金の仕組みを確かめる。",
            timing: "いつでも",
            title: "さくらのクラウド",
          },
          {
            id: "tm-in-region-az",
            summary:
              "クラウドのデータセンターがどの地域に置かれ、どう分かれているのかを示すリージョンとアベイラビリティゾーンを学ぶ。一つの場所が止まったときの影響を考える。",
            timing: "クラウドに慣れたら",
            title: "リージョン・アベイラビリティゾーン",
          },
          {
            id: "tm-in-cost",
            summary:
              "クラウドの料金がどのように決まるのかを学び、予算の上限や通知を設定してみる。データ転送やサービス間の通信にも費用がかかることを確かめる。",
            timing: "いつでも",
            title: "クラウドの料金・コスト管理",
          },
        ],
      },
      {
        id: "tm-in-components",
        lines: TECH_LESSON_LINES["tm-in-components"],
        summary:
          "クラウドのサービスを製品名ではなく提供する能力として捉えることと、管理を委ねることとその仕組みに依存しなくなることは異なることを、案内役と話しながら知る。",
        timing: "クラウドに慣れたら",
        title: "クラウドの構成要素",
        under: [
          {
            id: "tm-in-compute",
            summary:
              "仮想マシンなどの計算資源を用意して、アプリケーションを動かしてみる。AWS の EC2 や Google Cloud の Compute Engine のように、同じ能力を提供するサービスを比べる。",
            timing: "クラウドに慣れたら",
            title: "コンピューティング",
          },
          {
            id: "tm-in-vpc",
            summary:
              "クラウドの中に自分専用のネットワークを作る仮想ネットワーク（VPC）を学ぶ。外から届くものと届かないものを分ける設定を試す。",
            timing: "クラウドに慣れたら",
            title: "仮想ネットワーク・VPC",
          },
          {
            id: "tm-in-object-storage",
            summary:
              "ファイルをオブジェクトとして保存するオブジェクトストレージを使ってみる。AWS の S3、Google Cloud の Cloud Storage、Cloudflare の R2 のように、同じ能力を提供するサービスを比べる。",
            timing: "クラウドに慣れたら",
            title: "オブジェクトストレージ",
          },
          {
            id: "tm-in-block-file-storage",
            summary:
              "仮想マシンにディスクとしてつなぐブロックストレージと、複数のサーバーで共有するファイルストレージを学ぶ。オブジェクトストレージとの使い分けを考える。",
            timing: "クラウドに慣れたら",
            title: "ブロック・ファイルストレージ",
          },
          {
            id: "tm-in-managed-db",
            summary:
              "データベースの運用をクラウドに任せるマネージドデータベースを使ってみる。AWS の RDS、Google Cloud の Cloud SQL、Cloudflare の D1 のように、同じ能力を提供するサービスを比べる。",
            timing: "クラウドに慣れたら",
            title: "マネージドデータベース",
          },
          {
            id: "tm-in-managed-container",
            summary:
              "コンテナの実行環境をクラウドに任せるマネージドコンテナを使ってみる。AWS の ECS・Fargate、Google Cloud の Cloud Run、Cloudflare の Containers のように、同じ能力を提供するサービスを比べる。",
            timing: "クラウドに慣れたら",
            title: "マネージドコンテナ",
          },
          {
            id: "tm-in-serverless",
            summary:
              "サーバーを自分で用意せず、呼ばれたときだけプログラムを動かすサーバーレスを試す。向いている処理と向いていない処理を比べる。",
            timing: "クラウドに慣れたら",
            title: "サーバーレス",
          },
          {
            id: "tm-in-edge",
            summary:
              "利用者に近い場所でプログラムを動かすエッジコンピューティングを試す。実行時間やメモリ、使える API にどんな制約があるかを確かめる。",
            timing: "クラウドに慣れたら",
            title: "エッジコンピューティング",
          },
          {
            id: "tm-in-queue-pubsub",
            summary:
              "処理を一度メッセージとして預け、別の処理が受け取って進めるメッセージキューや Pub/Sub を使ってみる。AWS の SQS・SNS、Google Cloud の Pub/Sub、Cloudflare の Queues を比べる。",
            timing: "クラウドに慣れたら",
            title: "メッセージキュー・Pub/Sub",
          },
          {
            id: "tm-in-event-cron",
            summary:
              "ファイルの追加などの出来事や、決まった時刻をきっかけに処理を動かす仕組みを作ってみる。同じ出来事が二回届いたときにどうするかを考える。",
            timing: "クラウドに慣れたら",
            title: "イベント駆動・定期実行",
          },
        ],
      },
      {
        id: "tm-in-hosting",
        lines: TECH_LESSON_LINES["tm-in-hosting"],
        summary:
          "ホスティングサービスや BaaS に任せることの価値と、作りたいものと自分で管理したいものは必ずしも同じではないことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ホスティング・BaaS",
        under: [
          {
            id: "tm-in-vps",
            summary:
              "VPS を借りて、OS の設定からアプリケーションの公開まで自分で行ってみる。ホスティングサービスが何を肩代わりしているのかを確かめる。",
            timing: "Linux に慣れたら",
            title: "VPS",
          },
          {
            id: "tm-in-vercel",
            summary:
              "Vercel で、GitHub のリポジトリから Web アプリケーションを公開してみる。無料で使える範囲と、プッシュしてから公開されるまでに何が行われているかを確かめる。",
            timing: "いつでも",
            title: "Vercel",
          },
          {
            id: "tm-in-netlify",
            summary:
              "Netlify で、Web サイトを公開してみる。無料で使える範囲と、ビルドから公開までの流れを確かめる。",
            timing: "いつでも",
            title: "Netlify",
          },
          {
            id: "tm-in-railway",
            summary:
              "Railway で、アプリケーションとデータベースを一緒に動かしてみる。料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "Railway",
          },
          {
            id: "tm-in-render",
            summary:
              "Render で、Web アプリケーションやバックグラウンドの処理を動かしてみる。無料で使える範囲と、その制約を確かめる。",
            timing: "いつでも",
            title: "Render",
          },
          {
            id: "tm-in-flyio",
            summary:
              "Fly.io で、アプリケーションを複数の地域に配置して動かしてみる。料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "Fly.io",
          },
          {
            id: "tm-in-firebase",
            summary:
              "Firebase で、認証やデータベース、ホスティングを組み合わせてアプリケーションを作ってみる。誰がどのデータを読み書きできるかのルールを自分で設計する。",
            timing: "いつでも",
            title: "Firebase",
          },
          {
            id: "tm-in-supabase",
            summary:
              "Supabase で、PostgreSQL を土台にした認証やストレージを使ってみる。行ごとのアクセス制御を自分で設計し、確かめる。",
            timing: "いつでも",
            title: "Supabase",
          },
        ],
      },
      {
        id: "tm-in-cicd",
        lines: TECH_LESSON_LINES["tm-in-cicd"],
        summary:
          "CI/CD は既にある検証を継続的かつ再現可能に実行する仕組みであって、何を検証すべきかまでは決めてくれないことを、案内役と話しながら知る。",
        timing: "コードを公開したら",
        title: "CI/CD",
        under: [
          {
            id: "tm-in-ci",
            summary:
              "変更を小さな単位で頻繁に統合し、そのたびに自動でビルドとテストを行う継続的インテグレーションを作ってみる。",
            timing: "コードを公開したら",
            title: "継続的インテグレーション",
          },
          {
            id: "tm-in-cd",
            summary:
              "必要なときに安全に変更をリリースできる状態を保つ継続的デリバリーと、変更を自動で本番に反映する継続的デプロイの違いを学ぶ。",
            timing: "コードを公開したら",
            title: "継続的デリバリー・デプロイ",
          },
          {
            id: "tm-in-gha",
            summary:
              "GitHub Actions で、プッシュのたびにテストが走る仕組みを作ってみる。外部のアクションに与える権限を確かめる。",
            timing: "コードを公開したら",
            title: "GitHub Actions",
          },
          {
            id: "tm-in-gitlab-ci",
            summary:
              "GitLab CI/CD で、テストとデプロイのパイプラインを作ってみる。GitHub Actions と書き方を比べる。",
            timing: "コードを公開したら",
            title: "GitLab CI/CD",
          },
          {
            id: "tm-in-gitops",
            summary:
              "Git に書いた構成を正として、実際の環境をそれに合わせ続ける GitOps の考え方を学ぶ。",
            timing: "Kubernetes に触れたら",
            title: "GitOps",
          },
          {
            id: "tm-in-argocd",
            summary:
              "Argo CD で、Git に書いた構成を Kubernetes に自動で反映させてみる。手で変更したときにどう扱われるかを確かめる。",
            timing: "Kubernetes に触れたら",
            title: "Argo CD",
          },
          {
            id: "tm-in-deploy-strategy",
            summary:
              "一部の利用者から順に新しい版を届けるカナリアリリースや、新旧の環境を切り替えるブルーグリーンデプロイなど、変更の影響を限定するデプロイの方法を学ぶ。",
            timing: "コードを公開したら",
            title: "デプロイ戦略",
          },
          {
            id: "ai-rollback",
            summary:
              "公開した変更を取り消して、前の版に戻す手順を試す。戻すのにかかる時間が短いほど、変更を気軽に出せることを確かめる。",
            timing: "公開したものがあれば",
            title: "ロールバック",
          },
        ],
      },
      {
        id: "tm-in-iac",
        lines: TECH_LESSON_LINES["tm-in-iac"],
        summary:
          "インフラストラクチャをコードとして扱う目的は、インフラストラクチャに対する意思決定を理解可能で再現可能なものにすることであることを、案内役と話しながら知る。",
        timing: "クラウドに慣れたら",
        title: "Infrastructure as Code",
        under: [
          {
            id: "tm-in-terraform",
            summary:
              "Terraform で、クラウドのリソースをコードに書いて作ってみる。適用する前に、何が作られ、変わり、消されるのかを確認する。",
            timing: "クラウドに慣れたら",
            title: "Terraform",
          },
          {
            id: "tm-in-opentofu",
            summary:
              "Terraform から分かれたオープンソースの OpenTofu で、同じ構成を作ってみる。何が共通していて、なぜ分かれたのかを調べる。",
            timing: "クラウドに慣れたら",
            title: "OpenTofu",
          },
          {
            id: "tm-in-pulumi",
            summary:
              "Pulumi で、TypeScript や Python などの普段使う言語でクラウドのリソースを書いてみる。設定用の言語で書く場合との違いを比べる。",
            timing: "クラウドに慣れたら",
            title: "Pulumi",
          },
          {
            id: "tm-in-cdk",
            summary:
              "AWS CDK で、プログラミング言語から AWS のリソースを定義してみる。生成される CloudFormation のテンプレートも読んでみる。",
            timing: "クラウドに慣れたら",
            title: "AWS CDK",
          },
          {
            id: "tm-in-cloudformation",
            summary:
              "AWS CloudFormation のテンプレートで、AWS のリソースを作ってみる。変更を適用する前に、変更セットで影響を確かめる。",
            timing: "クラウドに慣れたら",
            title: "AWS CloudFormation",
          },
          {
            id: "tm-in-ansible",
            summary:
              "Ansible で、サーバーの設定作業をコードにまとめて実行してみる。何度実行しても同じ状態になる書き方を確かめる。",
            timing: "Linux に慣れたら",
            title: "Ansible",
          },
          {
            id: "tm-in-drift",
            summary:
              "コードに書いた構成と実際の環境がずれる構成ドリフトを学ぶ。管理画面から手で変更し、コードとの差がどう検出されるかを確かめる。",
            timing: "IaC を試したら",
            title: "構成ドリフト",
          },
        ],
      },
      {
        id: "tm-in-o11y",
        lines: TECH_LESSON_LINES["tm-in-o11y"],
        summary:
          "ログ、メトリクス、トレースの役割と、オブザーバビリティの価値は情報を持っていることではなく、その情報を通じてシステムを理解できることにあることを、案内役と話しながら知る。",
        timing: "公開したものがあれば",
        title: "オブザーバビリティ",
        under: [
          {
            id: "tm-in-logs-metrics-traces",
            summary:
              "出来事を記録するログ、状態や傾向を数値で表すメトリクス、処理のつながりを追うトレースの違いを学ぶ。自分のアプリケーションで、それぞれから何が分かるかを確かめる。",
            timing: "公開したものがあれば",
            title: "ログ・メトリクス・トレース",
          },
          {
            id: "tm-in-otel",
            summary:
              "OpenTelemetry で、アプリケーションからテレメトリを生成して送ってみる。保存や可視化は別の道具が担うことを確かめる。",
            timing: "公開したものがあれば",
            title: "OpenTelemetry",
          },
          {
            id: "tm-be-prometheus",
            summary:
              "Prometheus の公式ドキュメントに沿って、自分のアプリケーションのメトリクスを収集してみる。ラベルの組み合わせが増えると、扱う時系列の数がどう増えるかを確かめる。",
            timing: "公開したものがあれば",
            title: "Prometheus",
          },
          {
            id: "tm-in-grafana",
            summary:
              "Grafana で、集めたメトリクスやログをダッシュボードにして見てみる。何を表示すれば異常に気づけるかを考える。",
            timing: "公開したものがあれば",
            title: "Grafana",
          },
          {
            id: "tm-in-loki",
            summary:
              "Loki でログを集めて検索してみる。ログの中身ではなくラベルで絞り込む仕組みを確かめる。",
            timing: "公開したものがあれば",
            title: "Loki",
          },
          {
            id: "tm-in-jaeger",
            summary:
              "Jaeger で、複数の処理やサービスをまたぐトレースを見てみる。どこで時間がかかっているかを確かめる。",
            timing: "公開したものがあれば",
            title: "Jaeger",
          },
          {
            id: "tm-in-sentry",
            summary:
              "Sentry で、アプリケーションで起きたエラーを集めてみる。どの利用者の、どの操作で起きたのかを追えるかを確かめる。",
            timing: "公開したものがあれば",
            title: "Sentry",
          },
          {
            id: "tm-in-datadog",
            summary:
              "Datadog で、メトリクス、ログ、トレースをまとめて見てみる。料金がどのように決まるかも確かめる。",
            timing: "公開したものがあれば",
            title: "Datadog",
          },
        ],
      },
      {
        id: "tm-in-security",
        lines: TECH_LESSON_LINES["tm-in-security"],
        summary:
          "責任共有モデルと、クラウドでは設定や権限を含むシステム全体の構成がセキュリティに影響し、誤りが重大な被害につながりにくい環境を作ることを、案内役と話しながら知る。",
        timing: "クラウドに慣れたら",
        title: "クラウドセキュリティ",
        under: [
          {
            id: "tm-in-shared-responsibility",
            summary:
              "クラウドの提供者が守る範囲と、利用者が守る範囲を分ける責任共有モデルを学ぶ。使っているサービスで、自分が責任を持つ範囲を書き出してみる。",
            timing: "クラウドに慣れたら",
            title: "責任共有モデル",
          },
          {
            id: "tm-in-iam",
            summary:
              "クラウドで、誰がどのリソースに何をしてよいかを決める IAM を設定してみる。利用者と、プログラムが使う権限を分けて考える。",
            timing: "クラウドに慣れたら",
            title: "IAM",
          },
          {
            id: "ai-least-privilege",
            summary:
              "クラウドのアカウントや API キー、エージェントに渡す権限を、作業に要る分だけに絞ってみる。誤った操作や漏洩が起きたときに、壊せる範囲が狭くなることを確かめる。",
            timing: "クラウドやエージェントを使ったら",
            title: "最小権限",
          },
          {
            id: "tm-in-secrets",
            summary:
              "パスワードや API キーをコードに書かず、シークレット管理の仕組みに保存して使ってみる。誤って公開したときにどうするかも考える。",
            timing: "クラウドに慣れたら",
            title: "シークレット管理",
          },
          {
            id: "tm-in-network-isolation",
            summary:
              "外部から届く通信と内部だけで使う通信を分け、必要なものだけを公開するネットワーク分離を設定してみる。",
            timing: "クラウドに慣れたら",
            title: "ネットワーク分離",
          },
          {
            id: "tm-in-encryption-kms",
            summary:
              "保存するデータや通信を暗号化し、その鍵を鍵管理サービスで扱ってみる。暗号化していても、アクセス制御が別に必要なことを確かめる。",
            timing: "クラウドに慣れたら",
            title: "暗号化・鍵管理",
          },
          {
            id: "tm-in-waf-ddos",
            summary:
              "不正なリクエストを遮る WAF と、大量の通信から守る DDoS 対策を学ぶ。それぞれが何から守り、何からは守らないのかを考える。",
            timing: "クラウドに慣れたら",
            title: "WAF・DDoS対策",
          },
          {
            id: "tm-in-audit-log",
            summary:
              "クラウドで、誰がいつ何を操作したのかを記録する監査ログを有効にして読んでみる。不審な操作に気づく方法を考える。",
            timing: "クラウドに慣れたら",
            title: "監査ログ",
          },
        ],
      },
      {
        id: "tm-in-sre",
        lines: TECH_LESSON_LINES["tm-in-sre"],
        summary:
          "信頼性と費用のトレードオフと、障害を前提として検知・復旧・学習まで設計し、責任追及だけで終わらせないことを、案内役と話しながら知る。",
        timing: "公開したものがあれば",
        title: "SRE",
        under: [
          {
            id: "tm-in-sli-slo-sla",
            summary:
              "信頼性を測る指標（SLI）、目標（SLO）、利用者との約束（SLA）の違いを学ぶ。自分のサービスで、何を測ればよいかを考える。",
            timing: "公開したものがあれば",
            title: "SLI・SLO・SLA",
          },
          {
            id: "tm-in-error-budget",
            summary:
              "SLO から許容できる障害の量を決めるエラーバジェットを学ぶ。信頼性と新しい変更の速さをどう釣り合わせるかを考える。",
            timing: "公開したものがあれば",
            title: "エラーバジェット",
          },
          {
            id: "tm-in-redundancy-ha",
            summary:
              "一部が止まってもサービスを続けられるように、構成要素を複数用意する冗長化を学ぶ。切り替えが本当に動くかを確かめる方法を考える。",
            timing: "公開したものがあれば",
            title: "冗長化・高可用性",
          },
          {
            id: "tm-in-scaling",
            summary:
              "利用者の増加に合わせて処理能力を増やすスケーリングを学ぶ。サーバーを大きくする方法と、台数を増やす方法を比べる。",
            timing: "公開したものがあれば",
            title: "スケーリング",
          },
          {
            id: "tm-in-backup-dr",
            summary:
              "バックアップを取り、そこから実際に復旧してみる。データセンターごと使えなくなったときの災害復旧も考える。",
            timing: "公開したものがあれば",
            title: "バックアップ・災害復旧",
          },
          {
            id: "tm-in-rto-rpo",
            summary:
              "どれだけの時間で復旧するか（RTO）と、どの時点までのデータを失ってもよいか（RPO）を学ぶ。自分のサービスで、それぞれの目標を決めてみる。",
            timing: "公開したものがあれば",
            title: "RTO・RPO",
          },
          {
            id: "tm-in-incident",
            summary:
              "サービスが止まったときに、影響の確認、復旧、原因の調査をどう進めるのかを学ぶ。公開されている障害報告を読んでみる。",
            timing: "公開したものがあれば",
            title: "インシデント対応",
          },
          {
            id: "tm-in-postmortem",
            summary:
              "障害の経緯と原因、再発を防ぐための改善を、個人を責めない形でまとめるポストモーテムを学ぶ。公開されているポストモーテムを読んでみる。",
            timing: "公開したものがあれば",
            title: "ポストモーテム",
          },
          {
            id: "tm-in-chaos",
            summary:
              "あえて障害を起こして、システムが期待どおりに振る舞うかを確かめるカオスエンジニアリングを学ぶ。小さな範囲で試す方法を考える。",
            timing: "SRE を学んだら",
            title: "カオスエンジニアリング",
          },
        ],
      },
      {
        id: "tm-in-cloud-reasons",
        lines: TECH_LESSON_LINES["tm-in-cloud-reasons"],
        links: [
          {
            label:
              "David Heinemeier Hansson, It's five grand a day to miss our S3 exit（2025-03-26）",
            url: "https://world.hey.com/dhh/it-s-five-grand-a-day-to-miss-our-s3-exit-b8293563",
          },
          {
            label:
              "David Heinemeier Hansson, The Big Cloud Exit FAQ（2023年、移行を成立させた条件の補足）",
            url: "https://world.hey.com/dhh/the-big-cloud-exit-faq-20274010",
          },
          {
            label: "FinOps Foundation, Introduction to Cloud Unit Economics",
            url: "https://www.finops.org/wg/introduction-cloud-unit-economics/",
          },
        ],
        summary:
          "クラウドを使い始めた理由と使い続ける理由は同じとは限らず、技術選定を変化する条件の中で見直すことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "クラウドを使う理由は、時間とともに変わる",
      },
      {
        id: "tm-in-fewer-failover-parts",
        lines: TECH_LESSON_LINES["tm-in-fewer-failover-parts"],
        links: [
          {
            label:
              "Becky Weiss, Mike Furr, Static stability using Availability Zones（2019年、考え方の原典）",
            url: "https://builder.aws.com/content/3K9SiqiJ369TGkkGzqPM95BuYWI/static-stability-using-availability-zones",
          },
          {
            label: "AWS, Static stability — AWS Fault Isolation Boundaries",
            url: "https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/static-stability.html",
          },
          {
            label:
              "AWS, Summary of the Amazon DynamoDB Service Disruption in the Northern Virginia (US-EAST-1) Region（2025年10月の障害報告）",
            url: "https://aws.amazon.com/message/101925/",
          },
        ],
        summary:
          "障害のときにだけ動かす仕組みを足すことだけでなく、障害のあとに動かさなければならないもの自体を減らすことにも価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "障害時にだけ必要になる仕組みを減らす",
      },
      {
        id: "tm-in-fail-small",
        lines: TECH_LESSON_LINES["tm-in-fail-small"],
        links: [
          {
            label:
              "Dane Knecht, Cloudflare outage on December 5, 2025（2025-12-05）",
            url: "https://blog.cloudflare.com/5-december-2025-outage/",
          },
          {
            label:
              "Jeremy Hartman, Code Orange: Fail Small is complete. The result is a stronger Cloudflare network（2026-05-01）",
            url: "https://blog.cloudflare.com/code-orange-fail-small-complete/",
          },
        ],
        summary:
          "変更を速く届けられる仕組みは誤った変更も速く届けることと、失敗の影響を小さな範囲に留める構造の考え方を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "小さく失敗するために設計する",
      },
      {
        id: "tm-in-recovery-reliability",
        lines: TECH_LESSON_LINES["tm-in-recovery-reliability"],
        links: [
          {
            label:
              "foostan, AI-native時代の信頼性を育てる、インシデント学習と改善ループの実践（2026-07-09）",
            url: "https://speakerdeck.com/foostan/ai-nativeshi-dai-noxin-lai-xing-woyu-teru-insidentoxue-xi-togai-shan-rupunoshi-jian",
          },
          {
            label:
              "John Allspaw, Stuart Rimell, Incident Response & AI - The Hard Parts（2026年、関連する問題意識。公開されている講演概要を補足資料とする）",
            url: "https://www.usenix.org/conference/srecon26emea/presentation/allspaw",
          },
        ],
        summary:
          "障害から復旧できたことと同じ障害に耐えられるようになったことは異なり、仕組みや資源の配分を変えてその結果まで確かめることが障害から学ぶことであることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "復旧できたことと、信頼性が高まったことは異なる",
      },
      {
        id: "tm-in-ownership",
        lines: TECH_LESSON_LINES["tm-in-ownership"],
        links: [
          {
            label:
              "joe（@joooee0000）, SRE依存からの脱却 運用を開発チームへ移す、フルサイクル開発体制の実践（SRE NEXT 2026、2026-07-11）",
            url: "https://speakerdeck.com/joooee0000/sreyi-cun-karanotuo-que-yun-yong-wokai-fa-timuheyi-su-hurusai-kurukai-fa-ti-zhi-noshi-jian",
          },
        ],
        summary:
          "運用を専門家に任せる分業が、変更した人が変更の結果を知る機会を失わせることがあり、変更の結果を次の設計に反映できる立場が要ることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "運用を委ねることと、運用から離れることは異なる",
      },
      {
        id: "tm-in-platform-users",
        lines: TECH_LESSON_LINES["tm-in-platform-users"],
        links: [
          {
            label:
              "Abby Bangser, Scaling Platform Building: Balancing What is Unique to Your Org and Common Across Teams（2025-02-03）",
            url: "https://www.syntasso.io/post/scaling-platform-building-balancing-what-is-unique-to-your-org-and-common-across-teams",
          },
          {
            label: "DORA, Platform engineering（補足資料）",
            url: "https://dora.dev/capabilities/platform-engineering/",
          },
        ],
        summary:
          "プラットフォームエンジニアリングでは、基盤の高度さではなく、その上で働く開発者の仕事がどう変わったかで価値を判断することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "プラットフォームの利用者は開発者である",
      },
    ],
  },
  {
    id: "tm-ai",
    lines: TECH_LESSON_LINES["tm-ai"],
    summary:
      "データから規則性を学び、予測や分類、生成を行う技術の分野のことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "AI・機械学習",
    under: [
      {
        id: "tm-ai-math",
        lines: TECH_LESSON_LINES["tm-ai-math"],
        summary:
          "線形代数、微分積分、確率・統計、最適化が機械学習のどこで使われるのかと、すべて習得してから始めなくてもよく、モデルを動かしながらそこで使われている数学に立ち返る学び方でもよいことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "数学的基礎",
        under: [
          {
            id: "tm-ai-linear",
            summary:
              "ベクトルと行列の計算を学ぶ。たくさんの数値をまとめて扱う機械学習の計算が、行列で書けることを確かめる。",
            timing: "いつでも",
            title: "線形代数",
          },
          {
            id: "tm-ai-calculus",
            summary:
              "微分を使って、値を少し変えたときに結果がどれだけ変わるのかを求める。モデルが誤差を小さくする方向を、どう見つけているのかが分かる。",
            timing: "いつでも",
            title: "微分積分",
          },
          {
            id: "tm-ai-stats",
            summary:
              "平均やばらつき、確率分布、一部のデータから全体を推し量る考え方のような、確率と統計の基本を、入門書や講義で学ぶ。機械学習では、最尤推定やベイズ推定、統計モデルとして使われる。調査結果やデータを読むときには、サンプルサイズや偏り、統計的に有意な差が実際に意味のある差なのかを確かめ、不確かさを踏まえて判断する手がかりになる。",
            timing: "いつでも",
            title: "確率・統計",
          },
          {
            id: "tm-ai-optimization",
            summary:
              "条件を満たす中で、一番よい値を探す方法を学ぶ。モデルの学習が、誤差を最も小さくする値を探す問題として書けることを確かめる。",
            timing: "微分積分を学んだら",
            title: "最適化",
          },
        ],
      },
      { also: "tm-be-python" },
      {
        id: "tm-ai-data",
        summary:
          "表のデータを読み込み、欠けた値や形式の違いを整えて、グラフにしてみる。データの癖を知ることが、学習の結果を左右することが分かる。",
        timing: "Python に慣れたら",
        title: "データ分析・前処理",
      },
      {
        id: "tm-ai-ml",
        lines: TECH_LESSON_LINES["tm-ai-ml"],
        summary:
          "機械学習は深層学習だけではなく単純なモデルにも価値があることと、何を機械に学習させるべきか、そもそも機械学習を使うべきかを判断することを、案内役と話しながら知る。",
        timing: "データを扱えるようになったら",
        title: "機械学習",
        under: [
          {
            id: "tm-ai-supervised",
            summary:
              "正解のついたデータから、入力と出力の関係を学ぶ教師あり学習を学ぶ。分類と回帰の違いを、簡単なデータで確かめる。",
            timing: "データを扱えるようになったら",
            title: "教師あり学習",
          },
          {
            id: "tm-ai-unsupervised",
            summary:
              "正解のないデータから、構造やまとまりを見つける教師なし学習を学ぶ。見つかったまとまりに、どんな意味があるかを考える。",
            timing: "データを扱えるようになったら",
            title: "教師なし学習",
          },
          {
            id: "tm-ai-self-supervised",
            summary:
              "データの一部を隠して残りから当てるなど、データそのものから学習の課題を作る自己教師あり学習を学ぶ。大規模なモデルの事前学習とのつながりを調べる。",
            timing: "機械学習を試したら",
            title: "自己教師あり学習",
          },
          {
            id: "tm-ai-rl",
            summary:
              "試行錯誤の結果から、よい行動を学ぶ強化学習を、簡単なゲームで試してみる。報酬の決め方で、学ぶ行動が変わることを確かめる。",
            timing: "いつでも",
            title: "強化学習",
          },
          {
            id: "tm-ai-linear-logistic",
            summary:
              "線形回帰とロジスティック回帰でモデルを作ってみる。それぞれの係数から、何が予測に効いているかを読み取る。",
            timing: "データを扱えるようになったら",
            title: "線形回帰・ロジスティック回帰",
          },
          {
            id: "tm-ai-tree-forest",
            summary:
              "決定木とランダムフォレストでモデルを作ってみる。木の分かれ方から、予測の根拠をたどれることを確かめる。",
            timing: "機械学習を試したら",
            title: "決定木・ランダムフォレスト",
          },
          {
            id: "tm-ai-gbdt",
            summary:
              "勾配ブースティングで表形式のデータを学習させてみる。深層学習よりも少ない計算で高い性能が出る場面があることを確かめる。",
            timing: "機械学習を試したら",
            title: "勾配ブースティング",
          },
          {
            id: "tm-ai-clustering",
            summary:
              "k-means などのクラスタリングで、データを似たもの同士のまとまりに分けてみる。まとまりの数をどう決めるかを考える。",
            timing: "機械学習を試したら",
            title: "クラスタリング",
          },
          {
            id: "tm-ai-dim-reduction",
            summary:
              "主成分分析などの次元削減で、たくさんの特徴を少ない数にまとめてみる。まとめたデータを図にして、何が見えるかを確かめる。",
            timing: "機械学習を試したら",
            title: "次元削減",
          },
        ],
      },
      {
        id: "tm-ai-dl",
        lines: TECH_LESSON_LINES["tm-ai-dl"],
        summary:
          "深層学習が特徴の表現そのものを学習することと、設計の一部が特徴を学習できる仕組みの設計へ移っただけで、技術を理解する価値は失われないことを、案内役と話しながら知る。",
        timing: "機械学習を試したら",
        title: "深層学習",
        under: [
          {
            id: "tm-ai-nn",
            summary:
              "小さなニューラルネットワークを自分で組み立て、簡単なデータを学習させてみる。層やユニットの数を変えると結果がどう変わるかを確かめる。",
            timing: "機械学習を試したら",
            title: "ニューラルネットワーク",
          },
          {
            id: "tm-ai-activation-loss",
            summary:
              "ニューラルネットワークに非線形性を与える活性化関数と、誤差の大きさを測る損失関数を学ぶ。損失関数の選び方で、学習する内容が変わることを確かめる。",
            timing: "深層学習を試したら",
            title: "活性化関数・損失関数",
          },
          {
            id: "tm-ai-backprop",
            summary:
              "出力の誤差から各パラメータの勾配を求める誤差逆伝播の仕組みを学ぶ。小さなネットワークで、勾配を手で計算してみる。",
            timing: "深層学習を試したら",
            title: "誤差逆伝播",
          },
          {
            id: "tm-ai-cnn",
            summary:
              "画像の局所的なパターンを捉える畳み込みニューラルネットワーク（CNN）で、画像を分類してみる。",
            timing: "深層学習を試したら",
            title: "CNN",
          },
          {
            id: "tm-ai-rnn-lstm",
            summary:
              "順番のあるデータを扱う RNN と、長い依存関係を扱いやすくした LSTM を学ぶ。Transformer との違いを比べる。",
            timing: "深層学習を試したら",
            title: "RNN・LSTM",
          },
          {
            id: "tm-ai-transformer",
            summary:
              "多くの生成AIの土台になっている Transformer の仕組みを学ぶ。文章のどの部分に注目して次の言葉を決めているのかを調べる。",
            timing: "深層学習を試したら",
            title: "Transformer",
          },
          {
            id: "tm-ai-transfer",
            summary:
              "学習済みのモデルを、別の課題に合わせて使い直す転移学習を試す。最初から学習させる場合と、必要なデータの量を比べる。",
            timing: "深層学習を試したら",
            title: "転移学習",
          },
        ],
      },
      {
        id: "tm-ai-framework",
        lines: TECH_LESSON_LINES["tm-ai-framework"],
        summary:
          "PyTorch などのフレームワークを使えば行列演算や自動微分を自分で実装しなくてよい一方で、データの変換から損失の計算、パラメータの更新までを追えるようになり、抽象化の内側も理解することを、案内役と話しながら知る。",
        timing: "深層学習を試したら",
        title: "学習フレームワーク",
        under: [
          {
            id: "tm-ai-sklearn",
            summary:
              "scikit-learn で、データの分割、学習、評価までを一通り行ってみる。さまざまなアルゴリズムを同じ書き方で試せることを確かめる。",
            timing: "いつでも",
            title: "scikit-learn",
          },
          {
            id: "tm-ai-pytorch",
            summary:
              "PyTorch で、小さなニューラルネットワークを作って学習させてみる。計算を一行ずつ確かめながら書ける作りに触れられる。",
            timing: "いつでも",
            title: "PyTorch",
          },
          {
            id: "tm-ai-tensorflow",
            summary:
              "TensorFlow で、小さなニューラルネットワークを作って学習させてみる。学習したモデルを、スマートフォンやブラウザで動かす道具もそろっていることを確かめる。",
            timing: "いつでも",
            title: "TensorFlow",
          },
          {
            id: "tm-ai-jax",
            summary:
              "JAX で、関数の微分や計算の高速化を試してみる。数式に近い書き方で、学習の仕組みを自分で組み立てられることが分かる。",
            timing: "いつでも",
            title: "JAX",
          },
        ],
      },
      {
        id: "tm-ai-applied",
        lines: TECH_LESSON_LINES["tm-ai-applied"],
        summary:
          "機械学習の難しさはモデルの性能だけでなく、何を予測し、何を正解とするのかという問題設定そのものにもあることと、機械学習を使わない方法と比べて導入する価値を評価することを、案内役と話しながら知る。",
        timing: "機械学習を試したら",
        title: "応用領域",
        under: [
          {
            id: "tm-ai-vision",
            summary:
              "画像に写っている物を見分けたり、位置を見つけたりするモデルを動かしてみる。写り方が変わると結果がどう変わるのかを確かめる。",
            timing: "いつでも",
            title: "コンピュータビジョン",
          },
          {
            id: "tm-ai-nlp",
            summary:
              "文章を分類したり、要約したりするモデルを動かしてみる。コンピュータが言葉をどのように数値として扱っているのかを調べる。",
            timing: "いつでも",
            title: "自然言語処理",
          },
          {
            id: "tm-ai-speech",
            summary:
              "音声を文字に起こすモデルと、文字から音声を作るモデルを動かしてみる。雑音や話し方の違いで結果がどう変わるのかを確かめる。",
            timing: "いつでも",
            title: "音声認識・音声合成",
          },
          {
            id: "tm-ai-recommend",
            summary:
              "利用者の行動の記録から、好みに合いそうな商品や記事を選ぶ仕組みを作ってみる。普段使っているサービスのおすすめが、どう決まっているのかを考える。",
            timing: "いつでも",
            title: "推薦システム",
          },
          {
            id: "tm-ai-forecast",
            summary:
              "過去のデータから将来の値を予測する時系列予測を試す。季節による変動や、予測の不確かさをどう扱うかを考える。",
            timing: "いつでも",
            title: "時系列予測",
          },
          {
            id: "tm-ai-anomaly",
            summary:
              "通常とは異なるデータを見つける異常検知を試す。異常がまれにしかないとき、何を基準に評価するかを考える。",
            timing: "いつでも",
            title: "異常検知",
          },
        ],
      },
      {
        id: "tm-ai-genai",
        lines: TECH_LESSON_LINES["tm-ai-genai"],
        summary:
          "生成 AI にはモデルを研究・開発する領域と既存のモデルを使ってシステムを作る領域があることと、同じ入力に同じ出力が返るとは限らない生成 AI を組み込んだシステムを、どう評価するのかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "生成AI",
        under: [
          { also: "tm-ai-transformer" },
          {
            id: "tm-ai-llm",
            summary:
              "大規模言語モデルを API や手元の環境で動かしてみる。指示の書き方によって、答えがどう変わるのかを確かめる。",
            timing: "いつでも",
            title: "大規模言語モデル",
          },
          {
            id: "tm-ai-tokenization",
            summary:
              "文章をモデルが扱う単位（トークン）に分けるトークナイゼーションを学ぶ。同じ文章でも、言語によってトークンの数がどう違うかを確かめる。",
            timing: "いつでも",
            title: "トークナイゼーション",
          },
          {
            id: "tm-ai-embedding",
            summary:
              "文章や画像をベクトルとして表す埋め込み表現を作ってみる。似た意味のものが近いベクトルになるかを確かめる。",
            timing: "いつでも",
            title: "埋め込み表現（Embedding）",
          },
          {
            id: "tm-ai-pre-post-training",
            summary:
              "大量のデータで一般的な能力を学ぶ事前学習と、その後に用途に合わせて調整する事後学習の違いを学ぶ。モデルの能力がどの段階で身につくのかを調べる。",
            timing: "深層学習を試したら",
            title: "事前学習・事後学習",
          },
          {
            id: "tm-ai-image",
            summary:
              "文章から画像を作るモデルを動かしてみる。ノイズから少しずつ画像を作り出す仕組みを学ぶ。",
            timing: "いつでも",
            title: "画像生成モデル",
          },
          {
            id: "tm-ai-multimodal",
            summary:
              "画像や音声と文章を一緒に扱うマルチモーダルモデルを動かしてみる。画像についての質問にどこまで答えられるかを確かめる。",
            timing: "いつでも",
            title: "マルチモーダルモデル",
          },
          {
            id: "tm-ai-rag",
            summary:
              "手元の文書から関係する部分を探し、言語モデルに渡して答えさせる RAG を作ってみる。根拠のある答えを返させる工夫を知る。",
            timing: "大規模言語モデルを使ったら",
            title: "RAG",
          },
          {
            id: "tm-ai-finetune",
            summary:
              "学習済みのモデルに、自分で用意したデータを追加で学習させてみる。少ないデータでも、目的に合った答え方に変えられることを確かめる。",
            timing: "大規模言語モデルを使ったら",
            title: "ファインチューニング・LoRA",
          },
          {
            id: "tm-ai-preference",
            summary:
              "人間の好みに沿う答えを返すようにモデルを調整する選好最適化（RLHF や DPO など）を学ぶ。何を好ましいとするかを誰が決めているのかを考える。",
            timing: "大規模言語モデルを使ったら",
            title: "選好最適化（RLHF・DPOなど）",
          },
          {
            id: "tm-ai-hf-transformers",
            summary:
              "Hugging Face Transformers で、公開されている学習済みモデルを読み込んで動かしてみる。モデルカードから、学習データや制約を確かめる。",
            timing: "いつでも",
            title: "Hugging Face Transformers",
          },
          {
            id: "tm-ai-agent",
            summary:
              "言語モデルに道具を使わせ、調べものや作業を何段階も進めさせる仕組みを作ってみる。どこで失敗しやすいのかを確かめる。",
            timing: "大規模言語モデルを使ったら",
            title: "AIエージェント",
          },
        ],
      },
      {
        id: "tm-ai-eval",
        lines: TECH_LESSON_LINES["tm-ai-eval"],
        summary:
          "評価指標を選ぶことは何を重要な成果とし、どの失敗を重く扱うかを決めることであり、ベンチマークの数値が現実の価値を示すとは限らないことを、案内役と話しながら知る。",
        timing: "機械学習を試したら",
        title: "モデルの評価",
        under: [
          {
            id: "tm-ai-split",
            summary:
              "データを学習用、検証用、テスト用に分け、それぞれの役割を学ぶ。テスト用のデータを何度も見て調整すると何が起きるかを考える。",
            timing: "機械学習を試したら",
            title: "学習・検証・テストデータ",
          },
          {
            id: "tm-ai-overfit",
            summary:
              "学習データにだけ合いすぎる過学習と、新しいデータへの強さである汎化性能を学ぶ。学習データと検証データの性能の差を確かめる。",
            timing: "機械学習を試したら",
            title: "過学習・汎化性能",
          },
          {
            id: "tm-ai-regularization",
            summary:
              "過学習を抑える正則化を試す。正則化の強さを変えると、学習データと検証データの性能がどう変わるかを確かめる。",
            timing: "機械学習を試したら",
            title: "正則化",
          },
          {
            id: "tm-ai-cv",
            summary:
              "データを何通りかに分けて評価を繰り返す交差検証を行ってみる。一度だけ分けた場合と、評価のばらつきを比べる。",
            timing: "機械学習を試したら",
            title: "交差検証",
          },
          {
            id: "tm-ai-metrics",
            summary:
              "正解率、適合率、再現率、F 値などの評価指標を学ぶ。データの偏りがあるとき、正解率だけでは何が見えなくなるかを確かめる。",
            timing: "機械学習を試したら",
            title: "評価指標",
          },
          {
            id: "tm-ai-baseline",
            summary:
              "新しいモデルを、機械学習を使わない方法や単純なモデルと比べてみる。差がどれだけあれば導入する価値があるかを考える。",
            timing: "機械学習を試したら",
            title: "ベースラインとの比較",
          },
          {
            id: "tm-ai-leak",
            summary:
              "予測の時点では使えないはずの情報が学習や評価に混ざるデータリークを学ぶ。時系列のデータで、分け方によって評価がどう変わるかを確かめる。",
            timing: "機械学習を試したら",
            title: "データリーク",
          },
          {
            id: "tm-ai-benchmark",
            summary:
              "公開されているベンチマークで、何をどう測っているのかを読んでみる。学習データとの重複や、実際の利用環境との違いを考える。",
            timing: "いつでも",
            title: "ベンチマーク",
          },
        ],
      },
      {
        id: "tm-ai-inference",
        lines: TECH_LESSON_LINES["tm-ai-inference"],
        summary:
          "推論の最適化はモデルを可能な限り速く動かすことではなく、必要な能力を必要な条件の中で利用できるようにすることであり、速度・精度・費用が互いに関係していることを、案内役と話しながら知る。",
        timing: "モデルを動かしたら",
        title: "推論の最適化",
        under: [
          {
            id: "tm-ai-quantization",
            summary:
              "モデルのパラメータを少ないビット数で表す量子化を試す。メモリの量と、課題での性能がどう変わるかを比べる。",
            timing: "モデルを動かしたら",
            title: "量子化",
          },
          {
            id: "tm-ai-distillation",
            summary:
              "大きなモデルの出力を手本に小さなモデルを学習させる知識蒸留を学ぶ。小さくしたモデルで、何が保たれ何が失われるかを確かめる。",
            timing: "モデルを動かしたら",
            title: "知識蒸留",
          },
          {
            id: "tm-ai-pruning",
            summary:
              "影響の小さいパラメータやつながりを取り除くプルーニングを試す。どこまで削ると性能が落ちるかを確かめる。",
            timing: "モデルを動かしたら",
            title: "プルーニング",
          },
          {
            id: "tm-ai-batching",
            summary:
              "複数のリクエストをまとめて処理するバッチ処理を試す。処理できる量と、一件あたりの待ち時間がどう変わるかを比べる。",
            timing: "モデルを動かしたら",
            title: "バッチ処理（推論）",
          },
          {
            id: "tm-ai-kv-cache",
            summary:
              "言語モデルの推論で、すでに計算した結果を再利用する KV Cache の仕組みを学ぶ。長い文章を扱うときのメモリの使い方を考える。",
            timing: "モデルを動かしたら",
            title: "KV Cache",
          },
          {
            id: "tm-ai-onnx",
            summary:
              "学習したモデルを ONNX 形式に変換し、ONNX Runtime で動かしてみる。学習したフレームワークと別の環境で動かせることを確かめる。",
            timing: "モデルを動かしたら",
            title: "ONNX Runtime",
          },
          {
            id: "tm-ai-vllm",
            summary:
              "vLLM で、言語モデルを複数のリクエストに同時に応答させてみる。処理できる量や応答の速さを測る。",
            timing: "モデルを動かしたら",
            title: "vLLM",
          },
          { also: "ai-llama-cpp" },
        ],
      },
      {
        id: "tm-ai-safety",
        summary:
          "AI の判断に含まれる偏りや、誤った答え、悪用のされ方を知る。作る側が何に気をつけるべきかを考える。",
        timing: "いつでも",
        title: "AIの安全性・倫理",
      },
      {
        id: "tm-ai-mlops",
        lines: TECH_LESSON_LINES["tm-ai-mlops"],
        summary:
          "モデルは完成品ではなくデータや利用環境との関係の中で価値が変化する成果物であり、再現性や監視を含めて機械学習システムを維持していくことを、案内役と話しながら知る。",
        timing: "モデルを公開したら",
        title: "MLOps",
        under: [
          {
            id: "tm-ai-experiment-tracking",
            summary:
              "学習の条件、パラメータ、評価結果を記録して、複数の実験を比べられるようにする。",
            timing: "モデルを学習させたら",
            title: "実験管理",
          },
          {
            id: "tm-ai-data-model-versioning",
            summary:
              "学習に使ったデータとできたモデルに版をつけて管理する。どのデータからどのモデルができたかをたどれるようにする。",
            timing: "モデルを学習させたら",
            title: "データ・モデルのバージョン管理",
          },
          {
            id: "tm-ai-reproducibility",
            summary:
              "乱数の種や実行環境を固定し、同じ学習を繰り返して同じ結果になるかを確かめる。",
            timing: "モデルを学習させたら",
            title: "学習の再現性",
          },
          {
            id: "tm-ai-serving",
            summary:
              "学習したモデルを API として公開し、ほかのプログラムから使えるようにする。学習時と同じ前処理が使われているかを確かめる。",
            timing: "モデルを公開したら",
            title: "モデルサービング",
          },
          {
            id: "tm-ai-model-monitoring",
            summary:
              "公開したモデルの予測の品質を、サーバーの稼働とは別に見張る方法を考える。正解が後から分かる場合と分からない場合で、何を測るかを考える。",
            timing: "モデルを公開したら",
            title: "モデルの監視",
          },
          {
            id: "tm-ai-drift",
            summary:
              "入力データの分布が変わるデータドリフトと、入力と出力の関係そのものが変わるコンセプトドリフトの違いを学ぶ。それぞれに気づく方法を考える。",
            timing: "モデルを公開したら",
            title: "データドリフト・コンセプトドリフト",
          },
          {
            id: "tm-ai-mlflow",
            summary: "MLflow で、実験の記録やモデルの管理を試してみる。",
            timing: "モデルを学習させたら",
            title: "MLflow",
          },
        ],
      },
      {
        id: "tm-ai-training-design",
        lines: TECH_LESSON_LINES["tm-ai-training-design"],
        links: [
          {
            label:
              "Allen Institute for AI（Olmo開発チーム）, Olmo 3: Charting a path through the model flow to lead open-source AI（2025-11-20）",
            url: "https://allenai.org/blog/olmo3",
          },
        ],
        summary:
          "データの量だけではモデルが何を学ぶ機会を得たのかは分からず、データの選び方や与え方もモデルの性質を形作ることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "データを集めることと、学習を設計することは異なる",
      },
      {
        id: "tm-ai-what-changed",
        lines: TECH_LESSON_LINES["tm-ai-what-changed"],
        links: [
          {
            label: "Andrej Karpathy, 2025 LLM Year in Review（2025-12-19）",
            url: "https://karpathy.bearblog.dev/year-in-review-2025/",
          },
          {
            label:
              "Nathan Lambert, Reinforcement learning with random rewards actually works with Qwen 2.5（2025-05-27、本人が研究に参加した事例とその解釈）",
            url: "https://www.interconnects.ai/p/reinforcement-learning-with-random",
          },
        ],
        summary:
          "学習後に解けるようになった問題を見て、新しい解き方を獲得したのか、既にあった解き方を多く使うようになったのかなど、何が変わったのかを区別して調べることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "学習によって、何が変わったのか？",
      },
      {
        id: "tm-ai-abstain",
        lines: TECH_LESSON_LINES["tm-ai-abstain"],
        links: [
          {
            label:
              "Adam Tauman Kalai, Ofir Nachum, Santosh S. Vempala, Edwin Zhang, Why Language Models Hallucinate（2025-09-04）",
            url: "https://arxiv.org/abs/2509.04664",
          },
          {
            label:
              "OpenAI（論文著者らによる解説）, Why language models hallucinate（2025-09-05）",
            url: "https://openai.com/index/why-language-models-hallucinate/",
          },
        ],
        summary:
          "どんな質問にも答えるAIと分からないと伝えられるAIのどちらが望ましいかは用途で変わり、必要な情報がないことを扱えることもモデルの能力であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "答えないことにも能力が必要である",
      },
      {
        id: "tm-ai-predict-vs-change",
        lines: TECH_LESSON_LINES["tm-ai-predict-vs-change"],
        links: [
          {
            label:
              "Susan Athey, Niall Keleher, Jann Spiess, Machine Learning Who to Nudge: Causal vs Predictive Targeting in a Field Experiment on Student Financial Aid Renewal（Journal of Econometrics、2025年。著者による公開プレプリントは2023年）",
            url: "https://www.gsb.stanford.edu/faculty-research/publications/machine-learning-who-nudge-causal-vs-predictive-targeting-field",
          },
          {
            label:
              "公開プレプリント（Machine Learning Who to Nudge: Causal vs Predictive Targeting in a Field Experiment on Student Financial Aid Renewal）",
            url: "https://arxiv.org/abs/2310.08672",
          },
          {
            label:
              "Lydia T. Liu et al., Bridging Prediction and Intervention Problems in Social Systems（2025-07-07初版、研究者らによるワーキングペーパー）",
            url: "https://arxiv.org/abs/2507.05216",
          },
        ],
        summary:
          "結果を正確に予測することと、働きかけによって結果を変えることは異なり、予測したいのか選びたいのか結果を変えたいのかを区別することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "予測することと、結果を変えることは異なる",
      },
      {
        id: "tm-ai-skill-acquisition",
        lines: TECH_LESSON_LINES["tm-ai-skill-acquisition"],
        links: [
          {
            label:
              "Greg Kamradt, ARC-AGI-2: A New Challenge for Frontier AI Reasoning Systems（2025-05-20）",
            url: "https://arcprize.org/blog/arc-agi-2-technical-report",
          },
          {
            label:
              "ARC Prize Foundation, ARC-AGI-3: A New Challenge for Frontier Agentic Intelligence（2026-04-22。Cholletによる知能の評価の問題意識を引き継ぐ技術報告）",
            url: "https://arcprize.org/media/ARC_AGI_3_Technical_Report.pdf",
          },
        ],
        summary:
          "ある問題を解ける能力と、新しく出会った問題の解き方を獲得する能力を分けて、AIの進化を捉えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "問題を解けることと、解き方を獲得できることは異なる",
      },
      {
        id: "tm-ai-compute-cost",
        lines: TECH_LESSON_LINES["tm-ai-compute-cost"],
        links: [
          {
            label:
              "Tri Daoら, FlashAttention-4: Algorithm and Kernel Pipelining Co-Design for Asymmetric Hardware Scaling（2026年、開発者による技術解説）",
            url: "https://tridao.me/blog/2026/flash4/",
          },
        ],
        summary:
          "GPUの演算性能だけでは計算の速さや費用は決まらず、計算を現実の時間と資源で成立させる技術も機械学習を支えてきたことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "計算量だけでは、計算の費用は分からない",
      },
      {
        id: "tm-ai-research",
        lines: TECH_LESSON_LINES["tm-ai-research"],
        links: [
          {
            label:
              "Andrej Karpathy, autoresearch（2026年、実験設計のREADMEと公開コード）",
            url: "https://github.com/karpathy/autoresearch",
          },
          {
            label:
              "Nathan Lambert, Lossy self-improvement（2026-03-22、研究自動化と継続的なモデル改善についての本人の見解）",
            url: "https://www.interconnects.ai/p/lossy-self-improvement",
          },
        ],
        summary:
          "多くの実験を回せることと新しい知識を得られることは必ずしも同じではなく、実験を回せる力によってどんな問いを扱えるようになったかという視点も研究では大切になることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "実験を回すことと、研究を進めることは異なる",
      },
    ],
  },
  {
    id: "tm-mobile",
    lines: TECH_LESSON_LINES["tm-mobile"],
    summary:
      "スマートフォンやパソコンの上で動くアプリケーションを作る分野のことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "モバイル・デスクトップ",
    under: [
      {
        id: "tm-mo-ios",
        lines: TECH_LESSON_LINES["tm-mo-ios"],
        summary:
          "iOS アプリケーションは端末の機能を使える一方で、権限やバッテリー消費のように端末上で動くからこそ考えることが増えることと、Human Interface Guidelines に触れ、シミュレーターだけでなく実際の端末で使ってみることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "iOS",
        under: [
          {
            id: "tm-mo-swift",
            summary:
              "Swift で小さなプログラムを書いてみる。値がないかもしれない場合を、書き方で区別する考え方に触れられる。",
            timing: "いつでも",
            title: "Swift",
          },
          {
            id: "tm-mo-swiftui",
            summary:
              "SwiftUI で、画面を一つ作ってシミュレータで動かしてみる。データが変わると画面がどう更新されるのかを確かめる。",
            timing: "Swift に慣れたら",
            title: "SwiftUI",
          },
          {
            id: "tm-mo-uikit",
            summary:
              "UIKit で、画面を一つ作って動かしてみる。長く使われてきた命令的な画面の組み立て方を、SwiftUI と比べる。",
            timing: "Swift に慣れたら",
            title: "UIKit",
          },
          {
            id: "tm-mo-xcode",
            summary:
              "Xcode でプロジェクトを作り、シミュレーターと実機でアプリを動かしてみる。デバッガやプロファイラの使い方に触れる。",
            timing: "いつでも",
            title: "Xcode",
          },
        ],
      },
      {
        id: "tm-mo-android",
        lines: TECH_LESSON_LINES["tm-mo-android"],
        summary:
          "Android にはさまざまなメーカーや画面サイズの端末があることと、OS によってプロセスが終了される可能性を踏まえ、どの状態を保持し、どの状態を再構築するのかを考えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "Android",
        under: [
          {
            id: "tm-be-kotlin",
            summary:
              "Kotlin で小さなプログラムを書いてみる。Java と同じ環境で動き、Android アプリの開発でも使われる言語だと分かる。",
            timing: "いつでも",
            title: "Kotlin",
          },
          {
            id: "tm-mo-compose",
            summary:
              "Jetpack Compose で、画面を一つ作ってエミュレータで動かしてみる。データが変わると画面がどう更新されるのかを確かめる。",
            timing: "Kotlin に慣れたら",
            title: "Jetpack Compose",
          },
          {
            id: "tm-mo-android-views",
            summary:
              "XML でレイアウトを書く従来の Android Views で、画面を一つ作ってみる。Jetpack Compose と書き方や更新の仕組みを比べる。",
            timing: "Kotlin に慣れたら",
            title: "Android Views",
          },
          {
            id: "tm-mo-android-studio",
            summary:
              "Android Studio でプロジェクトを作り、エミュレータと実機でアプリを動かしてみる。デバッガやプロファイラの使い方に触れる。",
            timing: "いつでも",
            title: "Android Studio",
          },
        ],
      },
      {
        id: "tm-mo-cross",
        lines: TECH_LESSON_LINES["tm-mo-cross"],
        summary:
          "クロスプラットフォームの技術ごとに思想や抽象化の範囲が異なることと、コードをどれだけ共有できるかだけでなく、どこを共有し、どこをプラットフォームごとに分けるのかを考えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "クロスプラットフォーム",
        under: [
          {
            id: "tm-mo-flutter",
            summary:
              "Flutter で、一つのコードから iOS と Android の両方で動くアプリを作ってみる。OS ごとの見た目や動きの違いをどう扱っているのかを確かめる。",
            timing: "いつでも",
            title: "Flutter",
          },
          {
            id: "tm-mo-rn",
            summary:
              "React Native で、React の書き方のままスマートフォンのアプリを作ってみる。Web の画面づくりとどこが同じで、どこが違うのかを比べる。",
            timing: "React に慣れたら",
            title: "React Native",
          },
          {
            id: "tm-mo-kmp",
            summary:
              "Kotlin Multiplatform で、業務ロジックなどのコードを iOS と Android で共有してみる。画面は各プラットフォームで作る場合と、何を共有するのかを確かめる。",
            timing: "Kotlin に慣れたら",
            title: "Kotlin Multiplatform",
          },
          {
            id: "tm-mo-cmp",
            summary:
              "Compose Multiplatform で、画面のコードまで複数のプラットフォームで共有してみる。Kotlin Multiplatform と共有する範囲の違いを比べる。",
            timing: "Kotlin に慣れたら",
            title: "Compose Multiplatform",
          },
          {
            id: "tm-mo-maui",
            summary:
              ".NET MAUI で、C# から複数のプラットフォームで動くアプリを作ってみる。",
            timing: "C# に慣れたら",
            title: ".NET MAUI",
          },
          {
            id: "tm-mo-capacitor",
            summary:
              "Capacitor で、Web アプリをスマートフォンのアプリとして包んで動かしてみる。端末の機能を Web のコードから呼ぶ仕組みを確かめる。",
            timing: "JavaScript に慣れたら",
            title: "Capacitor",
          },
          {
            id: "tm-mo-pwa",
            summary:
              "Web アプリを PWA にして、ホーム画面への追加やオフラインでの表示を試してみる。ネイティブのフレームワークではなく、Web による選択肢であることを確かめる。",
            timing: "JavaScript に慣れたら",
            title: "PWA",
          },
        ],
      },
      {
        id: "tm-mo-desktop",
        lines: TECH_LESSON_LINES["tm-mo-desktop"],
        summary:
          "デスクトップアプリケーションがローカルファイルや OS の機能を通じて利用者の作業環境と密接に関わることと、配布やアップデート、UI を表示する領域と OS の機能にアクセスする領域の分け方まで考える必要があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "デスクトップ",
        under: [
          {
            id: "tm-mo-electron",
            summary:
              "Electron で、HTML と JavaScript を使ってパソコンのアプリを作ってみる。Web の技術でファイルや OS の機能を扱う方法を知る。",
            timing: "JavaScript に慣れたら",
            title: "Electron",
          },
          {
            id: "tm-mo-tauri",
            summary:
              "Tauri で、Web の技術を使った小さなパソコンのアプリを作ってみる。Electron と比べて、アプリの大きさやメモリの使い方がどう違うのかを確かめる。",
            timing: "JavaScript に慣れたら",
            title: "Tauri",
          },
          {
            id: "tm-mo-qt",
            summary:
              "Qt で、Windows、macOS、Linux で動くアプリを作ってみる。C++ や Python から画面を組み立てる方法に触れられる。",
            timing: "いつでも",
            title: "Qt",
          },
          {
            id: "tm-mo-dotnet",
            summary:
              ".NET で、C# を使ったパソコンのアプリを作ってみる。Windows の機能と連携するアプリの作り方に触れられる。",
            timing: "C# に慣れたら",
            title: ".NET",
          },
          {
            id: "tm-mo-wpf-winui",
            summary:
              "WPF や WinUI で、Windows のアプリを作ってみる。Windows の見た目や操作に沿った画面の作り方に触れる。",
            timing: "C# に慣れたら",
            title: "WPF・WinUI",
          },
          {
            id: "tm-mo-appkit",
            summary:
              "AppKit で、macOS のアプリを作ってみる。メニューやウィンドウなど、デスクトップ特有の部品の扱い方に触れる。",
            timing: "Swift に慣れたら",
            title: "AppKit",
          },
          { also: "tm-mo-swiftui" },
          {
            id: "tm-mo-avalonia",
            summary:
              "Avalonia で、C# から Windows、macOS、Linux で動くアプリを作ってみる。",
            timing: "C# に慣れたら",
            title: "Avalonia",
          },
          {
            id: "tm-mo-gtk",
            summary: "GTK で、Linux のデスクトップで動くアプリを作ってみる。",
            timing: "いつでも",
            title: "GTK",
          },
        ],
      },
      {
        id: "tm-mo-device-lifecycle",
        lines: TECH_LESSON_LINES["tm-mo-device-lifecycle"],
        summary:
          "端末の機能にアクセスできることといつでも利用できることは異なり、アプリケーションが利用者の生活の中でどう動き続け、あるいは中断されるのかを考えることを、案内役と話しながら知る。",
        timing: "アプリを一つ作ったら",
        title: "デバイスAPI・ライフサイクル",
        under: [
          {
            id: "tm-mo-device",
            summary:
              "カメラや位置情報、センサーなど、端末の機能をアプリから使ってみる。利用者に許可を求める仕組みも確かめる。",
            timing: "アプリを一つ作ったら",
            title: "デバイスAPI",
          },
          {
            id: "tm-mo-permissions",
            summary:
              "カメラや位置情報などの権限を求め、利用者が拒否したときにもアプリが動き続けるようにしてみる。",
            timing: "アプリを一つ作ったら",
            title: "権限管理",
          },
          {
            id: "tm-mo-lifecycle",
            summary:
              "アプリが裏に回ったり終了されたりしたときの動きを確かめ、入力途中の内容をどこまで復元できるようにするかを考える。",
            timing: "アプリを一つ作ったら",
            title: "ライフサイクル・状態復元",
          },
          {
            id: "tm-mo-background",
            summary:
              "アプリが表に出ていないときに処理を動かす仕組みを試す。バッテリーや OS の制約で、何が許されているかを確かめる。",
            timing: "アプリを一つ作ったら",
            title: "バックグラウンド処理",
          },
          {
            id: "tm-mo-local-storage",
            summary:
              "端末の中にデータを保存し、アプリを再起動しても読み出せるようにしてみる。保存先によって、消えるタイミングがどう違うかを確かめる。",
            timing: "アプリを一つ作ったら",
            title: "ローカルデータの永続化",
          },
          {
            id: "tm-mo-offline",
            summary:
              "通信がつながらないときにもアプリが使えるよう、データを端末に保存して後でサーバーとそろえる方法を学ぶ。",
            timing: "アプリを一つ作ったら",
            title: "オフライン処理",
          },
          {
            id: "tm-mo-sync",
            summary:
              "端末とサーバーのデータを同期し、別の端末で同じデータが変更されたときに何を正とするかを決めてみる。",
            timing: "アプリを一つ作ったら",
            title: "データ同期・競合解決",
          },
          {
            id: "tm-mo-device-testing",
            summary:
              "実機でアプリを動かし、動作の重さや電池の減り方をプロファイラで測ってみる。シミュレーターでは見つからない問題を探す。",
            timing: "アプリを一つ作ったら",
            title: "実機テスト・プロファイリング",
          },
        ],
      },
      {
        id: "tm-mo-distribution",
        lines: TECH_LESSON_LINES["tm-mo-distribution"],
        summary:
          "アプリケーションの配信は開発の最後の手続きではなく、署名や更新、互換性やデータ移行を含めて、利用者との関係を継続するための設計の一部であることを、案内役と話しながら知る。",
        timing: "アプリを一つ作ったら",
        title: "アプリケーション配信",
        under: [
          {
            id: "tm-mo-build-packaging",
            summary:
              "アプリをビルドし、配布できる形式にまとめてみる。対応する OS や CPU アーキテクチャの違いを確かめる。",
            timing: "アプリを一つ作ったら",
            title: "ビルド・パッケージング",
          },
          {
            id: "tm-mo-code-signing",
            summary:
              "アプリにコード署名をして、誰が作り、署名後に改変されていないかを確かめられるようにする。署名が安全性まで保証するわけではないことを知る。",
            timing: "アプリを一つ作ったら",
            title: "コード署名",
          },
          {
            id: "tm-mo-stores",
            summary:
              "App Store や Google Play に公開するまでの手順と審査の仕組みを調べる。",
            timing: "アプリを一つ作ったら",
            title: "App Store・Google Play",
          },
          {
            id: "tm-mo-desktop-distribution",
            summary:
              "デスクトップアプリを、インストーラーやパッケージとして配布してみる。OS ごとに求められる手続きを確かめる。",
            timing: "アプリを一つ作ったら",
            title: "デスクトップアプリの配布",
          },
          {
            id: "tm-mo-update-migration",
            summary:
              "アプリの更新を届け、古い形式のローカルデータを新しい版で読み込めるようにする。古いアプリと新しいサーバーが通信する場合も考える。",
            timing: "アプリを一つ作ったら",
            title: "アップデート・データ移行",
          },
        ],
      },
      {
        id: "tm-mo-why-share-code",
        lines: TECH_LESSON_LINES["tm-mo-why-share-code"],
        links: [
          {
            label:
              "Mustafa Ali, Five Years of React Native at Shopify（2025-01-13、React Nativeの成果、開発速度、プラットフォームの専門性について）",
            url: "https://shopify.engineering/five-years-of-react-native-at-shopify",
          },
          {
            label:
              "Mustafa Ali, Back to Native（2026-09-10、コーディングエージェントによる費用構造の変化と、技術選定の再評価）",
            url: "https://shopify.engineering/back-to-native",
          },
          {
            label:
              "Max Da Silva, Jason Kim, Quique Fagoaga, Shop App Migration（2026-09-10、既存製品の移行、比較と検証、プラットフォームごとの実装。12週間は当該プロジェクトの実績であり、一般的な期間ではない）",
            url: "https://shopify.engineering/shop-app-migration",
          },
        ],
        summary:
          "iOSとAndroidでコードを共通化する価値はそれぞれの実装を維持する費用にも左右され、共通化で何を維持しやすくしたかったのか、何を諦めていたのか、その前提が今も成り立つのかを理解することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "共通化する理由は、時代によって変わる",
      },
      {
        id: "tm-mo-async-concurrency",
        lines: TECH_LESSON_LINES["tm-mo-async-concurrency"],
        links: [
          {
            label:
              "Swift.org, Swift 6.2 Released（2025-09-15、Main Actorへのデフォルト隔離の選択、nonisolated asyncの実行コンテキストに関する新しい設定、@concurrent）",
            url: "https://www.swift.org/blog/swift-6.2-released/",
          },
          {
            label:
              "Apple WWDC25, Embracing Swift concurrency（2025年、UIと非同期処理、必要な箇所に並行性を導入する考え方）",
            url: "https://developer.apple.com/videos/play/wwdc2025/268/",
          },
        ],
        summary:
          "通信を待つこと、画像を展開すること、画面を更新することはそれぞれ性質が異なり、まとめて非同期処理と呼ぶと何が操作を妨げているのか分からなくなることがあると、案内役と話しながら知る。",
        timing: "いつでも",
        title: "非同期にすることと、並行して実行することは異なる",
      },
      {
        id: "tm-mo-critical-path",
        lines: TECH_LESSON_LINES["tm-mo-critical-path"],
        links: [
          {
            label:
              "Jimmy Cleary, Hyun Jun Jin, Andreas Gampe, Minjang Kim, Shane Nay, Accelerating our Android apps with Baseline Profiles（2025-10-01、ARTの実行時の費用、利用経路ごとの実測、Baseline Profilesの生成と調整。Metaの測定結果を他のアプリにそのまま適用しない）",
            url: "https://engineering.fb.com/2025/10/01/android/accelerating-our-android-apps-with-baseline-profiles/",
          },
          {
            label:
              "Android Developers, Measuring app performance（計測の観点を補う公式資料）",
            url: "https://developer.android.com/topic/performance/measuring-performance",
          },
        ],
        summary:
          "ある処理が速くなっても使い心地が同じだけ良くなるとは限らず、利用者が通る経路のどこで待つ必要があるのかを理解して、必要な仕事を必要なときに適切な費用で行えるようにすることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "利用者が通る経路を、速くする",
      },
      {
        id: "tm-mo-local-data",
        lines: TECH_LESSON_LINES["tm-mo-local-data"],
        links: [
          {
            label:
              "Martin Kleppmann, Increasing Users' Data Agency: from BlueSky's AT Protocol to the Local-First Software Movement（2026-06-15、本人インタビュー。データの主体性、サービスへの依存、端末を中心にしたデータ管理と共同作業）",
            url: "https://www.infoq.com/podcasts/increasing-users-data-agency/",
          },
          {
            label:
              "Martin Kleppmann, Adam Wiggins, Peter van Hardenberg, Mark McGranaghan, Local-first software（2019年、原典。利用の自由、長期的な保存、オフラインと協働、CRDTの可能性と課題）",
            url: "https://www.inkandswitch.com/essay/local-first/",
          },
        ],
        summary:
          "端末にデータがあることと、利用者がそのデータを自由に利用できることは必ずしも同じではなく、その仕組みで利用者が何を自由にでき、何を自分で引き受けることになるのかを理解することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "端末にデータがあることと、利用者がデータを持つことは異なる",
      },
      {
        id: "tm-mo-native-behavior",
        lines: TECH_LESSON_LINES["tm-mo-native-behavior"],
        links: [
          {
            label:
              "Paulo Andrade, Using SwiftUI to Build a Mac-assed App in 2026（2026-05-06、選択・フォーカス・コンテキストメニュー、ドラッグ＆ドロップ、キーボード操作などの具体的な移植経験。各APIについての評価は記事執筆時点のもの）",
            url: "https://pfandrade.me/blog/mac-assed-swiftui-app/",
          },
          {
            label:
              "John Gruber, SwiftUI-Only Makes It Easy to Develop Bad Apps（2026-06-07、従来の操作上の保証と、macOS 26のJournalで本人が経験したUndoの問題。個別事例からSwiftUIのすべての実装について結論を出さない）",
            url: "https://daringfireball.net/2026/06/swiftui_only_makes_it_easy_to_develop_bad_apps",
          },
        ],
        summary:
          "OSの部品で見た目を揃えても、利用者が期待する操作ができるとは限らず、外観に加えて状態や操作の意味をプラットフォームと揃えることもアプリケーションの品質を支えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ネイティブの見た目と、ネイティブの振る舞いは異なる",
      },
      {
        id: "tm-mo-ffi-boundaries",
        lines: TECH_LESSON_LINES["tm-mo-ffi-boundaries"],
        links: [
          {
            label:
              "Mitchell Hashimoto, We Rewrote the Ghostty GTK Application（2025-08-14、Ghosttyの共通コアとプラットフォーム実装、GObjectの寿命管理・変更通知への統合、ValgrindによるFFI境界の検証）",
            url: "https://mitchellh.com/writing/ghostty-gtk-rewrite",
          },
        ],
        summary:
          "FFIなどでOSの機能を呼び出せるようになっても、呼び出した先の仕組みが期待する規則まで理解できているとは限らず、境界の両側の規則を理解し、寿命と責務を整合させることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "OSの機能を呼び出せることと、その仕組みに参加できることは異なる",
      },
      {
        id: "tm-mo-less-rendering",
        lines: TECH_LESSON_LINES["tm-mo-less-rendering"],
        links: [
          {
            label:
              "Nathan Sobo, Zed 1.0（2026-04-29、Atom・Electronの経験を踏まえた独自のUI基盤への投資と、複数OSのエディタ機能を実現するための長期的な開発）",
            url: "https://zed.dev/blog/zed-1-0",
          },
          {
            label:
              "Anthony Eid, This Month in GPUI: November 2026（2026-12-17、特にGPU Pipeline・Retained mode・Frame timing on macOS。描画基盤の維持費、消費電力、時刻に基づくアニメーション、レイアウトキャッシュ、overdrawの削減。測定結果は対象やハードウェア、同時期の変更に依存する）",
            url: "https://zed.dev/blog/this-month-in-gpui-2026-11",
          },
        ],
        summary:
          "描画を速く実行できるようにすることと、不要な描画の仕事を行わないようにすることは異なり、画面が変化しない時間や長時間の利用で使う端末の資源まで設計の対象にすることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "速く描画することと、描画する仕事を減らすことは異なる",
      },
    ],
  },
  {
    id: "tm-game",
    lines: TECH_LESSON_LINES["tm-game"],
    summary:
      "ゲームや、コンピュータ上の映像と仮想的な世界を作る分野のことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "ゲーム・グラフィックス",
    under: [
      {
        id: "tm-ga-lang",
        lines: TECH_LESSON_LINES["tm-ga-lang"],
        summary:
          "ゲームでは処理の正しさに加えて 1 フレームの時間内に処理を終えることが重要になり、メモリの扱いやキャッシュ効率への理解が求められる場面があることと、ゲームエンジンを使う場合でもゲームがどう実行されているのかを理解しておくことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "プログラミング言語",
        under: [
          {
            id: "tm-ga-cpp",
            summary:
              "C++ で小さなプログラムを書いてみる。メモリを自分で管理しながら、速く動くプログラムを書く方法に触れられる。",
            timing: "いつでも",
            title: "C++",
          },
          {
            id: "tm-be-csharp",
            summary:
              "C# で小さなプログラムを書いてみる。業務システムからゲームまで、使われる場面の広い言語だと分かる。",
            timing: "いつでも",
            title: "C#",
          },
          {
            id: "tm-be-rust",
            summary:
              "Rust で小さなプログラムを書いてみる。メモリの扱いをコンパイラがどう確かめているのかに触れられる。",
            timing: "いつでも",
            title: "Rust",
          },
        ],
      },
      {
        id: "tm-ga-engine",
        lines: TECH_LESSON_LINES["tm-ga-engine"],
        summary:
          "ゲームエンジンの操作方法だけでなく、シーンやコンポーネント、描画や物理演算がどう処理されているのかに関心を持つことと、技術を使ってプレイヤーにどんな体験を届けたいのかという視点を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ゲームエンジン・フレームワーク",
        under: [
          {
            id: "tm-ga-unity",
            summary:
              "Unity で、キャラクターを動かせる小さなゲームを作ってみる。C# のスクリプトで動きを付ける方法を学ぶ。",
            timing: "いつでも",
            title: "Unity",
          },
          {
            id: "tm-ga-unreal",
            summary:
              "Unreal Engine で、小さな3Dの場面を作って動かしてみる。ノードをつないで動きを組み立てる仕組みにも触れられる。",
            timing: "いつでも",
            title: "Unreal Engine",
          },
          {
            id: "tm-ga-godot",
            summary:
              "Godot で、小さな2Dのゲームを作ってみる。ソースコードが公開されたエンジンで、中の仕組みを読むこともできる。",
            timing: "いつでも",
            title: "Godot",
          },
          {
            id: "tm-ga-bevy",
            summary:
              "Rust の Bevy で、小さなゲームを作ってみる。ECS を中心にゲームの状態と処理を組み立てる書き方に触れる。",
            timing: "いつでも",
            title: "Bevy",
          },
          {
            id: "tm-ga-raylib",
            summary:
              "raylib で、描画と入力だけを使って小さなゲームを作ってみる。エディタのないライブラリで、何を自分で書く必要があるかを確かめる。",
            timing: "いつでも",
            title: "raylib",
          },
          {
            id: "tm-ga-sdl",
            summary:
              "SDL で、ウィンドウ、描画、入力、音声を扱ってみる。多くのエンジンやゲームの土台にもなっている低レベルなライブラリに触れる。",
            timing: "いつでも",
            title: "SDL",
          },
          {
            id: "tm-ga-monogame",
            summary:
              "C# の MonoGame で、小さなゲームを作ってみる。ゲームループや描画を自分で組み立てるフレームワークに触れる。",
            timing: "いつでも",
            title: "MonoGame",
          },
          {
            id: "tm-ga-phaser",
            summary: "Phaser で、ブラウザで動く 2D ゲームを作ってみる。",
            timing: "JavaScript に慣れたら",
            title: "Phaser",
          },
        ],
      },
      {
        id: "tm-ga-cg",
        lines: TECH_LESSON_LINES["tm-ga-cg"],
        summary:
          "コンピュータグラフィックスでは数学が実際の表現と直接結びつくことと、光や材質、影のような現実の現象を、品質と計算コストの間でどう近似しているのかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "コンピュータグラフィックス",
        under: [
          {
            id: "tm-ga-math",
            summary:
              "ベクトルや行列を使って、3D空間で物体を動かしたり回したりする計算を学ぶ。カメラから見た画面の位置を求めてみる。",
            timing: "いつでも",
            title: "3D数学",
          },
          {
            id: "tm-ga-pipeline",
            summary:
              "3Dの形のデータが、画面の点の色になるまでに通る処理の順番を学ぶ。それぞれの段階で何が計算されているのかを知る。",
            timing: "3D数学を学んだら",
            title: "レンダリングパイプライン",
          },
          {
            id: "tm-ga-shader",
            summary:
              "画面の点の色や物体の形を決める小さなプログラム、シェーダーを書いてみる。少しの式の違いで見た目が大きく変わることを確かめる。",
            timing: "レンダリングパイプラインを学んだら",
            title: "シェーダー",
          },
          {
            id: "tm-ga-lighting",
            summary:
              "光が物体に当たって反射する様子を、計算で表す方法を学ぶ。光の向きや材質を変えて、見え方の違いを確かめる。",
            timing: "シェーダーを書いたら",
            title: "ライティング",
          },
          {
            id: "tm-ga-raytracing",
            summary:
              "光の道筋を一本ずつたどって画像を作るレイトレーシングを、小さなプログラムで書いてみる。影や映り込みが自然に表れることを確かめる。",
            timing: "3D数学を学んだら",
            title: "レイトレーシング",
          },
          {
            id: "tm-ga-pbr",
            summary:
              "テクスチャとマテリアルで物の質感を表し、物理に基づいて光の反射を計算する PBR を試す。同じ形でも、パラメータで見え方がどう変わるかを確かめる。",
            timing: "シェーダーを書いたら",
            title: "テクスチャ・マテリアル・PBR",
          },
          {
            id: "tm-ga-gpu-profiling",
            summary:
              "GPU のプロファイラで、一フレームの描画にどこで時間がかかっているかを測ってみる。",
            timing: "シェーダーを書いたら",
            title: "GPUプロファイリング",
          },
        ],
      },
      {
        id: "tm-ga-api",
        lines: TECH_LESSON_LINES["tm-ga-api"],
        summary:
          "ゲームエンジンの内部でグラフィックス API を通じて行われている GPU へのデータ転送やシェーダーの実行と、CPU と GPU の得意な処理の違いや、API ごとに開発者が制御する範囲の違いを、案内役と話しながら知る。",
        timing: "コンピュータグラフィックスを学んだら",
        title: "グラフィックスAPI",
        under: [
          {
            id: "tm-ga-opengl",
            summary:
              "OpenGL で、三角形を一つ画面に描いてみる。多くの環境で動き、資料も多い描画の仕組みに触れられる。",
            timing: "いつでも",
            title: "OpenGL",
          },
          {
            id: "tm-ga-vulkan",
            summary:
              "Vulkan で、三角形を一つ画面に描いてみる。GPU に何をさせるかを細かく指定する代わりに、書く量が多くなることを確かめる。",
            timing: "OpenGL に慣れたら",
            title: "Vulkan",
          },
          {
            id: "tm-ga-directx",
            summary:
              "DirectX で、三角形を一つ画面に描いてみる。Windows やゲーム機で使われている描画の仕組みに触れられる。",
            timing: "いつでも",
            title: "DirectX",
          },
          {
            id: "tm-ga-webgpu",
            summary:
              "WebGPU で、ブラウザの中で三角形を描いてみる。インストールなしで、GPU を使った描画や計算を試せることが分かる。",
            timing: "JavaScript に慣れたら",
            title: "WebGPU",
          },
          {
            id: "tm-ga-metal",
            summary:
              "Apple のプラットフォームで使われるグラフィックス API の Metal で、三角形を描いてみる。",
            timing: "グラフィックスAPIに触れたら",
            title: "Metal",
          },
        ],
      },
      {
        id: "tm-ga-design",
        lines: TECH_LESSON_LINES["tm-ga-design"],
        summary:
          "ゲームが時間の経過の中で状態を更新し続けるソフトウェアであることと、技術的に洗練された実装とゲームとしての楽しさは常に一致するわけではないことを、案内役と話しながら知る。",
        timing: "ゲームエンジンに触れたら",
        title: "ゲームの設計と実行",
        under: [
          {
            id: "tm-ga-loop",
            summary:
              "入力を受け取り、状態を更新し、画面を描く処理を、一秒間に何十回も繰り返すゲームループを書いてみる。処理が遅れたときに動きがどう変わるのかを確かめる。",
            timing: "ゲームを一つ作ったら",
            title: "ゲームループ",
          },
          {
            id: "tm-ga-ai",
            summary:
              "敵や仲間のキャラクターが、状況に応じて動きを選ぶ仕組みを作ってみる。経路の探し方や、行動の切り替え方を学ぶ。",
            timing: "ゲームを一つ作ったら",
            title: "ゲームAI",
          },
          {
            id: "tm-ga-physics",
            summary:
              "物体の落下や衝突を、計算で再現する方法を学ぶ。計算を簡単にすると、すり抜けや揺れが起きることを確かめる。",
            timing: "ゲームを一つ作ったら",
            title: "物理シミュレーション",
          },
          {
            id: "tm-ga-ecs",
            summary:
              "ゲームの状態を構成する要素（Entity と Component）と、それを処理する仕組み（System）を分ける ECS を学ぶ。小さなゲームで、オブジェクト指向で書いた場合と比べる。",
            timing: "ゲームエンジンに触れたら",
            title: "ECS",
          },
          {
            id: "tm-ga-state-machine",
            summary:
              "キャラクターや画面の状態と、その移り変わりをステートマシンとして書いてみる。状態が増えたときに見通しがどう変わるかを確かめる。",
            timing: "ゲームエンジンに触れたら",
            title: "ステートマシン",
          },
          {
            id: "tm-ga-frame-time",
            summary:
              "フレームの時間を測り、移動量を時間に基づいて計算するようにしてみる。処理速度の違う環境でも同じ速さで動くかを確かめる。",
            timing: "ゲームエンジンに触れたら",
            title: "フレーム時間・プロファイリング",
          },
        ],
      },
      {
        id: "tm-ga-network",
        lines: TECH_LESSON_LINES["tm-ga-network"],
        summary:
          "複数の端末が同じ世界で遊んでいるように見せるための予測や補間と、完全な同期を目指すことと遊びとして違和感がない状態を作ることは同じではないことを、案内役と話しながら知る。",
        timing: "ゲームを一つ作ったら",
        title: "リアルタイム通信",
        under: [
          {
            id: "tm-ga-client-server",
            summary:
              "サーバーの状態を正とするクライアント・サーバーモデルで、複数人で遊べる小さなゲームを作ってみる。",
            timing: "ゲームエンジンに触れたら",
            title: "クライアント・サーバーモデル",
          },
          {
            id: "tm-ga-sync",
            summary:
              "操作結果の予測や、過去の状態の補間で、遅延があっても滑らかに見せる仕組みを学ぶ。食い違いが起きたときに誰の判断を採用するかを考える。",
            timing: "ゲームエンジンに触れたら",
            title: "状態同期・予測・補間",
          },
          {
            id: "tm-ga-latency",
            summary:
              "通信の遅延やパケットロスをわざと起こし、ゲームの遊び心地がどう変わるかを確かめる。",
            timing: "ゲームエンジンに触れたら",
            title: "レイテンシ・パケットロス",
          },
        ],
      },
      {
        id: "tm-ga-assets",
        lines: TECH_LESSON_LINES["tm-ga-assets"],
        summary:
          "モデルや音、アニメーションがどう作られエンジンに取り込まれるのかと、アセットの判断が作品の方向性と実行環境の間で何を優先するかを決める行為であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "アセット制作",
        under: [
          {
            id: "tm-ga-modeling",
            summary:
              "Blender などの道具で、簡単な物体の3Dモデルを作ってみる。形のデータが、点と面の集まりでできていることを確かめる。",
            timing: "いつでも",
            title: "3Dモデリング",
          },
          {
            id: "tm-ga-blender",
            summary:
              "Blender で簡単なモデルを作り、ゲームエンジンに取り込んでみる。",
            timing: "いつでも",
            title: "Blender",
          },
          {
            id: "tm-ga-rigging",
            summary:
              "モデルに骨を入れて動かすリギングと、動きを付けるアニメーションを試す。",
            timing: "3Dモデリングを試したら",
            title: "リギング・アニメーション",
          },
          {
            id: "tm-ga-sound-assets",
            summary:
              "効果音や音楽をゲームに組み込み、素材のファイルや権利、利用条件を整理して管理してみる。",
            timing: "いつでも",
            title: "サウンド・アセット管理",
          },
        ],
      },
      {
        id: "tm-ga-xr",
        summary:
          "VR や AR の機器、またはスマートフォンで、仮想の物体を現実の空間に重ねる体験を作ってみる。頭や手の動きをどう読み取っているのかを調べる。",
        timing: "ゲームエンジンに慣れたら",
        title: "XR（VR・AR・MR）",
      },
      {
        id: "tm-ga-meaningful-choice",
        lines: TECH_LESSON_LINES["tm-ga-meaningful-choice"],
        links: [
          {
            label:
              "桜井政博, B: ゲーム性2（まとめ動画） #07〜#15（2024-11-08、リスクとリターンの定義、報酬、対戦の複雑さ、リトライ等に関する本人の解説）",
            url: "https://www.youtube.com/watch?v=bFS5BHu1n5A",
          },
          {
            label:
              "桜井政博, カービィのエアライダー：一問一答！（2026-03-13掲載「遊び方の正解をひとつにしない」、2026-03-17掲載「走りの個性を増やすために」。前者は地形と駆け引き、後者は選択するキャラクターの特性と理解しやすさについて）",
            url: "https://www.nintendo.com/jp/games/switch2/aaaba/director/index.html",
          },
        ],
        summary:
          "プレイヤーに与える選択肢の数が増えることと、何を選ぶのかについて考える余地が増えることは異なり、何を感じ、何を考え、どんな理由で次の行動を選ぶのかという関係を作ることにゲームデザインの専門性があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "選択肢を増やすことと、選ぶ意味を増やすことは異なる",
      },
      {
        id: "tm-ga-balance",
        lines: TECH_LESSON_LINES["tm-ga-balance"],
        links: [
          {
            label:
              "Kevin “Captain Gameplay” Huang, Riot Games: /dev: Mel Midscope（2026-10-20、勝率・選択率・禁止率と対戦相手の不満、複数の調整案が成立しなかった理由、キャラクターの能力と体験の見直し。Patch 26.22に向けた開発者の報告）",
            url: "https://www.leagueoflegends.com/en-us/news/dev/dev-mel-midscope/",
          },
        ],
        summary:
          "勝率がほぼ揃ったことでバランスの問題がすべて解決したとは限らず、異なる選択をする人同士にどんな関係や経験が生まれるのかも設計の対象であり、負けたときに何を理解し次に何を試したいと思えるのかも遊びが続くための重要な性質であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "勝率を揃えることと、遊びを成立させることは異なる",
      },
      {
        id: "tm-ga-procedural",
        lines: TECH_LESSON_LINES["tm-ga-procedural"],
        links: [
          {
            label:
              "Brian Bucklew, Jason Grinblat, Tapping into the potential of procedural generation in Caves of Qud（2022-03-10、本人たちへのインタビュー。手作りの場所と自動生成の組み合わせ、文化・歴史・世界の表現についての原典）",
            url: "https://www.gamedeveloper.com/design/tapping-into-the-potential-of-procedural-generation-in-caves-of-qud",
          },
          {
            label:
              "Freehold Games, Systems-driven design in Caves of Qud（2025-06-18、Unity公式の開発者紹介。2:57以降、手続き型生成と物語。公開されている概要・構成を補足資料として参照）",
            url: "https://www.youtube.com/watch?v=94oEb0ab_MU",
          },
          {
            label:
              "Brian Bucklew, RPG Site: Interview on Caves of Qud's Development（2026-04-26、本人インタビュー、既存の形式に収まらない体験を作ることと、長期にわたる開発経験）",
            url: "https://www.rpgsite.net/interview/20000-brian-bucklew-caves-of-qud-interview-expansions-switch-port-unity-controller-support-coffee",
          },
        ],
        summary:
          "手続き型生成で作られたものの量と、その世界を体験して得られる価値は別であり、生成されるものが何で、どんな関係を持ち、何を人間が意図して残すのかを設計することにも創造性があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "世界を自動生成することと、世界を表現することは異なる",
      },
      {
        id: "tm-ga-frame-timing",
        lines: TECH_LESSON_LINES["tm-ga-frame-timing"],
        links: [
          {
            label:
              "Kenzo ter Elst, Daniele Vettorel, Allan Bentham, Mihnea Balta, Game engines and shader stuttering: Unreal Engine's solution to the problem（2025-02-04、PSO、事前準備、組み合わせの増大、ドライバーキャッシュ、初回の問題、当時の未対応ケースと読み込み時間・メモリとのトレードオフ。特定のエンジンがあらゆる処理落ちを解決したと解釈しない）",
            url: "https://www.unrealengine.com/tech-blog/game-engines-and-shader-stuttering-unreal-engines-solution-to-the-problem",
          },
          {
            label:
              "Godot Engine, Reducing stutter from shader (pipeline) compilations（原理と別のエンジンにおける対策を補足する公式資料、latest版であることに留意）",
            url: "https://docs.godotengine.org/en/latest/tutorials/performance/pipeline_compilations.html",
          },
        ],
        summary:
          "平均FPSが高いことと違和感なく操作できることは必ずしも一致せず、いつ、どの程度描画が遅れるのかも重要であり、どの時間にどの仕事を割り当てるのかを理解することにも性能の専門性があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "平均FPSでは、遊びの滑らかさは分からない",
      },
      {
        id: "tm-ga-netcode-fairness",
        lines: TECH_LESSON_LINES["tm-ga-netcode-fairness"],
        links: [
          {
            label:
              "Tony “Riot Pond3r” Cannon, How 2XKO Handles Online Play（2025-10-16、オンラインを前提にした開発・プレイテスト、サーバーによる時間の調整、入力遅延、Fair Play Mode、対戦結果の検証。当時の実験的機能・製品固有の設計と一般的な原理を区別する）",
            url: "https://2xko.riotgames.com/en-us/news/dev/how-2xko-handles-online-play/",
          },
          {
            label:
              "Rseding, Factorio: Friday Facts #415 – Fix, Improve, Optimize（2024-06-14、決定論的なシミュレーションにおける並行処理と再現性の問題を補足する別製品の実装事例）",
            url: "https://www.factorio.com/blog/post/fff-415",
          },
        ],
        summary:
          "通信の遅延を小さくするだけでは、すべてのプレイヤーが同じ条件で遊べることは実現できず、どの操作をいつ成立させ、どんな食い違いを許し、誰にどの負担を求めるのかというネットワークの設計がゲームの規則の一部になることがあると、案内役と話しながら知る。",
        timing: "いつでも",
        title: "通信の遅延を減らすことと、公平に遊べることは異なる",
      },
      {
        id: "tm-ga-dev-tools",
        lines: TECH_LESSON_LINES["tm-ga-dev-tools"],
        links: [
          {
            label:
              "Carter Anderson, Bevy's Sixth Birthday（2026-08-10、特にBSN、Bevy UI、Jackdaw、Bevy Metrics。エンジンの実行基盤とシーンの記述・編集環境の関係、当時の開発中の機能）",
            url: "https://bevy.org/news/bevys-sixth-birthday/",
          },
          {
            label:
              "Unity開発チーム, Skipping domain reload: faster iteration using the MethodReload feature（2026-10-22、実験的パッケージ、メソッド本体を差し替える設計、変更可能な範囲、開発中と製品の実行の違い、既存のHot Reload手段との比較）",
            url: "https://unity.com/blog/skipping-domain-reload-faster-iteration-using-the-methodreload-feature",
          },
          {
            label:
              "Matt Edmondson, Tools That Share the Runtime（2025-12-04、実務・個人開発の経験に基づく、制作ツールとランタイムの型や描画基盤の共有、制作速度と保守のトレードオフに関する補足）",
            url: "https://matthewedmondson.com/blog/tools-that-share-the-runtime/",
          },
        ],
        summary:
          "地形の編集やキャラクターの性能の調整に使う制作の道具は、最終的な画面には存在しないかもしれないが、作る人がどれだけ仮説を試し、発見を作品へ反映できるのかに関わり、良いゲームが生まれる制作環境を整えることにもエンジニアリングの価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ゲームを作る道具も、ゲームの一部である",
      },
      {
        id: "tm-ga-accessibility",
        lines: TECH_LESSON_LINES["tm-ga-accessibility"],
        links: [
          {
            label:
              "桜井政博, カービィのエアライダー：一問一答！（2026-03-24掲載「『遊べない』理由をなるべく減らすために」。画面酔い対策の企画・実際に影響を受ける人を含めた検証と、ゲームの魅力との両立）",
            url: "https://www.nintendo.com/jp/games/switch2/aaaba/director/index.html",
          },
          {
            label:
              "Philip Crabtree, How Promise Mascot Agency is Being Built with Accessibility in Mind（2025-03-20、Xbox Wireの本人インタビュー。操作の代替、時間制限、Adaptive Controller、ゲーム全体での利用を考慮。特定の対応によってすべての人が遊べると一般化しない）",
            url: "https://news.xbox.com/en-us/2025/03/20/how-promise-mascot-agency-built-with-accessibility/",
          },
        ],
        summary:
          "作品として意図した困難と、楽しむための操作や情報を利用できないことは必ずしも同じではなく、アクセシビリティを考えるうえでも、ゲームを簡単にするか難しくするかの二択ではなく、プレイヤーにどんな困難に向き合ってほしいのかを理解することが重要であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "難しいゲームと、遊べないゲームは異なる",
      },
      {
        id: "tm-ga-end-of-service",
        lines: TECH_LESSON_LINES["tm-ga-end-of-service"],
        links: [
          {
            label:
              "Seph Newman, Offlining a Live Game With .NET Native AOT（2026-02-26、Towerborneのバックエンド責任者本人による移行記録。サーバーに存在したゲームルール、既存コード・テストの再利用、.NET Native AOT、端末内の保存、複数プラットフォームへの対応、運営終了後の遊びに関する考え。個別の移行方法があらゆる作品に適用可能とはしない）",
            url: "https://sephnewman.substack.com/p/offlining-a-live-game-with-net-native",
          },
        ],
        summary:
          "オンラインのゲームの運営終了は、事業や組織の都合で起きることがあり、作品の価値がなくなったことを必ずしも意味せず、運営を終えた後に何が残り、作品を長く楽しめる可能性をどう作れるのかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "運営を終えることと、作品を終わらせることは異なる",
      },
    ],
  },
  {
    id: "tm-embedded",
    lines: TECH_LESSON_LINES["tm-embedded"],
    summary:
      "ソフトウェアと電子回路や機械を組み合わせて、現実世界に働きかける分野のことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "組み込み・ハードウェア",
    under: [
      {
        id: "tm-em-lang",
        lines: TECH_LESSON_LINES["tm-em-lang"],
        summary:
          "組み込み開発ではメモリ容量や処理速度、消費電力の制約を意識し、OS やランタイムが隠している処理を直接扱うことと、時間内に処理を終えることや長時間安定して動くことが求められる場合もあることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "プログラミング言語",
        under: [
          {
            id: "tm-em-c",
            summary:
              "C で小さなプログラムを書いてみる。メモリの番地を直接扱う書き方と、機器の中で動くプログラムの多くが C で書かれている理由を知る。",
            timing: "いつでも",
            title: "C",
          },
          { also: "tm-ga-cpp" },
          { also: "tm-be-rust" },
        ],
      },
      {
        id: "tm-em-mcu",
        lines: TECH_LESSON_LINES["tm-em-mcu"],
        summary:
          "マイクロコントローラで LED やセンサー、モーターを使った小さな実験から始め、データシートを読んで調べることと、問題の原因がプログラムの外側にあることもあり、計測器で実際に何が起きているのかを観察することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "マイクロコントローラ",
        under: [
          {
            id: "tm-em-arduino",
            summary:
              "Arduino で、LED を点滅させたり、センサーの値を読んだりしてみる。資料が多く、初めての電子工作でも始めやすい。",
            timing: "いつでも",
            title: "Arduino",
          },
          {
            id: "tm-em-esp32",
            summary:
              "ESP32 で、Wi-Fi につないでセンサーの値を送ってみる。通信の機能を持つ小さなコンピュータでできることを確かめる。",
            timing: "いつでも",
            title: "ESP32",
          },
          {
            id: "tm-em-pico",
            summary:
              "Raspberry Pi Pico で、ボタンや LED を動かすプログラムを書いてみる。C や MicroPython など、書き方を選べることを確かめる。",
            timing: "いつでも",
            title: "Raspberry Pi Pico",
          },
          {
            id: "tm-em-stm32",
            summary:
              "STM32 の開発ボードで、LED を点滅させたり、センサーの値を読んだりしてみる。メーカーの開発環境とレジスタに近い書き方に触れる。",
            timing: "いつでも",
            title: "STM32",
          },
          {
            id: "tm-em-nrf52",
            summary:
              "nRF52 の開発ボードで、Bluetooth LE を使った小さな機器を作ってみる。",
            timing: "いつでも",
            title: "nRF52",
          },
        ],
      },
      {
        id: "tm-em-circuits",
        lines: TECH_LESSON_LINES["tm-em-circuits"],
        summary:
          "設計上その値になることと実物がそのように動いていることを区別し、測定によって予想を物理世界に照らして確かめることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "電子回路・計測",
        under: [
          {
            id: "tm-em-circuit",
            summary:
              "電圧、電流、抵抗の関係を学び、ブレッドボードで LED を光らせる回路を組んでみる。部品の値を変えて、明るさがどう変わるのかを確かめる。",
            timing: "いつでも",
            title: "電子回路",
          },
          {
            id: "tm-em-digital",
            summary:
              "0 と 1 の信号を組み合わせて計算や記憶をする、論理回路の仕組みを学ぶ。コンピュータの中で足し算がどう行われているのかが分かる。",
            timing: "いつでも",
            title: "デジタル回路",
          },
          {
            id: "tm-em-power-parts",
            summary:
              "電源の作り方や信号の扱い、抵抗やコンデンサ、トランジスタなどの電子部品の役割を学ぶ。低電圧の教材で、部品の定格を確かめてから使う。",
            timing: "いつでも",
            title: "電源・信号・電子部品",
          },
          {
            id: "tm-em-multimeter",
            summary:
              "マルチメーターで、電圧、電流、抵抗、導通を測ってみる。設計した値と、実物で測った値を比べる。",
            timing: "いつでも",
            title: "マルチメーター",
          },
          {
            id: "tm-em-scope-la",
            summary:
              "オシロスコープで信号の波形を、ロジックアナライザーでデジタル信号の並びを見てみる。コードでは正しいのに動かない原因を、測定から切り分ける。",
            timing: "電子回路を組んだら",
            title: "オシロスコープ・ロジックアナライザー",
          },
          {
            id: "tm-em-spice",
            summary:
              "SPICE などの回路シミュレーターで回路の動きを計算し、実物で測った結果と比べてみる。",
            timing: "電子回路を組んだら",
            title: "SPICE・回路シミュレーション",
          },
        ],
      },
      {
        id: "tm-em-firmware-rtos",
        lines: TECH_LESSON_LINES["tm-em-firmware-rtos"],
        summary:
          "ファームウェアでは処理を完了できるかだけでなくいつ完了するのか、限られた資源の中で何を保証する必要があるのかを考えることを、案内役と話しながら知る。",
        timing: "マイコンを動かしたら",
        title: "ファームウェア・RTOS",
        under: [
          {
            id: "tm-em-firmware",
            summary:
              "機器の電源が入ってから動き続ける、ファームウェアを書いてみる。限られたメモリと処理能力の中で、どう作るのかを学ぶ。",
            timing: "マイクロコントローラを動かしたら",
            title: "ファームウェア",
          },
          {
            id: "tm-em-rtos",
            summary:
              "決められた時間までに処理を終えることを守るリアルタイムOSを試す。複数の処理を切り替えながら動かす仕組みを確かめる。",
            timing: "ファームウェアを書いたら",
            title: "リアルタイムOS",
          },
          {
            id: "tm-em-baremetal",
            summary:
              "OS を使わずにマイコンを直接動かすベアメタル開発を試す。起動してから自分のコードが動くまでに何が行われているかを調べる。",
            timing: "マイコンを動かしたら",
            title: "ベアメタル開発",
          },
          {
            id: "tm-em-gpio-pwm-adc",
            summary:
              "GPIO でピンの入出力を、PWM で明るさや速さの調整を、ADC でアナログ値の読み取りを試す。",
            timing: "マイコンを動かしたら",
            title: "GPIO・PWM・ADC",
          },
          {
            id: "tm-em-interrupt-timer-dma",
            summary:
              "割り込みやタイマーで処理を始め、DMA で CPU を使わずにデータを転送する仕組みを試す。処理がいつ完了するかを測る。",
            timing: "マイコンを動かしたら",
            title: "割り込み・タイマー・DMA",
          },
          {
            id: "tm-em-freertos",
            summary:
              "FreeRTOS で、複数のタスクを優先度をつけて動かしてみる。共有する資源の扱い方を確かめる。",
            timing: "RTOS を学んだら",
            title: "FreeRTOS",
          },
          {
            id: "tm-em-zephyr",
            summary:
              "Zephyr で、複数のボードで動くファームウェアを作ってみる。",
            timing: "RTOS を学んだら",
            title: "Zephyr",
          },
          {
            id: "tm-em-jtag-swd",
            summary:
              "JTAG や SWD でデバッガをつなぎ、マイコンの中で止めながら値を確かめてみる。",
            timing: "マイコンを動かしたら",
            title: "JTAG・SWDデバッグ",
          },
        ],
      },
      {
        id: "tm-em-protocol",
        lines: TECH_LESSON_LINES["tm-em-protocol"],
        summary:
          "機器同士の通信には信号や情報の単位、失敗したときの動作の約束が必要であり、通信方式ごとに担う層が異なることを、案内役と話しながら知る。",
        timing: "マイクロコントローラを動かしたら",
        title: "通信プロトコル",
        under: [
          {
            id: "tm-em-uart-i2c-spi",
            summary:
              "UART、I²C、SPI で、マイコンとセンサーなどの部品をつないで通信してみる。配線の数や速さの違いを比べる。",
            timing: "マイコンを動かしたら",
            title: "UART・I²C・SPI",
          },
          {
            id: "tm-em-can",
            summary:
              "自動車や産業機器で使われる CAN の仕組みを学ぶ。複数の機器が一本の線を共有して通信する方法を調べる。",
            timing: "マイコンを動かしたら",
            title: "CAN",
          },
          {
            id: "tm-em-ble-wifi",
            summary:
              "Bluetooth LE や Wi-Fi で、機器同士や機器とスマートフォンを無線でつないでみる。消費電力や届く距離の違いを比べる。",
            timing: "マイコンを動かしたら",
            title: "Bluetooth LE・Wi-Fi",
          },
          {
            id: "tm-em-mqtt",
            summary:
              "MQTT で、機器からサーバーへセンサーの値を送ってみる。基板上の部品間通信とは異なる層の問題であることを確かめる。",
            timing: "マイコンを動かしたら",
            title: "MQTT",
          },
        ],
      },
      {
        id: "tm-em-fpga-design",
        lines: TECH_LESSON_LINES["tm-em-fpga-design"],
        summary:
          "FPGA では書き換え可能な論理回路を構成して処理を行い、ハードウェア記述言語は命令を順に実行することだけを表しているわけではないことを、案内役と話しながら知る。",
        timing: "デジタル回路を学んだら",
        title: "FPGA・デジタル設計",
        under: [
          {
            id: "tm-em-fpga",
            summary:
              "回路の構成を後から書き換えられる FPGA で、簡単な回路を作ってみる。ハードウェアの動きを、プログラムのような言葉で書く方法を知る。",
            timing: "デジタル回路を学んだら",
            title: "FPGA",
          },
          {
            id: "tm-em-hdl",
            summary:
              "Verilog、SystemVerilog、VHDL などのハードウェア記述言語で、簡単な回路を書いてみる。命令を順に実行するプログラムとの違いを確かめる。",
            timing: "デジタル回路を学んだら",
            title: "Verilog・SystemVerilog・VHDL",
          },
          {
            id: "tm-em-synthesis-timing",
            summary:
              "書いた回路をシミュレーションで確かめ、論理合成とタイミング解析で、実際の回路が必要な時間に間に合うかを確かめる。",
            timing: "ハードウェア記述言語を書いたら",
            title: "論理合成・タイミング解析・シミュレーション",
          },
        ],
      },
      {
        id: "tm-em-pcb-manufacturing",
        lines: TECH_LESSON_LINES["tm-em-pcb-manufacturing"],
        summary:
          "基板の設計は部品をつなぐことだけでなく物理的に成立させるための課題を含み、設計ルールを満たすことと望ましい製品になることは異なることを、案内役と話しながら知る。",
        timing: "電子回路を組んだら",
        title: "PCB設計・製造",
        under: [
          {
            id: "tm-em-pcb",
            summary:
              "ブレッドボードで組んだ回路を、プリント基板の設計に起こしてみる。部品の配置や配線の引き方で、動きやすさが変わることを知る。",
            timing: "電子回路を組んだら",
            title: "PCB設計",
          },
          {
            id: "tm-em-kicad",
            summary: "KiCad で、回路図を描いて基板を設計してみる。",
            timing: "電子回路を組んだら",
            title: "KiCad",
          },
          {
            id: "tm-em-easyeda",
            summary: "EasyEDA で、ブラウザから回路図と基板を設計してみる。",
            timing: "電子回路を組んだら",
            title: "EasyEDA",
          },
          {
            id: "tm-em-erc-drc",
            summary:
              "回路図を描き、電気的なルールチェック（ERC）と設計ルールチェック（DRC）で誤りを見つけてみる。ルールを満たすことと、望ましい製品になることの違いを考える。",
            timing: "基板を設計したら",
            title: "回路図・ERC・DRC",
          },
          {
            id: "tm-em-bom-manufacturing",
            summary:
              "部品表（BOM）を作り、基板を試作・製造して、届いた基板を検査してみる。部品の入手性や再製造にかかる時間と費用を確かめる。",
            timing: "基板を設計したら",
            title: "BOM・試作・製造・検査",
          },
        ],
      },
      {
        id: "tm-em-cad",
        summary:
          "CAD で、基板や部品を収める筐体や機構を設計してみる。基板の大きさや取り付け穴を、筐体の設計と合わせる。",
        timing: "電子回路を組んだら",
        title: "CAD・機構設計",
      },
      {
        id: "tm-em-iot",
        summary:
          "センサーの値をインターネット経由で集め、離れた場所から確かめられる仕組みを作ってみる。電池の持ちや通信の安全性も考える。",
        timing: "マイクロコントローラを動かしたら",
        title: "IoT",
      },
      {
        id: "tm-em-control",
        summary:
          "センサーで測った値をもとに、モーターなどの動きを目標に近づける制御の方法を学ぶ。設定する値によって、行き過ぎや揺れが起きることを確かめる。",
        timing: "マイクロコントローラを動かしたら",
        title: "制御工学",
      },
      {
        id: "tm-em-robotics",
        summary:
          "センサーとモーターを組み合わせて、周りの様子に応じて動くロボットを作ってみる。機械、電子回路、ソフトウェアのどこで問題が起きているのかを切り分ける。",
        timing: "制御工学を学んだら",
        title: "ロボティクス",
      },
      {
        id: "tm-em-design-automation",
        lines: TECH_LESSON_LINES["tm-em-design-automation"],
        links: [
          {
            label:
              "atopile開発チーム, atopile can now lay out your board（2026-10-13、エージェントによるPCB編集、検証規則、未対応の物理的評価、コードから生成される設計ビュー。公開時点の機能と将来計画を区別する）",
            url: "https://atopile.io/blog/atopile-0-16-15",
          },
          {
            label:
              "Cody Stetzel, PCB Applications and Constraint Literacy: Why Automated PCB Layout Has to Learn Physics First（2026-04-28、QuilterのBen、Fayaz、Danら開発者の考え、物理評価を組み込んだ探索、配置・配線の制約の相互作用。自社技術を紹介する発信であることに留意）",
            url: "https://www.quilter.ai/blog/pcb-applications-automated",
          },
        ],
        summary:
          "人間が配線を一本ずつ引けることだけが基板設計の専門性ではなく、より多くの設計を試せるようになったとき、何を実現するためにどんな制約を設け、どの証拠で設計の妥当性を判断するのかという関係を理解することにハードウェア設計を学ぶ意味があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "配線を自動化することと、設計を自動化することは異なる",
      },
      {
        id: "tm-em-datasheet",
        lines: TECH_LESSON_LINES["tm-em-datasheet"],
        links: [
          {
            label:
              "Eben Upton, RP2350 A4, RP2354, and a new Hacking Challenge（2025-07-29、発売時のA2ステッピング、GPIOのErratum 9、A4での修正、残る既知の問題）",
            url: "https://www.raspberrypi.com/news/rp2350-a4-rp2354-and-a-new-hacking-challenge/",
          },
          {
            label:
              "Raspberry Pi, PCN 28 – A4 stepping（2025-06-01発行、2025-07-29改訂、製造変更の公式通知。改訂版の識別、Errata、SDKと移行条件）",
            url: "https://pip-assets.raspberrypi.com/categories/1263-pcn/documents/RP-008771-CC-2-RP235x%20A4%20stepping%20PCN.pdf",
          },
        ],
        summary:
          "データシートに書かれた値を知ることと、手元の部品がどんな条件でどう動くのかを知ることは同じではなく、仕様がどの条件で成り立ち、どこに例外があり、実物とどう対応しているのかを理解することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "データシートと、手元にある部品は同じではない",
      },
      {
        id: "tm-em-measurement",
        lines: TECH_LESSON_LINES["tm-em-measurement"],
        links: [
          {
            label:
              "Eric Bogatin, Signal and Power Integrity Tutorial: How PDN Design Affects Board-level Noise（2026-04-23、プローブによる測定への影響、基板上とチップ内部の電源ノイズの違い、周波数に応じたPDNの振る舞い）",
            url: "https://www.teledynelecroy.com/oscilloscope/blog/how-pdn-design-affects-board-level-noise/",
          },
        ],
        summary:
          "測定器に数値や波形が表示されたことと、知りたい現象を正しく観察できたことは同じではなく、数字を得る能力とその数字が何を表しているのかを理解する能力は別であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "測定値は、測りたかったものの値とは限らない",
      },
      {
        id: "tm-em-timing",
        lines: TECH_LESSON_LINES["tm-em-timing"],
        links: [
          {
            label:
              "Andrei Gorine, Engineering Real-Time: Lessons Learned While Chasing Determinism, Part 2（2025-11-25、リアルタイムDBのスケジューリング、時間予算、実行中の検証点、ロールバックに必要な時間、実環境での計測。DB固有の方法をすべての組み込み機器に推奨するものではない）",
            url: "https://embeddedcomputing.com/technology/software-and-os/engineering-real-time-lessons-learned-while-chasing-determinism-part-2",
          },
        ],
        summary:
          "機器の利用目的によっては、平均してどれだけ速く動くかよりも、必要な処理を定められた時間内に実行できるかの方が重要になり、出力される値だけでなく、その値が得られる時刻も機能の一部になることがあると、案内役と話しながら知る。",
        timing: "いつでも",
        title: "速く動くことと、必要な時刻に動くことは異なる",
      },
      {
        id: "tm-em-battery-life",
        lines: TECH_LESSON_LINES["tm-em-battery-life"],
        links: [
          {
            label:
              "Joel Kauppo, Introducing the nRF54L15 Tag: Tiny, dual-antenna prototyping platform（2026-06-16、特にBattery lifeの章。広告間隔・データ量・送信電力、平均電流とピーク電流、CPUの処理負荷。記事の試算は特定の電池・通信条件に依存する）",
            url: "https://devzone.nordicsemi.com/nordic/nordic-blog/b/blog/posts/introducing-the-nrf54l15-tag-tiny-dual-antenna-prototyping-platform?pifragment-875=1",
          },
        ],
        summary:
          "部品単体の消費電力が小さいことと、実際の機器が電池で長く安定して動くことは異なり、利用者に必要なことを実現しながら、使える電力をいつ、何のために割り当てるのかを決めることが低消費電力の設計であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "電池の寿命は、平均消費電力だけでは決まらない",
      },
      {
        id: "tm-em-hardware-in-loop",
        lines: TECH_LESSON_LINES["tm-em-hardware-in-loop"],
        links: [
          {
            label:
              "Christian Walter, QEMU to Hardware: Our Testing Approach（2026-04-16、Canopyの実機・QEMUによるCI、プラットフォームに依存する問題と依存しない問題の分離、実機の自動検証）",
            url: "https://canopybmc.org/blog/qemu-to-hardware-testing-approach/",
          },
          {
            label:
              "Antmicro開発チーム, Improved simulation-based testing of Google's ChromiumOS FPMCU with Renode support for the RISC-V Andes D25F core and the related Egis ET171 SoC（2026-05-05、ChromeOSのファームウェアCI、CPUと周辺機器のモデル化、検証対象の拡張）",
            url: "https://antmicro.com/blog/2026/05/andes-d25f-based-egis-et171-in-renode",
          },
        ],
        summary:
          "実機を必要とする開発でも、あらゆる変更を実機でしか検証できないわけではなく、実機への依存が必要な場所と必要でない場所を見極めることも組み込みの開発環境を設計する能力であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "実機でしか分からないことと、実機でなくても分かること",
      },
      {
        id: "tm-em-safe-updates",
        lines: TECH_LESSON_LINES["tm-em-safe-updates"],
        links: [
          {
            label:
              "Konstantin Kondrashov, Recovery Bootloader（2026-07-27、アプリケーションとブートローダーのOTA更新の違い、復旧用イメージ、更新結果の確認、アンチロールバック。対象チップのROMによる対応が必要であり、全機器に同じ方法が利用できるとはしない）",
            url: "https://developer.espressif.com/blog/2026/07/esp-idf-bootloader-recovery/",
          },
        ],
        summary:
          "OTAで更新できる仕組みを作ることと、更新に失敗しても利用者が機器を使い続けられるようにすることは別であり、失敗を避けることに加えて、失敗が起きても利用者が著しい不利益を受けない構造を作ることが、機器を届けた後まで含めた設計であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "更新できることと、更新に失敗しても使えることは異なる",
      },
      {
        id: "tm-em-manufacturing",
        lines: TECH_LESSON_LINES["tm-em-manufacturing"],
        links: [
          {
            label:
              "Nirav Patel, One Key Module Developer Program Recap（2026-09-10、Frameworkの創業者本人による商品化中止の説明。材料・組み立て費用・歩留まり、開発者による実際の試作、部品の壊れやすさと寸法制約の衝突）",
            url: "https://frame.work/blog/one-key-module-developer-program-recap",
          },
          {
            label:
              "Richard Hammerl, EVT vs. DVT vs. PVT: How to Validate Consumer Electronics Before Production（2026-12-04、技術・製品・製造工程で検証する内容の違い、設計リビジョンと検証結果の対応）",
            url: "https://www.autodesk.com/products/fusion-360/blog/learn-what-to-test-during-evt-dvt-and-pvt-which-results-to-document-and-how-connected-design-workflows-support-the-move-into-production/",
          },
        ],
        summary:
          "一台の試作品を動かすことと、同じ機器を多くの人に届けることは異なる問題であり、作ったものを使う人、製造する人、検査する人、修理する人にとってどんな構造が成り立つのかを想像することにも価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "一台作れることと、同じものを作り続けられることは異なる",
      },
    ],
  },
  {
    id: "tm-cs",
    lines: TECH_LESSON_LINES["tm-cs"],
    summary:
      "計算や処理の理論と仕組みを扱う分野のことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "コンピュータサイエンス",
    under: [
      {
        id: "tm-cs-algo-ds",
        lines: TECH_LESSON_LINES["tm-cs-algo-ds"],
        summary:
          "アルゴリズムやデータ構造は効率的な手続きを覚えることだけでなく、効率とは何を指し、その性質が成立する条件は何かを理解するための知識であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "アルゴリズム・データ構造",
        under: [
          {
            id: "tm-cs-algo",
            summary:
              "探索や並べ替えなどの手順を学び、自分で書いてみる。同じ結果でも、手順の選び方で処理の速さが大きく変わることが分かる。",
            timing: "プログラムを書けるようになったら",
            title: "アルゴリズム",
          },
          {
            id: "tm-cs-ds",
            summary:
              "配列、リスト、木、ハッシュ表など、データのしまい方を学ぶ。しまい方によって、探す速さや追加する速さが変わることを確かめる。",
            timing: "プログラムを書けるようになったら",
            title: "データ構造",
          },
        ],
      },
      {
        id: "tm-cs-theory",
        lines: TECH_LESSON_LINES["tm-cs-theory"],
        summary:
          "解く手続きが存在することと現実的な時間で解けることは異なり、何が原理的な限界で何が現在の制約による限界なのかを区別することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "計算の原理",
        under: [
          {
            id: "tm-cs-discrete",
            summary:
              "集合、論理、グラフなど、とびとびの値を扱う数学を学ぶ。アルゴリズムやデータベースを説明するときの言葉になる。",
            timing: "いつでも",
            title: "離散数学",
          },
          {
            id: "tm-cs-automata",
            summary:
              "有限オートマトンや正規表現、文脈自由文法など、言語を扱う計算のモデルを学ぶ。正規表現で表せるものと表せないものを確かめる。",
            timing: "離散数学を学んだら",
            title: "オートマトン・形式言語",
          },
          {
            id: "tm-cs-computability",
            summary:
              "どんなプログラムでも解けない問題があることを、計算のモデルを使って学ぶ。プログラムが止まるかどうかを判定できない理由を追ってみる。",
            timing: "離散数学を学んだら",
            title: "計算可能性理論",
          },
          {
            id: "tm-cs-complexity",
            summary:
              "問題を解くのに必要な時間や記憶の量が、入力の大きさに応じてどう増えるのかを学ぶ。効率よく解く方法が知られていない問題があることを知る。",
            timing: "アルゴリズムを学んだら",
            title: "計算量理論",
          },
        ],
      },
      {
        id: "tm-cs-arch",
        summary:
          "CPU やメモリがどのように命令を実行しているのかを学ぶ。書いたプログラムが実際にどう動くのかの見通しが立つ。",
        timing: "いつでも",
        title: "コンピュータアーキテクチャ",
      },
      {
        id: "tm-cs-os",
        summary:
          "プロセスやメモリ、ファイルを OS がどう管理しているのかを学ぶ。複数のプログラムが同時に動ける理由が分かる。",
        timing: "コンピュータアーキテクチャを学んだら",
        title: "オペレーティングシステム",
      },
      {
        id: "tm-cs-network",
        summary:
          "データを小さな単位に分けて送り、届いたかを確かめる通信の仕組みを、層に分けて学ぶ。通信が失われたり遅れたりしても届く理由が分かる。",
        timing: "いつでも",
        title: "コンピュータネットワーク",
      },
      {
        id: "tm-cs-plt",
        summary:
          "型や評価の仕組みなど、プログラミング言語がどう作られているのかを学ぶ。言語ごとの違いを説明できるようになる。",
        timing: "二つ以上の言語を書いたら",
        title: "プログラミング言語理論",
      },
      {
        id: "tm-cs-compiler",
        summary:
          "書いたプログラムを読み取り、実行できる形に変える仕組みを学ぶ。小さな計算式を読んで計算するプログラムを作ってみる。",
        timing: "データ構造を学んだら",
        title: "コンパイラ・インタプリタ",
      },
      {
        id: "tm-cs-types",
        summary:
          "型を使って、プログラムが実行前に誤りを含まないことを確かめる理論を学ぶ。型の付け方の規則を、自分の手で追ってみる。",
        timing: "プログラミング言語理論を学んだら",
        title: "型理論",
      },
      {
        id: "tm-cs-information",
        summary:
          "情報の量を数値で測る考え方を学ぶ。データをどこまで小さく圧縮できるのか、雑音の中でどう正しく伝えるのかが分かる。",
        timing: "確率を学んだら",
        title: "情報理論",
      },
      {
        id: "tm-cs-crypto",
        summary:
          "暗号の安全性を、数学を使ってどう示すのかを学ぶ。鍵を知らない人には、内容を現実的な時間で読めないと言える理由を追ってみる。",
        timing: "離散数学を学んだら",
        title: "暗号理論",
      },
      {
        id: "tm-cs-concurrency",
        summary:
          "複数の処理を同時に進めるときに起こる問題と、その防ぎ方を学ぶ。同じデータを同時に書き換えると何が起こるのかを確かめる。",
        timing: "オペレーティングシステムを学んだら",
        title: "並行・並列計算",
      },
      {
        id: "tm-cs-formal",
        summary:
          "プログラムや設計が仕様どおりに動くことを、数学的に確かめる方法を学ぶ。小さな仕様を書いて、検証の道具で確かめてみる。考え方と限界は、共通技術の「形式手法」で詳しく扱う。",
        timing: "論理を学んだら",
        title: "形式手法・形式検証",
      },
      {
        id: "tm-cs-db-theory",
        summary:
          "関係モデル、関係代数、正規化、トランザクションの理論など、データベースを支える理論を学ぶ。",
        timing: "SQL を書いたら",
        title: "データベース理論",
      },
      {
        id: "tm-cs-distributed",
        summary:
          "複数の計算主体が通信しながら協調するときの、通信の遅れ、故障、合意などのモデルを学ぶ。特定のクラウド製品ではなく、成り立つことと成り立たないことを考える。",
        timing: "アルゴリズムを学んだら",
        title: "分散計算",
      },
      {
        id: "tm-cs-hci",
        summary:
          "人とコンピュータの関わりを研究し評価する学問としての HCI を学ぶ。論文を一本読み、どのように評価しているかを確かめる。",
        timing: "いつでも",
        title: "人間とコンピュータの相互作用（HCI）",
      },
      {
        id: "tm-cs-limits-of-computation",
        lines: TECH_LESSON_LINES["tm-cs-limits-of-computation"],
        links: [
          {
            label:
              "Ryan Williams, Projects and Theorems — Simulating Time With Square-Root Space（2025年の本人による研究解説、STOC 2025 Best Paper Award）",
            url: "https://people.csail.mit.edu/rrw/projects.html",
          },
          {
            label:
              "Ryan Williams, Simulating Time With Square-Root Space（2025年、研究論文）",
            url: "https://eccc.weizmann.ac.il/report/2025/017/",
          },
          {
            label:
              "Ryan Williams, Simulating Time With Square-Root Space（2025-03-10、Institute for Advanced Studyでの本人の講演・公開要旨）",
            url: "https://www.ias.edu/video/simulating-time-square-root-space",
          },
        ],
        summary:
          "計算量や計算可能性には基本的な関係でさえまだ分かっていないことが多く、当然と思われていた制約が覆ることもあることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "計算の限界は、まだ分かっていない",
      },
      {
        id: "tm-cs-meaning-of-optimal",
        lines: TECH_LESSON_LINES["tm-cs-meaning-of-optimal"],
        links: [
          {
            label:
              "Martin Farach-Colton, Andrew Krapivin, William Kuszmaul, Optimal Bounds for Open Addressing Without Reordering（2025-01-04公開、論文のTheorem 1・2およびIntroduction。FOCS 2024発表）",
            url: "https://arxiv.org/abs/2501.02305",
          },
          {
            label:
              "Andrew Krapivin, Optimal Bounds for Open Addressing Without Reordering（著者本人の研究紹介）",
            url: "https://andrewkrapivin.net/publication/optimal-bounds-for-open-addressing-without-reordering",
          },
        ],
        summary:
          "長く使われているデータ構造でも効率の限界がすべて分かっているわけではなく、最良の計算量を覚えるだけでなく、「最適」が何を効率と定義し、どの条件のもとで成り立つのかを知ることにも価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "「最適」とは、何を保証しているのか？",
      },
      {
        id: "tm-cs-language-machine",
        lines: TECH_LESSON_LINES["tm-cs-language-machine"],
        links: [
          {
            label:
              "Ralf Jung, How to use storytelling to fit inline assembly into Rust（2026-03-13、本人による研究上の提案と具体例）",
            url: "https://www.ralfj.de/blog/2026/03/13/inline-asm.html",
          },
        ],
        summary:
          "プログラミング言語は物理的な機械の上に別の機械を定義していると考えられ、構文やライブラリの使い方を知ることと、言語が何を保証し、どういう意味でプログラムを実行しているのかを知ることは異なることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "プログラムは、どの機械の上で動いているのか？",
      },
      {
        id: "tm-cs-numerical-computing",
        lines: TECH_LESSON_LINES["tm-cs-numerical-computing"],
        links: [
          {
            label:
              "John D. Cook, Numerical problem with an interest calculation（2025-07-20、本人が遭遇した数値計算の例。コメント欄のThomas Moertelによる補足およびCookによる応答も参照。平方根の例は本レッスン独自の説明）",
            url: "https://www.johndcook.com/blog/2025/07/20/interest-tech-note/",
          },
        ],
        summary:
          "数学では同じ結果になる式がコンピュータの上では異なる結果になることがあり、数学の対象と有限の表現との差を扱う数値計算という分野を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "数学的に正しいことと、正しく計算できることは異なる",
      },
      {
        id: "tm-cs-information-discard",
        lines: TECH_LESSON_LINES["tm-cs-information-discard"],
        links: [
          {
            label:
              "Henry Conklin, I am, myself, a lossy compression（2026-05-15、Princeton Laboratory for Artificial Intelligence Research Blog。ICLR 2026論文Learning is Forgetting: LLM Training As Lossy Compressionの著者本人による解説。Lossless vs. lossy、Rate-distortion theory & the information bottleneckなど）",
            url: "https://blog.ai.princeton.edu/2026/05/15/i-am-myself-a-lossy-compression/",
          },
        ],
        summary:
          "圧縮は保存の費用を減らすだけでなく、情報の何が重要で何を省いてよいかを扱うことでもあり、ある世界をどんな表現へ写し取り、何を同じものとして扱うかが、情報を利用する可能性と限界を形作ることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "情報の価値は、何を捨てられるかにもある",
      },
      {
        id: "tm-cs-prove-without-revealing",
        lines: TECH_LESSON_LINES["tm-cs-prove-without-revealing"],
        links: [
          {
            label:
              "Justin Thaler, Recent Advances in Zero-Knowledge Proofs and SNARKs: Faster Provers, Shorter Proofs, and Post-Quantum Security（2026-10-28、NIST Workshop on Privacy-Enhancing Cryptographyでの本人の講演・公開要旨）",
            url: "https://csrc.nist.gov/presentations/2026/wpec2026-3a1",
          },
        ],
        summary:
          "学生であることを示すために学生証のすべてを見せる必要があるとは限らず、暗号学では、ある人が何を知り、何を知る必要がなく、何を根拠に相手の主張を信頼できるのかという関係を数学的な対象として扱えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "すべてを明かさなくても、正しさを伝えられる",
      },
      {
        id: "tm-cs-programming-for-whom",
        lines: TECH_LESSON_LINES["tm-cs-programming-for-whom"],
        links: [
          {
            label:
              "Mark Guzdial, CS doesn't have a monopoly on computing education: Programming is for everyone（2025-03-05、コンピュータサイエンス教育研究者本人による、非専攻学生の計算教育についての発信）",
            url: "https://computinged.wordpress.com/2025/03/05/cs-doesnt-have-a-monopoly-on-computing-education-programming-is-for-everyone/",
          },
        ],
        summary:
          "コンピュータで表現したり考えたりする人のすべてがエンジニアを目指すわけではなく、エンジニアではない人が計算を使えるようにする研究にも独立した価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "プログラミングは、誰のためのものなのか？",
      },
    ],
  },
  {
    id: "tm-security",
    lines: TECH_LESSON_LINES["tm-security"],
    summary:
      "情報やシステムを脅威から守る分野のことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "セキュリティ",
    under: [
      {
        id: "tm-se-basics",
        summary:
          "情報を守るとはどういうことか、守るべきものと脅威、対策の考え方を学ぶ。身近なサービスで、何が守られているのかを考えてみる。",
        timing: "いつでも",
        title: "セキュリティの基礎",
      },
      {
        id: "tm-se-risk",
        lines: TECH_LESSON_LINES["tm-se-risk"],
        summary:
          "何を守りたいのか、何によって失われる可能性があるのかを考え、何を優先しどのリスクを引き受けるのかを説明できる状態にすることを、案内役と話しながら知る。",
        timing: "セキュリティの基礎を学んだら",
        title: "リスク・脅威モデリング",
        under: [
          {
            id: "tm-se-assets-threats",
            summary:
              "自分のサービスで、守りたい資産、それを脅かす相手や事故、データの流れと信頼境界を図に書き出してみる。",
            timing: "セキュリティの基礎を学んだら",
            title: "資産・脅威・信頼境界",
          },
          {
            id: "tm-se-stride",
            summary:
              "なりすまし、改ざん、否認、情報漏洩、サービス妨害、権限昇格の六つの観点で脅威を洗い出す STRIDE を、自分のサービスに当てはめてみる。",
            timing: "セキュリティの基礎を学んだら",
            title: "STRIDE",
          },
        ],
      },
      {
        id: "tm-se-web",
        lines: TECH_LESSON_LINES["tm-se-web"],
        summary:
          "Web アプリケーションの安全性はシステム全体の約束で成り立ち、既知の脆弱性はどの入力を信頼してはいけないのかを理解するための具体例であることを、案内役と話しながら知る。",
        timing: "Web アプリケーションを作ったら",
        title: "Webアプリケーションセキュリティ",
        under: [
          {
            id: "tm-se-owasp-top10",
            summary:
              "OWASP Top 10 を読み、よく起きる脆弱性の種類と、それぞれがどの入力や境界の扱いから生まれるのかを学ぶ。",
            timing: "セキュリティの基礎を学んだら",
            title: "OWASP Top 10",
          },
          {
            id: "tm-be-auth",
            summary:
              "利用者が誰かを確かめる認証と、何をしてよいかを決める認可の仕組みを学ぶ。安全に作るために気をつける点を知る。",
            timing: "API を作れるようになったら",
            title: "認証・認可",
          },
          {
            id: "tm-se-injection",
            summary:
              "インジェクション、XSS、CSRF、SSRF が起きる仕組みを、自分の管理する環境で再現して確かめる。データが命令として解釈されていないかを考える。",
            timing: "セキュリティの基礎を学んだら",
            title: "インジェクション・XSS・CSRF・SSRF",
          },
          {
            id: "tm-se-cookie-csp",
            summary:
              "Cookie の属性やセッションの管理、Content Security Policy で、ブラウザ側の守りを設定してみる。",
            timing: "セキュリティの基礎を学んだら",
            title: "Cookie・セッション・CSP",
          },
          {
            id: "tm-se-coding",
            summary:
              "入力の確かめ方や、秘密の情報の扱い方など、脆弱性を作り込まないための書き方を学ぶ。自分の書いたコードを見直してみる。",
            timing: "プログラムを書けるようになったら",
            title: "セキュアコーディング",
          },
        ],
      },
      {
        id: "tm-se-network",
        summary:
          "通信の盗み見や、なりすまし、不正な接続を防ぐ方法を学ぶ。自分の手元の通信を観察して、何が見えているのかを確かめる。",
        timing: "ネットワークを学んだら",
        title: "ネットワークセキュリティ",
      },
      {
        id: "tm-se-crypto",
        lines: TECH_LESSON_LINES["tm-se-crypto"],
        summary:
          "暗号化、ハッシュ、署名がそれぞれ異なる性質を保証することと、暗号を鍵の扱いを含む仕組みとして捉え、実運用では確立したプロトコルやライブラリを使うことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "暗号技術",
        under: [
          {
            id: "tm-se-sym-pub",
            summary:
              "共通鍵暗号と公開鍵暗号の仕組みと、それぞれが向いている場面を学ぶ。",
            timing: "セキュリティの基礎を学んだら",
            title: "共通鍵・公開鍵暗号",
          },
          {
            id: "tm-se-hash-sig",
            summary:
              "ハッシュ関数とデジタル署名が、それぞれ何を保証するのかを学ぶ。暗号化との違いを確かめる。",
            timing: "セキュリティの基礎を学んだら",
            title: "ハッシュ・デジタル署名",
          },
          {
            id: "tm-se-keys-random",
            summary:
              "鍵の生成、保管、更新、廃棄と、安全な乱数の作り方を学ぶ。暗号の強さが鍵の扱いに左右されることを確かめる。",
            timing: "セキュリティの基礎を学んだら",
            title: "鍵管理・乱数",
          },
          {
            id: "tm-se-tls-pki",
            summary:
              "TLS の通信がどう始まり、証明書と認証局（PKI）で接続先をどう確かめているのかを学ぶ。",
            timing: "セキュリティの基礎を学んだら",
            title: "TLS・PKI",
          },
        ],
      },
      {
        id: "tm-se-vuln",
        lines: TECH_LESSON_LINES["tm-se-vuln"],
        summary:
          "脆弱性診断は問題の数を競うものではなく影響を明らかにして減らす活動であり、診断は明示的に許可された範囲で行うことを、案内役と話しながら知る。",
        timing: "セキュリティの基礎を学んだら",
        title: "脆弱性診断・管理",
        under: [
          {
            id: "tm-se-assessment",
            summary:
              "システムに脆弱性がないかを、決められた手順で調べる方法を学ぶ。許可を得たものだけを調べるという決まりも知る。",
            timing: "Webアプリケーションセキュリティを学んだら",
            title: "脆弱性診断",
          },
          {
            id: "tm-se-zap-burp",
            summary:
              "OWASP ZAP や Burp Suite で、自分の管理する環境や明示的に許可された演習環境のアプリケーションを診断してみる。",
            timing: "脆弱性診断を学んだら",
            title: "OWASP ZAP・Burp Suite",
          },
          {
            id: "tm-se-cve-cvss",
            summary:
              "公開された脆弱性の識別番号（CVE）と深刻度の指標（CVSS）を読んでみる。数値だけで優先順位が決まらない理由を考える。",
            timing: "セキュリティの基礎を学んだら",
            title: "CVE・CVSS",
          },
          {
            id: "tm-se-disclosure",
            summary:
              "見つけた脆弱性を、安全に報告し、修正と再確認まで進める流れを学ぶ。公開されている脆弱性報告の窓口や方針を読んでみる。",
            timing: "脆弱性診断を学んだら",
            title: "脆弱性の報告・修正",
          },
        ],
      },
      { also: "ctf" },
      {
        id: "tm-se-supply",
        lines: TECH_LESSON_LINES["tm-se-supply"],
        summary:
          "ソフトウェアは外部のライブラリやビルド環境、CI などへの信頼の上に成り立ち、SBOM や署名があることは依存先が安全であることの証明にはならないことを、案内役と話しながら知る。",
        timing: "ライブラリを使ったら",
        title: "ソフトウェアサプライチェーン",
        under: [
          {
            id: "tm-se-deps-lockfile",
            summary:
              "依存関係とロックファイルの役割を学ぶ。自分のプロジェクトが何にどの版で依存しているかを確かめる。",
            timing: "セキュリティの基礎を学んだら",
            title: "依存関係・ロックファイル",
          },
          {
            id: "tm-se-sca-sbom",
            summary:
              "依存関係の既知の脆弱性を調べる SCA と、構成要素の一覧である SBOM を作ってみる。",
            timing: "セキュリティの基礎を学んだら",
            title: "SCA・SBOM",
          },
          {
            id: "tm-se-slsa",
            summary:
              "成果物の出所や生成過程を確かめる SLSA、来歴、署名の考え方を学ぶ。",
            timing: "セキュリティの基礎を学んだら",
            title: "SLSA・来歴・署名",
          },
          {
            id: "tm-se-cicd-secrets",
            summary:
              "CI/CD に与えている権限と、使っている秘密情報を洗い出し、必要な分だけに絞ってみる。",
            timing: "セキュリティの基礎を学んだら",
            title: "CI/CDの権限と秘密情報",
          },
        ],
      },
      {
        id: "tm-se-forensics",
        summary:
          "攻撃を受けた機器に残った記録から、何が起きたのかを調べる方法を学ぶ。練習用のデータで、記録をたどってみる。",
        timing: "セキュリティの基礎を学んだら",
        title: "デジタルフォレンジック",
      },
      { also: "tm-in-incident" },
      { also: "tm-in-security" },
      {
        id: "tm-se-secure-by-default",
        lines: TECH_LESSON_LINES["tm-se-secure-by-default"],
        links: [
          {
            label:
              "Jen Easterly, Jack Cable, Advancing Secure by Design Through Security Research（2025-04-25、両名による政策提言。法制度に関する記述は米国についての提案であり、日本の法的な運用について述べたものではない）",
            url: "https://www.lawfaremedia.org/article/advancing-secure-by-design-through-security-research",
          },
          {
            label:
              "Jack Cable, A CISA secure-by-design guru makes the case for the future of the initiative（2025-01-16、本人へのインタビュー）",
            url: "https://cyberscoop.com/jack-cable-cisa-secure-by-design-exit-interview/",
          },
          {
            label:
              "CISA, Secure by Design Pledge（自主的な誓約と目標の原資料）",
            url: "https://www.cisa.gov/sites/default/files/2024-05/CISA%20Secure%20by%20Design%20Pledge_508c.pdf",
          },
        ],
        summary:
          "安全な設定を選べることと多くの利用者が安全に使えていることは異なり、利用する側の役割は残りつつも、利用者の能力や環境によって安全性に大きな差が生まれないようにすることもセキュリティに関わる設計の一つであることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "利用者の安全を、利用者の努力に委ねない",
      },
      {
        id: "tm-se-vulnerability-classes",
        lines: TECH_LESSON_LINES["tm-se-vulnerability-classes"],
        links: [
          {
            label:
              "Jeff Vander Stoep, Rust in Android: move fast and fix things（2025-11-13、Androidの開発者本人による観測データと事例。本文は2025年のブログ一覧でも確認できる）",
            url: "https://security.googleblog.com/2025/11/rust-in-android-move-fast-fix-things.html",
          },
          {
            label:
              "2025年のブログ一覧（Rust in Android: move fast and fix things）",
            url: "https://security.googleblog.com/2025",
          },
          {
            label:
              "Alex Rebert, Ben Laurie, Murali Vijayaraghavan, Alex Richardson, Securing tomorrow's software: the need for memory safety standards（2025-02-25、メモリ安全性を標準化するための提案）",
            url: "https://blog.google/security/securing-tomorrows-software-need-for/",
          },
        ],
        summary:
          "見つかった脆弱性を修正し続けることとは別に、似た種類の問題が発生する仕組みそのものを変えられることがあり、将来同じ問題を修正しなくて済むようにする能力にもセキュリティの専門性があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "脆弱性を修正することと、脆弱性の種類をなくすことは異なる",
      },
      {
        id: "tm-se-human-error",
        lines: TECH_LESSON_LINES["tm-se-human-error"],
        links: [
          {
            label:
              "Troy Hunt, A Sneaky Phish Just Grabbed my Mailchimp Mailing List（2025-03-25、本人によるインシデント報告と振り返り）",
            url: "https://www.troyhunt.com/a-sneaky-phish-just-grabbed-my-mailchimp-mailing-list/",
          },
          {
            label:
              "Troy Hunt, Passkeys for Normal People（2025-05-05、パスキーの性質、利用体験、制約についての本人の解説）",
            url: "https://www.troyhunt.com/passkeys-for-normal-people/",
          },
          {
            label:
              "Troy Hunt, HIBP Mega Update: Passkeys, k-Anonymity Searches, Massive Speed Enhancements and a Bulk Domain Verification API（2026年、サービス提供者本人による導入事例）",
            url: "https://www.troyhunt.com/passkeys-k-anonymity-searches-massive-speed-enhancements-bulk-domain-verification-api/",
          },
        ],
        summary:
          "知識があり普段から気をつけている人でも判断を誤ることはあり、誤った利用者を責めるのではなく、人間が誤ることを前提に被害につながりにくい仕組みを作るという見方を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "人間は、常に正しい判断ができるわけではない",
      },
      {
        id: "tm-se-whom-encryption-protects",
        lines: TECH_LESSON_LINES["tm-se-whom-encryption-protects"],
        links: [
          {
            label:
              "Matthew Green, A bit more on Twitter/X’s new encrypted messaging（2025-06-09、翌日に追記。暗号学者本人による当時のキー管理・信頼モデルの分析）",
            url: "https://blog.cryptographyengineering.com/2025/06/09/a-bit-more-on-twitter-xs-new-encrypted-messaging/",
          },
          {
            label:
              "Signal開発チーム（jimio名義）, Introducing Signal Secure Backups（2025-09-08、当初の公開時点における暗号化バックアップの設計説明）",
            url: "https://signal.org/blog/introducing-secure-backups/",
          },
        ],
        summary:
          "暗号化されていると知っただけでは誰から情報を守れるのかは分からず、鍵を誰が使えるのかで安全性の性質が変わり、提供者が中身を読めないことは提供者が復旧できないことでもあるという点と、善意に頼らずに約束を仕組みで実現するという暗号技術の意味を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "暗号化によって、誰を信頼しなくて済むのか？",
      },
      {
        id: "tm-se-patch-delivery",
        lines: TECH_LESSON_LINES["tm-se-patch-delivery"],
        links: [
          {
            label:
              "Natalie Silvanovich, Policy and Disclosure: 2026 Edition（2026-11-13、Google Project Zeroの研究者本人による公開方針の変更と背景。将来の方針移行は発表時点の計画として扱う）",
            url: "https://projectzero.google/2026/11/disclosure-policy.html",
          },
        ],
        summary:
          "脆弱性の修正版を公開しても古いバージョンを使い続ける人にはまだ問題が残り、修正によっていつ、どの利用者が実際に守られるようになったのかまでがセキュリティの問題であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "修正を公開しただけでは、利用者は守られない",
      },
      {
        id: "tm-se-after-easy-discovery",
        lines: TECH_LESSON_LINES["tm-se-after-easy-discovery"],
        links: [
          {
            label:
              "Daniel Stenberg, The end of the curl bug-bounty（2026-01-26、報奨金の終了とその背景についての本人の説明）",
            url: "https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/",
          },
          {
            label:
              "Daniel Stenberg, High-Quality Chaos（2026-04-22、報告量と品質の変化についての本人の観測）",
            url: "https://daniel.haxx.se/blog/2026/04/22/high-quality-chaos/",
          },
          {
            label:
              "Daniel Stenberg, “ignore the slop”（2026-10-22、AIが関与した正しい報告を無視できない理由と報告の質についての本人の見解）",
            url: "https://daniel.haxx.se/blog/2026/10/22/ignore-the-slop/",
          },
        ],
        summary:
          "AIで脆弱性を見つけやすくなっても、それだけで安全な社会が実現するわけではなく、発見した問題を確認し、対応し、修正を届ける人や仕組みも必要で、発見した人とその情報を受け取って改善する人の協力が問われることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "脆弱性を見つけることが容易になった先に",
      },
      {
        id: "tm-se-silent-alerts",
        lines: TECH_LESSON_LINES["tm-se-silent-alerts"],
        links: [
          {
            label:
              "Ron Scott-Adams, Hypotheses, telemetry, and human judgment: Inside Cisco Talos Threat Hunting（2026-06-04、実務家本人による仮説駆動の脅威ハンティングの解説）",
            url: "https://blog.talosintelligence.com/hypotheses-telemetry-and-human-judgment-inside-cisco-talos-threat-hunting/",
          },
          {
            label:
              "Anton Chuvakin, The SOC Metrics that Matter…or Do They?（2025-02-20、SOCの評価についての考察）",
            url: "https://www.googlecloudcommunity.com/gc/Community-Blog/The-SOC-Metrics-that-Matter-or-Do-They/ba-p/873173",
          },
        ],
        summary:
          "警告が一つも出ていないことは攻撃がないことを意味するとは限らず、得られた証拠から何を主張でき、別の説明が成り立たないか、何がまだ判断できないのかを扱うこともセキュリティの検知であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "アラートが鳴らないことと、攻撃がないことは異なる",
      },
    ],
  },
  {
    id: "tm-data",
    lines: TECH_LESSON_LINES["tm-data"],
    summary:
      "データを集めて整え、使える状態にする分野のことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "データエンジニアリング",
    under: [
      { also: "tm-be-sql" },
      { also: "tm-be-modeling" },
      {
        id: "tm-de-pipeline",
        lines: TECH_LESSON_LINES["tm-de-pipeline"],
        summary:
          "データパイプラインはシステム同士をつなぐ作業というより、利用者が継続的に情報を得られる状態を作るための設計であり、一度正しく処理できることより継続して成立させられることが重要になることを、案内役と話しながら知る。",
        timing: "SQL を書いたら",
        title: "データパイプライン",
        under: [
          {
            id: "tm-de-etl",
            summary:
              "データを加工してから保存する ETL と、保存してから加工する ELT の違いを学ぶ。それぞれが向いている場面を比べる。",
            timing: "データパイプラインを作ったら",
            title: "ETL・ELT",
          },
          {
            id: "tm-de-cdc",
            summary:
              "データベースの変更を順に取り出して別のシステムへ届ける CDC を、Debezium で試してみる。",
            timing: "データパイプラインを作ったら",
            title: "CDC・Debezium",
          },
          {
            id: "tm-de-airbyte",
            summary:
              "Airbyte で、外部のサービスやデータベースからデータを取り込んでみる。",
            timing: "SQL を書いたら",
            title: "Airbyte",
          },
          {
            id: "tm-de-dbt",
            summary:
              "dbt で、データウェアハウスの中の変換を SQL で書き、テストやドキュメントと一緒に管理してみる。",
            timing: "SQL を書いたら",
            title: "dbt",
          },
          {
            id: "tm-de-airflow",
            summary:
              "Airflow で、処理の順序と依存関係をワークフローとして定義し、定期的に動かしてみる。",
            timing: "データパイプラインを作ったら",
            title: "Airflow",
          },
          {
            id: "tm-de-dagster",
            summary:
              "Dagster で、作られるデータを中心にパイプラインを定義してみる。Airflow と考え方を比べる。",
            timing: "データパイプラインを作ったら",
            title: "Dagster",
          },
          {
            id: "tm-de-idempotency",
            summary:
              "処理が途中で失敗したときにどこから再実行するか、過去のデータを計算し直すバックフィル、何度実行しても結果が変わらない冪等性を学ぶ。",
            timing: "データパイプラインを作ったら",
            title: "再実行・バックフィル・冪等性",
          },
        ],
      },
      {
        id: "tm-de-platform",
        lines: TECH_LESSON_LINES["tm-de-platform"],
        summary:
          "データウェアハウスやデータレイク、レイクハウスが異なる要請から生まれたことと、利用者の問い合わせや許容できる鮮度と費用から技術を選ぶことを、案内役と話しながら知る。",
        timing: "SQL を書いたら",
        title: "データ基盤",
        under: [
          {
            id: "tm-de-warehouse",
            summary:
              "分析のために、さまざまなデータを一か所に整えて集めるデータウェアハウスを使ってみる。大量のデータを速く集計できる仕組みを知る。",
            timing: "SQL を書いたら",
            title: "データウェアハウス",
          },
          {
            id: "tm-de-lake",
            summary:
              "形式の違うデータを、元の形のまま大量にためておくデータレイクの仕組みを学ぶ。データウェアハウスとの使い分けを考える。",
            timing: "データウェアハウスを使ったら",
            title: "データレイク",
          },
          {
            id: "tm-de-lakehouse",
            summary:
              "データレイクの上で、データウェアハウスのようにテーブルとして扱えるレイクハウスの仕組みを学ぶ。",
            timing: "データレイクを学んだら",
            title: "レイクハウス",
          },
          {
            id: "tm-de-parquet",
            summary:
              "列指向のファイル形式 Parquet でデータを保存し、CSV と大きさや読み取りの速さを比べる。",
            timing: "SQL を書いたら",
            title: "Parquet",
          },
          {
            id: "tm-de-iceberg",
            summary:
              "Apache Iceberg で、ファイルの集まりをテーブルとして扱い、スキーマの変更や過去の時点の読み取りを試す。",
            timing: "データレイクを学んだら",
            title: "Apache Iceberg",
          },
          {
            id: "tm-de-delta",
            summary:
              "Delta Lake で、データレイクのファイルに対してトランザクションや更新を扱ってみる。Iceberg と比べる。",
            timing: "データレイクを学んだら",
            title: "Delta Lake",
          },
        ],
      },
      { also: "tm-be-db-analytics" },
      {
        id: "tm-de-batch-stream",
        lines: TECH_LESSON_LINES["tm-de-batch-stream"],
        summary:
          "バッチとストリームの違いは処理の頻度だけではなく、到着順や発生時刻、遅延や重複をどう扱うかの設計であることを、案内役と話しながら知る。",
        timing: "データパイプラインを作ったら",
        title: "バッチ・ストリーム処理",
        under: [
          {
            id: "tm-de-batch",
            summary:
              "蓄積したデータをまとめて処理するバッチ処理を作ってみる。処理する範囲と実行の頻度を決める。",
            timing: "データパイプラインを作ったら",
            title: "バッチ処理",
          },
          {
            id: "tm-de-stream",
            summary:
              "次々に届くデータを、届いた順にその場で処理する仕組みを学ぶ。まとめて処理する方法と、結果が出るまでの時間を比べる。",
            timing: "データパイプラインを作ったら",
            title: "ストリーム処理",
          },
          {
            id: "tm-de-distributed",
            summary:
              "一台では扱いきれない量のデータを、複数のコンピュータで分けて処理する方法を学ぶ。分け方によって速さが変わることを確かめる。",
            timing: "データパイプラインを作ったら",
            title: "分散データ処理",
          },
          {
            id: "tm-de-spark",
            summary:
              "Apache Spark で、大量のデータを複数のコンピュータに分けて処理してみる。",
            timing: "データパイプラインを作ったら",
            title: "Apache Spark",
          },
          {
            id: "tm-de-flink",
            summary:
              "Apache Flink で、届き続けるイベントを処理してみる。Spark との役割の違いを比べる。",
            timing: "データパイプラインを作ったら",
            title: "Apache Flink",
          },
          {
            id: "tm-de-kafka",
            summary:
              "Apache Kafka で、イベントを記録し、複数の処理が読み出せるようにしてみる。処理基盤である Spark や Flink との役割の違いを確かめる。",
            timing: "データパイプラインを作ったら",
            title: "Apache Kafka",
          },
          {
            id: "tm-de-event-time",
            summary:
              "イベントが起きた時刻と届いた時刻の違い、遅れて届くデータや重複して届くデータの扱い方を学ぶ。",
            timing: "ストリーム処理を学んだら",
            title: "イベント時間・遅延・重複",
          },
        ],
      },
      {
        id: "tm-de-quality",
        lines: TECH_LESSON_LINES["tm-de-quality"],
        summary:
          "データから正しい結果を得るにはデータが何を意味するのかを理解する必要があり、ガバナンスは必要な人が適切なデータを使えるようにする取り決めであることを、案内役と話しながら知る。",
        timing: "データパイプラインを作ったら",
        title: "データ品質・ガバナンス",
        under: [
          {
            id: "tm-de-governance",
            summary:
              "データの意味、持ち主、使ってよい範囲を決めて管理する方法を学ぶ。個人に関するデータを扱うときの決まりも知る。",
            timing: "データを扱う仕組みを作ったら",
            title: "データガバナンス",
          },
          {
            id: "tm-de-data-tests",
            summary:
              "データの欠けや重複、範囲外の値を検査するテストを書き、パイプラインに組み込んでみる。",
            timing: "データパイプラインを作ったら",
            title: "データ品質・データテスト",
          },
          {
            id: "tm-de-contracts",
            summary:
              "データを作る側と使う側で、スキーマや意味を取り決めるデータコントラクトを学ぶ。変更が利用者に与える影響を考える。",
            timing: "データパイプラインを作ったら",
            title: "スキーマ・データコントラクト",
          },
          {
            id: "tm-de-catalog-lineage",
            summary:
              "データの所在や意味を探せるデータカタログと、データの出所と変換の過程をたどるリネージを学ぶ。",
            timing: "データパイプラインを作ったら",
            title: "データカタログ・リネージ",
          },
          {
            id: "tm-de-access-retention",
            summary:
              "誰がどのデータを使えるかの権限と、個人情報などを保存しておく期間を決めてみる。使わないことを決めることも含めて考える。",
            timing: "データパイプラインを作ったら",
            title: "アクセス権限・保存期間",
          },
        ],
      },
      {
        id: "tm-de-viz",
        summary:
          "集計した結果を、グラフやダッシュボードにして見せてみる。同じデータでも、見せ方で受け取られ方が変わることを確かめる。",
        timing: "SQL を書いたら",
        title: "データ可視化",
      },
      {
        id: "tm-de-modeling-with-ai",
        lines: TECH_LESSON_LINES["tm-de-modeling-with-ai"],
        links: [
          {
            label:
              "Joe Reis, Data Modeling is Dead (Again), 2026 Edition. Part 1（2025-12-23、AIを根拠とするモデル不要論の整理）",
            url: "https://practicaldatamodeling.substack.com/p/data-modeling-is-dead-again-2026",
          },
          {
            label:
              "Joe Reis, Data Modeling is Dead (Again), 2026 Edition. Part 2（2026-02-04、抽象化の漏れ、業務の理解、モデリングの水準、試作と本番の区別についての反論）",
            url: "https://practicaldatamodeling.substack.com/p/data-modeling-is-dead-again-2026-df6",
          },
        ],
        summary:
          "AIがテーブルの定義やSQLを生成できるようになっても、現実をどう理解し、どんな前提を共有し、誤っていたときにどこを変えるのかという判断をデータの構造として残すことにもモデリングの価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "AIによって、データモデリングは不要になるのか？",
      },
      {
        id: "tm-de-data-contracts",
        lines: TECH_LESSON_LINES["tm-de-data-contracts"],
        links: [
          {
            label:
              "Chad Sanderson, Why You Can't Seem to Adopt Data Contracts, No Matter How Hard You Try（2026-07-21、本人によるコントラクト中心の見方の再考。Gableの事業に関連する立場からの発信であることにも留意）",
            url: "https://www.gable.ai/blog/why-you-cant-seem-to-adopt-data-contracts-no-matter-how-hard-you-try",
          },
        ],
        summary:
          "データコントラクトの数を増やしても、それだけでデータを信頼できるとは限らず、守る価値のある約束を理解し、仕組みとして維持できるようにすることも設計であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "契約を増やしても、データは信頼できるとは限らない",
      },
      {
        id: "tm-de-scale-of-compute",
        lines: TECH_LESSON_LINES["tm-de-scale-of-compute"],
        links: [
          {
            label: "Jordan Tigani, Big Data is Dead（2023年、問題提起の原典）",
            url: "https://motherduck.com/blog/big-data-is-dead/",
          },
          {
            label:
              "Jordan Tigani, Bringing the Big Ducks（2026-10-28、単一ノードの計算能力とMotherDuck上の測定事例。異なる時期や条件で得た測定結果を用いており、普遍的な製品ランキングとしては扱わない）",
            url: "https://motherduck.com/blog/bigger-ducks/",
          },
          {
            label:
              "Hannes Mühleisenら, Saving Private Hash Join（2025-09-01、メモリの限界を超えるハッシュ結合の処理に関する研究。単一ノードでの処理可能性を補足する技術資料）",
            url: "https://www.duckdb.org/library/saving-private-hash-join-vldb/",
          },
        ],
        summary:
          "たくさんのデータを保存していることは、処理に必ずたくさんのコンピュータが要ることを意味せず、分散技術を扱えることに価値があるのと同じように、分散させずに要求を満たせる条件を見つけられることにも専門性があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "大規模なデータと、大規模な計算は異なる",
      },
      {
        id: "tm-de-delivering-data",
        lines: TECH_LESSON_LINES["tm-de-delivering-data"],
        links: [
          {
            label:
              "Simon Späti, The Dagster Almanack: From Complexity to Composability（2026-05-19、長期利用者本人の実務経験と、タスク中心からデータアセット中心への転換、パーティション、依存関係、初期の学習コストについての解説）",
            url: "https://dagster.io/blog/the-dagster-almanack-from-complexity-to-composability",
          },
        ],
        summary:
          "処理が成功したと表示されることと、利用者が必要なデータを必要なときに使える状態にあることは異なり、何をもって正常や完了とするのかを利用者の視点から定義することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "処理を動かすことと、必要なデータを届けることは異なる",
      },
      {
        id: "tm-de-bitemporal",
        lines: TECH_LESSON_LINES["tm-de-bitemporal"],
        links: [
          {
            label:
              "James Henderson, XTDB meets kdb+（2026-10-08、開発者本人による時系列データと二時点の履歴管理・訂正の違いの解説）",
            url: "https://www.xtdb.com/blog/xtdb-meets-kdb",
          },
        ],
        summary:
          "ある時点で実際に成り立っていたことと、その時点で私たちが知っていたことを区別する必要がある場合があり、何を後から知ることができる状態にするのかを設計することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "データは、いつの事実を表しているのか？",
      },
      {
        id: "tm-de-open-formats",
        lines: TECH_LESSON_LINES["tm-de-open-formats"],
        links: [
          {
            label:
              "Jason Reid, Ryan Blue, Daniel Weeks, Michelle Leon, Advancing Apache Iceberg on Databricks: Iceberg v3 GA, Open Sharing, and Unified Governance（2026-05-28、Iceberg開発に携わる著者らによる製品発表。製品の優位性を一般化しない）",
            url: "https://www.databricks.com/blog/unity-catalog-and-next-era-apache-icebergtm",
          },
          {
            label:
              "Apache Iceberg, Table Spec・REST Catalog Spec（テーブルのメタデータとカタログ操作の責務の確認に用いた原仕様）",
            url: "https://iceberg.apache.org/spec/",
          },
          {
            label: "Apache Iceberg, REST Catalog Spec",
            url: "https://iceberg.apache.org/rest-catalog-spec/",
          },
        ],
        summary:
          "オープンな形式で保存していることと、別の仕組みへ移っても同じようにデータを扱えることは必ずしも同じではなく、どの情報が標準の仕様で保たれ、どの機能が特定のサービスに委ねられているのかを把握することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "オープンな形式で保存するだけでは、自由に利用できない",
      },
      {
        id: "tm-de-semantic-metrics",
        lines: TECH_LESSON_LINES["tm-de-semantic-metrics"],
        links: [
          {
            label:
              "Pramod Sadalage, Prem Chandrasekaran, Making Your Data Ready for Agentic AI（2026-08-27、特にThe Context Layerおよびその下のMetrics as code。Martin Fowler本人の著述ではなく、上記二名による記事）",
            url: "https://martinfowler.com/articles/making-data-ready-for-agentic-ai.html",
          },
          {
            label:
              "Dave Connors, Modernizing the Semantic Layer Spec（2026-01-21、dbtのセマンティックレイヤーの指標定義の見直しとその背景）",
            url: "https://docs.getdbt.com/blog/modernizing-the-semantic-layer-spec",
          },
        ],
        summary:
          "自然言語の問い合わせからSQLを生成して数値を返せるだけでは、知りたかったことに答えられているとは限らず、指標の意味を問い合わせのたびに作り直さずに共有できる状態にすることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "指標の意味を、問い合わせのたびに作らない",
      },
    ],
  },
];
