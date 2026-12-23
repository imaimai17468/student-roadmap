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
        links: [
          {
            label: "MDN「HTML の基本」",
            url: "https://developer.mozilla.org/ja/docs/Learn_web_development/Getting_started/Your_first_website/Creating_the_content",
          },
          {
            label: "MDN「HTML: ハイパーテキストマークアップ言語」",
            url: "https://developer.mozilla.org/ja/docs/Web/HTML",
          },
        ],
        summary:
          "ページの内容と構造を HTML で書いてみる。見出しやリストなど、意味に合った要素を選ぶと、読み上げや検索にも伝わる。",
        timing: "いつでも",
        title: "HTML",
      },
      {
        id: "tm-fe-css",
        links: [
          {
            label: "MDN「CSS によるスタイル設定の基本」",
            url: "https://developer.mozilla.org/ja/docs/Learn_web_development/Core/Styling_basics",
          },
          {
            label: "MDN「CSS のレイアウト」",
            url: "https://developer.mozilla.org/ja/docs/Learn_web_development/Core/CSS_layout",
          },
        ],
        summary:
          "CSS で色や配置、文字の大きさを整える。画面の幅が変わっても崩れないレイアウトの組み方を学ぶ。",
        timing: "HTML を書いたら",
        title: "CSS",
      },
      {
        id: "tm-fe-js",
        links: [
          { label: "JavaScript Primer", url: "https://jsprimer.net/" },
          {
            label: "MDN「JavaScript ガイド」",
            url: "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide",
          },
        ],
        summary:
          "JavaScript で、ボタンを押したときの動きや、画面の書き換えを作ってみる。ブラウザで動くプログラムの基本が分かる。",
        timing: "HTML を書いたら",
        title: "JavaScript",
      },
      { also: "tm-fe-ts" },
      {
        id: "tm-fe-browser",
        links: [
          {
            label: "MDN「ページの生成: ブラウザーの動作の仕組み」",
            url: "https://developer.mozilla.org/ja/docs/Web/Performance/Guides/How_browsers_work",
          },
          {
            label: "Chrome DevTools のドキュメント",
            url: "https://developer.chrome.com/docs/devtools?hl=ja",
          },
        ],
        summary:
          "ブラウザがページを受け取ってから画面に表示するまでに何をしているのかを調べる。開発者ツールで実際の動きを確かめてみる。",
        timing: "いつでも",
        title: "ブラウザの仕組み",
      },
      {
        id: "tm-fe-ui",
        lines: TECH_LESSON_LINES["tm-fe-ui"],
        summary:
          "UIライブラリやフレームワークごとに状態と画面の関係を扱う仕組みが異なることと、要素の同一性や状態の管理を通じて、コンポーネントを設計上の境界として捉えることを、案内役と話しながら知る。",
        timing: "JavaScript に慣れたら",
        title: "UIライブラリ・フレームワーク",
        under: [
          {
            id: "tm-fe-react",
            links: [
              {
                label: "React 公式ドキュメント「クイックスタート」",
                url: "https://ja.react.dev/learn",
              },
              {
                label: "React 公式チュートリアル「三目並べ」",
                url: "https://ja.react.dev/learn/tutorial-tic-tac-toe",
              },
            ],
            summary:
              "React で、画面を部品に分けて組み立ててみる。状態が変わると表示がどう更新されるのかを確かめる。",
            timing: "いつでも",
            title: "React",
          },
          {
            id: "tm-fe-vue",
            links: [
              {
                label: "Vue.js 公式ガイド",
                url: "https://ja.vuejs.org/guide/introduction",
              },
              {
                label: "Vue.js 公式チュートリアル",
                url: "https://ja.vuejs.org/tutorial/",
              },
            ],
            summary:
              "Vue で、画面を部品に分けて組み立ててみる。テンプレートとデータのつながり方を確かめる。",
            timing: "いつでも",
            title: "Vue",
          },
          {
            id: "tm-fe-svelte",
            links: [
              {
                label: "Svelte 公式チュートリアル（日本語）",
                url: "https://svelte.jp/tutorial/svelte/welcome-to-svelte",
              },
            ],
            summary:
              "Svelte で、画面を部品に分けて組み立ててみる。ほかの道具と書き方や考え方がどう違うのかを比べてみる。",
            timing: "いつでも",
            title: "Svelte",
          },
          {
            id: "tm-fe-angular",
            links: [
              {
                label: "Angular 日本語ドキュメント",
                url: "https://angular.jp/",
              },
              {
                label: "Angular 公式チュートリアル（日本語版）",
                url: "https://angular.jp/tutorials",
              },
            ],
            summary:
              "Angular で、画面を部品に分けて組み立ててみる。画面の部品だけでなく、通信や画面遷移の道具まで一式そろっていることを確かめる。",
            timing: "いつでも",
            title: "Angular",
          },
          {
            id: "tm-fe-solid",
            links: [
              {
                label:
                  "モナカプレス「SolidJS入門：リアクティブで高速なUIフレームワークを学ぼう」",
                url: "https://press.monaca.io/atsushi/34012",
              },
              {
                label: "Solid 公式チュートリアル",
                url: "https://docs.solidjs.com/tutorial/",
              },
            ],
            summary:
              "Solid の公式チュートリアルで、画面を部品に分けて組み立ててみる。状態が変わったときに、部品全体ではなく変わった箇所だけが更新される細粒度リアクティビティを確かめる。",
            timing: "いつでも",
            title: "Solid",
          },
          {
            id: "tm-fe-preact",
            links: [
              {
                label: "Preact 公式チュートリアル",
                url: "https://preactjs.com/tutorial/",
              },
              {
                label: "Preact「Differences to React」",
                url: "https://preactjs.com/guide/v10/differences-to-react/",
              },
            ],
            summary:
              "Preact の公式チュートリアルで、画面を部品に分けて組み立ててみる。React と同じ書き方で動くところと、互換性の境界になるところを確かめる。",
            timing: "いつでも",
            title: "Preact",
          },
          {
            id: "tm-fe-qwik",
            links: [
              {
                label: "Zenn「Qwikの基本概念である Resumable を理解する」",
                url: "https://zenn.dev/aiji42/articles/fafa354f79660d",
              },
              {
                label: "Qwik 公式チュートリアル",
                url: "https://qwik.dev/tutorial/welcome/overview/",
              },
              {
                label: "Qwik 公式ドキュメント「Resumable」",
                url: "https://qwik.dev/docs/concepts/resumable/",
              },
            ],
            summary:
              "Qwik の公式チュートリアルで、画面を部品に分けて組み立ててみる。サーバーで描画した状態をブラウザで作り直さずに続きから動かす Resumability を確かめる。",
            timing: "いつでも",
            title: "Qwik",
          },
          {
            id: "tm-fe-lit",
            links: [
              {
                label:
                  "ICS MEDIA「Web Components × Litが便利! ReactでもVueでも、どこでも使えるコンポーネントを作ろう」",
                url: "https://ics.media/entry/260303/",
              },
            ],
            summary:
              "Lit の公式チュートリアルで、Web Components として動く部品を作ってみる。作った部品を、ほかのフレームワークの画面の中でも使えるかを確かめる。",
            timing: "いつでも",
            title: "Lit",
          },
          {
            id: "tm-fe-alpine",
            links: [
              {
                label: "とほほのWWW入門「とほほのAlpine.js入門」",
                url: "https://www.tohoho-web.com/ex/alpine.html",
              },
            ],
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
            links: [
              {
                label:
                  "Next.jsの考え方「クライアントとサーバーのバンドル境界」（Zenn）",
                url: "https://zenn.dev/akfm/books/nextjs-basic-principle/viewer/part_2_bundle_boundary",
              },
              { label: "Next.js Learn", url: "https://nextjs.org/learn" },
            ],
            summary:
              "Next.js の公式チュートリアルでアプリケーションを作ってみる。React Server Components で、どのコードがサーバーで動き、どのコードがブラウザで動くのかという境界を確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "Next.js",
          },
          {
            id: "tm-fe-nuxt",
            links: [
              {
                label: "Nuxt 公式チュートリアル（日本語）",
                url: "https://learn.nuxt.com/ja",
              },
            ],
            summary:
              "Nuxt の公式チュートリアルで、Vue を基盤にしたアプリケーションを作ってみる。画面遷移やデータの取得を、フレームワークがどう引き受けているかを確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "Nuxt",
          },
          {
            id: "tm-fe-sveltekit",
            links: [
              {
                label: "SvelteKit 公式チュートリアル（日本語）",
                url: "https://svelte.jp/tutorial/kit/introducing-sveltekit",
              },
              {
                label: "SvelteKit 公式ドキュメント（日本語）",
                url: "https://svelte.jp/docs/kit/introduction",
              },
            ],
            summary:
              "SvelteKit の公式チュートリアルで、Svelte を基盤にしたアプリケーションを作ってみる。画面遷移やデータの取得、フォームの送信をどう書くかを確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "SvelteKit",
          },
          {
            id: "tm-fe-react-router",
            links: [
              {
                label: "React Router v7 日本語版「アドレス帳」",
                url: "https://react-router-docs-ja.techtalk.jp/tutorials/address-book",
              },
              {
                label: "React Router v7 ドキュメント 日本語版",
                url: "https://react-router-docs-ja.techtalk.jp/",
              },
            ],
            summary:
              "React Router の公式チュートリアルで、画面遷移とデータの取得、フォームの送信を組み合わせたアプリケーションを作ってみる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "React Router",
          },
          {
            id: "tm-fe-tanstack-start",
            links: [
              {
                label:
                  "azukiazusa.dev「フルスタックフレームワーク TanStack Start を試してみた」",
                url: "https://azukiazusa.dev/blog/try-tanstack-start",
              },
            ],
            summary:
              "TanStack Start の公式ドキュメントに沿ってアプリケーションを作ってみる。型安全なルーティングとサーバー関数で、画面とサーバーの処理をどうつなぐかを確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "TanStack Start",
          },
          {
            id: "tm-fe-remix3",
            links: [
              {
                label: "Zenn「Remix v3 beta を触ってみる」",
                url: "https://zenn.dev/coji/articles/remix-3-beta-firstlook",
              },
              { label: "Remix 公式サイト", url: "https://remix.run/" },
            ],
            summary:
              "Remix 3 の公式ドキュメントに沿ってアプリケーションを作ってみる。Web 標準を土台にした考え方と、ほかのフレームワークとは異なる画面の更新のしかたを確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "Remix 3",
          },
          {
            id: "tm-fe-astro",
            links: [
              {
                label: "Astro 公式ドキュメント",
                url: "https://docs.astro.build/ja/getting-started/",
              },
              {
                label: "Astro 公式チュートリアル「ブログを作る」",
                url: "https://docs.astro.build/ja/tutorial/0-introduction/",
              },
            ],
            summary:
              "Astro の公式チュートリアルでサイトを作ってみる。ページの大部分を HTML のまま届け、動きが必要な部分だけで JavaScript を動かす Islands Architecture を確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "Astro",
          },
          {
            id: "tm-fe-qwik-city",
            links: [
              {
                label: "Qwik City（Qwik Router）公式ドキュメント",
                url: "https://qwik.dev/docs/qwikcity/",
              },
            ],
            summary:
              "Qwik City の公式ドキュメントに沿ってアプリケーションを作ってみる。Resumability を土台に、画面遷移やデータの取得をどう扱うかを確かめる。",
            timing: "UIライブラリ・フレームワークに触れたら",
            title: "Qwik City",
          },
          {
            id: "tm-fe-fresh",
            links: [
              {
                label: "Fresh 公式ドキュメント",
                url: "https://usefresh.dev/docs/introduction",
              },
            ],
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
          "リンクやフォーム、HTMLの応答といったWeb本来の仕組みを活用し、複雑性を取り除くことと別の場所へ移すことを区別しながら、サーバーとブラウザに何を持たせるかを、案内役と話しながら知る。",
        timing: "JavaScript に慣れたら",
        title: "HTML・ハイパーメディア中心の開発",
        under: [
          {
            id: "tm-fe-vanilla-js",
            links: [
              {
                label: "MDN「ドキュメントオブジェクトモデル (DOM)」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/Document_Object_Model",
              },
              {
                label: "JavaScript Primer「ユースケース: Todoアプリ」",
                url: "https://jsprimer.net/use-case/todoapp/",
              },
            ],
            summary:
              "ライブラリを使わずに、JavaScript だけで画面に小さな動きを付けてみる。ブラウザが本来持っている機能で、どこまでできるのかを確かめる。",
            timing: "いつでも",
            title: "Vanilla JavaScript",
          },
          {
            id: "tm-fe-web-components",
            links: [
              {
                label: "MDN「ウェブコンポーネント」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/Web_components",
              },
            ],
            summary:
              "Custom Elements や Shadow DOM を使って、ブラウザ標準の仕組みだけで部品を作ってみる。作った部品をほかのページでも使えるかを確かめる。",
            timing: "いつでも",
            title: "Web Components",
          },
          {
            id: "tm-fe-htmx",
            links: [
              {
                label: "アールエフェクト「人気急上昇中のHTMXの基礎を学ぶ」",
                url: "https://reffect.co.jp/html/html-first-time",
              },
              { label: "htmx 公式ドキュメント", url: "https://htmx.org/docs/" },
            ],
            summary:
              "htmx の公式ドキュメントに沿って、サーバーから返した HTML で画面の一部を書き換えてみる。JSON を受け取って画面を組み立てる場合と、書くコードがどう違うかを比べる。",
            timing: "いつでも",
            title: "htmx",
          },
          {
            id: "tm-fe-datastar",
            links: [
              {
                label:
                  "Zenn「Datastar入門：HTMXとAlpine.jsのいいとこ取りをした次世代ハイパーメディアフレームワーク」",
                url: "https://zenn.dev/nonejp/articles/86f22c9e194c23",
              },
            ],
            summary:
              "Datastar の公式ドキュメントに沿って、サーバーから SSE で送った内容で画面を更新してみる。サーバー駆動の画面とリアクティビティがどう組み合わさるかを確かめる。",
            timing: "いつでも",
            title: "Datastar",
          },
          {
            id: "tm-fe-jquery",
            links: [
              {
                label: "とほほのWWW入門「とほほのjQuery入門」",
                url: "https://www.tohoho-web.com/js/jquery/index.htm",
              },
            ],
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
            links: [
              {
                label: "W3C Process Document",
                url: "https://www.w3.org/policies/process/",
              },
              {
                label: "W3C の標準と草案の一覧",
                url: "https://www.w3.org/TR/",
              },
            ],
            summary:
              "Web の多くの仕様を策定している W3C の活動と、仕様が勧告に至るまでの段階を調べる。",
            timing: "HTML を書いたら",
            title: "W3C",
          },
          {
            id: "tm-fe-whatwg",
            links: [
              {
                label:
                  "Publickey「HTML標準仕様の策定についてW3CとWHATWGが合意発表」",
                url: "https://www.publickey1.jp/blog/19/htmlw3cwhatwgwhatwghtml.html",
              },
              {
                label: "WHATWG Working Mode",
                url: "https://whatwg.org/working-mode",
              },
            ],
            summary:
              "HTML や DOM などの仕様を Living Standard として更新し続けている WHATWG の進め方を調べる。",
            timing: "HTML を書いたら",
            title: "WHATWG",
          },
          {
            id: "tm-fe-tc39",
            links: [
              {
                label: "JavaScript Primer「ECMAScript」",
                url: "https://jsprimer.net/basic/ecmascript/",
              },
              {
                label: "TC39 Proposals",
                url: "https://github.com/tc39/proposals",
              },
            ],
            summary:
              "JavaScript の仕様 ECMAScript を策定する Ecma International の TC39 と、提案が採用されるまでの段階を調べる。",
            timing: "HTML を書いたら",
            title: "Ecma International・TC39",
          },
          {
            id: "tm-fe-ietf",
            links: [
              {
                label: "JPNIC「IETFとは」",
                url: "https://www.nic.ad.jp/ja/basics/terms/ietf.html",
              },
              { label: "RFC Editor", url: "https://www.rfc-editor.org/" },
            ],
            summary:
              "HTTP など通信の仕様を RFC として定める IETF の活動を調べ、RFC を一つ読んでみる。",
            timing: "HTML を書いたら",
            title: "IETF・RFC",
          },
          {
            id: "tm-fe-html-ls",
            links: [
              {
                label: "HTML Standard 日本語訳",
                url: "https://momdo.github.io/html/",
              },
              {
                label: "HTML Standard 開発者向け版 日本語訳",
                url: "https://momdo.github.io/html/dev/",
              },
            ],
            summary:
              "HTML Living Standard で、普段使っている要素の定義を一つ読んでみる。",
            timing: "HTML を書いたら",
            title: "HTML Living Standard",
          },
          {
            id: "tm-fe-css-specs",
            links: [
              {
                label: "CSS Snapshot 2026 日本語訳",
                url: "https://momdo.github.io/css-2026/",
              },
              {
                label: "CSS Working Group Editor's Drafts",
                url: "https://drafts.csswg.org/",
              },
            ],
            summary:
              "CSS の仕様が多くのモジュールに分かれていることと、それぞれの策定段階を調べる。",
            timing: "HTML を書いたら",
            title: "CSS Specifications",
          },
          {
            id: "tm-fe-dom-standard",
            links: [
              {
                label: "DOM Standard 日本語訳",
                url: "https://triple-underscore.github.io/DOM4-ja.html",
              },
            ],
            summary:
              "DOM Standard で、要素やイベントの扱いがどう定義されているかを読んでみる。",
            timing: "HTML を書いたら",
            title: "DOM Standard",
          },
          {
            id: "tm-fe-wpt",
            links: [
              {
                label: "web-platform-tests ドキュメント",
                url: "https://web-platform-tests.org/",
              },
              { label: "wpt.fyi", url: "https://wpt.fyi/" },
            ],
            summary:
              "ブラウザ間の相互運用性を確かめる Web Platform Tests で、ある機能のテスト結果を見てみる。",
            timing: "HTML を書いたら",
            title: "Web Platform Tests",
          },
          {
            id: "tm-fe-baseline",
            links: [
              { label: "Baseline（web.dev）", url: "https://web.dev/baseline" },
              { label: "Can I use", url: "https://caniuse.com/" },
            ],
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
            links: [
              {
                label:
                  "W3C WAI「W3Cのアクセシビリティと標準技術の紹介動画」（日本語）",
                url: "https://www.w3.org/WAI/videos/standards-and-benefits/ja",
              },
            ],
            summary:
              "W3C WAI の資料で、アクセシビリティに関する規格やガイドラインの全体像を知る。",
            timing: "いつでも",
            title: "W3C WAI",
          },
          {
            id: "tm-fe-wcag22",
            links: [
              {
                label: "WCAG 2.2 日本語訳",
                url: "https://waic.jp/translations/WCAG22/",
              },
              {
                label: "WCAG 2.2 解説書（WAIC 日本語訳）",
                url: "https://waic.jp/translations/WCAG22/Understanding/",
              },
            ],
            summary:
              "WCAG 2.2 の達成基準を一つ選び、Understanding 文書で目的と例を読んでみる。",
            timing: "画面を作れるようになったら",
            title: "WCAG 2.2",
          },
          {
            id: "tm-fe-wcag3",
            links: [
              {
                label: "WCAG 3 イントロダクション（W3C WAI・日本語）",
                url: "https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/ja",
              },
              {
                label: "W3C Accessibility Guidelines (WCAG) 3.0",
                url: "https://www.w3.org/TR/wcag-3.0/",
              },
            ],
            summary:
              "策定中の WCAG 3 の紹介を読み、WCAG 2 と何が変わろうとしているのかを知る。現行の規格として扱わない。",
            timing: "画面を作れるようになったら",
            title: "WCAG 3",
          },
          {
            id: "tm-fe-jis-x8341",
            links: [
              {
                label:
                  "ウェブアクセシビリティ基盤委員会（WAIC）「JIS X 8341-3:2016 解説」",
                url: "https://waic.jp/docs/jis2016/understanding/201604/",
              },
            ],
            summary:
              "日本の規格 JIS X 8341-3 と WCAG の版の対応関係を、WAIC などの公式情報で確かめる。",
            timing: "画面を作れるようになったら",
            title: "JIS X 8341-3",
          },
          {
            id: "tm-fe-wai-aria",
            links: [
              {
                label: "WAI-ARIA 1.2 日本語訳",
                url: "https://momdo.github.io/wai-aria-1.2/",
              },
              {
                label: "MDN「ARIA」",
                url: "https://developer.mozilla.org/ja/docs/Web/Accessibility/ARIA",
              },
            ],
            summary:
              "WAI-ARIA の仕様で、ロールや状態、プロパティがどう定義されているかを読んでみる。",
            timing: "画面を作れるようになったら",
            title: "WAI-ARIA",
          },
          {
            id: "tm-fe-apg",
            links: [
              {
                label:
                  "WAI-ARIA オーサリング・プラクティス 1.1（WAIC 日本語訳）",
                url: "https://waic.jp/translations/2019/NOTE-wai-aria-practices-1.1-20190207/",
              },
              {
                label: "ARIA Authoring Practices Guide",
                url: "https://www.w3.org/WAI/ARIA/apg/",
              },
            ],
            summary:
              "ARIA Authoring Practices Guide で、タブやダイアログなどの部品の実装パターンとキーボード操作を確かめる。",
            timing: "画面を作れるようになったら",
            title: "ARIA Authoring Practices Guide",
          },
          {
            id: "tm-fe-aam",
            links: [
              {
                label: "ARIA in HTML 日本語訳",
                url: "https://momdo.github.io/html-aria/",
              },
              {
                label: "HTML Accessibility API Mappings",
                url: "https://www.w3.org/TR/html-aam-1.0/",
              },
            ],
            summary:
              "HTML の要素がアクセシビリティ API の何に対応するのかを、Accessibility API Mappings で調べる。",
            timing: "画面を作れるようになったら",
            title: "Accessibility API Mappings",
          },
          {
            id: "tm-fe-atag-uaag",
            links: [
              {
                label: "ATAG 2.0（WAIC 日本語訳）",
                url: "https://waic.jp/translations/ATAG20/",
              },
              {
                label: "UAAG Overview（W3C WAI）",
                url: "https://www.w3.org/WAI/standards-guidelines/uaag/",
              },
            ],
            summary:
              "作成ツールのための ATAG と、ブラウザなどのための UAAG が何を対象にしているのかを知る。",
            timing: "画面を作れるようになったら",
            title: "ATAG・UAAG",
          },
          {
            id: "tm-fe-accname",
            links: [
              {
                label:
                  "Accessible Name and Description Computation 1.2 日本語訳",
                url: "https://momdo.github.io/accname-1.2/",
              },
            ],
            summary:
              "要素のアクセシブルな名前がどう計算されるのかを学び、アイコンだけのボタンに名前が付いているかを確かめる。",
            timing: "画面を作れるようになったら",
            title: "Accessible Name",
          },
          {
            id: "tm-fe-keyboard-focus",
            links: [
              {
                label:
                  "WAI-ARIA オーサリング・プラクティス 1.1「キーボード・インターフェースの開発」（WAIC 日本語訳）",
                url: "https://waic.jp/translations/2019/NOTE-wai-aria-practices-1.1-20190207/#keyboard",
              },
              {
                label: "APG「Developing a Keyboard Interface」",
                url: "https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/",
              },
              {
                label: "MDN「キーボードで操作可能な JavaScript ウィジェット」",
                url: "https://developer.mozilla.org/ja/docs/Web/Accessibility/Guides/Keyboard-navigable_JavaScript_widgets",
              },
            ],
            summary:
              "キーボードだけで自分の画面を操作し、フォーカスの順序や見え方、モーダルの中へのフォーカスの閉じ込めを確かめる。",
            timing: "画面を作れるようになったら",
            title: "キーボード操作・フォーカス管理",
          },
          {
            id: "tm-fe-screen-reader",
            links: [
              {
                label: "ナレーターの詳細ガイド（Microsoft）",
                url: "https://support.microsoft.com/ja-jp/accessibility/windows/narrator/complete-guide-to-narrator",
              },
              {
                label: "VoiceOver ユーザガイド（Mac）",
                url: "https://support.apple.com/ja-jp/guide/voiceover/welcome/mac",
              },
            ],
            summary:
              "OS に入っているスクリーンリーダーで、自分の画面を読み上げて操作してみる。",
            timing: "画面を作れるようになったら",
            title: "スクリーンリーダー",
          },
          {
            id: "tm-fe-contrast",
            links: [
              {
                label:
                  "WCAG 2.2 解説書「コントラスト (最低限)」（WAIC 日本語訳）",
                url: "https://waic.jp/translations/WCAG22/Understanding/contrast-minimum",
              },
              {
                label: "WCAG 2.2 解説書「色の使用」（WAIC 日本語訳）",
                url: "https://waic.jp/translations/WCAG22/Understanding/use-of-color",
              },
              {
                label: "WebAIM Contrast Checker",
                url: "https://webaim.org/resources/contrastchecker/",
              },
            ],
            summary:
              "文字と背景のコントラスト比を測り、色だけで情報を区別している所がないかを確かめる。",
            timing: "画面を作れるようになったら",
            title: "コントラスト・色覚特性",
          },
          {
            id: "tm-fe-reflow",
            links: [
              {
                label: "WCAG 2.2 解説書「リフロー」（WAIC 日本語訳）",
                url: "https://waic.jp/translations/WCAG22/Understanding/reflow",
              },
              {
                label:
                  "WCAG 2.2 解説書「テキストのサイズ変更」（WAIC 日本語訳）",
                url: "https://waic.jp/translations/WCAG22/Understanding/resize-text",
              },
            ],
            summary:
              "画面を拡大したり文字サイズを大きくしたりして、内容が欠けたり横に溢れたりしないかを確かめる。",
            timing: "画面を作れるようになったら",
            title: "リフロー・文字サイズ",
          },
          {
            id: "tm-fe-motion-prefs",
            links: [
              {
                label: "MDN「prefers-reduced-motion」",
                url: "https://developer.mozilla.org/ja/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion",
              },
              {
                label:
                  "WCAG 2.2 解説書「インタラクションによるアニメーション」（WAIC 日本語訳）",
                url: "https://waic.jp/translations/WCAG22/Understanding/animation-from-interactions",
              },
            ],
            summary:
              "動きを減らす設定などの利用者の設定を読み取り、アニメーションを控えるようにしてみる。",
            timing: "画面を作れるようになったら",
            title: "モーション・ユーザー設定",
          },
          {
            id: "tm-fe-forms-errors",
            links: [
              {
                label: "MDN「フォームの構築方法」",
                url: "https://developer.mozilla.org/ja/docs/Learn_web_development/Extensions/Forms/How_to_structure_a_web_form",
              },
              {
                label: "WCAG 2.2 解説書「エラーの特定」（WAIC 日本語訳）",
                url: "https://waic.jp/translations/WCAG22/Understanding/error-identification",
              },
            ],
            summary:
              "フォームの入力欄に名前と説明を付け、エラーをどこに何が起きたのか分かる形で伝えてみる。",
            timing: "画面を作れるようになったら",
            title: "フォーム・エラーメッセージ",
          },
          {
            id: "tm-fe-axe",
            links: [
              {
                label: "axe-core（GitHub）",
                url: "https://github.com/dequelabs/axe-core",
              },
            ],
            summary:
              "axe-core で、自分の画面を自動検査してみる。検出されたものと、検査できないものを分けて考える。",
            timing: "画面を作れるようになったら",
            title: "axe-core",
          },
          {
            id: "tm-fe-lighthouse",
            links: [
              {
                label: "Lighthouse の概要（Chrome for Developers）",
                url: "https://developer.chrome.com/docs/lighthouse/overview?hl=ja",
              },
            ],
            summary:
              "Lighthouse のアクセシビリティ監査を実行し、点数ではなく個々の指摘の内容を読む。",
            timing: "画面を作れるようになったら",
            title: "Lighthouse",
          },
          {
            id: "tm-fe-a11y-audit",
            links: [
              {
                label: "WAIC「JIS X 8341-3:2016 試験実施ガイドライン」",
                url: "https://waic.jp/docs/jis2016/test-guidelines/202012/",
              },
              {
                label: "ウェブアクセシビリティ導入ガイドブック（デジタル庁）",
                url: "https://www.digital.go.jp/resources/introduction-to-web-accessibility-guidebook",
              },
            ],
            summary:
              "WAI の評価方法などを参考に、自分の画面のアクセシビリティを手順に沿って試験してみる。",
            timing: "画面を作れるようになったら",
            title: "アクセシビリティ試験",
          },
        ],
      },
      {
        id: "tm-fe-perf",
        links: [
          {
            label: "web.dev「パフォーマンスの学習へようこそ！」",
            url: "https://web.dev/learn/performance/welcome?hl=ja",
          },
          {
            label: "web.dev「Core Web Vitals」",
            url: "https://web.dev/articles/vitals",
          },
        ],
        summary:
          "ページが表示されるまでの時間や、操作への反応の速さを測る。何が遅くしているのかを調べ、改善してみる。",
        timing: "画面を作れるようになったら",
        title: "Webパフォーマンス",
      },
      {
        id: "tm-fe-security",
        links: [
          {
            label: "MDN「ウェブセキュリティ」",
            url: "https://developer.mozilla.org/ja/docs/Web/Security",
          },
          {
            label: "安全なウェブサイトの作り方（IPA）",
            url: "https://www.ipa.go.jp/security/vuln/websecurity/about.html",
          },
        ],
        summary:
          "入力欄から悪意のあるスクリプトを埋め込まれるなど、Webの画面で起こりやすい攻撃を知る。自分の画面で防げているかを確かめる。",
        timing: "画面を作れるようになったら",
        title: "Webセキュリティ",
      },
      {
        id: "tm-fe-wasm",
        links: [
          {
            label: "MDN「WebAssembly」",
            url: "https://developer.mozilla.org/ja/docs/WebAssembly",
          },
          {
            label: "MDN「Rust から WebAssembly にコンパイル」",
            url: "https://developer.mozilla.org/ja/docs/WebAssembly/Guides/Rust_to_Wasm",
          },
        ],
        summary:
          "C や Rust などで書いたプログラムを、ブラウザの中で動かす WebAssembly を試す。JavaScript だけでは重い処理をどう速くできるのかを確かめる。",
        timing: "JavaScript に慣れたら",
        title: "WebAssembly",
      },
      {
        id: "tm-fe-test",
        links: [
          {
            label:
              "サバイバルTypeScript「Reactコンポーネントのテストを書こう」",
            url: "https://typescriptbook.jp/tutorials/vitest-component-test",
          },
          {
            label: "サバイバルTypeScript「Vitestでテストを書こう」",
            url: "https://typescriptbook.jp/tutorials/vitest",
          },
          {
            label: "Playwright 公式ドキュメント",
            url: "https://playwright.dev/docs/intro",
          },
        ],
        summary:
          "画面の部品や操作の流れを、自動で確かめるテストを書いてみる。変更したときに、前と同じように動くかをすぐに確かめられるようになる。",
        timing: "画面を作れるようになったら",
        title: "フロントエンドテスト",
      },
      {
        id: "tm-fe-architecture",
        lines: TECH_LESSON_LINES["tm-fe-architecture"],
        summary:
          "フロントエンドの責務をどの単位で分割し、フレームワークの仕組みや制約をどう活かすか、ユーザーの操作による状態・表示の変化と変更の影響を理解できる構造を作ることを、案内役と話しながら知る。",
        timing: "ある程度の大きさのものを作ったら",
        title: "フロントエンドアーキテクチャ",
        under: [
          {
            id: "tm-fe-package-by-layer",
            links: [
              {
                label: "Zenn「package by feature のススメ」",
                url: "https://zenn.dev/pandanoir/articles/d74d317f2b3caf",
              },
            ],
            summary:
              "components、hooks、api のように、コードを技術的な役割ごとにディレクトリへ分ける構成を学ぶ。一つの機能を変更するとき、いくつのディレクトリを触ることになるかを確かめる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Package by Layer",
          },
          {
            id: "tm-fe-package-by-feature",
            links: [
              {
                label:
                  "atama plus techblog「フロントエンドのディレクトリ構成を整理してコードの凝集度を高める」",
                url: "https://zenn.dev/atamaplus/articles/frontend-package-by-feature",
              },
              {
                label: "Bulletproof React「Project Structure」",
                url: "https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md",
              },
            ],
            summary:
              "注文や検索のように、機能ごとにコードをまとめる構成を学ぶ。複数の機能が使う部品をどこに置くかを考えてみる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Package by Feature",
          },
          {
            id: "tm-fe-vsa",
            links: [
              {
                label:
                  "numajapan diaries「Vertical Slice Architectureが変える構造設計の見方」",
                url: "https://numajapan.hatenablog.com/entry/2026/06/04/131755",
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
                label:
                  "Feature-Sliced Design 公式ドキュメント「概要」（日本語）",
                url: "https://feature-sliced.design/ja/docs/get-started/overview",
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
            summary:
              "配置はColocation、依存関係はLayering、振る舞いはFunctional Core, Imperative Shellという異なる原則を組み合わせた設計と、既存のアーキテクチャを組み合わせたり捨てたりする選択肢があることを、案内役と話しながら知る。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Functional Vertical Slice Architecture",
          },
          {
            id: "tm-fe-mvc-mvvm",
            links: [
              {
                label: "Zenn「起源から整理するGUIアーキテクチャパターン」",
                url: "https://zenn.dev/chooyan/articles/3b1105edd58f20",
              },
            ],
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
            links: [
              {
                label: "U-Site「UXにおける視覚的階層：定義」",
                url: "https://u-site.jp/alertbox/visual-hierarchy-ux-definition",
              },
              {
                label: "デジタル庁デザインシステム「余白」",
                url: "https://design.digital.go.jp/dads/foundations/spacing/",
              },
            ],
            summary:
              "余白や大きさ、並び順で、どの情報を先に認識してほしいのかを表す視覚階層とレイアウトを学ぶ。自分の画面で、最初に目に入るものが意図どおりかを確かめる。",
            timing: "いつでも",
            title: "視覚階層・レイアウト",
          },
          {
            id: "tm-ux-type-color",
            links: [
              {
                label: "デジタル庁デザインシステム「タイポグラフィ」",
                url: "https://design.digital.go.jp/dads/foundations/typography/",
              },
              {
                label: "デジタル庁デザインシステム「カラー」",
                url: "https://design.digital.go.jp/dads/foundations/color/",
              },
              {
                label: "WebAIM Contrast Checker",
                url: "https://webaim.org/resources/contrastchecker/",
              },
            ],
            summary:
              "文字の大きさや太さ、行間、色の組み合わせで、情報の関係や重要度を伝える方法を学ぶ。文字の読みやすさと色のコントラストを確かめる。",
            timing: "いつでも",
            title: "タイポグラフィ・配色",
          },
          {
            id: "tm-ux-figma",
            links: [
              {
                label: "Figma Learn「初心者向けFigma Design」",
                url: "https://help.figma.com/hc/ja/sections/30880632542743",
              },
            ],
            summary:
              "Figma で、画面の構成を作ってみる。操作中や失敗時、空の状態など、静止画の一枚では見えない状態も描いてみる。",
            timing: "いつでも",
            title: "Figma",
          },
        ],
      },
      {
        id: "tm-ux-ux",
        links: [
          {
            label:
              "U-Site「ユーザーエクスペリエンス調査、どの手法をいつ使うべきか」",
            url: "https://u-site.jp/alertbox/which-ux-research-methods",
          },
          {
            label: "U-Site「ユーザーテスト（ユーザビリティテスト）とは」",
            url: "https://u-site.jp/usability/evaluation/usability-test",
          },
        ],
        summary:
          "使う人が何をしたくて、どんな場面で使うのかを調べてから画面を考える。身近な人に自分の作った画面を使ってもらい、どこで迷ったのかを聞いてみる。",
        timing: "いつでも",
        title: "UXデザイン",
      },
      {
        id: "tm-ux-ia",
        links: [
          {
            label: "U-Site「情報アーキテクチャ（IA）とナビゲーションの違い」",
            url: "https://u-site.jp/alertbox/ia-vs-navigation",
          },
          {
            label:
              "U-Site「カードソーティング：より良い情報アーキテクチャのために、ユーザーのメンタルモデルを明らかにしよう」",
            url: "https://u-site.jp/alertbox/card-sorting-definition",
          },
        ],
        summary:
          "画面に載せる情報を分類し、どの順に並べ、どこから辿れるようにするのかを決める。よく使うサイトのメニューを書き出して、情報がどう分けられているのかを調べてみる。",
        timing: "いつでも",
        title: "情報設計",
      },
      {
        id: "tm-ux-a11y",
        lines: TECH_LESSON_LINES["tm-ux-a11y"],
        summary:
          "利用できるかどうかは人の特性だけでなく環境や設計との関係で決まり、異なる手段で同じ目的を達成できることと、誰が設計の意思決定に参加できているかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "アクセシビリティとインクルーシブデザイン",
        under: [
          {
            id: "tm-ux-universal",
            links: [
              {
                label: "京都市「ユニバーサルデザイン（UD）とは」",
                url: "https://www.city.kyoto.lg.jp/hokenfukushi/page/0000026494.html",
              },
            ],
            summary:
              "年齢や能力、状況にかかわらず使いやすいことを目指すユニバーサルデザインの原則を学ぶ。",
            timing: "いつでも",
            title: "ユニバーサルデザイン",
          },
          {
            id: "tm-ux-inclusive",
            links: [
              {
                label:
                  "Web Designing「「みんなのためのデザイン」の実現をめざす基礎知識」",
                url: "https://webdesigning.book.mynavi.jp/article/6758/",
              },
            ],
            summary:
              "これまで想定されてこなかった人を設計の過程に含めるインクルーシブデザインの考え方を学ぶ。自分の設計の前提になっている利用者像を書き出してみる。",
            timing: "いつでも",
            title: "インクルーシブデザイン",
          },
          {
            id: "tm-ux-participatory",
            links: [
              {
                label: "U-Site「ユーザビリティテストの基礎」",
                url: "https://u-site.jp/alertbox/usability-testing-101",
              },
              {
                label:
                  "Involving Users in Web Projects for Better, Easier Accessibility（W3C WAI）",
                url: "https://www.w3.org/WAI/planning/involving-users/",
              },
            ],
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
        links: [
          {
            label:
              "U-Site「システム状態の可視性（ユーザビリティヒューリスティックNo.1）」",
            url: "https://u-site.jp/alertbox/visibility-system-status",
          },
          {
            label: "SmartHR Design System「モーダルなUI」",
            url: "https://smarthr.design/products/design-patterns/modal-ui/",
          },
        ],
        summary:
          "ボタンを押したときの反応や、画面の切り替わり方など、操作と結果のつながりを設計する。モーダルのように、見た目ではなく振る舞いで部品を見分けて、使う場面を考えてみる。",
        timing: "画面を作れるようになったら",
        title: "インタラクションデザイン",
      },
      {
        id: "tm-ux-research",
        lines: TECH_LESSON_LINES["tm-ux-research"],
        summary:
          "利用者の要望と行動から何を解決するかを考え、少人数の観察で得られた仮説の確からしさと判断を誤ったときの費用を踏まえて改善することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ユーザーリサーチ・評価",
        under: [
          {
            id: "tm-ux-interview",
            links: [
              {
                label:
                  "U-Site「ユーザーインタビュー：実施の理由・方法・タイミング」",
                url: "https://u-site.jp/alertbox/user-interviews",
              },
              {
                label:
                  "U-Site「コンテキスト手法を実施するタイミング：フィールド調査と日記調査」",
                url: "https://u-site.jp/alertbox/context-methods-field-diary-studies",
              },
            ],
            summary:
              "利用者に話を聞き、実際に使っている様子を観察してみる。発言と行動の違いから、何を解決するべきかを考える。",
            timing: "いつでも",
            title: "ユーザーインタビュー・観察",
          },
          {
            id: "tm-ux-prototyping",
            links: [
              {
                label: "U-Site「UXプロトタイプ：低忠実度か高忠実度か」",
                url: "https://u-site.jp/alertbox/ux-prototype-hi-lo-fidelity",
              },
              {
                label:
                  "U-Site「ペーパープロトタイピング：実装前のユーザデータ収集」",
                url: "https://u-site.jp/alertbox/20030414",
              },
            ],
            summary:
              "作り込む前に、紙や簡単な画面で試作品を作り、使ってもらって確かめる。仮説を安く確かめ直せる方法を考える。",
            timing: "いつでも",
            title: "プロトタイピング",
          },
          {
            id: "tm-ux-usability-test",
            links: [
              {
                label: "U-Site「ユーザビリティテストの基礎」",
                url: "https://u-site.jp/alertbox/usability-testing-101",
              },
              {
                label: "U-Site「5人のユーザーでテストすれば十分な理由」",
                url: "https://u-site.jp/alertbox/20000319",
              },
            ],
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
            links: [
              {
                label:
                  "Think IT「「デザイントークン」の階層構造でUI設計を「標準化」する」",
                url: "https://thinkit.co.jp/article/38032",
              },
              {
                label: "Design Tokens Format Module（W3C Community Group）",
                url: "https://www.designtokens.org/tr/drafts/format/",
              },
            ],
            summary:
              "色や余白、文字の大きさを、意味を持った名前の値（デザイントークン）として定義してみる。値ではなく意味を共通化すると、変更がどう楽になるかを確かめる。",
            timing: "画面を作れるようになったら",
            title: "デザイントークン",
          },
          {
            id: "tm-ux-components",
            links: [
              {
                label: "Figma Learn「バリアントの作成と使用」",
                url: "https://help.figma.com/hc/ja/articles/360056440594",
              },
              {
                label: "Component Driven User Interfaces",
                url: "https://www.componentdriven.org/",
              },
            ],
            summary:
              "ボタンなどの部品を、用途に応じたバリアントを持つコンポーネントとして作ってみる。設定を増やしすぎると理解する費用が増えることを確かめる。",
            timing: "画面を作れるようになったら",
            title: "コンポーネント・バリアント",
          },
          {
            id: "tm-ux-storybook",
            links: [
              {
                label:
                  "Storybook 公式チュートリアル「Intro to Storybook」（日本語）",
                url: "https://storybook.js.org/tutorials/intro-to-storybook/react/ja/get-started/",
              },
              {
                label: "Storybook 公式ドキュメント「How to write stories」",
                url: "https://storybook.js.org/docs/writing-stories",
              },
            ],
            summary:
              "Storybook で、部品をさまざまな状態ごとに並べて確かめられるようにしてみる。",
            timing: "画面を作れるようになったら",
            title: "Storybook",
          },
        ],
      },
      {
        id: "tm-ux-friction",
        lines: TECH_LESSON_LINES["tm-ux-friction"],
        summary:
          "操作の回数や手間を減らすことがそのまま使いやすさになるとは限らず、摩擦が何を守り、誰に利益をもたらしているのかを説明できることが設計の判断になることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "摩擦にも意味がある",
      },
      {
        id: "tm-ux-motion",
        lines: TECH_LESSON_LINES["tm-ux-motion"],
        summary:
          "動きの多さや滑らかさがUIの完成度になるわけではなく、アニメーションは状態の変化を伝える手段にもなり、その意味と頻度、操作への影響を区別して、動かさない方がよい場面も判断することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "動きで変化を伝える",
      },
      {
        id: "tm-ux-context",
        lines: TECH_LESSON_LINES["tm-ux-context"],
        summary:
          "検索や生成で情報に直接たどり着けることと、その情報が何と関係し、今どこにいて次に何ができるのかが分かることは異なり、情報に意味と関係を与えることが情報設計の役割であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "情報に文脈を与える",
      },
      {
        id: "tm-ux-synthetic-users",
        lines: TECH_LESSON_LINES["tm-ux-synthetic-users"],
        summary:
          "AIから利用者らしい回答を得られることと、設計者の想像の外にいる現実の利用者から学ぶことは異なり、調査が自分の想像の範囲で完結していないかを問い続けることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "AIは利用者になれるか？",
      },
      {
        id: "tm-ux-metrics",
        lines: TECH_LESSON_LINES["tm-ux-metrics"],
        summary:
          "指標が改善したことと体験が良くなったことは同じではなく、何を良い体験と呼ぶのか、指標がその体験についてどんな証拠を与え、何がまだ分かっていないのかを区別して考えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "指標は体験ではない",
      },
      {
        id: "tm-ux-service",
        lines: TECH_LESSON_LINES["tm-ux-service"],
        summary:
          "一つの画面が使いやすいことと、目的を達成するまでに人がサービス全体をどう経験するかは異なり、画面で解決できる問題とその外側で解決すべき問題を区別しながら全体を視野に入れることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "画面の外まで設計する",
      },
      {
        id: "tm-ux-agency",
        lines: TECH_LESSON_LINES["tm-ux-agency"],
        summary:
          "AIに操作を任せられることと、利用者が主導権を持てることは異なり、利用者が何を自分で判断したいのか、何を安心して委ねられるのか、それをどう知り変更できるのかから設計することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "主導権は誰にある？",
      },
      {
        id: "tm-ux-design-output",
        lines: TECH_LESSON_LINES["tm-ux-design-output"],
        summary:
          "AIで整った画面を安く作れるようになっても、その画面が置かれた文脈と製品の目的に合った体験を成立させることは別の問題であり、成果物を作ることとデザインすることの違いを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "デザインは出力ではない",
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
          "型システムや並行処理、メモリ管理など、言語や実行環境の違いが設計に与える影響と、言語の機能とフレームワークが肩代わりしている処理を区別して理解することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "プログラミング言語",
        under: [
          {
            id: "tm-be-go",
            links: [
              {
                label: "A Tour of Go（日本語版）",
                url: "https://go-tour-jp.appspot.com/",
              },
              {
                label:
                  "Zenn「net/httpパッケージで、HTTPサーバーを構築してみた」",
                url: "https://zenn.dev/s_shin/articles/go-http-server-guide",
              },
            ],
            summary:
              "Go で小さなサーバーを書いてみる。標準の機能だけでも多くのことができる言語だと分かる。",
            timing: "いつでも",
            title: "Go",
          },
          { also: "tm-be-rust" },
          {
            id: "tm-be-python",
            links: [
              {
                label: "Python チュートリアル（公式ドキュメント日本語版）",
                url: "https://docs.python.org/ja/3/tutorial/",
              },
            ],
            summary:
              "Python で小さなプログラムを書いてみる。短いコードで動くものを作りやすく、Web からデータ分析、機械学習まで使われている言語だと分かる。",
            timing: "いつでも",
            title: "Python",
          },
          {
            id: "tm-be-java",
            links: [
              {
                label: "JavaDrive「Java入門」",
                url: "https://www.javadrive.jp/start/",
              },
            ],
            summary:
              "Java で小さなプログラムを書いてみる。大きなシステムで長く使われてきた言語の書き方に触れられる。",
            timing: "いつでも",
            title: "Java",
          },
          { also: "tm-be-kotlin" },
          { also: "tm-be-csharp" },
          {
            id: "tm-be-ruby",
            links: [
              {
                label: "Ruby 公式サイト「20分ではじめるRuby」",
                url: "https://www.ruby-lang.org/ja/documentation/quickstart/",
              },
              {
                label: "Ruby リファレンスマニュアル",
                url: "https://docs.ruby-lang.org/ja/",
              },
            ],
            summary:
              "Ruby で小さなプログラムを書いてみる。読みやすさを大切にした書き方と、Web アプリケーションを素早く作るための道具に触れられる。",
            timing: "いつでも",
            title: "Ruby",
          },
          {
            id: "tm-be-php",
            links: [
              {
                label: "PHP マニュアル「はじめに」",
                url: "https://www.php.net/manual/ja/getting-started.php",
              },
            ],
            summary:
              "PHP で小さな Web ページを動かしてみる。多くの Web サイトを支えてきた言語の書き方に触れられる。",
            timing: "いつでも",
            title: "PHP",
          },
          {
            id: "tm-fe-ts",
            links: [
              {
                label: "サバイバルTypeScript",
                url: "https://typescriptbook.jp/",
              },
              {
                label: "type-challenges（日本語）",
                url: "https://github.com/type-challenges/type-challenges/blob/main/README.ja.md",
              },
            ],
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
            links: [
              {
                label: "MDN「フレームワークなしの Node.js サーバー」",
                url: "https://developer.mozilla.org/ja/docs/Learn_web_development/Extensions/Server-side/Node_server_without_framework",
              },
              {
                label: "Node.js API ドキュメント「HTTP」",
                url: "https://nodejs.org/api/http.html",
              },
            ],
            summary:
              "Node.js の公式ドキュメントに沿って、小さな HTTP サーバーを動かしてみる。長い歴史の中で育ったエコシステムと、ブラウザにはないファイルやプロセスを扱う機能に触れる。",
            timing: "JavaScript に慣れたら",
            title: "Node.js",
          },
          {
            id: "tm-be-deno",
            links: [
              {
                label:
                  "ひよペンIT用語「Denoの始め方 — TypeScriptを動かし、必要な権限を確かめる」",
                url: "https://alteil.net/blog/deno-getting-started/",
              },
              {
                label: "Deno 公式ドキュメント「Security and permissions」",
                url: "https://docs.deno.com/runtime/fundamentals/security/",
              },
            ],
            summary:
              "Deno の公式ドキュメントに沿って、小さな HTTP サーバーを動かしてみる。ファイルやネットワークへのアクセスに許可が要る権限管理と、Web 標準の API を確かめる。",
            timing: "JavaScript に慣れたら",
            title: "Deno",
          },
          {
            id: "tm-be-bun",
            links: [
              { label: "Bun 公式ドキュメント", url: "https://bun.com/docs" },
              {
                label: "Bun 公式ドキュメント「Server」",
                url: "https://bun.com/docs/runtime/http/server",
              },
            ],
            summary:
              "Bun の公式ドキュメントに沿って、小さな HTTP サーバーを動かしてみる。実行環境にパッケージ管理やテストの道具がまとまっていることを確かめる。",
            timing: "JavaScript に慣れたら",
            title: "Bun",
          },
          {
            id: "tm-be-workerd",
            links: [
              {
                label:
                  "KayのLogBook「初めてのWorkers開発（Hello Worldからデプロイまで）」",
                url: "https://kaylog.io/cloudflare/deploy-first-worker/",
              },
              {
                label: "workerd（GitHub）",
                url: "https://github.com/cloudflare/workerd",
              },
            ],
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
            links: [
              {
                label: "Express 公式ガイド（日本語）",
                url: "https://expressjs.com/ja/starter/installing/",
              },
            ],
            summary:
              "Express の公式ガイドに沿って、ルーティングとミドルウェアで小さな API を作ってみる。長く使われてきた JavaScript のフレームワークの書き方に触れる。",
            timing: "プログラミング言語に慣れたら",
            title: "Express",
          },
          {
            id: "tm-be-fastify",
            links: [
              {
                label: "Fastify 公式ドキュメント「Getting Started」",
                url: "https://fastify.dev/docs/latest/Guides/Getting-Started/",
              },
            ],
            summary:
              "Fastify の公式ドキュメントに沿って、小さな API を作ってみる。スキーマによる入力の検証と、プラグインで機能を組み合わせる仕組みを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Fastify",
          },
          {
            id: "tm-be-nestjs",
            links: [
              {
                label: "ENECHANGE Developer Blog「NestJS入門」",
                url: "https://tech.enechange.co.jp/entry/2025/12/05/120000",
              },
              {
                label: "NestJS 公式ドキュメント「First steps」",
                url: "https://docs.nestjs.com/first-steps",
              },
            ],
            summary:
              "NestJS の公式ドキュメントに沿って、小さな API を作ってみる。TypeScript で規約、モジュール、依存性注入を使ってアプリケーションを組み立てる考え方を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "NestJS",
          },
          {
            id: "tm-be-hono",
            links: [
              {
                label: "Hono の作者による「Cloudflare Workers ワークショップ」",
                url: "https://workshop.yusuke.run/20251028",
              },
              { label: "Hono 公式ドキュメント", url: "https://hono.dev/docs/" },
            ],
            summary:
              "Hono の公式ドキュメントに沿って、小さな API を作ってみる。Web 標準を土台にして、異なる実行環境で同じコードが動くことを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Hono",
          },
          {
            id: "tm-be-elysia",
            links: [
              {
                label: "Qiita「ElysiaからEnd-to-End型安全の世界を覗いてみる」",
                url: "https://qiita.com/knot/items/18d5c2b4c6d3927d1d2b",
              },
              {
                label: "Elysia 公式ドキュメント「Quick Start」",
                url: "https://elysiajs.com/quick-start",
              },
            ],
            summary:
              "Elysia の公式ドキュメントに沿って、小さな API を作ってみる。サーバーからクライアントまで型がつながるエンドツーエンドの型安全性と、Bun との関係を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Elysia",
          },
          {
            id: "tm-be-django",
            links: [
              {
                label: "Django 公式チュートリアル（日本語）",
                url: "https://docs.djangoproject.com/ja/5.2/intro/tutorial01/",
              },
              {
                label: "Django Girls Tutorial（日本語）",
                url: "https://tutorial.djangogirls.org/ja/",
              },
            ],
            summary:
              "Django の公式チュートリアルで、データベースや管理画面まで含むアプリケーションを作ってみる。必要な機能がはじめからそろっている Batteries Included の考え方を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Django",
          },
          {
            id: "tm-be-flask",
            links: [
              {
                label: "Flask ドキュメント（日本語訳）「チュートリアル」",
                url: "https://msiz07-flask-docs-ja.readthedocs.io/ja/latest/tutorial/index.html",
              },
              {
                label: "Flask 公式チュートリアル",
                url: "https://flask.palletsprojects.com/en/stable/tutorial/",
              },
            ],
            summary:
              "Flask の公式チュートリアルで、小さなアプリケーションを作ってみる。最小限の機能から始めて、必要なものを組み合わせていく設計を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Flask",
          },
          {
            id: "tm-be-fastapi",
            links: [
              {
                label: "FastAPI 公式チュートリアル（日本語）",
                url: "https://fastapi.tiangolo.com/ja/tutorial/",
              },
            ],
            summary:
              "FastAPI の公式チュートリアルで、小さな API を作ってみる。型情報から入力の検証や API の仕様書が作られることを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "FastAPI",
          },
          {
            id: "tm-be-spring-boot",
            links: [
              {
                label:
                  "Spring 公式ガイド（日本語訳）「RESTful Web サービスの構築」",
                url: "https://spring.pleiades.io/guides/gs/rest-service/",
              },
            ],
            summary:
              "Spring Boot の公式ガイドで、小さな API を作ってみる。依存性注入を中心に大規模なアプリケーションを組み立てる考え方に触れる。",
            timing: "プログラミング言語に慣れたら",
            title: "Spring Boot",
          },
          {
            id: "tm-be-quarkus",
            links: [
              {
                label:
                  "Quarkus 公式ガイド（日本語）「Creating your first application」",
                url: "https://ja.quarkus.io/guides/getting-started/",
              },
            ],
            summary:
              "Quarkus の公式ガイドで、小さな API を作ってみる。コンテナやクラウド環境での起動時間やメモリ消費を意識した Java の開発を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Quarkus",
          },
          {
            id: "tm-be-ktor",
            links: [
              {
                label:
                  "Ktor 公式ドキュメント「Create, open and run a new Ktor project」",
                url: "https://ktor.io/docs/server-create-a-new-project.html",
              },
            ],
            summary:
              "Ktor の公式ドキュメントに沿って、小さな API を作ってみる。Kotlin のコルーチンを使った非同期処理の書き方を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Ktor",
          },
          {
            id: "tm-be-aspnet-core",
            links: [
              {
                label:
                  "ASP.NET Core「コントローラーベースの Web API を作成する」（Microsoft Learn）",
                url: "https://learn.microsoft.com/ja-jp/aspnet/core/tutorials/first-web-api",
              },
            ],
            summary:
              "ASP.NET Core の公式チュートリアルで、小さな API を作ってみる。C# と .NET で Web アプリケーションを組み立てる仕組みに触れる。",
            timing: "プログラミング言語に慣れたら",
            title: "ASP.NET Core",
          },
          {
            id: "tm-be-rails",
            links: [
              {
                label: "Railsガイド「Rails をはじめよう」",
                url: "https://railsguides.jp/getting_started.html",
              },
            ],
            summary:
              "Ruby on Rails の公式ガイドで、小さなアプリケーションを作ってみる。設定より規約を優先する Convention over Configuration で、決まった形に沿うと書く量が減ることを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Ruby on Rails",
          },
          {
            id: "tm-be-sinatra",
            links: [
              {
                label: "Sinatra 公式ドキュメント「README」",
                url: "https://sinatra.run/intro.html",
              },
            ],
            summary:
              "Sinatra の公式ドキュメントに沿って、小さなアプリケーションを作ってみる。最小限の機能から必要なものを組み合わせる設計を、Rails と比べてみる。",
            timing: "プログラミング言語に慣れたら",
            title: "Sinatra",
          },
          {
            id: "tm-be-laravel",
            links: [
              {
                label: "Laravel ドキュメント（日本語訳）「インストール」",
                url: "https://readouble.com/laravel/13.x/ja/installation.html",
              },
            ],
            summary:
              "Laravel の公式ドキュメントに沿って、小さなアプリケーションを作ってみる。PHP で必要な機能を統合的に提供するフレームワークの構成に触れる。",
            timing: "プログラミング言語に慣れたら",
            title: "Laravel",
          },
          {
            id: "tm-be-symfony",
            links: [
              {
                label:
                  "Symfony 公式「The Fast Track - 基礎から最速で学ぶ Symfony 入門」",
                url: "https://symfony.com/doc/current/the-fast-track/ja/index.html",
              },
              {
                label: "Symfony Packages",
                url: "https://symfony.com/packages",
              },
            ],
            summary:
              "Symfony の公式ドキュメントに沿って、小さなアプリケーションを作ってみる。部品として個別にも使えるコンポーネントを組み合わせる構成を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Symfony",
          },
          {
            id: "tm-be-go-net-http",
            links: [
              {
                label:
                  "Zenn「net/httpパッケージで、HTTPサーバーを構築してみた」",
                url: "https://zenn.dev/s_shin/articles/go-http-server-guide",
              },
              {
                label: "Go 公式ドキュメント「net/http」",
                url: "https://pkg.go.dev/net/http",
              },
            ],
            summary:
              "Go の標準ライブラリ net/http だけで、小さな HTTP サーバーを作ってみる。フレームワークに頼らずに、ルーティングやミドルウェアをどこまで書けるかを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "net/http（Go標準ライブラリ）",
          },
          {
            id: "tm-be-gin",
            links: [
              {
                label: "Gin 公式ドキュメント（日本語）",
                url: "https://gin-gonic.com/ja/docs/",
              },
            ],
            summary:
              "Gin の公式ドキュメントに沿って、小さな API を作ってみる。net/http だけで書いた場合と、何が楽になり何が隠れるのかを比べる。",
            timing: "プログラミング言語に慣れたら",
            title: "Gin",
          },
          {
            id: "tm-be-echo",
            links: [
              {
                label: "Echo 公式ドキュメント「クイックスタート」",
                url: "https://echo.labstack.com/ja/guide/quickstart/",
              },
            ],
            summary:
              "Echo の公式ドキュメントに沿って、小さな API を作ってみる。ルーティングやミドルウェア、入力の検証をどう提供しているかを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Echo",
          },
          {
            id: "tm-be-chi",
            links: [
              {
                label: "Zenn「【ルーティング】Goでchiする」",
                url: "https://zenn.dev/shibata/articles/25fba3adee2a44",
              },
              { label: "chi 公式ドキュメント", url: "https://go-chi.io/" },
            ],
            summary:
              "chi の公式ドキュメントに沿って、小さな API を作ってみる。標準ライブラリの net/http と互換性を保ったまま、ミドルウェアを合成する仕組みを確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "chi",
          },
          {
            id: "tm-be-axum",
            links: [
              {
                label: "axum の API ドキュメント（docs.rs）",
                url: "https://docs.rs/axum/latest/axum/",
              },
              {
                label: "axum のサンプル集（GitHub）",
                url: "https://github.com/tokio-rs/axum/tree/main/examples",
              },
            ],
            summary:
              "Axum の公式ドキュメントに沿って、小さな API を作ってみる。Rust の型システムと、Tower を使った処理の合成を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Axum",
          },
          {
            id: "tm-be-actix-web",
            links: [
              {
                label: "Zenn「Actix Web に入門して REST API サーバーを作る」",
                url: "https://zenn.dev/collabostyle/articles/77f4f8528ded1c",
              },
              {
                label: "Actix Web 公式ドキュメント「Getting Started」",
                url: "https://actix.rs/docs/getting-started",
              },
            ],
            summary:
              "Actix Web の公式ドキュメントに沿って、小さな API を作ってみる。Rust で Web サーバーを書くときの、Axum とは異なる書き方を比べる。",
            timing: "プログラミング言語に慣れたら",
            title: "Actix Web",
          },
          {
            id: "tm-be-rocket",
            links: [
              {
                label:
                  "Zenn「元PythonエンジニアがRustのRocket+SQLxでWebAPI書いてみた」",
                url: "https://zenn.dev/levtech/articles/49c0834b7f2757",
              },
              { label: "Rocket 公式ガイド", url: "https://rocket.rs/guide/" },
            ],
            summary:
              "Rocket の公式ガイドに沿って、小さな API を作ってみる。属性を使ってルーティングや入力の取り出しを宣言的に書く方法を確かめる。",
            timing: "プログラミング言語に慣れたら",
            title: "Rocket",
          },
        ],
      },
      {
        id: "tm-be-http",
        links: [
          {
            label: "MDN「HTTP の概要」",
            url: "https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Overview",
          },
          {
            label: "MDN「HTTP メッセージ」",
            url: "https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Messages",
          },
        ],
        summary:
          "ブラウザとサーバーがやり取りする HTTP の仕組みを学ぶ。リクエストとレスポンスの中身を実際に見てみる。",
        timing: "いつでも",
        title: "HTTP",
      },
      {
        id: "tm-be-api",
        links: [
          {
            label: "Google Cloud「API 設計ガイド」",
            url: "https://docs.cloud.google.com/apis/design?hl=ja",
          },
          {
            label: "Microsoft「Web API の設計のベスト プラクティス」",
            url: "https://learn.microsoft.com/ja-jp/azure/architecture/best-practices/api-design",
          },
        ],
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
            links: [
              {
                label: "SQLZOO「SELECT basics」（日本語）",
                url: "https://sqlzoo.net/wiki/SELECT_basics/ja",
              },
              {
                label: "PostgreSQL 日本語ドキュメント「SQL 言語」",
                url: "https://www.postgresql.jp/document/current/html/tutorial-sql.html",
              },
            ],
            summary:
              "SQL で、表からデータを取り出したり、集計したりしてみる。欲しいデータを、どう書けば正しく取り出せるのかを確かめる。",
            timing: "いつでも",
            title: "SQL",
          },
          {
            id: "tm-be-index",
            links: [
              {
                label: "Use The Index, Luke!（日本語）",
                url: "https://use-the-index-luke.com/ja",
              },
            ],
            summary:
              "検索を速くするためのインデックスの仕組みを学ぶ。インデックスを付ける前と後で検索の速さを比べ、書き込みやストレージへの負担も確かめる。",
            timing: "SQL を書いたら",
            title: "インデックス",
          },
          {
            id: "tm-be-query-plan",
            links: [
              {
                label: "PostgreSQL 日本語ドキュメント「EXPLAIN の利用」",
                url: "https://www.postgresql.jp/document/current/html/using-explain.html",
              },
              {
                label: "Use The Index, Luke!「実行計画」",
                url: "https://use-the-index-luke.com/ja/sql/explain-plan",
              },
            ],
            summary:
              "データベースがクエリをどの順序で、どのインデックスを使って実行するのかを示す実行計画を読んでみる。同じ結果を返すクエリで、実行コストがどう違うかを比べる。",
            timing: "SQL を書いたら",
            title: "クエリ実行計画",
          },
          {
            id: "tm-be-acid",
            links: [
              {
                label: "PostgreSQL 日本語ドキュメント「トランザクション」",
                url: "https://www.postgresql.jp/document/current/html/tutorial-transactions.html",
              },
              {
                label: "CMU Database Group の講義動画（YouTube）",
                url: "https://www.youtube.com/@CMUDatabaseGroup",
              },
            ],
            summary:
              "複数の更新を一つのまとまりとして扱うトランザクションと、原子性・一貫性・独立性・永続性（ACID）を学ぶ。途中で失敗したときに、更新がどう取り消されるかを確かめる。",
            timing: "SQL を書いたら",
            title: "トランザクション・ACID",
          },
          {
            id: "tm-be-isolation",
            links: [
              {
                label:
                  "PostgreSQL 日本語ドキュメント「トランザクションの分離」",
                url: "https://www.postgresql.jp/document/current/html/transaction-iso.html",
              },
              {
                label: "Zenn「PostgreSQLのトランザクション分離レベルを試す」",
                url: "https://zenn.dev/bellwood4486/articles/postgresql-trans-iso-level",
              },
            ],
            summary:
              "同時に実行されるトランザクションが互いにどこまで影響するのかを決める分離レベルを学ぶ。二つの接続から同じデータを同時に更新し、分離レベルで結果がどう変わるかを確かめる。",
            timing: "トランザクションを学んだら",
            title: "トランザクション分離レベル",
          },
          {
            id: "tm-be-replication-sharding",
            links: [
              {
                label:
                  "PostgreSQL 日本語ドキュメント「高可用性、負荷分散およびレプリケーション」",
                url: "https://www.postgresql.jp/document/current/html/high-availability.html",
              },
              {
                label: "Microsoft Learn「シャーディング パターン」",
                url: "https://learn.microsoft.com/ja-jp/azure/architecture/patterns/sharding",
              },
            ],
            summary:
              "データを複数のサーバーに複製するレプリケーションと、分けて置くシャーディングを学ぶ。それぞれが何を解決し、どんな問題を新しく生むのかを考える。",
            timing: "RDBMS に慣れたら",
            title: "レプリケーション・シャーディング",
          },
          {
            id: "tm-be-consistency",
            links: [
              {
                label: "Microsoft Learn「Azure Cosmos DB の整合性レベル」",
                url: "https://learn.microsoft.com/ja-jp/azure/cosmos-db/consistency-levels",
              },
            ],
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
                links: [
                  {
                    label: "PostgreSQL 日本語ドキュメント「チュートリアル」",
                    url: "https://www.postgresql.jp/document/current/html/tutorial.html",
                  },
                ],
                summary:
                  "PostgreSQL の公式チュートリアルで、データベースを手元で動かしてみる。制約や豊富なデータ型、拡張機能でデータの性質を表現できることを確かめる。",
                timing: "SQL を書いたら",
                title: "PostgreSQL",
              },
              {
                id: "tm-be-mysql",
                links: [
                  {
                    label: "MySQL 8.0 リファレンスマニュアル「チュートリアル」",
                    url: "https://dev.mysql.com/doc/refman/8.0/ja/tutorial.html",
                  },
                  {
                    label: "MySQL 公式マニュアル「Tutorial」",
                    url: "https://dev.mysql.com/doc/refman/8.4/en/tutorial.html",
                  },
                ],
                summary:
                  "MySQL の公式チュートリアルで、データベースを手元で動かしてみる。広く使われてきたクライアント・サーバー型のデータベースの扱い方に触れる。",
                timing: "SQL を書いたら",
                title: "MySQL",
              },
              {
                id: "tm-be-mariadb",
                links: [
                  {
                    label: "JavaDrive「MariaDB入門」",
                    url: "https://www.javadrive.jp/mariadb/",
                  },
                  {
                    label: "MariaDB vs MySQL: Compatibility",
                    url: "https://mariadb.com/docs/server/editions-and-compatibility/comparisons-with-other-databases/mariadb-vs-mysql-compatibility",
                  },
                ],
                summary:
                  "MariaDB の公式ドキュメントに沿って、データベースを手元で動かしてみる。MySQL から分かれて発展したデータベースで、何が共通し何が異なるのかを確かめる。",
                timing: "SQL を書いたら",
                title: "MariaDB",
              },
              {
                id: "tm-be-sqlite",
                links: [
                  {
                    label: "JavaDrive「SQLite入門」",
                    url: "https://www.javadrive.jp/sqlite/",
                  },
                  {
                    label: "SQLite 公式「Appropriate Uses For SQLite」",
                    url: "https://www.sqlite.org/whentouse.html",
                  },
                ],
                summary:
                  "SQLite で、サーバーを立てずにアプリケーションに組み込んだデータベースを使ってみる。一つのファイルにデータを保存する仕組みと、向いている場面を確かめる。",
                timing: "SQL を書いたら",
                title: "SQLite",
              },
              {
                id: "tm-be-sqlserver",
                links: [
                  {
                    label:
                      "T-SQL チュートリアル: Transact-SQL ステートメントを記述する（Microsoft Learn）",
                    url: "https://learn.microsoft.com/ja-jp/sql/t-sql/tutorial-writing-transact-sql-statements",
                  },
                ],
                summary:
                  "SQL Server の公式チュートリアルで、データベースを動かしてみる。Microsoft の製品群と組み合わせて使われるデータベースに触れる。",
                timing: "SQL を書いたら",
                title: "SQL Server",
              },
              {
                id: "tm-be-oracle",
                links: [
                  {
                    label:
                      "Qiita「【Docker】Oracle AI Database 26ai Free環境を構築する」",
                    url: "https://qiita.com/kamajiro/items/f4afe62bf7f4646f042e",
                  },
                  {
                    label: "Get Started with Oracle Database（無償版）",
                    url: "https://www.oracle.com/database/free/get-started/",
                  },
                ],
                summary:
                  "Oracle Database の公式ドキュメントに沿って、データベースを動かしてみる。大規模な業務システムで長く使われてきたデータベースに触れる。",
                timing: "SQL を書いたら",
                title: "Oracle Database",
              },
              {
                id: "tm-be-distributed-sql",
                links: [
                  {
                    label: "Google Cloud「Spanner: TrueTime と外部整合性」",
                    url: "https://docs.cloud.google.com/spanner/docs/true-time-external-consistency?hl=ja",
                  },
                  {
                    label:
                      "Qiita「【CockroachDB】分散SQLデータベースの仕組みを図解」",
                    url: "https://qiita.com/hmy8727/items/a2388642153dfd1a9ccf",
                  },
                ],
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
                links: [
                  {
                    label: "Microsoft Learn「Cache-Aside パターン」",
                    url: "https://learn.microsoft.com/ja-jp/azure/architecture/patterns/cache-aside",
                  },
                  {
                    label: "Redis 公式ドキュメント「Get started」",
                    url: "https://redis.io/docs/latest/get-started/",
                  },
                ],
                summary:
                  "Redis の公式ドキュメントに沿って、キーを指定して値やデータ構造を読み書きしてみる。キャッシュとして使うときに、古いデータの扱いをどうするかを考える。",
                timing: "RDBMS に慣れたら",
                title: "Redis（キー・バリュー）",
              },
              {
                id: "tm-be-valkey",
                links: [
                  {
                    label: "knmts.com「Valkey（Redis）と etcd を試す」",
                    url: "https://knmts.com/463/",
                  },
                  {
                    label: "Valkey 公式ドキュメント「Quick start guide」",
                    url: "https://valkey.io/topics/quickstart/",
                  },
                ],
                summary:
                  "Valkey の公式ドキュメントに沿って、キーを指定して値を読み書きしてみる。Redis から分かれて発展したデータベースで、何が共通しているのかを確かめる。",
                timing: "RDBMS に慣れたら",
                title: "Valkey（キー・バリュー）",
              },
              {
                id: "tm-be-mongodb",
                links: [
                  {
                    label: "MongoDB 公式ドキュメント「Getting Started」",
                    url: "https://www.mongodb.com/docs/manual/tutorial/getting-started/",
                  },
                  {
                    label: "MongoDB 公式ドキュメント「Schema Validation」",
                    url: "https://www.mongodb.com/docs/manual/core/schema-validation/",
                  },
                ],
                summary:
                  "MongoDB の公式チュートリアルで、関連する情報を一つのドキュメントにまとめて保存してみる。柔軟なスキーマと、スキーマを検証する仕組みの両方を確かめる。",
                timing: "RDBMS に慣れたら",
                title: "MongoDB（ドキュメント）",
              },
              {
                id: "tm-be-firestore",
                links: [
                  {
                    label: "Cloud Firestore のクイックスタート（Firebase）",
                    url: "https://firebase.google.com/docs/firestore/quickstart?hl=ja",
                  },
                  {
                    label: "Cloud Firestore のデータモデル",
                    url: "https://firebase.google.com/docs/firestore/data-model?hl=ja",
                  },
                ],
                summary:
                  "Firestore の公式ドキュメントに沿って、ドキュメントとコレクションでデータを保存してみる。どのような取り出し方を想定してデータを並べるかを考える。",
                timing: "RDBMS に慣れたら",
                title: "Firestore（ドキュメント）",
              },
              {
                id: "tm-be-dynamodb",
                links: [
                  {
                    label: "Amazon DynamoDB デベロッパーガイド",
                    url: "https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/Introduction.html",
                  },
                  {
                    label: "DynamoDB でのデータモデリングのベストプラクティス",
                    url: "https://docs.aws.amazon.com/ja_jp/amazondynamodb/latest/developerguide/bp-general-nosql-design.html",
                  },
                ],
                summary:
                  "DynamoDB の公式ドキュメントに沿って、キーを中心にデータを保存してみる。先にアクセスパターンを決めてからテーブルを設計する考え方を確かめる。",
                timing: "RDBMS に慣れたら",
                title: "DynamoDB（キー・バリュー／ドキュメント）",
              },
              {
                id: "tm-be-cassandra",
                links: [
                  {
                    label: "Apache Cassandra 公式「Getting Started」",
                    url: "https://cassandra.apache.org/_/quickstart.html",
                  },
                  {
                    label: "Apache Cassandra 公式ドキュメント「Data Modeling」",
                    url: "https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/index.html",
                  },
                ],
                summary:
                  "Cassandra の公式ドキュメントに沿って、データを保存してみる。分散環境でのデータの配置と、アクセスパターンを前提にしたデータ設計を確かめる。",
                timing: "RDBMS に慣れたら",
                title: "Cassandra（ワイドカラム）",
              },
              {
                id: "tm-be-neo4j",
                links: [
                  {
                    label:
                      "Qiita「Neo4jのCypher入門：グラフデータベースを7ステップで操作しよう」",
                    url: "https://qiita.com/Tadataka_Takahashi/items/10b8f8fc5e2e863cbe29",
                  },
                  {
                    label: "Neo4j 公式ドキュメント「Getting Started」",
                    url: "https://neo4j.com/docs/getting-started/",
                  },
                ],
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
              "業務処理と分析処理ではデータの読み書きの性質が異なること、分析専用の基盤によって処理の負荷を分離できる一方、データの同期や鮮度の管理が必要になることを、案内役と話しながら知る。",
            timing: "SQL を書いたら",
            title: "分析向けデータベース",
            under: [
              {
                id: "tm-be-duckdb",
                links: [
                  {
                    label:
                      "Zenn「DuckDBとは？MySQL/PostgreSQLとの違いを手を動かして理解する」",
                    url: "https://zenn.dev/toshiro3/articles/duckdb-introduction",
                  },
                ],
                summary:
                  "DuckDB で、手元のファイルに対して集計のクエリを実行してみる。リレーショナルデータベースでありながら分析を重視した設計を確かめる。",
                timing: "SQL を書いたら",
                title: "DuckDB",
              },
              {
                id: "tm-be-clickhouse",
                links: [
                  {
                    label:
                      "ClickHouse 公式「ニューヨークのタクシーデータセットを用いた地理空間分析」",
                    url: "https://clickhouse.com/docs/ja/get-started/sample-datasets/nyc-taxi",
                  },
                  {
                    label:
                      "ClickHouse 公式ドキュメント「ClickHouse はなぜこれほど高速なのか？」",
                    url: "https://clickhouse.com/docs/ja/get-started/about/why-clickhouse-is-so-fast",
                  },
                ],
                summary:
                  "ClickHouse の公式チュートリアルで、大量のデータを集計してみる。列指向のストレージで、必要な列だけを読む仕組みを確かめる。",
                timing: "SQL を書いたら",
                title: "ClickHouse",
              },
              {
                id: "tm-be-bigquery",
                links: [
                  {
                    label:
                      "BigQuery「サンドボックスを使用して BigQuery を試す」",
                    url: "https://docs.cloud.google.com/bigquery/docs/sandbox?hl=ja",
                  },
                  {
                    label: "BigQuery の料金",
                    url: "https://cloud.google.com/bigquery/pricing?hl=ja",
                  },
                ],
                summary:
                  "BigQuery の公式チュートリアルで、公開データセットを集計してみる。サーバーを管理せずに大規模な分析を行うサービスの仕組みと、料金の決まり方を確かめる。",
                timing: "SQL を書いたら",
                title: "BigQuery",
              },
              {
                id: "tm-be-snowflake",
                links: [
                  {
                    label: "Snowflake 公式ドキュメント「Getting Started」",
                    url: "https://docs.snowflake.com/ja/user-guide-getting-started",
                  },
                  {
                    label:
                      "Snowflake 公式チュートリアル「Snowflakeを20分で紹介」",
                    url: "https://docs.snowflake.com/ja/user-guide/tutorials/snowflake-in-20minutes",
                  },
                ],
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
                links: [
                  {
                    label: "InfluxDB 公式ドキュメント「Get started」",
                    url: "https://docs.influxdata.com/influxdb3/core/get-started/",
                  },
                ],
                summary:
                  "InfluxDB の公式ドキュメントに沿って、時刻つきのデータを書き込み、期間を指定して集計してみる。",
                timing: "RDBMS に慣れたら",
                title: "InfluxDB",
              },
              {
                id: "tm-be-timescaledb",
                links: [
                  {
                    label: "TimescaleDB（Tiger Data）公式ドキュメント",
                    url: "https://www.tigerdata.com/docs",
                  },
                  {
                    label: "TimescaleDB「Understand continuous aggregates」",
                    url: "https://www.tigerdata.com/docs/use-timescale/latest/continuous-aggregates/",
                  },
                ],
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
                links: [
                  {
                    label:
                      "Zenn「Elasticsearchで古典和歌の検索体験を上げてみる」",
                    url: "https://zenn.dev/moepyxxx/articles/c904ce8d114364",
                  },
                  {
                    label:
                      "Elasticsearch 公式ドキュメント「Get started with Query DSL search and filters」",
                    url: "https://www.elastic.co/docs/reference/query-languages/query-dsl/full-text-filter-tutorial",
                  },
                ],
                summary:
                  "Elasticsearch の公式ドキュメントに沿って、文書を登録して全文検索してみる。転置インデックスと、関連度による並べ替えを確かめる。",
                timing: "RDBMS に慣れたら",
                title: "Elasticsearch",
              },
              {
                id: "tm-be-opensearch",
                links: [
                  {
                    label:
                      "Zenn「OpenSearch入門：Docker Composeで構築 → 検索・マッピング・ISM」",
                    url: "https://zenn.dev/secondselection/articles/beginner-openserach",
                  },
                  {
                    label: "OpenSearch 公式ドキュメント「Getting started」",
                    url: "https://docs.opensearch.org/latest/getting-started/",
                  },
                ],
                summary:
                  "OpenSearch の公式ドキュメントに沿って、文書を登録して検索してみる。Elasticsearch から分かれて発展した検索エンジンで、何が共通しているのかを確かめる。",
                timing: "RDBMS に慣れたら",
                title: "OpenSearch",
              },
              {
                id: "tm-be-meilisearch",
                links: [
                  {
                    label: "まくろぐ「Meilisearch サーチエンジンを使ってみる」",
                    url: "https://maku.blog/p/bo8q8p7/",
                  },
                  {
                    label: "Meilisearch 公式ドキュメント「First Project」",
                    url: "https://www.meilisearch.com/docs/getting_started/first_project",
                  },
                ],
                summary:
                  "Meilisearch の公式ドキュメントに沿って、検索機能を作ってみる。入力の誤りに強い検索や、すぐに結果を返す検索をどう提供しているかを確かめる。",
                timing: "RDBMS に慣れたら",
                title: "Meilisearch",
              },
              {
                id: "tm-be-pgvector",
                links: [
                  {
                    label: "pgvector（GitHub）",
                    url: "https://github.com/pgvector/pgvector",
                  },
                ],
                summary:
                  "PostgreSQL に pgvector を追加して、ベクトルを保存し、類似度で検索してみる。独立したデータベースではなく、既存のデータベースの拡張であることを確かめる。",
                timing: "RDBMS に慣れたら",
                title: "pgvector",
              },
              {
                id: "tm-be-qdrant",
                links: [
                  {
                    label: "Qdrant 公式ドキュメント「Quickstart」",
                    url: "https://qdrant.tech/documentation/quickstart/",
                  },
                  {
                    label: "Qdrant 公式ドキュメント「Filtering」",
                    url: "https://qdrant.tech/documentation/search/filtering/",
                  },
                ],
                summary:
                  "Qdrant の公式ドキュメントに沿って、ベクトルを登録して類似検索してみる。条件による絞り込みと類似検索を組み合わせる方法を確かめる。",
                timing: "RDBMS に慣れたら",
                title: "Qdrant",
              },
              {
                id: "tm-be-milvus",
                links: [
                  {
                    label: "Milvus 公式ドキュメント「クイックスタート」",
                    url: "https://milvus.io/docs/ja/quickstart.md",
                  },
                  {
                    label: "Milvus 公式ドキュメント「インデックスの解説」",
                    url: "https://milvus.io/docs/ja/index-explained.md",
                  },
                ],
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
        links: [
          {
            label: "PostgreSQL 日本語ドキュメント「データ定義」",
            url: "https://www.postgresql.jp/document/current/html/ddl.html",
          },
        ],
        summary:
          "扱う物事と、その関係をデータの形に書き表してみる。最初に決めた形が、あとで変えにくいことや、取り出しやすさを左右することが分かる。",
        timing: "データベースを使ったら",
        title: "データモデリング",
      },
      {
        id: "tm-be-cache",
        links: [
          {
            label: "MDN「HTTP キャッシュ」",
            url: "https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Caching",
          },
          {
            label: "AWS「キャッシュの概要」",
            url: "https://aws.amazon.com/jp/caching/",
          },
        ],
        summary:
          "一度計算した結果や取り出したデータを、手元に置いて使い回す仕組みを学ぶ。速くなる代わりに、古いデータを返してしまう場面があることを知る。",
        timing: "API を作れるようになったら",
        title: "キャッシュ",
      },
      {
        id: "tm-be-async",
        links: [
          {
            label: "MDN「非同期 JavaScript」",
            url: "https://developer.mozilla.org/ja/docs/Learn_web_development/Extensions/Async_JS",
          },
          {
            label: "Python 公式ドキュメント「asyncio」",
            url: "https://docs.python.org/ja/3/library/asyncio.html",
          },
        ],
        summary:
          "時間のかかる処理を待たずに進める非同期処理の書き方を学ぶ。複数の処理を同時に扱うときの注意点を知る。",
        timing: "API を作れるようになったら",
        title: "非同期処理",
      },
      {
        id: "tm-be-distributed",
        links: [
          {
            label: "Amazon Builders' Library「分散システムの課題」",
            url: "https://aws.amazon.com/jp/builders-library/challenges-with-distributed-systems/",
          },
          {
            label: "分散コンピューティングの落とし穴（Wikipedia）",
            url: "https://ja.wikipedia.org/wiki/%E5%88%86%E6%95%A3%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0%E3%81%AE%E8%90%BD%E3%81%A8%E3%81%97%E7%A9%B4",
          },
        ],
        summary:
          "複数のコンピュータが協力して一つのサービスを動かす仕組みを学ぶ。通信が途切れたり、一部が止まったりしたときに何が起こるのかを考える。",
        timing: "サーバーを動かしたら",
        title: "分散システム",
      },
      {
        id: "tm-be-architecture",
        lines: TECH_LESSON_LINES["tm-be-architecture"],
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
                label:
                  "一般的な Web アプリケーション アーキテクチャ（Microsoft Learn）",
                url: "https://learn.microsoft.com/ja-jp/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures",
              },
            ],
            summary:
              "受け付け、業務上のルール、データの操作のように、アプリケーションを責務ごとのレイヤーに分ける構成を学ぶ。各レイヤーがどのレイヤーに依存してよいのかを確かめる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "レイヤードアーキテクチャ",
          },
          {
            id: "tm-be-clean",
            links: [
              {
                label:
                  "クリーンアーキテクチャ（The Clean Architecture の日本語訳）",
                url: "https://blog.tai2.net/the_clean_architecture.html",
              },
            ],
            summary:
              "Robert C. Martin が提唱した、業務上のルールを中心に置き、依存の向きを外側から内側へそろえる構成を学ぶ。小さな機能で、外側の詳細を入れ替えられるかを試してみる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Clean Architecture",
          },
          {
            id: "tm-be-onion",
            links: [
              {
                label: "The Onion Architecture: part 1（Jeffrey Palermo）",
                url: "https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/",
              },
            ],
            summary:
              "Jeffrey Palermo が提唱した、ドメインモデルを中心に同心円状のレイヤーを重ねる構成を学ぶ。Clean Architecture と何が共通し、何が異なるのかを比べる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Onion Architecture",
          },
          {
            id: "tm-be-hexagonal",
            links: [
              {
                label:
                  "ヘキサゴナルアーキテクチャ（Hexagonal architecture の日本語訳）",
                url: "https://blog.tai2.net/hexagonal_architexture.html",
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
            links: [
              {
                label:
                  "イタンジ「Railsモジュラーモノリスの依存関係を見える化する」",
                url: "https://tech.itandi.co.jp/entry/2026/03/02/151419",
              },
              {
                label: "Shopify「Deconstructing the Monolith」",
                url: "https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity",
              },
            ],
            summary:
              "一つのデプロイ単位のまま、アプリケーションの中に明確なモジュールの境界を設ける構成を学ぶ。モジュール同士が公開した部分だけを通して関わっているかを確かめる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "モジュラーモノリス",
          },
          {
            id: "tm-be-microservices",
            links: [
              {
                label: "James Lewis / Martin Fowler「Microservices」日本語訳",
                url: "https://kimitok.hateblo.jp/entry/2014/11/09/211820",
              },
              {
                label:
                  "マイクロサービスのサービス間通信の設計（Microsoft Learn）",
                url: "https://learn.microsoft.com/ja-jp/azure/architecture/microservices/design/interservice-communication",
              },
            ],
            summary:
              "異なる責務を持つサービスを、独立して開発、デプロイ、運用できるようにする構成を学ぶ。サービス間の通信が失敗したときに何が起こるのかを考えてみる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "マイクロサービス",
          },
          {
            id: "tm-be-eda",
            links: [
              {
                label:
                  "イベント駆動型アーキテクチャ スタイル（Microsoft Learn）",
                url: "https://learn.microsoft.com/ja-jp/azure/architecture/guide/architecture-styles/event-driven",
              },
            ],
            summary:
              "処理の結果をイベントとして発行し、それを受け取った別の処理が動く構成を学ぶ。処理の順番や失敗をどう扱うのかを考えてみる。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Event-Driven Architecture",
          },
          {
            id: "tm-be-cqrs",
            links: [
              {
                label: "CQRS パターン（Microsoft Learn）",
                url: "https://learn.microsoft.com/ja-jp/azure/architecture/patterns/cqrs",
              },
              {
                label: "CQRS パターン（AWS 規範ガイダンス）",
                url: "https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/modernization-data-persistence/cqrs-pattern.html",
              },
            ],
            summary:
              "データを更新する処理と読み取る処理を、別のモデルとして分ける考え方を学ぶ。読み取りと書き込みで求められるものがどう違うのかを考える。",
            timing: "ある程度の大きさのものを作ったら",
            title: "CQRS",
          },
          {
            id: "tm-be-event-sourcing",
            links: [
              {
                label: "イベント ソーシング パターン（Microsoft Learn）",
                url: "https://learn.microsoft.com/ja-jp/azure/architecture/patterns/event-sourcing",
              },
              {
                label: "イベントソーシングパターン（AWS 規範ガイダンス）",
                url: "https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/cloud-design-patterns/event-sourcing.html",
              },
            ],
            summary:
              "現在の状態ではなく、状態を変えた出来事を順に記録し、その記録から状態を組み立てる方法を学ぶ。過去のある時点の状態をどう再現できるかを考える。",
            timing: "ある程度の大きさのものを作ったら",
            title: "Event Sourcing",
          },
        ],
      },
      {
        id: "tm-be-test",
        links: [
          {
            label: "FastAPI 公式ドキュメント「テスト」",
            url: "https://fastapi.tiangolo.com/ja/tutorial/testing/",
          },
          {
            label: "Testcontainers 公式ドキュメント",
            url: "https://testcontainers.com/",
          },
        ],
        summary:
          "API やデータベースの処理を、自動で確かめるテストを書いてみる。異常な入力や失敗したときの動きも確かめる。",
        timing: "API を作れるようになったら",
        title: "バックエンドテスト",
      },
      {
        id: "tm-be-constraints",
        lines: TECH_LESSON_LINES["tm-be-constraints"],
        summary:
          "何ができないようになっているかもソフトウェアの性質であり、型・API・データベースの制約がそれぞれ何を保証しているのかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "制約を設計する",
      },
      {
        id: "tm-be-consistency-cost",
        lines: TECH_LESSON_LINES["tm-be-consistency-cost"],
        summary:
          "データベースが整合性の保証を手放したとき、その代償をアプリケーションや利用者の誰が引き受けているのかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "整合性の代償",
      },
      {
        id: "tm-be-unknown-outcome",
        lines: TECH_LESSON_LINES["tm-be-unknown-outcome"],
        summary:
          "タイムアウトした呼び出しは失敗したとは限らず、結果が分からない状態をAPIがどう扱うべきかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "失敗したとは限らない",
      },
      {
        id: "tm-be-error-handling",
        lines: TECH_LESSON_LINES["tm-be-error-handling"],
        summary:
          "エラーで止まるか処理を続けるかは、エラーが起きた箇所だけでは決められず、システム全体の振る舞いで判断することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "エラー処理は大局で考える",
      },
      {
        id: "tm-be-safety-liveness",
        lines: TECH_LESSON_LINES["tm-be-safety-liveness"],
        summary:
          "不正な状態を作らないことと、利用者が目的を達成できることは別の性質であり、その両方を設計で扱うことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "正しく進めるか？",
      },
      {
        id: "tm-be-performance",
        lines: TECH_LESSON_LINES["tm-be-performance"],
        summary:
          "ベンチマークの数字だけでは自分たちのサービスの速さは決まらず、性能は仕事・成功の定義・悪い状況での振る舞いとともに語られることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "速さは条件次第",
      },
      {
        id: "tm-be-api-contract",
        lines: TECH_LESSON_LINES["tm-be-api-contract"],
        summary:
          "APIは使う人が現れた時点で実装者だけでは自由に決められない部分が生まれ、変更する自由と責任を分ける境界になることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "APIは約束である",
      },
      {
        id: "tm-be-observability",
        lines: TECH_LESSON_LINES["tm-be-observability"],
        summary:
          "ログを出力していることと、システムで何が起きているのかを後から問えることは異なり、観測できるように作ることも実装の仕事であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ログで何が分かる？",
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
        links: [
          {
            label: "とほほのWWW入門「とほほのLinux入門」",
            url: "https://www.tohoho-web.com/linux/index.html",
          },
          {
            label: "The Linux Command Line（William Shotts）",
            url: "https://linuxcommand.org/tlcl.php",
          },
        ],
        summary:
          "Linux のコマンドで、ファイルの操作やプログラムの実行をしてみる。多くのサーバーで使われている環境に慣れる。",
        timing: "いつでも",
        title: "Linux",
      },
      {
        id: "tm-in-shell",
        links: [
          {
            label: "とほほのWWW入門「とほほのBash入門」",
            url: "https://www.tohoho-web.com/ex/shell.html",
          },
          { label: "ShellCheck", url: "https://www.shellcheck.net/" },
        ],
        summary:
          "何度も手で打っているコマンドを、シェルスクリプトにまとめて動かしてみる。決まった作業を毎回同じ手順で行えるようになる。",
        timing: "Linux に慣れたら",
        title: "シェルスクリプト",
      },
      {
        id: "tm-in-network",
        lines: TECH_LESSON_LINES["tm-in-network"],
        summary:
          "ネットワーク越しの通信には時間がかかり、失敗も生じることと、抽象化の下にある通信の仕組みを理解することで、名前解決、接続、暗号化された通信、アプリケーションの応答など、障害が起きている層を切り分けられることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ネットワーク",
        under: [
          {
            id: "tm-in-tcpip",
            links: [
              {
                label: "ネットワークエンジニアとして「TCP/IPとは」",
                url: "https://www.infraexpert.com/study/tcpip.html",
              },
              {
                label: "MDN「ブラウザーの動作の仕組み」",
                url: "https://developer.mozilla.org/ja/docs/Web/Performance/Guides/How_browsers_work",
              },
            ],
            summary:
              "インターネットの通信を支える TCP/IP の階層を学ぶ。ページを開いたときに、どの層で何が行われているのかを順に追ってみる。",
            timing: "いつでも",
            title: "TCP/IP",
          },
          {
            id: "tm-in-tcp-udp-quic",
            links: [
              {
                label: "ネットワークエンジニアとして「UDPとは」",
                url: "https://www.infraexpert.com/study/tcpip12.html",
              },
              {
                label: "HTTP/3 explained（Daniel Stenberg）",
                url: "https://http3-explained.haxx.se/ja",
              },
            ],
            summary:
              "確実に届けることを優先する TCP、速さを優先する UDP、UDP の上で動く QUIC の違いを学ぶ。それぞれがどんな用途で使われているかを調べる。",
            timing: "ネットワークを学んだら",
            title: "TCP・UDP・QUIC",
          },
          {
            id: "tm-in-dns",
            links: [
              {
                label: "JPRS「DNSのしくみと動作原理」",
                url: "https://jprs.jp/related-info/guide/topics-column/no10.html",
              },
              {
                label: "Cloudflare Learning Center「DNS とは？」",
                url: "https://www.cloudflare.com/ja-jp/learning/dns/what-is-dns/",
              },
              {
                label: "Cloudflare DNS「Manage DNS records」",
                url: "https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/",
              },
            ],
            summary:
              "ドメイン名から接続先の IP アドレスを調べる DNS の仕組みを学ぶ。自分でドメインを設定し、名前で接続できることを確かめる。",
            timing: "ネットワークを学んだら",
            title: "DNS",
          },
          {
            id: "tm-in-tls",
            links: [
              {
                label:
                  "PKIちゃんねる「TLSハンドシェイクとは：TLS 1.3の鍵共有と証明書認証を図解」",
                url: "https://pki-channel.com/ja/articles/what-is-tls-handshake",
              },
              {
                label: "Let's Encrypt「はじめる」",
                url: "https://letsencrypt.org/ja/getting-started/",
              },
            ],
            summary:
              "HTTPS の通信を暗号化する TLS と、接続先が本物であることを示す証明書の仕組みを学ぶ。自分のサイトに証明書を設定してみる。",
            timing: "ネットワークを学んだら",
            title: "TLS・証明書",
          },
          {
            id: "tm-in-ip-subnet",
            links: [
              {
                label: "Cloudflare Learning Center「サブネットとは？」",
                url: "https://www.cloudflare.com/ja-jp/learning/network-layer/what-is-a-subnet/",
              },
              {
                label:
                  "ネットワークエンジニアとして「サブネットマスクとサブネットの違い」",
                url: "https://www.infraexpert.com/study/ip6.html",
              },
            ],
            summary:
              "IP アドレスの表し方と、ネットワークを分けるサブネットの仕組みを学ぶ。自分のコンピュータの IP アドレスとサブネットを確かめる。",
            timing: "いつでも",
            title: "IPアドレス・サブネット",
          },
          {
            id: "tm-in-routing-nat",
            links: [
              {
                label: "Cloudflare Learning Center「ルーティングとは？」",
                url: "https://www.cloudflare.com/ja-jp/learning/network-layer/what-is-routing/",
              },
              {
                label: "JPNIC インターネット10分講座「経路制御」",
                url: "https://www.nic.ad.jp/ja/newsletter/No38/0800.html",
              },
              {
                label: "ネットワークアドレス変換（Wikipedia）",
                url: "https://ja.wikipedia.org/wiki/%E3%83%8D%E3%83%83%E3%83%88%E3%83%AF%E3%83%BC%E3%82%AF%E3%82%A2%E3%83%89%E3%83%AC%E3%82%B9%E5%A4%89%E6%8F%9B",
              },
            ],
            summary:
              "通信が宛先までどの経路で届くのかを決めるルーティングと、IP アドレスを付け替える NAT を学ぶ。自宅のネットワークから外へ出るときに何が起きているかを考える。",
            timing: "ネットワークを学んだら",
            title: "ルーティング・NAT",
          },
          {
            id: "tm-in-proxy-lb",
            links: [
              {
                label: "Cloudflare Learning Center「リバースプロキシとは？」",
                url: "https://www.cloudflare.com/ja-jp/learning/cdn/glossary/reverse-proxy/",
              },
              {
                label: "Cloudflare Learning Center「ロードバランシングとは？」",
                url: "https://www.cloudflare.com/ja-jp/learning/performance/what-is-load-balancing/",
              },
            ],
            summary:
              "利用者とアプリケーションの間に立って通信を受け渡すリバースプロキシと、複数のサーバーに通信を振り分けるロードバランサーを学ぶ。振り分け先が一台止まったときの動きを確かめる。",
            timing: "ネットワークを学んだら",
            title: "リバースプロキシ・ロードバランサー",
          },
          {
            id: "tm-in-nginx",
            links: [
              {
                label: "とほほのWWW入門「とほほのNginx入門」",
                url: "https://www.tohoho-web.com/ex/nginx.html",
              },
              {
                label: "NGINX Reverse Proxy（F5 ドキュメント）",
                url: "https://docs.f5.com/nginx/admin-guide/web-server/reverse-proxy/",
              },
            ],
            summary:
              "Nginx をリバースプロキシとして動かし、手元のアプリケーションへ通信を受け渡してみる。設定ファイルの書き方に触れる。",
            timing: "ネットワークを学んだら",
            title: "Nginx",
          },
          {
            id: "tm-in-caddy",
            links: [
              {
                label: "Caddy 公式ドキュメント「Getting Started」",
                url: "https://caddyserver.com/docs/getting-started",
              },
              {
                label: "Caddy 公式ドキュメント「Automatic HTTPS」",
                url: "https://caddyserver.com/docs/automatic-https",
              },
            ],
            summary:
              "Caddy でサイトを公開し、証明書が自動で取得・更新される仕組みを確かめる。Nginx と設定の書き方を比べる。",
            timing: "ネットワークを学んだら",
            title: "Caddy",
          },
          {
            id: "tm-in-cdn",
            links: [
              {
                label: "Cloudflare Learning Center「CDN とは？」",
                url: "https://www.cloudflare.com/ja-jp/learning/cdn/what-is-a-cdn/",
              },
              {
                label: "MDN「HTTP キャッシュ」",
                url: "https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Caching",
              },
            ],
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
            links: [
              {
                label:
                  "gihyo.jp「Windows 11のHyper-VにUbuntu 24.04 LTSをインストールする」",
                url: "https://gihyo.jp/admin/serial/01/ubuntu-recipe/0844",
              },
              {
                label: "Multipass 公式ドキュメント",
                url: "https://canonical.com/multipass/docs/latest/",
              },
            ],
            summary:
              "一台のコンピュータの上で独立した OS を動かす仮想マシンを作ってみる。起動にかかる時間や、使うメモリの量を確かめる。",
            timing: "Linux に慣れたら",
            title: "仮想マシン",
          },
          {
            id: "tm-in-container-internals",
            links: [
              {
                label: "gihyo.jp「LXCで学ぶコンテナ入門 第2回 名前空間とは？」",
                url: "https://gihyo.jp/admin/serial/01/linux_containers/0002",
              },
              {
                label: "gihyo.jp「LXCで学ぶコンテナ入門 第3回 cgroupとは？」",
                url: "https://gihyo.jp/admin/serial/01/linux_containers/0003",
              },
              {
                label: "Linux namespaces（man7.org）",
                url: "https://man7.org/linux/man-pages/man7/namespaces.7.html",
              },
              {
                label: "Linux cgroups（man7.org）",
                url: "https://man7.org/linux/man-pages/man7/cgroups.7.html",
              },
            ],
            summary:
              "コンテナが OS のカーネルを共有しながら、プロセスやファイルシステムを隔離する仕組み（namespace や cgroup）を学ぶ。仮想マシンとの違いを比べる。",
            timing: "Linux に慣れたら",
            title: "コンテナの仕組み",
          },
          {
            id: "tm-in-docker",
            links: [
              {
                label:
                  "Docker ドキュメント日本語化プロジェクト「アプリケーションのコンテナ化」",
                url: "https://docs.docker.jp/get-started/02_our_app.html",
              },
              {
                label: "Docker ドキュメント日本語化プロジェクト",
                url: "https://docs.docker.jp/",
              },
            ],
            summary:
              "Docker で、アプリケーションと動く環境をまとめて動かしてみる。どこでも同じように動かせる理由が分かる。",
            timing: "Linux に慣れたら",
            title: "Docker",
          },
          {
            id: "tm-in-compose",
            links: [
              {
                label:
                  "Docker ドキュメント日本語化プロジェクト「Compose を始めましょう」",
                url: "https://docs.docker.jp/compose/gettingstarted.html",
              },
              {
                label: "Docker Compose 公式ドキュメント",
                url: "https://docs.docker.com/compose/",
              },
            ],
            summary:
              "Docker Compose で、アプリケーションとデータベースなど複数のコンテナをまとめて起動してみる。構成をファイルに書いて共有できることを確かめる。",
            timing: "Docker に慣れたら",
            title: "Docker Compose",
          },
          {
            id: "tm-in-podman",
            links: [
              {
                label: "とほほのWWW入門「Podman」",
                url: "https://www.tohoho-web.com/docker/podman.html",
              },
              {
                label: "Podman 公式チュートリアル「Rootless Podman」",
                url: "https://github.com/podman-container-tools/podman/blob/main/docs/tutorials/rootless_tutorial.md",
              },
            ],
            summary:
              "Podman でコンテナを動かしてみる。常駐するデーモンを使わない仕組みや、管理者権限なしで動かせることを Docker と比べる。",
            timing: "Docker に慣れたら",
            title: "Podman",
          },
          {
            id: "tm-in-k8s",
            links: [
              {
                label: "Kubernetes 公式ドキュメント「Kubernetesの基本を学ぶ」",
                url: "https://kubernetes.io/ja/docs/tutorials/kubernetes-basics/",
              },
            ],
            summary:
              "Kubernetes で、たくさんのコンテナをまとめて動かす仕組みを学ぶ。止まったときに自動で立て直す動きを確かめる。",
            timing: "Docker に慣れたら",
            title: "Kubernetes",
          },
          {
            id: "tm-in-helm",
            links: [
              {
                label:
                  "Helm 公式ドキュメント「クイックスタートガイド」（v3 日本語版）",
                url: "https://helm.sh/ja/docs/v3/intro/quickstart/",
              },
              {
                label:
                  "Helm 公式ドキュメント「Chart テンプレートガイド 入門」（v3 日本語版）",
                url: "https://helm.sh/ja/docs/v3/chart_template_guide/getting_started/",
              },
              {
                label: "Helm 公式ドキュメント「Quickstart」",
                url: "https://helm.sh/ja/docs/intro/quickstart/",
              },
            ],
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
          "クラウドによって必要なときに計算資源を調達できることと、資源を作って利用し、その状態や利用量を把握して、不要になった資源を片付けるまでが運用の一部であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "クラウドサービス",
        under: [
          {
            id: "tm-in-iaas-paas-saas",
            links: [
              {
                label: "Microsoft Azure「クラウド コンピューティングの種類」",
                url: "https://azure.microsoft.com/ja-jp/resources/cloud-computing-dictionary/types-of-cloud-computing",
              },
              {
                label:
                  "IPA「NISTによるクラウドコンピューティングの定義」（SP 800-145 日本語訳、PDF）",
                url: "https://www.ipa.go.jp/security/reports/oversea/nist/ug65p90000019cp4-att/begoj9000000buyd.pdf",
              },
            ],
            summary:
              "クラウドが提供するものを、仮想マシンなどの基盤（IaaS）、アプリケーションの実行環境（PaaS）、完成したソフトウェア（SaaS）に分けて学ぶ。それぞれで自分が管理する範囲がどう変わるかを考える。",
            timing: "いつでも",
            title: "IaaS・PaaS・SaaS",
          },
          {
            id: "tm-in-aws",
            links: [
              {
                label: "AWS 無料利用枠",
                url: "https://aws.amazon.com/jp/free/",
              },
              {
                label: "Amazon EC2 の使用を開始する（AWS ドキュメント）",
                url: "https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/EC2_GetStarted.html",
              },
            ],
            summary:
              "AWS で、サーバーやストレージを用意して動かしてみる。無料で使える範囲と料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "AWS",
          },
          {
            id: "tm-in-gcp",
            links: [
              {
                label: "Google Cloud の無料プログラム",
                url: "https://cloud.google.com/free?hl=ja",
              },
              { label: "Google Skills", url: "https://www.skills.google/" },
            ],
            summary:
              "Google Cloud で、サーバーやストレージを用意して動かしてみる。無料で使える範囲と料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "Google Cloud",
          },
          {
            id: "tm-in-azure",
            links: [
              {
                label: "Azure 無料アカウント",
                url: "https://azure.microsoft.com/ja-jp/pricing/purchase-options/azure-account",
              },
              {
                label: "Microsoft Learn「クラウドの概念について説明する」",
                url: "https://learn.microsoft.com/ja-jp/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/",
              },
            ],
            summary:
              "Azure で、サーバーやストレージを用意して動かしてみる。無料で使える範囲と料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "Microsoft Azure",
          },
          {
            id: "tm-in-cloudflare",
            links: [
              {
                label:
                  "KayのLogBook「初めてのWorkers開発（Hello Worldからデプロイまで）」",
                url: "https://kaylog.io/cloudflare/deploy-first-worker/",
              },
              {
                label: "Cloudflare Workers の料金",
                url: "https://developers.cloudflare.com/workers/platform/pricing/",
              },
            ],
            summary:
              "Cloudflare で、小さなプログラムや Web サイトを公開してみる。利用者に近い場所で処理を動かす仕組みに触れられる。無料で使える範囲を先に確かめる。",
            timing: "いつでも",
            title: "Cloudflare",
          },
          {
            id: "tm-in-oci",
            links: [
              {
                label: "Oracle Cloud Free Tier",
                url: "https://www.oracle.com/jp/cloud/free/",
              },
              {
                label: "Oracle Cloud Infrastructure ドキュメント",
                url: "https://docs.oracle.com/ja-jp/iaas/Content/home.htm",
              },
            ],
            summary:
              "Oracle Cloud Infrastructure で、サーバーやストレージを用意して動かしてみる。無料で使える範囲と料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "Oracle Cloud Infrastructure",
          },
          {
            id: "tm-in-sakura",
            links: [
              {
                label: "さくらのクラウド マニュアル",
                url: "https://manual.sakura.ad.jp/cloud/",
              },
              {
                label: "さくらのクラウド 料金",
                url: "https://cloud.sakura.ad.jp/payment/",
              },
            ],
            summary:
              "さくらのクラウドで、サーバーを用意して動かしてみる。国内の事業者が提供するクラウドの特徴と、料金の仕組みを確かめる。",
            timing: "いつでも",
            title: "さくらのクラウド",
          },
          {
            id: "tm-in-region-az",
            links: [
              {
                label: "AWS「リージョンとアベイラビリティーゾーン」",
                url: "https://aws.amazon.com/jp/about-aws/global-infrastructure/regions_az/",
              },
              {
                label: "Google Cloud「リージョンとゾーン」",
                url: "https://docs.cloud.google.com/compute/docs/regions-zones?hl=ja",
              },
            ],
            summary:
              "クラウドのデータセンターがどの地域に置かれ、どう分かれているのかを示すリージョンとアベイラビリティゾーンを学ぶ。一つの場所が止まったときの影響を考える。",
            timing: "クラウドに慣れたら",
            title: "リージョン・アベイラビリティゾーン",
          },
          {
            id: "tm-in-cost",
            links: [
              {
                label: "AWS Budgets（AWS ドキュメント）",
                url: "https://docs.aws.amazon.com/ja_jp/cost-management/latest/userguide/budgets-managing-costs.html",
              },
              {
                label: "Google Cloud「ネットワークの料金」",
                url: "https://cloud.google.com/vpc/network-pricing?hl=ja",
              },
            ],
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
            links: [
              {
                label: "Amazon EC2 ユーザーガイド「チュートリアル」",
                url: "https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/EC2_GetStarted.html",
              },
              {
                label: "Compute Engine のクイックスタート",
                url: "https://docs.cloud.google.com/compute/docs/create-linux-vm-instance?hl=ja",
              },
            ],
            summary:
              "仮想マシンなどの計算資源を用意して、アプリケーションを動かしてみる。AWS の EC2 や Google Cloud の Compute Engine のように、同じ能力を提供するサービスを比べる。",
            timing: "クラウドに慣れたら",
            title: "コンピューティング",
          },
          {
            id: "tm-in-vpc",
            links: [
              {
                label: "Amazon VPC ユーザーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/what-is-amazon-vpc.html",
              },
              {
                label: "Google Cloud「VPC ネットワークの概要」",
                url: "https://docs.cloud.google.com/vpc/docs/vpc?hl=ja",
              },
            ],
            summary:
              "クラウドの中に自分専用のネットワークを作る仮想ネットワーク（VPC）を学ぶ。外から届くものと届かないものを分ける設定を試す。",
            timing: "クラウドに慣れたら",
            title: "仮想ネットワーク・VPC",
          },
          {
            id: "tm-in-object-storage",
            links: [
              {
                label: "Amazon S3 ユーザーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/AmazonS3/latest/userguide/Welcome.html",
              },
              {
                label:
                  "Google Cloud「コンソールでオブジェクト ストレージを確認する」",
                url: "https://docs.cloud.google.com/storage/docs/discover-object-storage-console?hl=ja",
              },
            ],
            summary:
              "ファイルをオブジェクトとして保存するオブジェクトストレージを使ってみる。AWS の S3、Google Cloud の Cloud Storage、Cloudflare の R2 のように、同じ能力を提供するサービスを比べる。",
            timing: "クラウドに慣れたら",
            title: "オブジェクトストレージ",
          },
          {
            id: "tm-in-block-file-storage",
            links: [
              {
                label:
                  "AWS「ブロックストレージ、オブジェクトストレージ、ファイルストレージの違い」",
                url: "https://aws.amazon.com/jp/compare/the-difference-between-block-file-object-storage/",
              },
            ],
            summary:
              "仮想マシンにディスクとしてつなぐブロックストレージと、複数のサーバーで共有するファイルストレージを学ぶ。オブジェクトストレージとの使い分けを考える。",
            timing: "クラウドに慣れたら",
            title: "ブロック・ファイルストレージ",
          },
          {
            id: "tm-in-managed-db",
            links: [
              {
                label: "Amazon RDS ユーザーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/Welcome.html",
              },
              {
                label:
                  "Google Cloud「Cloud Shell から Cloud SQL for PostgreSQL に接続する」",
                url: "https://docs.cloud.google.com/sql/docs/postgres/connect-instance-cloud-shell?hl=ja",
              },
            ],
            summary:
              "データベースの運用をクラウドに任せるマネージドデータベースを使ってみる。AWS の RDS、Google Cloud の Cloud SQL、Cloudflare の D1 のように、同じ能力を提供するサービスを比べる。",
            timing: "クラウドに慣れたら",
            title: "マネージドデータベース",
          },
          {
            id: "tm-in-managed-container",
            links: [
              {
                label: "Cloud Run のクイックスタート",
                url: "https://docs.cloud.google.com/run/docs/quickstarts?hl=ja",
              },
              {
                label: "Amazon ECS デベロッパーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/AmazonECS/latest/developerguide/Welcome.html",
              },
            ],
            summary:
              "コンテナの実行環境をクラウドに任せるマネージドコンテナを使ってみる。AWS の ECS・Fargate、Google Cloud の Cloud Run、Cloudflare の Containers のように、同じ能力を提供するサービスを比べる。",
            timing: "クラウドに慣れたら",
            title: "マネージドコンテナ",
          },
          {
            id: "tm-in-serverless",
            links: [
              {
                label: "AWS Lambda デベロッパーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/welcome.html",
              },
              {
                label: "AWS Lambda のクォータ",
                url: "https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/gettingstarted-limits.html",
              },
            ],
            summary:
              "サーバーを自分で用意せず、呼ばれたときだけプログラムを動かすサーバーレスを試す。向いている処理と向いていない処理を比べる。",
            timing: "クラウドに慣れたら",
            title: "サーバーレス",
          },
          {
            id: "tm-in-edge",
            links: [
              {
                label: "Cloudflare Workers「How Workers works」",
                url: "https://developers.cloudflare.com/workers/reference/how-workers-works/",
              },
              {
                label: "Cloudflare Workers「Limits」",
                url: "https://developers.cloudflare.com/workers/platform/limits/",
              },
            ],
            summary:
              "利用者に近い場所でプログラムを動かすエッジコンピューティングを試す。実行時間やメモリ、使える API にどんな制約があるかを確かめる。",
            timing: "クラウドに慣れたら",
            title: "エッジコンピューティング",
          },
          {
            id: "tm-in-queue-pubsub",
            links: [
              {
                label: "Amazon SQS デベロッパーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html",
              },
              {
                label: "Pub/Sub の概要（Google Cloud）",
                url: "https://docs.cloud.google.com/pubsub/docs/overview?hl=ja",
              },
            ],
            summary:
              "処理を一度メッセージとして預け、別の処理が受け取って進めるメッセージキューや Pub/Sub を使ってみる。AWS の SQS・SNS、Google Cloud の Pub/Sub、Cloudflare の Queues を比べる。",
            timing: "クラウドに慣れたら",
            title: "メッセージキュー・Pub/Sub",
          },
          {
            id: "tm-in-event-cron",
            links: [
              {
                label: "Amazon EventBridge ユーザーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/eventbridge/latest/userguide/eb-what-is.html",
              },
              {
                label: "EventBridge スケジューラの開始方法（AWS ドキュメント）",
                url: "https://docs.aws.amazon.com/ja_jp/scheduler/latest/UserGuide/getting-started.html",
              },
              {
                label: "AWS Lambda「関数を使用するためのベストプラクティス」",
                url: "https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/best-practices.html",
              },
            ],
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
            links: [
              {
                label: "さくらのVPS マニュアル「サーバー作成後の最初の手順」",
                url: "https://manual.sakura.ad.jp/vps/support/technical/first-steps.html",
              },
              {
                label: "さくらのVPS マニュアル",
                url: "https://manual.sakura.ad.jp/vps/",
              },
            ],
            summary:
              "VPS を借りて、OS の設定からアプリケーションの公開まで自分で行ってみる。ホスティングサービスが何を肩代わりしているのかを確かめる。",
            timing: "Linux に慣れたら",
            title: "VPS",
          },
          {
            id: "tm-in-vercel",
            links: [
              {
                label:
                  "DevelopersIO「VercelにReactアプリケーションをデプロイしてみた」",
                url: "https://dev.classmethod.jp/articles/shoma-deploying-react-application-on-vercel/",
              },
              { label: "Vercel の料金", url: "https://vercel.com/pricing" },
            ],
            summary:
              "Vercel で、GitHub のリポジトリから Web アプリケーションを公開してみる。無料で使える範囲と、プッシュしてから公開されるまでに何が行われているかを確かめる。",
            timing: "いつでも",
            title: "Vercel",
          },
          {
            id: "tm-in-netlify",
            links: [
              {
                label: "Vite 公式ドキュメント「静的サイトのデプロイ」",
                url: "https://ja.vite.dev/guide/static-deploy",
              },
              {
                label: "Netlify の料金",
                url: "https://www.netlify.com/pricing/",
              },
            ],
            summary:
              "Netlify で、Web サイトを公開してみる。無料で使える範囲と、ビルドから公開までの流れを確かめる。",
            timing: "いつでも",
            title: "Netlify",
          },
          {
            id: "tm-in-railway",
            links: [
              {
                label: "Railway 公式ドキュメント「Quick Start」",
                url: "https://docs.railway.com/quick-start",
              },
              {
                label: "Railway の料金",
                url: "https://docs.railway.com/pricing/plans",
              },
            ],
            summary:
              "Railway で、アプリケーションとデータベースを一緒に動かしてみる。料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "Railway",
          },
          {
            id: "tm-in-render",
            links: [
              {
                label: "Render 公式ドキュメント",
                url: "https://render.com/docs",
              },
              {
                label: "Render「Deploy for Free」",
                url: "https://render.com/docs/free",
              },
            ],
            summary:
              "Render で、Web アプリケーションやバックグラウンドの処理を動かしてみる。無料で使える範囲と、その制約を確かめる。",
            timing: "いつでも",
            title: "Render",
          },
          {
            id: "tm-in-flyio",
            links: [
              {
                label:
                  "Under the Snow「Fly.ioを使う前に見ておきたい仕組みと料金」",
                url: "https://blog.voltz.work/posts/fly-io-cloud-platform-complete-guide/",
              },
              {
                label: "Fly.io の料金",
                url: "https://docs.fly.io/about/pricing",
              },
            ],
            summary:
              "Fly.io で、アプリケーションを複数の地域に配置して動かしてみる。料金の仕組みを先に確かめる。",
            timing: "いつでも",
            title: "Fly.io",
          },
          {
            id: "tm-in-firebase",
            links: [
              {
                label: "Firebase のドキュメント",
                url: "https://firebase.google.com/docs?hl=ja",
              },
              {
                label: "Firebase セキュリティルール",
                url: "https://firebase.google.com/docs/rules?hl=ja",
              },
            ],
            summary:
              "Firebase で、認証やデータベース、ホスティングを組み合わせてアプリケーションを作ってみる。誰がどのデータを読み書きできるかのルールを自分で設計する。",
            timing: "いつでも",
            title: "Firebase",
          },
          {
            id: "tm-in-supabase",
            links: [
              {
                label: "Supabase 公式ドキュメント「Getting Started」",
                url: "https://supabase.com/docs/guides/getting-started",
              },
              {
                label: "Supabase「Row Level Security」",
                url: "https://supabase.com/docs/guides/database/postgres/row-level-security",
              },
            ],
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
            links: [
              {
                label: "GitHub Docs「継続的インテグレーション」",
                url: "https://docs.github.com/ja/actions/get-started/continuous-integration",
              },
            ],
            summary:
              "変更を小さな単位で頻繁に統合し、そのたびに自動でビルドとテストを行う継続的インテグレーションを作ってみる。",
            timing: "コードを公開したら",
            title: "継続的インテグレーション",
          },
          {
            id: "tm-in-cd",
            links: [
              {
                label: "Martin Fowler's Bliki 日本語版「継続的デリバリー」",
                url: "https://bliki-ja.github.io/ContinuousDelivery",
              },
              {
                label: "DORA「Continuous delivery」",
                url: "https://dora.dev/capabilities/continuous-delivery/",
              },
            ],
            summary:
              "必要なときに安全に変更をリリースできる状態を保つ継続的デリバリーと、変更を自動で本番に反映する継続的デプロイの違いを学ぶ。",
            timing: "コードを公開したら",
            title: "継続的デリバリー・デプロイ",
          },
          {
            id: "tm-in-gha",
            links: [
              {
                label: "GitHub Actions のドキュメント",
                url: "https://docs.github.com/ja/actions",
              },
              {
                label:
                  "GitHub Actions「セキュリティで保護された使用に関するリファレンス」",
                url: "https://docs.github.com/ja/actions/reference/security/secure-use",
              },
            ],
            summary:
              "GitHub Actions で、プッシュのたびにテストが走る仕組みを作ってみる。外部のアクションに与える権限を確かめる。",
            timing: "コードを公開したら",
            title: "GitHub Actions",
          },
          {
            id: "tm-in-gitlab-ci",
            links: [
              {
                label:
                  "GitLab「チュートリアル: 初めてのGitLab CI/CDパイプラインを作成して実行する」",
                url: "https://docs.gitlab.com/ja-jp/ci/quick_start/",
              },
            ],
            summary:
              "GitLab CI/CD で、テストとデプロイのパイプラインを作ってみる。GitHub Actions と書き方を比べる。",
            timing: "コードを公開したら",
            title: "GitLab CI/CD",
          },
          {
            id: "tm-in-gitops",
            links: [
              {
                label:
                  "Azure Kubernetes Service 向け GitOps（Microsoft Learn）",
                url: "https://learn.microsoft.com/ja-jp/azure/architecture/example-scenario/gitops-aks/gitops-blueprint-aks",
              },
            ],
            summary:
              "Git に書いた構成を正として、実際の環境をそれに合わせ続ける GitOps の考え方を学ぶ。",
            timing: "Kubernetes に触れたら",
            title: "GitOps",
          },
          {
            id: "tm-in-argocd",
            links: [
              {
                label:
                  "DevelopersIO「ローカル環境でKubernetesクラスタを構築し、Argo CDでGitOpsデプロイを体験してみた」",
                url: "https://dev.classmethod.jp/articles/local-argocd-gitopps/",
              },
              {
                label: "Argo CD 公式ドキュメント「Automated Sync Policy」",
                url: "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/",
              },
            ],
            summary:
              "Argo CD で、Git に書いた構成を Kubernetes に自動で反映させてみる。手で変更したときにどう扱われるかを確かめる。",
            timing: "Kubernetes に触れたら",
            title: "Argo CD",
          },
          {
            id: "tm-in-deploy-strategy",
            links: [
              {
                label: "AWS「デプロイ戦略」（AWS での DevOps の概要）",
                url: "https://docs.aws.amazon.com/ja_jp/whitepapers/latest/introduction-devops-aws/deployment-strategies.html",
              },
              {
                label:
                  "Publickey「Blue-Green Deployment」とは何か、マーチン・ファウラー氏の解説",
                url: "https://www.publickey1.jp/blog/14/blue-green_deployment.html",
              },
            ],
            summary:
              "一部の利用者から順に新しい版を届けるカナリアリリースや、新旧の環境を切り替えるブルーグリーンデプロイなど、変更の影響を限定するデプロイの方法を学ぶ。",
            timing: "コードを公開したら",
            title: "デプロイ戦略",
          },
          {
            id: "ai-rollback",
            links: [
              {
                label:
                  "Google Cloud「ロールバック、段階的なロールアウト、トラフィックの移行」",
                url: "https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration?hl=ja",
              },
            ],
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
            links: [
              {
                label:
                  "Google Cloud「Terraform を使用して Compute Engine VM インスタンスを作成する」",
                url: "https://docs.cloud.google.com/docs/terraform/create-vm-instance?hl=ja",
              },
            ],
            summary:
              "Terraform で、クラウドのリソースをコードに書いて作ってみる。適用する前に、何が作られ、変わり、消されるのかを確認する。",
            timing: "クラウドに慣れたら",
            title: "Terraform",
          },
          {
            id: "tm-in-opentofu",
            links: [
              {
                label: "y-ohgi's blog「OpenTofuことはじめ」",
                url: "https://y-ohgi.blog/entry/2024/12/31/OpenTofu%E3%81%93%E3%81%A8%E3%81%AF%E3%81%98%E3%82%81",
              },
              {
                label: "Terraform使いがOpenTofuについて入門してみる",
                url: "https://blog.masasuzu.net/entry/2025/02/04/185305",
              },
            ],
            summary:
              "Terraform から分かれたオープンソースの OpenTofu で、同じ構成を作ってみる。何が共通していて、なぜ分かれたのかを調べる。",
            timing: "クラウドに慣れたら",
            title: "OpenTofu",
          },
          {
            id: "tm-in-pulumi",
            links: [
              {
                label: "Terraform使いがPulumiに入門しました",
                url: "https://blog.masasuzu.net/entry/2023/12/16/000000",
              },
            ],
            summary:
              "Pulumi で、TypeScript や Python などの普段使う言語でクラウドのリソースを書いてみる。設定用の言語で書く場合との違いを比べる。",
            timing: "クラウドに慣れたら",
            title: "Pulumi",
          },
          {
            id: "tm-in-cdk",
            links: [
              {
                label: "AWS CDK デベロッパーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/cdk/v2/guide/home.html",
              },
              {
                label:
                  "チュートリアル: 最初の AWS CDK アプリを作成する（AWS ドキュメント）",
                url: "https://docs.aws.amazon.com/ja_jp/cdk/v2/guide/hello-world.html",
              },
            ],
            summary:
              "AWS CDK で、プログラミング言語から AWS のリソースを定義してみる。生成される CloudFormation のテンプレートも読んでみる。",
            timing: "クラウドに慣れたら",
            title: "AWS CDK",
          },
          {
            id: "tm-in-cloudformation",
            links: [
              {
                label: "AWS CloudFormation ユーザーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/UserGuide/Welcome.html",
              },
              {
                label: "CloudFormation「変更セットを使用したスタックの更新」",
                url: "https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html",
              },
            ],
            summary:
              "AWS CloudFormation のテンプレートで、AWS のリソースを作ってみる。変更を適用する前に、変更セットで影響を確かめる。",
            timing: "クラウドに慣れたら",
            title: "AWS CloudFormation",
          },
          {
            id: "tm-in-ansible",
            links: [
              {
                label: "Ansible 公式ドキュメント「Getting started」",
                url: "https://docs.ansible.com/projects/ansible/latest/getting_started/index.html",
              },
            ],
            summary:
              "Ansible で、サーバーの設定作業をコードにまとめて実行してみる。何度実行しても同じ状態になる書き方を確かめる。",
            timing: "Linux に慣れたら",
            title: "Ansible",
          },
          {
            id: "tm-in-drift",
            links: [
              {
                label:
                  "Qiita「planとplan -refresh-onlyの結果で、ドリフトを2種類に分類する」",
                url: "https://qiita.com/eureka_/items/40e0b4ced50375a91f62",
              },
              {
                label: "CloudFormation「スタックのドリフトの検出」",
                url: "https://docs.aws.amazon.com/ja_jp/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html",
              },
            ],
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
          "ログ、メトリクス、トレースを組み合わせてシステムの状態や問題を理解することと、利用者が目的を達成できているかまでを観測の対象として捉えることを、案内役と話しながら知る。",
        timing: "公開したものがあれば",
        title: "オブザーバビリティ",
        under: [
          {
            id: "tm-in-logs-metrics-traces",
            links: [
              {
                label: "OpenTelemetry「Observability primer」",
                url: "https://opentelemetry.io/ja/docs/concepts/observability-primer/",
              },
            ],
            summary:
              "出来事を記録するログ、状態や傾向を数値で表すメトリクス、処理のつながりを追うトレースの違いを学ぶ。自分のアプリケーションで、それぞれから何が分かるかを確かめる。",
            timing: "公開したものがあれば",
            title: "ログ・メトリクス・トレース",
          },
          {
            id: "tm-in-otel",
            links: [
              {
                label: "OpenTelemetry 公式ドキュメント",
                url: "https://opentelemetry.io/ja/docs/",
              },
              {
                label: "OpenTelemetry「コレクター」",
                url: "https://opentelemetry.io/ja/docs/collector/",
              },
            ],
            summary:
              "OpenTelemetry で、アプリケーションからテレメトリを生成して送ってみる。保存や可視化は別の道具が担うことを確かめる。",
            timing: "公開したものがあれば",
            title: "OpenTelemetry",
          },
          {
            id: "tm-be-prometheus",
            links: [
              {
                label: "とほほのWWW入門「とほほのPrometheus入門」",
                url: "https://www.tohoho-web.com/ex/prometheus.html",
              },
              {
                label: "Prometheus 公式ドキュメント「Getting started」",
                url: "https://prometheus.io/docs/prometheus/latest/getting_started/",
              },
              {
                label: "Prometheus 公式ドキュメント「Metric and label naming」",
                url: "https://prometheus.io/docs/practices/naming/",
              },
            ],
            summary:
              "Prometheus の公式ドキュメントに沿って、自分のアプリケーションのメトリクスを収集してみる。ラベルの組み合わせが増えると、扱う時系列の数がどう増えるかを確かめる。",
            timing: "公開したものがあれば",
            title: "Prometheus",
          },
          {
            id: "tm-in-grafana",
            links: [
              {
                label:
                  "IIJ Bootcamp「Prometheusでアプリケーションを監視してみよう」",
                url: "https://iij.github.io/bootcamp/cicd_infra/prometheus/",
              },
              {
                label: "Grafana 公式ドキュメント「Get started」",
                url: "https://grafana.com/docs/grafana/latest/fundamentals/getting-started/",
              },
            ],
            summary:
              "Grafana で、集めたメトリクスやログをダッシュボードにして見てみる。何を表示すれば異常に気づけるかを考える。",
            timing: "公開したものがあれば",
            title: "Grafana",
          },
          {
            id: "tm-in-loki",
            links: [
              {
                label:
                  "SIOS Tech Lab「Grafana Loki 入門 (2) Grafana Loki のインストール」",
                url: "https://tech-lab.sios.jp/archives/57693",
              },
            ],
            summary:
              "Loki でログを集めて検索してみる。ログの中身ではなくラベルで絞り込む仕組みを確かめる。",
            timing: "公開したものがあれば",
            title: "Loki",
          },
          {
            id: "tm-in-jaeger",
            links: [
              {
                label: "Jaeger 公式ドキュメント「Getting Started」",
                url: "https://www.jaegertracing.io/docs/latest/getting-started/",
              },
            ],
            summary:
              "Jaeger で、複数の処理やサービスをまたぐトレースを見てみる。どこで時間がかかっているかを確かめる。",
            timing: "公開したものがあれば",
            title: "Jaeger",
          },
          {
            id: "tm-in-sentry",
            links: [
              {
                label: "gihyo.jp「Sentryで始めるエラートラッキング」",
                url: "https://gihyo.jp/article/2024/06/misskey-13",
              },
              {
                label: "Sentry「Breadcrumbs」",
                url: "https://docs.sentry.io/platforms/javascript/enriching-events/breadcrumbs/",
              },
            ],
            summary:
              "Sentry で、アプリケーションで起きたエラーを集めてみる。どの利用者の、どの操作で起きたのかを追えるかを確かめる。",
            timing: "公開したものがあれば",
            title: "Sentry",
          },
          {
            id: "tm-in-datadog",
            links: [
              {
                label: "Datadog 公式ドキュメント「はじめに」",
                url: "https://docs.datadoghq.com/ja/getting_started/",
              },
              {
                label: "Datadog の料金",
                url: "https://www.datadoghq.com/ja/pricing/",
              },
            ],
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
            links: [
              {
                label: "AWS「責任共有モデル」",
                url: "https://aws.amazon.com/jp/compliance/shared-responsibility-model/",
              },
              {
                label: "Microsoft「クラウドにおける共同責任」",
                url: "https://learn.microsoft.com/ja-jp/azure/security/fundamentals/shared-responsibility",
              },
            ],
            summary:
              "クラウドの提供者が守る範囲と、利用者が守る範囲を分ける責任共有モデルを学ぶ。使っているサービスで、自分が責任を持つ範囲を書き出してみる。",
            timing: "クラウドに慣れたら",
            title: "責任共有モデル",
          },
          {
            id: "tm-in-iam",
            links: [
              {
                label: "AWS IAM ユーザーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/introduction.html",
              },
              {
                label: "Google Cloud「IAM の概要」",
                url: "https://docs.cloud.google.com/iam/docs/overview?hl=ja",
              },
            ],
            summary:
              "クラウドで、誰がどのリソースに何をしてよいかを決める IAM を設定してみる。利用者と、プログラムが使う権限を分けて考える。",
            timing: "クラウドに慣れたら",
            title: "IAM",
          },
          {
            id: "ai-least-privilege",
            links: [
              {
                label: "AWS IAM「最小特権のアクセス許可を適用する」",
                url: "https://docs.aws.amazon.com/ja_jp/IAM/latest/UserGuide/best-practices.html#grant-least-privilege",
              },
            ],
            summary:
              "クラウドのアカウントや API キー、エージェントに渡す権限を、作業に要る分だけに絞ってみる。誤った操作や漏洩が起きたときに、壊せる範囲が狭くなることを確かめる。",
            timing: "クラウドやエージェントを使ったら",
            title: "最小権限",
          },
          {
            id: "tm-in-secrets",
            links: [
              {
                label: "GitHub Docs「GitHub Actions でのシークレットの使用」",
                url: "https://docs.github.com/ja/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets",
              },
              {
                label: "GitHub「シークレット スキャン」",
                url: "https://docs.github.com/ja/code-security/concepts/secret-security/secret-scanning",
              },
            ],
            summary:
              "パスワードや API キーをコードに書かず、シークレット管理の仕組みに保存して使ってみる。誤って公開したときにどうするかも考える。",
            timing: "クラウドに慣れたら",
            title: "シークレット管理",
          },
          {
            id: "tm-in-network-isolation",
            links: [
              {
                label: "Amazon VPC「セキュリティグループ」",
                url: "https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/vpc-security-groups.html",
              },
              {
                label: "Google Cloud「VPC ファイアウォール ルール」",
                url: "https://docs.cloud.google.com/firewall/docs/firewalls?hl=ja",
              },
            ],
            summary:
              "外部から届く通信と内部だけで使う通信を分け、必要なものだけを公開するネットワーク分離を設定してみる。",
            timing: "クラウドに慣れたら",
            title: "ネットワーク分離",
          },
          {
            id: "tm-in-encryption-kms",
            links: [
              {
                label: "AWS KMS デベロッパーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/kms/latest/developerguide/overview.html",
              },
              {
                label: "Google Cloud「Cloud KMS の概要」",
                url: "https://docs.cloud.google.com/kms/docs/key-management-service?hl=ja",
              },
            ],
            summary:
              "保存するデータや通信を暗号化し、その鍵を鍵管理サービスで扱ってみる。暗号化していても、アクセス制御が別に必要なことを確かめる。",
            timing: "クラウドに慣れたら",
            title: "暗号化・鍵管理",
          },
          {
            id: "tm-in-waf-ddos",
            links: [
              {
                label: "Cloudflare Learning Center「WAF とは？」",
                url: "https://www.cloudflare.com/ja-jp/learning/ddos/glossary/web-application-firewall-waf/",
              },
              {
                label: "Cloudflare Learning Center「DDoS 攻撃とは？」",
                url: "https://www.cloudflare.com/ja-jp/learning/ddos/what-is-a-ddos-attack/",
              },
            ],
            summary:
              "不正なリクエストを遮る WAF と、大量の通信から守る DDoS 対策を学ぶ。それぞれが何から守り、何からは守らないのかを考える。",
            timing: "クラウドに慣れたら",
            title: "WAF・DDoS対策",
          },
          {
            id: "tm-in-audit-log",
            links: [
              {
                label: "AWS CloudTrail ユーザーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
              },
              {
                label: "Google Cloud「Cloud Audit Logs」",
                url: "https://docs.cloud.google.com/logging/docs/audit?hl=ja",
              },
            ],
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
          "信頼性と費用のトレードオフ、障害を前提とした検知・復旧・学習、作ったものを維持し、改善し、ときには安全に終わらせることの意味を、案内役と話しながら知る。",
        timing: "公開したものがあれば",
        title: "SRE",
        under: [
          {
            id: "tm-in-sli-slo-sla",
            links: [
              {
                label:
                  "Google Cloud「SRE の基本（2021 年版）: SLI、SLA、SLO の比較」",
                url: "https://cloud.google.com/blog/ja/products/devops-sre/sre-fundamentals-sli-vs-slo-vs-sla",
              },
            ],
            summary:
              "信頼性を測る指標（SLI）、目標（SLO）、利用者との約束（SLA）の違いを学ぶ。自分のサービスで、何を測ればよいかを考える。",
            timing: "公開したものがあれば",
            title: "SLI・SLO・SLA",
          },
          {
            id: "tm-in-error-budget",
            links: [
              {
                label:
                  "Google Cloud「サービスのモニタリングにおけるコンセプト」",
                url: "https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring?hl=ja",
              },
              {
                label: "Google SRE Workbook「Error Budget Policy」",
                url: "https://sre.google/workbook/error-budget-policy/",
              },
            ],
            summary:
              "SLO から許容できる障害の量を決めるエラーバジェットを学ぶ。信頼性と新しい変更の速さをどう釣り合わせるかを考える。",
            timing: "公開したものがあれば",
            title: "エラーバジェット",
          },
          {
            id: "tm-in-redundancy-ha",
            links: [
              {
                label: "AWS Well-Architected「信頼性の柱」",
                url: "https://docs.aws.amazon.com/ja_jp/wellarchitected/latest/reliability-pillar/welcome.html",
              },
            ],
            summary:
              "一部が止まってもサービスを続けられるように、構成要素を複数用意する冗長化を学ぶ。切り替えが本当に動くかを確かめる方法を考える。",
            timing: "公開したものがあれば",
            title: "冗長化・高可用性",
          },
          {
            id: "tm-in-scaling",
            links: [
              {
                label: "Amazon EC2 Auto Scaling ユーザーガイド",
                url: "https://docs.aws.amazon.com/ja_jp/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html",
              },
              {
                label: "The Twelve-Factor App「VIII. 並行性」",
                url: "https://12factor.net/ja/concurrency",
              },
            ],
            summary:
              "利用者の増加に合わせて処理能力を増やすスケーリングを学ぶ。サーバーを大きくする方法と、台数を増やす方法を比べる。",
            timing: "公開したものがあれば",
            title: "スケーリング",
          },
          {
            id: "tm-in-backup-dr",
            links: [
              {
                label: "AWS「災害対策（DR）のアーキテクチャ」ホワイトペーパー",
                url: "https://docs.aws.amazon.com/ja_jp/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html",
              },
            ],
            summary:
              "バックアップを取り、そこから実際に復旧してみる。データセンターごと使えなくなったときの災害復旧も考える。",
            timing: "公開したものがあれば",
            title: "バックアップ・災害復旧",
          },
          {
            id: "tm-in-rto-rpo",
            links: [
              {
                label: "AWS「事業継続計画 (BCP)」（RTO と RPO の説明）",
                url: "https://docs.aws.amazon.com/ja_jp/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html",
              },
            ],
            summary:
              "どれだけの時間で復旧するか（RTO）と、どの時点までのデータを失ってもよいか（RPO）を学ぶ。自分のサービスで、それぞれの目標を決めてみる。",
            timing: "公開したものがあれば",
            title: "RTO・RPO",
          },
          {
            id: "tm-in-incident",
            links: [
              {
                label: "PagerDuty Incident Response Documentation 日本語版",
                url: "https://ueokande.github.io/incident-response-docs-ja/",
              },
              {
                label: "Google Cloud「インシデントと問題を管理する」",
                url: "https://docs.cloud.google.com/architecture/framework/operational-excellence/manage-incidents-and-problems?hl=ja",
              },
              {
                label: "danluu/post-mortems（公開ポストモーテム集）",
                url: "https://github.com/danluu/post-mortems",
              },
            ],
            summary:
              "サービスが止まったときに、影響の確認、復旧、原因の調査をどう進めるのかを学ぶ。公開されている障害報告を読んでみる。",
            timing: "公開したものがあれば",
            title: "インシデント対応",
          },
          {
            id: "tm-in-postmortem",
            links: [
              {
                label:
                  "PagerDuty Incident Response Documentation 日本語版「ポストモーテムプロセス」",
                url: "https://ueokande.github.io/incident-response-docs-ja/after/post_mortem_process/",
              },
              {
                label: "danluu/post-mortems（公開ポストモーテム集）",
                url: "https://github.com/danluu/post-mortems",
              },
            ],
            summary:
              "障害の経緯と原因、再発を防ぐための改善を、個人を責めない形でまとめるポストモーテムを学ぶ。公開されているポストモーテムを読んでみる。",
            timing: "公開したものがあれば",
            title: "ポストモーテム",
          },
          {
            id: "tm-in-chaos",
            links: [
              {
                label: "Principles of Chaos Engineering",
                url: "https://principlesofchaos.org/ja/",
              },
            ],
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
        summary:
          "クラウドを使い始めた理由と使い続ける理由は同じとは限らず、技術選定を変化する条件の中で見直すことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "クラウドに残る理由",
      },
      {
        id: "tm-in-fewer-failover-parts",
        lines: TECH_LESSON_LINES["tm-in-fewer-failover-parts"],
        summary:
          "障害のときにだけ動かす仕組みを足すことだけでなく、障害のあとに動かさなければならないもの自体を減らすことにも価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "障害時に仕事を増やさない",
      },
      {
        id: "tm-in-fail-small",
        lines: TECH_LESSON_LINES["tm-in-fail-small"],
        summary:
          "変更を速く届けられる仕組みは誤った変更も速く届けることと、失敗の影響を小さな範囲に留める構造の考え方を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "小さく失敗する",
      },
      {
        id: "tm-in-recovery-reliability",
        lines: TECH_LESSON_LINES["tm-in-recovery-reliability"],
        summary:
          "障害から復旧できたことと同じ障害に耐えられるようになったことは異なり、仕組みや資源の配分を変えてその結果まで確かめることが障害から学ぶことであることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "復旧で終わらない",
      },
      {
        id: "tm-in-ownership",
        lines: TECH_LESSON_LINES["tm-in-ownership"],
        summary:
          "運用を専門家に任せる分業が、変更した人が変更の結果を知る機会を失わせることがあり、変更の結果を次の設計に反映できる立場が要ることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "運用は他人事ではない",
      },
      {
        id: "tm-in-platform-users",
        lines: TECH_LESSON_LINES["tm-in-platform-users"],
        summary:
          "プラットフォームエンジニアリングでは、基盤の高度さではなく、その上で働く開発者の仕事がどう変わったかで価値を判断することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "開発者も利用者である",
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
            links: [
              {
                label: "線形代数のエッセンス（3Blue1BrownJapan）",
                url: "https://www.youtube.com/playlist?list=PL5WufEA7WHQGX7Su06JzbPDXUQGOd0wlq",
              },
              {
                label: "Dive into Deep Learning 日本語版「線形代数」",
                url: "https://ja.d2l.ai/chapter_preliminaries/linear-algebra.html",
              },
            ],
            summary:
              "ベクトルと行列の計算を学ぶ。たくさんの数値をまとめて扱う機械学習の計算が、行列で書けることを確かめる。",
            timing: "いつでも",
            title: "線形代数",
          },
          {
            id: "tm-ai-calculus",
            links: [
              {
                label: "Chainer チュートリアル「微分の基礎」",
                url: "https://tutorials.chainer.org/ja/04_Basics_of_Differential.html",
              },
              {
                label: "Dive into Deep Learning 日本語版「微分積分」",
                url: "https://ja.d2l.ai/chapter_preliminaries/calculus.html",
              },
            ],
            summary:
              "微分を使って、値を少し変えたときに結果がどれだけ変わるのかを求める。モデルが誤差を小さくする方向を、どう見つけているのかが分かる。",
            timing: "いつでも",
            title: "微分積分",
          },
          {
            id: "tm-ai-stats",
            links: [
              {
                label: "統計学の時間（統計WEB）",
                url: "https://bellcurve.jp/statistics/course/",
              },
              {
                label: "Seeing Theory",
                url: "https://seeing-theory.brown.edu/",
              },
            ],
            summary:
              "平均やばらつき、確率分布、一部のデータから全体を推し量る考え方のような、確率と統計の基本を、入門書や講義で学ぶ。機械学習では、最尤推定やベイズ推定、統計モデルとして使われる。調査結果やデータを読むときには、サンプルサイズや偏り、統計的に有意な差が実際に意味のある差なのかを確かめ、不確かさを踏まえて判断する手がかりになる。",
            timing: "いつでも",
            title: "確率・統計",
          },
          {
            id: "tm-ai-optimization",
            links: [
              {
                label: "Dive into Deep Learning 日本語版「最適化アルゴリズム」",
                url: "https://ja.d2l.ai/chapter_optimization/index.html",
              },
              {
                label: "Dive into Deep Learning 日本語版「制約付き最適化」",
                url: "https://ja.d2l.ai/chapter_mdl-optimization/mdl-constrained-optimization-duality.html",
              },
            ],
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
        links: [
          {
            label: "東京大学 Pythonプログラミング入門「pandasライブラリ」",
            url: "https://utokyo-ipp.github.io/7/7-1.html",
          },
          {
            label: "Kaggle Learn「Data Cleaning」",
            url: "https://www.kaggle.com/learn/data-cleaning",
          },
        ],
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
            links: [
              {
                label: "Google「機械学習集中講座」",
                url: "https://developers.google.com/machine-learning/crash-course?hl=ja",
              },
              {
                label:
                  "東京大学 Pythonプログラミング入門「scikit-learnライブラリ」",
                url: "https://utokyo-ipp.github.io/7/7-2.html",
              },
            ],
            summary:
              "正解のついたデータから、入力と出力の関係を学ぶ教師あり学習を学ぶ。分類と回帰の違いを、簡単なデータで確かめる。",
            timing: "データを扱えるようになったら",
            title: "教師あり学習",
          },
          {
            id: "tm-ai-unsupervised",
            links: [
              {
                label:
                  "東京大学 Pythonプログラミング入門「scikit-learnライブラリ」",
                url: "https://utokyo-ipp.github.io/7/7-2.html",
              },
            ],
            summary:
              "正解のないデータから、構造やまとまりを見つける教師なし学習を学ぶ。見つかったまとまりに、どんな意味があるかを考える。",
            timing: "データを扱えるようになったら",
            title: "教師なし学習",
          },
          {
            id: "tm-ai-self-supervised",
            links: [
              {
                label: "Hugging Face LLM Course「マスク言語モデルの微調整」",
                url: "https://huggingface.co/learn/llm-course/ja/chapter7/3",
              },
              {
                label:
                  "Self-supervised learning: The dark matter of intelligence（Meta AI）",
                url: "https://ai.meta.com/blog/self-supervised-learning-the-dark-matter-of-intelligence/",
              },
            ],
            summary:
              "データの一部を隠して残りから当てるなど、データそのものから学習の課題を作る自己教師あり学習を学ぶ。大規模なモデルの事前学習とのつながりを調べる。",
            timing: "機械学習を試したら",
            title: "自己教師あり学習",
          },
          {
            id: "tm-ai-rl",
            links: [
              {
                label: "慶應義塾大学 情報基礎２「人工知能を育てよう」",
                url: "https://takashihattori.github.io/sfc-fit2-rl/",
              },
              {
                label: "Gymnasium 公式ドキュメント",
                url: "https://gymnasium.farama.org/",
              },
            ],
            summary:
              "試行錯誤の結果から、よい行動を学ぶ強化学習を、簡単なゲームで試してみる。報酬の決め方で、学ぶ行動が変わることを確かめる。",
            timing: "いつでも",
            title: "強化学習",
          },
          {
            id: "tm-ai-linear-logistic",
            links: [
              {
                label: "Google 機械学習集中講座「線形回帰」",
                url: "https://developers.google.com/machine-learning/crash-course/linear-regression?hl=ja",
              },
              {
                label: "Google 機械学習集中講座「ロジスティック回帰」",
                url: "https://developers.google.com/machine-learning/crash-course/logistic-regression?hl=ja",
              },
            ],
            summary:
              "線形回帰とロジスティック回帰でモデルを作ってみる。それぞれの係数から、何が予測に効いているかを読み取る。",
            timing: "データを扱えるようになったら",
            title: "線形回帰・ロジスティック回帰",
          },
          {
            id: "tm-ai-tree-forest",
            links: [
              {
                label: "Google「Decision Forests」コース",
                url: "https://developers.google.com/machine-learning/decision-forests?hl=ja",
              },
              {
                label: "scikit-learn「Decision Trees」",
                url: "https://scikit-learn.org/stable/modules/tree.html",
              },
            ],
            summary:
              "決定木とランダムフォレストでモデルを作ってみる。木の分かれ方から、予測の根拠をたどれることを確かめる。",
            timing: "機械学習を試したら",
            title: "決定木・ランダムフォレスト",
          },
          {
            id: "tm-ai-gbdt",
            links: [
              {
                label:
                  "Google Decision Forests「Gradient boosted decision trees」",
                url: "https://developers.google.com/machine-learning/decision-forests/intro-to-gbdt?hl=ja",
              },
              {
                label: "LightGBM 公式ドキュメント",
                url: "https://lightgbm.readthedocs.io/",
              },
            ],
            summary:
              "勾配ブースティングで表形式のデータを学習させてみる。深層学習よりも少ない計算で高い性能が出る場面があることを確かめる。",
            timing: "機械学習を試したら",
            title: "勾配ブースティング",
          },
          {
            id: "tm-ai-clustering",
            links: [
              {
                label: "Google「クラスタリング」コース",
                url: "https://developers.google.com/machine-learning/clustering?hl=ja",
              },
              {
                label:
                  "東京大学 Pythonプログラミング入門「scikit-learnライブラリ」",
                url: "https://utokyo-ipp.github.io/7/7-2.html",
              },
            ],
            summary:
              "k-means などのクラスタリングで、データを似たもの同士のまとまりに分けてみる。まとまりの数をどう決めるかを考える。",
            timing: "機械学習を試したら",
            title: "クラスタリング",
          },
          {
            id: "tm-ai-dim-reduction",
            links: [
              {
                label: "Qiita「pythonで主成分分析（情報Ⅱ 教員研修用教材）」",
                url: "https://qiita.com/ereyester/items/b78b22a76a8f50006880",
              },
              {
                label:
                  "Setosa「Principal Component Analysis Explained Visually」",
                url: "https://setosa.io/ev/principal-component-analysis/",
              },
            ],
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
          "深層学習ではデータの特徴の表現そのものを学習できることと、特徴を直接設計することから、ネットワーク、データ、損失関数など、特徴を学習するための仕組みを設計することへと判断の対象が移ったことを、案内役と話しながら知る。",
        timing: "機械学習を試したら",
        title: "深層学習",
        under: [
          {
            id: "tm-ai-nn",
            links: [
              {
                label: "Google 機械学習集中講座「ニューラル ネットワーク」",
                url: "https://developers.google.com/machine-learning/crash-course/neural-networks?hl=ja",
              },
              {
                label: "TensorFlow Playground",
                url: "https://playground.tensorflow.org/",
              },
            ],
            summary:
              "小さなニューラルネットワークを自分で組み立て、簡単なデータを学習させてみる。層やユニットの数を変えると結果がどう変わるかを確かめる。",
            timing: "機械学習を試したら",
            title: "ニューラルネットワーク",
          },
          {
            id: "tm-ai-activation-loss",
            links: [
              {
                label: "Google 機械学習集中講座「活性化関数」",
                url: "https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions?hl=ja",
              },
              {
                label: "Google 機械学習集中講座「損失」",
                url: "https://developers.google.com/machine-learning/crash-course/linear-regression/loss?hl=ja",
              },
            ],
            summary:
              "ニューラルネットワークに非線形性を与える活性化関数と、誤差の大きさを測る損失関数を学ぶ。損失関数の選び方で、学習する内容が変わることを確かめる。",
            timing: "深層学習を試したら",
            title: "活性化関数・損失関数",
          },
          {
            id: "tm-ai-backprop",
            links: [
              {
                label: "Chainer チュートリアル「ニューラルネットワークの基礎」",
                url: "https://tutorials.chainer.org/ja/13_Basics_of_Neural_Networks.html",
              },
              {
                label: "Dive into Deep Learning 日本語版「誤差逆伝播法」",
                url: "https://ja.d2l.ai/chapter_multilayer-perceptrons/backprop.html",
              },
            ],
            summary:
              "出力の誤差から各パラメータの勾配を求める誤差逆伝播の仕組みを学ぶ。小さなネットワークで、勾配を手で計算してみる。",
            timing: "深層学習を試したら",
            title: "誤差逆伝播",
          },
          {
            id: "tm-ai-cnn",
            links: [
              {
                label: "TensorFlow「畳み込みニューラルネットワーク」",
                url: "https://www.tensorflow.org/tutorials/images/cnn?hl=ja",
              },
              {
                label: "CNN Explainer",
                url: "https://poloclub.github.io/cnn-explainer/",
              },
            ],
            summary:
              "画像の局所的なパターンを捉える畳み込みニューラルネットワーク（CNN）で、画像を分類してみる。",
            timing: "深層学習を試したら",
            title: "CNN",
          },
          {
            id: "tm-ai-rnn-lstm",
            links: [
              {
                label:
                  "LSTMネットワークの概要（Christopher Olah の記事の日本語訳）",
                url: "https://qiita.com/KojiOhki/items/89cd7b69a8a6239d67ca",
              },
              {
                label:
                  "Dive into Deep Learning 日本語版「ゲート付きリカレントネットワーク」",
                url: "https://ja.d2l.ai/chapter_recurrent-modern/lstm.html",
              },
            ],
            summary:
              "順番のあるデータを扱う RNN と、長い依存関係を扱いやすくした LSTM を学ぶ。Transformer との違いを比べる。",
            timing: "深層学習を試したら",
            title: "RNN・LSTM",
          },
          {
            id: "tm-ai-transformer",
            links: [
              {
                label:
                  "イラストでみるTransformer（The Illustrated Transformer の日本語訳）",
                url: "https://tips-memo.com/translation-jayalmmar-transformer",
              },
              {
                label: "Transformer Explainer",
                url: "https://poloclub.github.io/transformer-explainer/",
              },
            ],
            summary:
              "多くの生成AIの土台になっている Transformer の仕組みを学ぶ。文章のどの部分に注目して次の言葉を決めているのかを調べる。",
            timing: "深層学習を試したら",
            title: "Transformer",
          },
          {
            id: "tm-ai-transfer",
            links: [
              {
                label: "TensorFlow「転移学習とファインチューニング」",
                url: "https://www.tensorflow.org/tutorials/images/transfer_learning?hl=ja",
              },
              {
                label: "Hugging Face「ファインチューニング」",
                url: "https://huggingface.co/docs/transformers/ja/training",
              },
            ],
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
            links: [
              {
                label:
                  "東京大学 Pythonプログラミング入門「scikit-learnライブラリ」",
                url: "https://utokyo-ipp.github.io/7/7-2.html",
              },
              {
                label: "scikit-learn MOOC",
                url: "https://inria.github.io/scikit-learn-mooc/",
              },
            ],
            summary:
              "scikit-learn で、データの分割、学習、評価までを一通り行ってみる。さまざまなアルゴリズムを同じ書き方で試せることを確かめる。",
            timing: "いつでも",
            title: "scikit-learn",
          },
          {
            id: "tm-ai-pytorch",
            links: [
              {
                label: "PyTorchチュートリアル（日本語翻訳版）「PyTorch入門」",
                url: "https://yutaroogawa.github.io/pytorch_tutorials_jp/",
              },
            ],
            summary:
              "PyTorch で、小さなニューラルネットワークを作って学習させてみる。計算を一行ずつ確かめながら書ける作りに触れられる。",
            timing: "いつでも",
            title: "PyTorch",
          },
          {
            id: "tm-ai-tensorflow",
            links: [
              {
                label: "TensorFlow 公式チュートリアル",
                url: "https://www.tensorflow.org/tutorials?hl=ja",
              },
              {
                label: "LiteRT（旧 TensorFlow Lite）",
                url: "https://developers.google.com/edge/litert",
              },
              {
                label: "TensorFlow.js",
                url: "https://www.tensorflow.org/js?hl=ja",
              },
            ],
            summary:
              "TensorFlow で、小さなニューラルネットワークを作って学習させてみる。学習したモデルを、スマートフォンやブラウザで動かす道具もそろっていることを確かめる。",
            timing: "いつでも",
            title: "TensorFlow",
          },
          {
            id: "tm-ai-jax",
            links: [
              {
                label: "Turing「今こそはじめるJAX/Flax入門 Part 1」",
                url: "https://zenn.dev/turing_motors/articles/4a7e80c4a47b65",
              },
            ],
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
          "現実の問題を機械学習で扱えるように表現することと、何を予測し、どの程度の誤りを許容するかは、その予測を用いて何を判断するのかによって変わることを、案内役と話しながら知る。",
        timing: "機械学習を試したら",
        title: "応用領域",
        under: [
          {
            id: "tm-ai-vision",
            links: [
              {
                label: "TensorFlow 公式チュートリアル「画像の分類」",
                url: "https://www.tensorflow.org/tutorials/images/classification?hl=ja",
              },
              {
                label: "Ultralytics YOLO 公式ドキュメント（日本語）",
                url: "https://docs.ultralytics.com/ja/",
              },
            ],
            summary:
              "画像に写っている物を見分けたり、位置を見つけたりするモデルを動かしてみる。写り方が変わると結果がどう変わるのかを確かめる。",
            timing: "いつでも",
            title: "コンピュータビジョン",
          },
          {
            id: "tm-ai-nlp",
            links: [
              {
                label: "Hugging Face LLM Course「Transformersで何ができる？」",
                url: "https://huggingface.co/learn/llm-course/ja/chapter1/3",
              },
              {
                label: "言語処理100本ノック 2025",
                url: "https://nlp100.github.io/2025/ja/",
              },
            ],
            summary:
              "文章を分類したり、要約したりするモデルを動かしてみる。コンピュータが言葉をどのように数値として扱っているのかを調べる。",
            timing: "いつでも",
            title: "自然言語処理",
          },
          {
            id: "tm-ai-speech",
            links: [
              {
                label:
                  "gihyo.jp「Pythonで音声認識モデルWhisperを使って文字起こし」",
                url: "https://gihyo.jp/article/2024/12/monthly-python-2412",
              },
              {
                label: "Hugging Face「テキスト読み上げ」",
                url: "https://huggingface.co/docs/transformers/ja/tasks/text-to-speech",
              },
            ],
            summary:
              "音声を文字に起こすモデルと、文字から音声を作るモデルを動かしてみる。雑音や話し方の違いで結果がどう変わるのかを確かめる。",
            timing: "いつでも",
            title: "音声認識・音声合成",
          },
          {
            id: "tm-ai-recommend",
            links: [
              {
                label: "Google「レコメンデーション システム」コース",
                url: "https://developers.google.com/machine-learning/recommendation?hl=ja",
              },
            ],
            summary:
              "利用者の行動の記録から、好みに合いそうな商品や記事を選ぶ仕組みを作ってみる。普段使っているサービスのおすすめが、どう決まっているのかを考える。",
            timing: "いつでも",
            title: "推薦システム",
          },
          {
            id: "tm-ai-forecast",
            links: [
              {
                label: "予測: 原理と実践 第3版（Hyndman, Athanasopoulos）",
                url: "https://otexts.com/fppjp/",
              },
            ],
            summary:
              "過去のデータから将来の値を予測する時系列予測を試す。季節による変動や、予測の不確かさをどう扱うかを考える。",
            timing: "いつでも",
            title: "時系列予測",
          },
          {
            id: "tm-ai-anomaly",
            links: [
              {
                label: "scikit-learn「Novelty and Outlier Detection」",
                url: "https://scikit-learn.org/stable/modules/outlier_detection.html",
              },
            ],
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
            links: [
              {
                label: "Google 機械学習集中講座「大規模言語モデルの概要」",
                url: "https://developers.google.com/machine-learning/crash-course/llm?hl=ja",
              },
              {
                label: "Prompt Engineering Guide（日本語）",
                url: "https://www.promptingguide.ai/jp",
              },
              {
                label: "Gemini API「Getting started」",
                url: "https://aistudio.google.com/docs/get-started?hl=ja",
              },
            ],
            summary:
              "大規模言語モデルを API や手元の環境で動かしてみる。指示の書き方によって、答えがどう変わるのかを確かめる。",
            timing: "いつでも",
            title: "大規模言語モデル",
          },
          {
            id: "tm-ai-tokenization",
            links: [
              {
                label: "Hugging Face LLM Course「トークナイザ」",
                url: "https://huggingface.co/learn/llm-course/ja/chapter2/4",
              },
              {
                label: "Tiktokenizer",
                url: "https://tiktokenizer.vercel.app/",
              },
            ],
            summary:
              "文章をモデルが扱う単位（トークン）に分けるトークナイゼーションを学ぶ。同じ文章でも、言語によってトークンの数がどう違うかを確かめる。",
            timing: "いつでも",
            title: "トークナイゼーション",
          },
          {
            id: "tm-ai-embedding",
            links: [
              {
                label: "Google 機械学習集中講座「エンベディング」",
                url: "https://developers.google.com/machine-learning/crash-course/embeddings?hl=ja",
              },
              {
                label: "Qiita「テキスト埋め込みモデル Ruri を使ってみる」",
                url: "https://qiita.com/7shi/items/90c745833c7839e38c03",
              },
            ],
            summary:
              "文章や画像をベクトルとして表す埋め込み表現を作ってみる。似た意味のものが近いベクトルになるかを確かめる。",
            timing: "いつでも",
            title: "埋め込み表現（Embedding）",
          },
          {
            id: "tm-ai-pre-post-training",
            links: [
              {
                label:
                  "Zenn「LLMの学習データの違い（事前学習・SFT・RLHF・DPO・RLVR）」",
                url: "https://zenn.dev/podtech/articles/1c755a018de672",
              },
              {
                label:
                  "Hugging Face LLM Course「Transformersの仕組みについて」",
                url: "https://huggingface.co/learn/llm-course/ja/chapter1/4",
              },
            ],
            summary:
              "大量のデータで一般的な能力を学ぶ事前学習と、その後に用途に合わせて調整する事後学習の違いを学ぶ。モデルの能力がどの段階で身につくのかを調べる。",
            timing: "深層学習を試したら",
            title: "事前学習・事後学習",
          },
          {
            id: "tm-ai-image",
            links: [
              {
                label:
                  "Zenn「ゼロから理解する拡散モデル① DDPMの数理とPytorch実装」",
                url: "https://zenn.dev/dxclab/articles/bc9e25dcf984bc",
              },
              {
                label: "Diffusers 公式ドキュメント（日本語）",
                url: "https://huggingface.co/docs/diffusers/ja/index",
              },
            ],
            summary:
              "文章から画像を作るモデルを動かしてみる。ノイズから少しずつ画像を作り出す仕組みを学ぶ。",
            timing: "いつでも",
            title: "画像生成モデル",
          },
          {
            id: "tm-ai-multimodal",
            links: [
              {
                label: "Hugging Face「画像・テキストからテキストへ」",
                url: "https://huggingface.co/docs/transformers/ja/tasks/image_text_to_text",
              },
            ],
            summary:
              "画像や音声と文章を一緒に扱うマルチモーダルモデルを動かしてみる。画像についての質問にどこまで答えられるかを確かめる。",
            timing: "いつでも",
            title: "マルチモーダルモデル",
          },
          {
            id: "tm-ai-rag",
            links: [
              {
                label:
                  "Qiita「Ollama + 埋め込みでローカル RAG を最小構成で作ってみた」",
                url: "https://qiita.com/hono_ai_labho/items/c9a40e481d4dd9c76fa5",
              },
              {
                label: "Prompt Engineering Guide「RAG」",
                url: "https://www.promptingguide.ai/jp/techniques/rag",
              },
            ],
            summary:
              "手元の文書から関係する部分を探し、言語モデルに渡して答えさせる RAG を作ってみる。根拠のある答えを返させる工夫を知る。",
            timing: "大規模言語モデルを使ったら",
            title: "RAG",
          },
          {
            id: "tm-ai-finetune",
            links: [
              {
                label: "Hugging Face PEFT「クイックツアー」",
                url: "https://huggingface.co/docs/peft/ja/quicktour",
              },
              {
                label:
                  "LoRA: Low-Rank Adaptation of Large Language Models（論文）",
                url: "https://arxiv.org/abs/2106.09685",
              },
            ],
            summary:
              "学習済みのモデルに、自分で用意したデータを追加で学習させてみる。少ないデータでも、目的に合った答え方に変えられることを確かめる。",
            timing: "大規模言語モデルを使ったら",
            title: "ファインチューニング・LoRA",
          },
          {
            id: "tm-ai-preference",
            links: [
              {
                label:
                  "CyberAgent Developers Blog「LLMアライメント。２つの世界線」",
                url: "https://developers.cyberagent.co.jp/blog/archives/53080/",
              },
              {
                label: "Direct Preference Optimization（論文）",
                url: "https://arxiv.org/abs/2305.18290",
              },
            ],
            summary:
              "人間の好みに沿う答えを返すようにモデルを調整する選好最適化（RLHF や DPO など）を学ぶ。何を好ましいとするかを誰が決めているのかを考える。",
            timing: "大規模言語モデルを使ったら",
            title: "選好最適化（RLHF・DPOなど）",
          },
          {
            id: "tm-ai-hf-transformers",
            links: [
              {
                label: "Hugging Face Transformers 公式ドキュメント（日本語）",
                url: "https://huggingface.co/docs/transformers/ja/index",
              },
              {
                label: "Hugging Face「Model Cards」（日本語）",
                url: "https://huggingface.co/docs/hub/ja/model-cards",
              },
            ],
            summary:
              "Hugging Face Transformers で、公開されている学習済みモデルを読み込んで動かしてみる。モデルカードから、学習データや制約を確かめる。",
            timing: "いつでも",
            title: "Hugging Face Transformers",
          },
          {
            id: "tm-ai-agent",
            links: [
              {
                label:
                  "Claude のドキュメント「チュートリアル：ツールを使用するエージェントを構築する」",
                url: "https://platform.claude.com/docs/ja/agents-and-tools/tool-use/build-a-tool-using-agent",
              },
              {
                label: "Building effective agents（Anthropic）",
                url: "https://www.anthropic.com/research/building-effective-agents",
              },
            ],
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
            links: [
              {
                label: "Google 機械学習集中講座「データセットの分割」",
                url: "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets?hl=ja",
              },
            ],
            summary:
              "データを学習用、検証用、テスト用に分け、それぞれの役割を学ぶ。テスト用のデータを何度も見て調整すると何が起きるかを考える。",
            timing: "機械学習を試したら",
            title: "学習・検証・テストデータ",
          },
          {
            id: "tm-ai-overfit",
            links: [
              {
                label: "Google 機械学習集中講座「過学習」",
                url: "https://developers.google.com/machine-learning/crash-course/overfitting?hl=ja",
              },
            ],
            summary:
              "学習データにだけ合いすぎる過学習と、新しいデータへの強さである汎化性能を学ぶ。学習データと検証データの性能の差を確かめる。",
            timing: "機械学習を試したら",
            title: "過学習・汎化性能",
          },
          {
            id: "tm-ai-regularization",
            links: [
              {
                label: "Google 機械学習集中講座「L2 正則化」",
                url: "https://developers.google.com/machine-learning/crash-course/overfitting/regularization?hl=ja",
              },
              {
                label:
                  "TensorFlow 公式チュートリアル「過学習と学習不足について知る」",
                url: "https://www.tensorflow.org/tutorials/keras/overfit_and_underfit?hl=ja",
              },
            ],
            summary:
              "過学習を抑える正則化を試す。正則化の強さを変えると、学習データと検証データの性能がどう変わるかを確かめる。",
            timing: "機械学習を試したら",
            title: "正則化",
          },
          {
            id: "tm-ai-cv",
            links: [
              {
                label:
                  "Helve Tech Blog「Scikit-learnのStratifiedKFoldクラスによる交差検証」",
                url: "https://helve-blog.com/posts/python/sklearn-cross-validation/",
              },
              {
                label: "scikit-learn「Cross-validation」",
                url: "https://scikit-learn.org/stable/modules/cross_validation.html",
              },
            ],
            summary:
              "データを何通りかに分けて評価を繰り返す交差検証を行ってみる。一度だけ分けた場合と、評価のばらつきを比べる。",
            timing: "機械学習を試したら",
            title: "交差検証",
          },
          {
            id: "tm-ai-metrics",
            links: [
              {
                label: "Google 機械学習集中講座「分類: 精度、再現率、適合率」",
                url: "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=ja",
              },
              {
                label: "TensorFlow 公式チュートリアル「不均衡データの分類」",
                url: "https://www.tensorflow.org/tutorials/structured_data/imbalanced_data?hl=ja",
              },
            ],
            summary:
              "正解率、適合率、再現率、F 値などの評価指標を学ぶ。データの偏りがあるとき、正解率だけでは何が見えなくなるかを確かめる。",
            timing: "機械学習を試したら",
            title: "評価指標",
          },
          {
            id: "tm-ai-baseline",
            links: [
              {
                label: "Rules of Machine Learning（Google）",
                url: "https://developers.google.com/machine-learning/guides/rules-of-ml?hl=ja",
              },
              {
                label:
                  "まずは蝋の翼から。「テキトーに予測したベースラインを作成するDummyClassifierとDummyRegressorを試す」",
                url: "https://knknkn.hatenablog.com/entry/2020/06/04/212516",
              },
            ],
            summary:
              "新しいモデルを、機械学習を使わない方法や単純なモデルと比べてみる。差がどれだけあれば導入する価値があるかを考える。",
            timing: "機械学習を試したら",
            title: "ベースラインとの比較",
          },
          {
            id: "tm-ai-leak",
            links: [
              {
                label:
                  "セールスアナリティクス「時系列データの予測精度が良すぎたら疑う」",
                url: "https://www.salesanalytics.co.jp/datascience/datascience416/",
              },
              {
                label: "Kaggle Learn「Data Leakage」",
                url: "https://www.kaggle.com/code/alexisbcook/data-leakage",
              },
            ],
            summary:
              "予測の時点では使えないはずの情報が学習や評価に混ざるデータリークを学ぶ。時系列のデータで、分け方によって評価がどう変わるかを確かめる。",
            timing: "機械学習を試したら",
            title: "データリーク",
          },
          {
            id: "tm-ai-benchmark",
            links: [
              {
                label: "Swallow LLM「日本語LLM評価 - 評価について」",
                url: "https://swallow-llm.github.io/evaluation/about.ja.html",
              },
              {
                label: "Holistic Evaluation of Language Models（HELM）",
                url: "https://crfm.stanford.edu/helm/",
              },
            ],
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
            links: [
              {
                label: "Hugging Face「量子化」",
                url: "https://huggingface.co/docs/transformers/ja/quantization/overview",
              },
              {
                label:
                  "Qiita「量子化モデルを比較する：4bit・8bit化による速度と回答品質の変化」",
                url: "https://qiita.com/aidocs/items/5b3e02369cfa34fc8867",
              },
            ],
            summary:
              "モデルのパラメータを少ないビット数で表す量子化を試す。メモリの量と、課題での性能がどう変わるかを比べる。",
            timing: "モデルを動かしたら",
            title: "量子化",
          },
          {
            id: "tm-ai-distillation",
            links: [
              {
                label: "Hugging Face「コンピュータビジョンにおける知識蒸留」",
                url: "https://huggingface.co/docs/transformers/ja/tasks/knowledge_distillation_for_image_classification",
              },
              {
                label: "Distilling the Knowledge in a Neural Network（論文）",
                url: "https://arxiv.org/abs/1503.02531",
              },
            ],
            summary:
              "大きなモデルの出力を手本に小さなモデルを学習させる知識蒸留を学ぶ。小さくしたモデルで、何が保たれ何が失われるかを確かめる。",
            timing: "モデルを動かしたら",
            title: "知識蒸留",
          },
          {
            id: "tm-ai-pruning",
            links: [
              {
                label:
                  "PyTorchチュートリアル（日本語翻訳版）「8. モデル最適化」の枝刈り（Pruning）",
                url: "https://yutaroogawa.github.io/pytorch_tutorials_jp/",
              },
              {
                label: "The Lottery Ticket Hypothesis（論文）",
                url: "https://arxiv.org/abs/1803.03635",
              },
            ],
            summary:
              "影響の小さいパラメータやつながりを取り除くプルーニングを試す。どこまで削ると性能が落ちるかを確かめる。",
            timing: "モデルを動かしたら",
            title: "プルーニング",
          },
          {
            id: "tm-ai-batching",
            links: [
              {
                label: "Hugging Face「連続バッチ処理」",
                url: "https://huggingface.co/docs/transformers/ja/continuous_batching",
              },
            ],
            summary:
              "複数のリクエストをまとめて処理するバッチ処理を試す。処理できる量と、一件あたりの待ち時間がどう変わるかを比べる。",
            timing: "モデルを動かしたら",
            title: "バッチ処理（推論）",
          },
          {
            id: "tm-ai-kv-cache",
            links: [
              {
                label: "Hugging Face「キャッシュ戦略」",
                url: "https://huggingface.co/docs/transformers/ja/kv_cache",
              },
            ],
            summary:
              "言語モデルの推論で、すでに計算した結果を再利用する KV Cache の仕組みを学ぶ。長い文章を扱うときのメモリの使い方を考える。",
            timing: "モデルを動かしたら",
            title: "KV Cache",
          },
          {
            id: "tm-ai-onnx",
            links: [
              {
                label: "Hugging Face「本番環境へのエクスポート」",
                url: "https://huggingface.co/docs/transformers/ja/serialization",
              },
              {
                label: "ONNX Runtime 公式ドキュメント「Get Started」",
                url: "https://onnxruntime.ai/docs/get-started/",
              },
            ],
            summary:
              "学習したモデルを ONNX 形式に変換し、ONNX Runtime で動かしてみる。学習したフレームワークと別の環境で動かせることを確かめる。",
            timing: "モデルを動かしたら",
            title: "ONNX Runtime",
          },
          {
            id: "tm-ai-vllm",
            links: [
              {
                label: "NTTPC「NVIDIA DGX B200でGPT-OSSを動かしてみた」",
                url: "https://www.nttpc.co.jp/gpu/article/benchmark25.html",
              },
              {
                label: "vLLM 公式ドキュメント「Quickstart」",
                url: "https://docs.vllm.ai/en/latest/getting_started/quickstart/",
              },
            ],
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
        links: [
          {
            label: "AI事業者ガイドライン（総務省・経済産業省）",
            url: "https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html",
          },
          {
            label:
              "NIST AI リスクマネジメントフレームワーク（AISI による日本語翻訳版）",
            url: "https://aisi.go.jp/output/output_information/240704/",
          },
        ],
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
            links: [
              {
                label:
                  "Weights & Biases のドキュメント「Experiments overview」（日本語）",
                url: "https://docs.coreweave.com/ja/products/wandb/track",
              },
              {
                label: "MLflow Tracking",
                url: "https://mlflow.org/docs/latest/ml/tracking/",
              },
            ],
            summary:
              "学習の条件、パラメータ、評価結果を記録して、複数の実験を比べられるようにする。",
            timing: "モデルを学習させたら",
            title: "実験管理",
          },
          {
            id: "tm-ai-data-model-versioning",
            links: [
              {
                label: "Zenn「DVC入門ガイド」",
                url: "https://zenn.dev/m10k1/articles/2af4378a3eb7e6",
              },
              {
                label: "MLflow Model Registry",
                url: "https://mlflow.org/docs/latest/ml/model-registry/",
              },
            ],
            summary:
              "学習に使ったデータとできたモデルに版をつけて管理する。どのデータからどのモデルができたかをたどれるようにする。",
            timing: "モデルを学習させたら",
            title: "データ・モデルのバージョン管理",
          },
          {
            id: "tm-ai-reproducibility",
            links: [
              {
                label: "Qiita「AI for Scienceにおける再現性担保ガイド」",
                url: "https://qiita.com/hisaho/items/2c5cbabe27f263441f9d",
              },
            ],
            summary:
              "乱数の種や実行環境を固定し、同じ学習を繰り返して同じ結果になるかを確かめる。",
            timing: "モデルを学習させたら",
            title: "学習の再現性",
          },
          {
            id: "tm-ai-serving",
            links: [
              {
                label: "Rules of Machine Learning（Google）",
                url: "https://developers.google.com/machine-learning/guides/rules-of-ml?hl=ja",
              },
            ],
            summary:
              "学習したモデルを API として公開し、ほかのプログラムから使えるようにする。学習時と同じ前処理が使われているかを確かめる。",
            timing: "モデルを公開したら",
            title: "モデルサービング",
          },
          {
            id: "tm-ai-model-monitoring",
            links: [
              {
                label: "Google 機械学習集中講座「パイプラインのモニタリング」",
                url: "https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring?hl=ja",
              },
              {
                label:
                  "Google Cloud「MLOps: 機械学習における継続的デリバリーと自動化のパイプライン」",
                url: "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning?hl=ja",
              },
            ],
            summary:
              "公開したモデルの予測の品質を、サーバーの稼働とは別に見張る方法を考える。正解が後から分かる場合と分からない場合で、何を測るかを考える。",
            timing: "モデルを公開したら",
            title: "モデルの監視",
          },
          {
            id: "tm-ai-drift",
            links: [
              {
                label:
                  "Qiita「データドリフト vs コンセプトドリフト：何が変わると何が壊れる？」",
                url: "https://qiita.com/Seine_A_Shintani/items/e0113b2495be827efdd3",
              },
              {
                label:
                  "DATAFLUCT Tech Blog「機械学習の運用に欠かせないドリフト（Drift）の概念と重要性」",
                url: "https://tech.datafluct.com/entry/20220323/1648028520",
              },
            ],
            summary:
              "入力データの分布が変わるデータドリフトと、入力と出力の関係そのものが変わるコンセプトドリフトの違いを学ぶ。それぞれに気づく方法を考える。",
            timing: "モデルを公開したら",
            title: "データドリフト・コンセプトドリフト",
          },
          {
            id: "tm-ai-mlflow",
            links: [
              {
                label: "MLflow 公式ドキュメント「Getting Started」",
                url: "https://mlflow.org/docs/latest/ml/getting-started/",
              },
            ],
            summary: "MLflow で、実験の記録やモデルの管理を試してみる。",
            timing: "モデルを学習させたら",
            title: "MLflow",
          },
        ],
      },
      {
        id: "tm-ai-training-design",
        lines: TECH_LESSON_LINES["tm-ai-training-design"],
        summary:
          "データの量だけではモデルが何を学ぶ機会を得たのかは分からず、データの選び方や与え方もモデルの性質を形作ることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "何を学ばせるか",
      },
      {
        id: "tm-ai-what-changed",
        lines: TECH_LESSON_LINES["tm-ai-what-changed"],
        summary:
          "学習後に解けるようになった問題を見て、新しい解き方を獲得したのか、既にあった解き方を多く使うようになったのかなど、何が変わったのかを区別して調べることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "学習で何が変わる？",
      },
      {
        id: "tm-ai-abstain",
        lines: TECH_LESSON_LINES["tm-ai-abstain"],
        summary:
          "どんな質問にも答えるAIと分からないと伝えられるAIのどちらが望ましいかは用途で変わり、必要な情報がないことを扱えることもモデルの能力であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "答えない能力",
      },
      {
        id: "tm-ai-predict-vs-change",
        lines: TECH_LESSON_LINES["tm-ai-predict-vs-change"],
        summary:
          "結果を正確に予測することと、働きかけによって結果を変えることは異なり、予測したいのか選びたいのか結果を変えたいのかを区別することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "予測と介入",
      },
      {
        id: "tm-ai-skill-acquisition",
        lines: TECH_LESSON_LINES["tm-ai-skill-acquisition"],
        summary:
          "ある問題を解ける能力と、新しく出会った問題の解き方を獲得する能力を分けて、AIの進化を捉えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "学び方を学べるか？",
      },
      {
        id: "tm-ai-compute-cost",
        lines: TECH_LESSON_LINES["tm-ai-compute-cost"],
        summary:
          "GPUの演算性能だけでは計算の速さや費用は決まらず、計算を現実の時間と資源で成立させる技術も機械学習を支えてきたことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "演算だけが計算ではない",
      },
      {
        id: "tm-ai-research",
        lines: TECH_LESSON_LINES["tm-ai-research"],
        summary:
          "多くの実験を回せることと新しい知識を得られることは必ずしも同じではなく、実験を回せる力によってどんな問いを扱えるようになったかという視点も研究では大切になることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "実験から何を知るか",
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
          "Human Interface GuidelinesやOSの機能を通じて、利用者が既に身につけている操作の慣習を活かし、iOSというプラットフォームの中で新しい体験を設計するという視点を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "iOS",
        under: [
          {
            id: "tm-mo-swift",
            links: [
              {
                label: "The Swift Programming Language（日本語版）",
                url: "https://www.swiftlangjp.com/",
              },
              {
                label: "Swift 公式「Getting Started」",
                url: "https://www.swift.org/getting-started/",
              },
            ],
            summary:
              "Swift で小さなプログラムを書いてみる。値がないかもしれない場合を、書き方で区別する考え方に触れられる。",
            timing: "いつでも",
            title: "Swift",
          },
          {
            id: "tm-mo-swiftui",
            links: [
              {
                label: "Apple「SwiftUI Tutorials」",
                url: "https://developer.apple.com/tutorials/swiftui",
              },
            ],
            summary:
              "SwiftUI で、画面を一つ作ってシミュレータで動かしてみる。データが変わると画面がどう更新されるのかを確かめる。",
            timing: "Swift に慣れたら",
            title: "SwiftUI",
          },
          {
            id: "tm-mo-uikit",
            links: [
              {
                label: "Apple「UIKitでのアプリ開発について」",
                url: "https://developer.apple.com/jp/documentation/uikit/about-app-development-with-uikit",
              },
              {
                label: "Apple「UIKit」ドキュメント（日本語）",
                url: "https://developer.apple.com/jp/documentation/uikit",
              },
            ],
            summary:
              "UIKit で、画面を一つ作って動かしてみる。長く使われてきた命令的な画面の組み立て方を、SwiftUI と比べる。",
            timing: "Swift に慣れたら",
            title: "UIKit",
          },
          {
            id: "tm-mo-xcode",
            links: [
              {
                label: "Apple「Xcode」ドキュメント（日本語）",
                url: "https://developer.apple.com/jp/documentation/xcode",
              },
              {
                label: "Apple「シミュレータまたは実機でアプリを実行する」",
                url: "https://developer.apple.com/jp/documentation/xcode/running-your-app-on-simulated-or-physical-devices",
              },
            ],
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
          "多様な端末や画面サイズを持つAndroidにおいて、利用環境が変化しても読んでいた内容や入力中の情報を保ち、利用者の目的を達成できるように設計することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "Android",
        under: [
          {
            id: "tm-be-kotlin",
            links: [
              {
                label: "Android Developers「初めての Kotlin プログラム」",
                url: "https://developer.android.com/codelabs/basic-android-kotlin-compose-first-program?hl=ja",
              },
              {
                label: "とほほのWWW入門「とほほのKotlin入門」",
                url: "https://www.tohoho-web.com/ex/kotlin.html",
              },
            ],
            summary:
              "Kotlin で小さなプログラムを書いてみる。Java と同じ環境で動き、Android アプリの開発でも使われる言語だと分かる。",
            timing: "いつでも",
            title: "Kotlin",
          },
          {
            id: "tm-mo-compose",
            links: [
              {
                label: "Android Developers「Jetpack Compose のチュートリアル」",
                url: "https://developer.android.com/develop/ui/compose/tutorial?hl=ja",
              },
              {
                label: "Android Developers「Compose の状態」",
                url: "https://developer.android.com/develop/ui/compose/state?hl=ja",
              },
            ],
            summary:
              "Jetpack Compose で、画面を一つ作ってエミュレータで動かしてみる。データが変わると画面がどう更新されるのかを確かめる。",
            timing: "Kotlin に慣れたら",
            title: "Jetpack Compose",
          },
          {
            id: "tm-mo-android-views",
            links: [
              {
                label: "Android Developers「レイアウト（ビュー）」",
                url: "https://developer.android.com/develop/ui/views/layout/declaring-layout?hl=ja",
              },
            ],
            summary:
              "XML でレイアウトを書く従来の Android Views で、画面を一つ作ってみる。Jetpack Compose と書き方や更新の仕組みを比べる。",
            timing: "Kotlin に慣れたら",
            title: "Android Views",
          },
          {
            id: "tm-mo-android-studio",
            links: [
              {
                label: "Android Developers「Android Studio を知る」",
                url: "https://developer.android.com/studio/intro?hl=ja",
              },
              {
                label: "Android Developers「アプリをビルドして実行する」",
                url: "https://developer.android.com/studio/run?hl=ja",
              },
            ],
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
            links: [
              {
                label: "Zenn「いちから始めるFlutterモバイルアプリ開発」",
                url: "https://zenn.dev/heyhey1028/books/flutter-basics",
              },
              {
                label:
                  "Flutter 公式「Platform-specific behaviors and adaptations」",
                url: "https://docs.flutter.dev/ui/adaptive-responsive/platform-adaptations",
              },
            ],
            summary:
              "Flutter で、一つのコードから iOS と Android の両方で動くアプリを作ってみる。OS ごとの見た目や動きの違いをどう扱っているのかを確かめる。",
            timing: "いつでも",
            title: "Flutter",
          },
          {
            id: "tm-mo-rn",
            links: [
              {
                label: "Expo 公式チュートリアル（日本語）",
                url: "https://docs.expo.dev/ja/tutorial/introduction/",
              },
              {
                label: "React Native 公式ドキュメント「Introduction」",
                url: "https://reactnative.dev/docs/getting-started",
              },
            ],
            summary:
              "React Native で、React の書き方のままスマートフォンのアプリを作ってみる。Web の画面づくりとどこが同じで、どこが違うのかを比べる。",
            timing: "React に慣れたら",
            title: "React Native",
          },
          {
            id: "tm-mo-kmp",
            links: [
              {
                label:
                  "Android Developers「Kotlin マルチプラットフォームを既存のプロジェクトに追加する」",
                url: "https://developer.android.com/kotlin/multiplatform/migrate?hl=ja",
              },
            ],
            summary:
              "Kotlin Multiplatform で、業務ロジックなどのコードを iOS と Android で共有してみる。画面は各プラットフォームで作る場合と、何を共有するのかを確かめる。",
            timing: "Kotlin に慣れたら",
            title: "Kotlin Multiplatform",
          },
          {
            id: "tm-mo-cmp",
            links: [
              {
                label:
                  "PLAY DEVELOPERS BLOG「Compose MultiplatformでのAndroid/iOSアプリ開発を試してみた」",
                url: "https://developers.play.jp/entry/2026/04/01/100000",
              },
            ],
            summary:
              "Compose Multiplatform で、画面のコードまで複数のプラットフォームで共有してみる。Kotlin Multiplatform と共有する範囲の違いを比べる。",
            timing: "Kotlin に慣れたら",
            title: "Compose Multiplatform",
          },
          {
            id: "tm-mo-maui",
            links: [
              {
                label: "Microsoft Learn「最初の .NET MAUI アプリを構築する」",
                url: "https://learn.microsoft.com/ja-jp/dotnet/maui/get-started/first-app",
              },
              {
                label: "Microsoft Learn「.NET MAUI とは」",
                url: "https://learn.microsoft.com/ja-jp/dotnet/maui/what-is-maui",
              },
            ],
            summary:
              ".NET MAUI で、C# から複数のプラットフォームで動くアプリを作ってみる。",
            timing: "C# に慣れたら",
            title: ".NET MAUI",
          },
          {
            id: "tm-mo-capacitor",
            links: [
              {
                label:
                  "Capacitor 公式ドキュメント「Capacitorのインストール」（日本語）",
                url: "https://capacitorjs.jp/docs/getting-started",
              },
            ],
            summary:
              "Capacitor で、Web アプリをスマートフォンのアプリとして包んで動かしてみる。端末の機能を Web のコードから呼ぶ仕組みを確かめる。",
            timing: "JavaScript に慣れたら",
            title: "Capacitor",
          },
          {
            id: "tm-mo-pwa",
            links: [
              {
                label: "MDN「CycleTracker」（PWA のチュートリアル）",
                url: "https://developer.mozilla.org/ja/docs/Web/Progressive_web_apps/Tutorials/CycleTracker",
              },
              {
                label: "MDN「プログレッシブウェブアプリ」",
                url: "https://developer.mozilla.org/ja/docs/Web/Progressive_web_apps",
              },
            ],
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
          "デスクトップアプリケーションが利用者の作業環境と密接に関わることと、UIとOSの機能にアクセスする処理の境界や、複数のOSで共有する部分と各環境に適応させる部分について考えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "デスクトップ",
        under: [
          {
            id: "tm-mo-electron",
            links: [
              {
                label: "Electron 公式ドキュメント（日本語）「チュートリアル」",
                url: "https://www.electronjs.org/ja/docs/latest/tutorial/tutorial-prerequisites",
              },
            ],
            summary:
              "Electron で、HTML と JavaScript を使ってパソコンのアプリを作ってみる。Web の技術でファイルや OS の機能を扱う方法を知る。",
            timing: "JavaScript に慣れたら",
            title: "Electron",
          },
          {
            id: "tm-mo-tauri",
            links: [
              {
                label: "Tauri 公式ドキュメント（日本語）",
                url: "https://v2.tauri.app/ja/start/",
              },
            ],
            summary:
              "Tauri で、Web の技術を使った小さなパソコンのアプリを作ってみる。Electron と比べて、アプリの大きさやメモリの使い方がどう違うのかを確かめる。",
            timing: "JavaScript に慣れたら",
            title: "Tauri",
          },
          {
            id: "tm-mo-qt",
            links: [
              {
                label:
                  "Qiita「【Python／GUI】PySide6のチュートリアル、作りました」",
                url: "https://qiita.com/karakuri-t910/items/9d418a4edab081990243",
              },
              {
                label: "Qt 公式ドキュメント「Getting Started with Qt」",
                url: "https://doc.qt.io/qt-6/gettingstarted.html",
              },
            ],
            summary:
              "Qt で、Windows、macOS、Linux で動くアプリを作ってみる。C++ や Python から画面を組み立てる方法に触れられる。",
            timing: "いつでも",
            title: "Qt",
          },
          {
            id: "tm-mo-dotnet",
            links: [
              {
                label: "Microsoft Learn「Windows デスクトップ アプリの開発」",
                url: "https://learn.microsoft.com/ja-jp/windows/apps/get-started/",
              },
            ],
            summary:
              ".NET で、C# を使ったパソコンのアプリを作ってみる。Windows の機能と連携するアプリの作り方に触れられる。",
            timing: "C# に慣れたら",
            title: ".NET",
          },
          {
            id: "tm-mo-wpf-winui",
            links: [
              {
                label: "Microsoft Learn「WinUI 3」",
                url: "https://learn.microsoft.com/ja-jp/windows/apps/winui/winui3/",
              },
              {
                label: "Microsoft Learn「WPF のドキュメント」",
                url: "https://learn.microsoft.com/ja-jp/dotnet/desktop/wpf/",
              },
            ],
            summary:
              "WPF や WinUI で、Windows のアプリを作ってみる。Windows の見た目や操作に沿った画面の作り方に触れる。",
            timing: "C# に慣れたら",
            title: "WPF・WinUI",
          },
          {
            id: "tm-mo-appkit",
            links: [
              {
                label: "Apple「AppKit」ドキュメント（日本語）",
                url: "https://developer.apple.com/jp/documentation/appkit",
              },
            ],
            summary:
              "AppKit で、macOS のアプリを作ってみる。メニューやウィンドウなど、デスクトップ特有の部品の扱い方に触れる。",
            timing: "Swift に慣れたら",
            title: "AppKit",
          },
          { also: "tm-mo-swiftui" },
          {
            id: "tm-mo-avalonia",
            links: [
              {
                label: "Avalonia Docs JP「始める」",
                url: "https://avalonia-docs-ja.pages.dev/docs/getting-started/",
              },
            ],
            summary:
              "Avalonia で、C# から Windows、macOS、Linux で動くアプリを作ってみる。",
            timing: "C# に慣れたら",
            title: "Avalonia",
          },
          {
            id: "tm-mo-gtk",
            links: [
              {
                label: "vivacocoa.jp「GTK4 ウィンドウ」",
                url: "https://vivacocoa.jp/cpp/gtk4/gtk4_window.php",
              },
            ],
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
            links: [
              {
                label: "Android Developers「カメラ」",
                url: "https://developer.android.com/media/camera/choose-camera-library?hl=ja",
              },
              {
                label: "Apple「Core Location」（日本語）",
                url: "https://developer.apple.com/jp/documentation/corelocation",
              },
            ],
            summary:
              "カメラや位置情報、センサーなど、端末の機能をアプリから使ってみる。利用者に許可を求める仕組みも確かめる。",
            timing: "アプリを一つ作ったら",
            title: "デバイスAPI",
          },
          {
            id: "tm-mo-permissions",
            links: [
              {
                label: "Android Developers「実行時の権限をリクエストする」",
                url: "https://developer.android.com/training/permissions/requesting?hl=ja",
              },
              {
                label: "Apple「保護されたリソースへのアクセス要求」",
                url: "https://developer.apple.com/jp/documentation/uikit/requesting-access-to-protected-resources",
              },
            ],
            summary:
              "カメラや位置情報などの権限を求め、利用者が拒否したときにもアプリが動き続けるようにしてみる。",
            timing: "アプリを一つ作ったら",
            title: "権限管理",
          },
          {
            id: "tm-mo-lifecycle",
            links: [
              {
                label: "Android Developers「アクティビティのライフサイクル」",
                url: "https://developer.android.com/guide/components/activities/activity-lifecycle?hl=ja",
              },
              {
                label: "Apple「アプリのライフサイクルの管理」",
                url: "https://developer.apple.com/jp/documentation/uikit/managing-your-app-s-life-cycle",
              },
            ],
            summary:
              "アプリが裏に回ったり終了されたりしたときの動きを確かめ、入力途中の内容をどこまで復元できるようにするかを考える。",
            timing: "アプリを一つ作ったら",
            title: "ライフサイクル・状態復元",
          },
          {
            id: "tm-mo-background",
            links: [
              {
                label: "Android Developers「バックグラウンド処理の概要」",
                url: "https://developer.android.com/develop/background-work/background-tasks?hl=ja",
              },
              {
                label: "Apple「Background Tasks」（日本語）",
                url: "https://developer.apple.com/jp/documentation/backgroundtasks",
              },
            ],
            summary:
              "アプリが表に出ていないときに処理を動かす仕組みを試す。バッテリーや OS の制約で、何が許されているかを確かめる。",
            timing: "アプリを一つ作ったら",
            title: "バックグラウンド処理",
          },
          {
            id: "tm-mo-local-storage",
            links: [
              {
                label:
                  "Android Developers「データとファイル ストレージの概要」",
                url: "https://developer.android.com/training/data-storage?hl=ja",
              },
              {
                label: "Apple「SwiftData」（日本語）",
                url: "https://developer.apple.com/jp/documentation/swiftdata",
              },
            ],
            summary:
              "端末の中にデータを保存し、アプリを再起動しても読み出せるようにしてみる。保存先によって、消えるタイミングがどう違うかを確かめる。",
            timing: "アプリを一つ作ったら",
            title: "ローカルデータの永続化",
          },
          {
            id: "tm-mo-offline",
            links: [
              {
                label:
                  "Android Developers「オフライン ファースト アプリを作成する」",
                url: "https://developer.android.com/topic/architecture/data-layer/offline-first?hl=ja",
              },
              {
                label: "Local-first software（Ink & Switch）",
                url: "https://www.inkandswitch.com/essay/local-first/",
              },
            ],
            summary:
              "通信がつながらないときにもアプリが使えるよう、データを端末に保存して後でサーバーとそろえる方法を学ぶ。",
            timing: "アプリを一つ作ったら",
            title: "オフライン処理",
          },
          {
            id: "tm-mo-sync",
            links: [
              {
                label:
                  "Android Developers「オフライン ファースト アプリを作成する」",
                url: "https://developer.android.com/topic/architecture/data-layer/offline-first?hl=ja",
              },
              { label: "crdt.tech", url: "https://crdt.tech/" },
            ],
            summary:
              "端末とサーバーのデータを同期し、別の端末で同じデータが変更されたときに何を正とするかを決めてみる。",
            timing: "アプリを一つ作ったら",
            title: "データ同期・競合解決",
          },
          {
            id: "tm-mo-device-testing",
            links: [
              {
                label: "Android Developers「アプリのパフォーマンスを検査する」",
                url: "https://developer.android.com/studio/profile?hl=ja",
              },
              {
                label: "Apple「アプリのパフォーマンスの改善」",
                url: "https://developer.apple.com/jp/documentation/xcode/improving-your-app-s-performance",
              },
            ],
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
            links: [
              {
                label: "Android Developers「リリース用アプリを準備する」",
                url: "https://developer.android.com/studio/publish/preparing?hl=ja",
              },
              {
                label: "Android Developers「Android App Bundle について」",
                url: "https://developer.android.com/guide/app-bundle?hl=ja",
              },
              {
                label:
                  "Electron 公式チュートリアル「アプリケーションのパッケージ」",
                url: "https://www.electronjs.org/ja/docs/latest/tutorial/tutorial-packaging",
              },
            ],
            summary:
              "アプリをビルドし、配布できる形式にまとめてみる。対応する OS や CPU アーキテクチャの違いを確かめる。",
            timing: "アプリを一つ作ったら",
            title: "ビルド・パッケージング",
          },
          {
            id: "tm-mo-code-signing",
            links: [
              {
                label: "Apple「macOSでのアプリのコード署名プロセス」",
                url: "https://support.apple.com/ja-jp/guide/security/sec3ad8e6e53/web",
              },
              {
                label: "Android Developers「アプリへの署名」",
                url: "https://developer.android.com/studio/publish/app-signing?hl=ja",
              },
            ],
            summary:
              "アプリにコード署名をして、誰が作り、署名後に改変されていないかを確かめられるようにする。署名が安全性まで保証するわけではないことを知る。",
            timing: "アプリを一つ作ったら",
            title: "コード署名",
          },
          {
            id: "tm-mo-stores",
            links: [
              {
                label: "App Store Review Guidelines（日本語）",
                url: "https://developer.apple.com/jp/app-store/review/guidelines/",
              },
              {
                label: "Play Console ヘルプ「アプリを公開する」",
                url: "https://support.google.com/googleplay/android-developer/answer/9859751?hl=ja",
              },
            ],
            summary:
              "App Store や Google Play に公開するまでの手順と審査の仕組みを調べる。",
            timing: "アプリを一つ作ったら",
            title: "App Store・Google Play",
          },
          {
            id: "tm-mo-desktop-distribution",
            links: [
              {
                label: "Apple「配信前にmacOSソフトウェアを公証する」",
                url: "https://developer.apple.com/jp/documentation/security/notarizing-macos-software-before-distribution",
              },
              {
                label: "Microsoft Learn「MSIX とは」",
                url: "https://learn.microsoft.com/ja-jp/windows/msix/overview",
              },
            ],
            summary:
              "デスクトップアプリを、インストーラーやパッケージとして配布してみる。OS ごとに求められる手続きを確かめる。",
            timing: "アプリを一つ作ったら",
            title: "デスクトップアプリの配布",
          },
          {
            id: "tm-mo-update-migration",
            links: [
              {
                label: "Android Developers「Room データベースを移行する」",
                url: "https://developer.android.com/training/data-storage/room/migrating-db-versions?hl=ja",
              },
              {
                label: "Apple「SchemaMigrationPlan」（日本語）",
                url: "https://developer.apple.com/jp/documentation/swiftdata/schemamigrationplan",
              },
            ],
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
        summary:
          "iOSとAndroidでコードを共通化する価値はそれぞれの実装を維持する費用にも左右され、共通化で何を維持しやすくしたかったのか、何を諦めていたのか、その前提が今も成り立つのかを理解することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "共通化の前提は変わる",
      },
      {
        id: "tm-mo-async-concurrency",
        lines: TECH_LESSON_LINES["tm-mo-async-concurrency"],
        summary:
          "通信を待つこと、画像を展開すること、画面を更新することはそれぞれ性質が異なり、まとめて非同期処理と呼ぶと何が操作を妨げているのか分からなくなることがあると、案内役と話しながら知る。",
        timing: "いつでも",
        title: "非同期と並行は別物",
      },
      {
        id: "tm-mo-critical-path",
        lines: TECH_LESSON_LINES["tm-mo-critical-path"],
        summary:
          "ある処理が速くなっても使い心地が同じだけ良くなるとは限らず、利用者が通る経路のどこで待つ必要があるのかを理解して、必要な仕事を必要なときに適切な費用で行えるようにすることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "利用者の経路を速くする",
      },
      {
        id: "tm-mo-local-data",
        lines: TECH_LESSON_LINES["tm-mo-local-data"],
        summary:
          "端末にデータがあることと、利用者がそのデータを自由に利用できることは必ずしも同じではなく、その仕組みで利用者が何を自由にでき、何を自分で引き受けることになるのかを理解することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "データは誰のもの？",
      },
      {
        id: "tm-mo-native-behavior",
        lines: TECH_LESSON_LINES["tm-mo-native-behavior"],
        summary:
          "OSの部品で見た目を揃えても、利用者が期待する操作ができるとは限らず、外観に加えて状態や操作の意味をプラットフォームと揃えることもアプリケーションの品質を支えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ネイティブらしさとは？",
      },
      {
        id: "tm-mo-ffi-boundaries",
        lines: TECH_LESSON_LINES["tm-mo-ffi-boundaries"],
        summary:
          "FFIなどでOSの機能を呼び出せるようになっても、呼び出した先の仕組みが期待する規則まで理解できているとは限らず、境界の両側の規則を理解し、寿命と責務を整合させることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "OSと協調する",
      },
      {
        id: "tm-mo-less-rendering",
        lines: TECH_LESSON_LINES["tm-mo-less-rendering"],
        summary:
          "描画を速く実行できるようにすることと、不要な描画の仕事を行わないようにすることは異なり、画面が変化しない時間や長時間の利用で使う端末の資源まで設計の対象にすることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "描画しないという最適化",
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
          "ゲーム開発では処理の正しさだけでなく、必要な時間内に処理を終えることが重要になることと、求める性能やゲームの規模に応じて、実行効率と制作時の試行錯誤のしやすさを考えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "プログラミング言語",
        under: [
          {
            id: "tm-ga-cpp",
            links: [
              {
                label:
                  "AtCoder「C++入門 AtCoder Programming Guide for beginners (APG4b)」",
                url: "https://atcoder.jp/contests/apg4b",
              },
              {
                label: "江添亮のC++入門",
                url: "https://ezoeryou.github.io/cpp-intro/",
              },
              {
                label: "cpprefjp（C++ 日本語リファレンス）",
                url: "https://cpprefjp.github.io/",
              },
            ],
            summary:
              "C++ で小さなプログラムを書いてみる。メモリを自分で管理しながら、速く動くプログラムを書く方法に触れられる。",
            timing: "いつでも",
            title: "C++",
          },
          {
            id: "tm-be-csharp",
            links: [
              {
                label: "Microsoft Learn「C# を使用して最初のコードを記述する」",
                url: "https://learn.microsoft.com/ja-jp/training/paths/get-started-c-sharp-part-1/",
              },
              {
                label: "C# 言語のツアー（Microsoft Learn）",
                url: "https://learn.microsoft.com/ja-jp/dotnet/csharp/tour-of-csharp/",
              },
            ],
            summary:
              "C# で小さなプログラムを書いてみる。業務システムからゲームまで、使われる場面の広い言語だと分かる。",
            timing: "いつでも",
            title: "C#",
          },
          {
            id: "tm-be-rust",
            links: [
              {
                label: "The Rust Programming Language 日本語版",
                url: "https://doc.rust-jp.rs/book-ja/",
              },
              {
                label: "Rust By Example 日本語版",
                url: "https://doc.rust-jp.rs/rust-by-example-ja/",
              },
            ],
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
          "ゲームエンジンが基本的な仕組みを肩代わりし、ゲームとしての試行錯誤を容易にすることと、作りたいゲームに応じて、どの部分をエンジンに委ね、どの部分を自分で作るかを考えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ゲームエンジン・フレームワーク",
        under: [
          {
            id: "tm-ga-unity",
            links: [
              {
                label: "Unity Learn「3D Beginner Game: Roll-a-Ball」",
                url: "https://learn.unity.com/project/roll-a-ball",
              },
              {
                label: "Unity Learn「2D Adventure Game: Robot Repair」",
                url: "https://learn.unity.com/course/2D-adventure-robot-repair",
              },
              {
                label: "Unity マニュアル（日本語）",
                url: "https://docs.unity3d.com/ja/current/Manual/index.html",
              },
            ],
            summary:
              "Unity で、キャラクターを動かせる小さなゲームを作ってみる。C# のスクリプトで動きを付ける方法を学ぶ。",
            timing: "いつでも",
            title: "Unity",
          },
          {
            id: "tm-ga-unreal",
            links: [
              {
                label:
                  "Unreal Engine ドキュメント（日本語）「プロジェクトの設定とレベル ブロックアウト」",
                url: "https://dev.epicgames.com/documentation/ja-jp/unreal-engine/designer-01-project-setup-and-level-blockout-in-unreal-engine",
              },
              {
                label:
                  "Unreal Engine ドキュメント（日本語）「初めての Unreal Engine」",
                url: "https://dev.epicgames.com/documentation/ja-jp/unreal-engine/first-hour-in-unreal-engine",
              },
              {
                label: "Unreal Engine ドキュメント（日本語）",
                url: "https://dev.epicgames.com/documentation/ja-jp/unreal-engine",
              },
            ],
            summary:
              "Unreal Engine で、小さな3Dの場面を作って動かしてみる。ノードをつないで動きを組み立てる仕組みにも触れられる。",
            timing: "いつでも",
            title: "Unreal Engine",
          },
          {
            id: "tm-ga-godot",
            links: [
              {
                label:
                  "Godot 公式ドキュメント（日本語）「はじめての 2D ゲーム」",
                url: "https://docs.godotengine.org/ja/4.x/getting_started/first_2d_game/index.html",
              },
            ],
            summary:
              "Godot で、小さな2Dのゲームを作ってみる。ソースコードが公開されたエンジンで、中の仕組みを読むこともできる。",
            timing: "いつでも",
            title: "Godot",
          },
          {
            id: "tm-ga-bevy",
            links: [
              {
                label: "Zenn「インベーダーゲームを作って Bevy の基礎を学ぶ」",
                url: "https://zenn.dev/st_little/articles/learn-the-basics-of-bevy-by-making-an-invader-game",
              },
              {
                label: "Bevy 公式「Quick Start」",
                url: "https://bevy.org/learn/quick-start/introduction/",
              },
            ],
            summary:
              "Rust の Bevy で、小さなゲームを作ってみる。ECS を中心にゲームの状態と処理を組み立てる書き方に触れる。",
            timing: "いつでも",
            title: "Bevy",
          },
          {
            id: "tm-ga-raylib",
            links: [
              {
                label:
                  "Think IT「「C/C++」の「RayLib」でコンソールゲーム「Color」を開発してみよう」",
                url: "https://thinkit.co.jp/article/39345",
              },
              {
                label: "raylib examples",
                url: "https://www.raylib.com/examples.html",
              },
            ],
            summary:
              "raylib で、描画と入力だけを使って小さなゲームを作ってみる。エディタのないライブラリで、何を自分で書く必要があるかを確かめる。",
            timing: "いつでも",
            title: "raylib",
          },
          {
            id: "tm-ga-sdl",
            links: [
              {
                label:
                  "Lazy Foo' Productions「Beginning Game Programming v3.0」（SDL3）",
                url: "https://lazyfoo.net/tutorials/SDL3/index.php",
              },
              {
                label: "SDL examples",
                url: "https://examples.libsdl.org/SDL3/",
              },
              {
                label: "SDL 公式 Wiki",
                url: "https://wiki.libsdl.org/SDL3/FrontPage",
              },
            ],
            summary:
              "SDL で、ウィンドウ、描画、入力、音声を扱ってみる。多くのエンジンやゲームの土台にもなっている低レベルなライブラリに触れる。",
            timing: "いつでも",
            title: "SDL",
          },
          {
            id: "tm-ga-monogame",
            links: [
              {
                label:
                  "ドクロモエ「２Dゲームライブラリ MonoGame のインストール方法」",
                url: "https://dokuro.moe/dotnet8-csharp-how-to-install-monogame/",
              },
              {
                label: "MonoGame 公式「Building 2D Games with MonoGame」",
                url: "https://docs.monogame.net/articles/tutorials/building_2d_games/",
              },
            ],
            summary:
              "C# の MonoGame で、小さなゲームを作ってみる。ゲームループや描画を自分で組み立てるフレームワークに触れる。",
            timing: "いつでも",
            title: "MonoGame",
          },
          {
            id: "tm-ga-phaser",
            links: [
              {
                label: "Phaser 公式「Making your first Phaser Game」",
                url: "https://phaser.io/oss/docs/phaser/getting-started/making-your-first-phaser-game",
              },
            ],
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
          "数学や物理の知識が画像表現に直接結びつくことと、現実の光や材質による見え方を、人間の知覚や利用できる計算資源を踏まえて表現するという視点を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "コンピュータグラフィックス",
        under: [
          {
            id: "tm-ga-math",
            links: [
              {
                label: "WebGLFundamentals「WebGL三次元でカメラ」（日本語）",
                url: "https://webglfundamentals.org/webgl/lessons/ja/webgl-3d-camera.html",
              },
              {
                label: "MDN「ウェブの行列計算」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/WebGL_API/Matrix_math_for_the_web",
              },
              {
                label: "3Blue1BrownJapan「線形代数のエッセンス」",
                url: "https://www.youtube.com/playlist?list=PL5WufEA7WHQGX7Su06JzbPDXUQGOd0wlq",
              },
            ],
            summary:
              "ベクトルや行列を使って、3D空間で物体を動かしたり回したりする計算を学ぶ。カメラから見た画面の位置を求めてみる。",
            timing: "いつでも",
            title: "3D数学",
          },
          {
            id: "tm-ga-pipeline",
            links: [
              {
                label: "MDN「基本の 3D 理論の解説」",
                url: "https://developer.mozilla.org/ja/docs/Games/Techniques/3D_on_the_web/Basic_theory",
              },
              {
                label:
                  "tinyrenderer「Software rendering in 500 lines of bare C++」",
                url: "https://haqr.eu/tinyrenderer/",
              },
            ],
            summary:
              "3Dの形のデータが、画面の点の色になるまでに通る処理の順番を学ぶ。それぞれの段階で何が計算されているのかを知る。",
            timing: "3D数学を学んだら",
            title: "レンダリングパイプライン",
          },
          {
            id: "tm-ga-shader",
            links: [
              {
                label: "The Book of Shaders（日本語）",
                url: "https://thebookofshaders.com/?lan=jp",
              },
            ],
            summary:
              "画面の点の色や物体の形を決める小さなプログラム、シェーダーを書いてみる。少しの式の違いで見た目が大きく変わることを確かめる。",
            timing: "レンダリングパイプラインを学んだら",
            title: "シェーダー",
          },
          {
            id: "tm-ga-lighting",
            links: [
              {
                label: "WebGLFundamentals「WebGL三次元点光源」（日本語）",
                url: "https://webglfundamentals.org/webgl/lessons/ja/webgl-3d-lighting-point.html",
              },
            ],
            summary:
              "光が物体に当たって反射する様子を、計算で表す方法を学ぶ。光の向きや材質を変えて、見え方の違いを確かめる。",
            timing: "シェーダーを書いたら",
            title: "ライティング",
          },
          {
            id: "tm-ga-raytracing",
            links: [
              {
                label: "週末レイトレーシング 第一週（翻訳）",
                url: "https://inzkyk.xyz/ray_tracing_in_one_weekend/week_1/",
              },
            ],
            summary:
              "光の道筋を一本ずつたどって画像を作るレイトレーシングを、小さなプログラムで書いてみる。影や映り込みが自然に表れることを確かめる。",
            timing: "3D数学を学んだら",
            title: "レイトレーシング",
          },
          {
            id: "tm-ga-pbr",
            links: [
              {
                label: "ICS MEDIA「Three.jsのさまざまなマテリアル」",
                url: "https://ics.media/tutorial-three/material_variation/",
              },
              {
                label: "Zenn「基礎からはじめる物理ベースレンダリング」",
                url: "https://zenn.dev/mebiusbox/books/619c81d2fbeafd",
              },
            ],
            summary:
              "テクスチャとマテリアルで物の質感を表し、物理に基づいて光の反射を計算する PBR を試す。同じ形でも、パラメータで見え方がどう変わるかを確かめる。",
            timing: "シェーダーを書いたら",
            title: "テクスチャ・マテリアル・PBR",
          },
          {
            id: "tm-ga-gpu-profiling",
            links: [
              {
                label:
                  "WebGPU Fundamentals（日本語）「WebGPU タイミングパフォーマンス」",
                url: "https://webgpufundamentals.org/webgpu/lessons/ja/webgpu-timing.html",
              },
              {
                label:
                  "CyberAgent「RenderDocの使い方をステップバイステップで解説」",
                url: "https://developers.cyberagent.co.jp/blog/archives/38917/",
              },
            ],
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
            links: [
              {
                label: "床井浩平「GLFW による OpenGL 入門」（PDF）",
                url: "https://tokoik.github.io/GLFWdraft.pdf",
              },
            ],
            summary:
              "OpenGL で、三角形を一つ画面に描いてみる。多くの環境で動き、資料も多い描画の仕組みに触れられる。",
            timing: "いつでも",
            title: "OpenGL",
          },
          {
            id: "tm-ga-vulkan",
            links: [
              {
                label: "やっていくVulkan入門",
                url: "https://chaosplant.tech/do/vulkan/",
              },
              {
                label: "Khronos Vulkan Tutorial",
                url: "https://docs.vulkan.org/tutorial/latest/00_Introduction.html",
              },
            ],
            summary:
              "Vulkan で、三角形を一つ画面に描いてみる。GPU に何をさせるかを細かく指定する代わりに、書く量が多くなることを確かめる。",
            timing: "OpenGL に慣れたら",
            title: "Vulkan",
          },
          {
            id: "tm-ga-directx",
            links: [
              {
                label:
                  "Microsoft Learn「Direct3D 12 の基本的なコンポーネントの作成」",
                url: "https://learn.microsoft.com/ja-jp/windows/win32/direct3d12/creating-a-basic-direct3d-12-component",
              },
              {
                label: "DirectX-Graphics-Samples（GitHub）",
                url: "https://github.com/microsoft/DirectX-Graphics-Samples",
              },
              {
                label: "Microsoft Learn「Direct3D 12 グラフィックス」",
                url: "https://learn.microsoft.com/ja-jp/windows/win32/direct3d12/direct3d-12-graphics",
              },
            ],
            summary:
              "DirectX で、三角形を一つ画面に描いてみる。Windows やゲーム機で使われている描画の仕組みに触れられる。",
            timing: "いつでも",
            title: "DirectX",
          },
          {
            id: "tm-ga-webgpu",
            links: [
              {
                label: "Google Codelabs「初めての WebGPU アプリ」",
                url: "https://codelabs.developers.google.com/your-first-webgpu-app?hl=ja",
              },
              {
                label: "WebGPU Fundamentals（日本語）",
                url: "https://webgpufundamentals.org/webgpu/lessons/ja/",
              },
              {
                label: "MDN「WebGPU API」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/WebGPU_API",
              },
            ],
            summary:
              "WebGPU で、ブラウザの中で三角形を描いてみる。インストールなしで、GPU を使った描画や計算を試せることが分かる。",
            timing: "JavaScript に慣れたら",
            title: "WebGPU",
          },
          {
            id: "tm-ga-metal",
            links: [
              {
                label: "Apple「Metal 4で三角形を描く」",
                url: "https://developer.apple.com/jp/documentation/metal/drawing-a-triangle-with-metal-4",
              },
              {
                label: "Apple「Metal」ドキュメント（日本語）",
                url: "https://developer.apple.com/jp/documentation/metal",
              },
              {
                label: "Metal Tutorial「Hello Triangle」",
                url: "https://metaltutorial.com/Lesson%201%3A%20Hello%20Metal/2.%20Hello%20Triangle/",
              },
            ],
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
            links: [
              {
                label:
                  "MDN「純粋な JavaScript を使った二次元ブロック崩しゲーム」",
                url: "https://developer.mozilla.org/ja/docs/Games/Tutorials/2D_breakout_game_pure_JavaScript",
              },
              {
                label: "MDN「ビデオゲームの構造」",
                url: "https://developer.mozilla.org/ja/docs/Games/Anatomy",
              },
              {
                label: "Fix Your Timestep!（Glenn Fiedler）",
                url: "https://gafferongames.com/post/fix_your_timestep/",
              },
            ],
            summary:
              "入力を受け取り、状態を更新し、画面を描く処理を、一秒間に何十回も繰り返すゲームループを書いてみる。処理が遅れたときに動きがどう変わるのかを確かめる。",
            timing: "ゲームを一つ作ったら",
            title: "ゲームループ",
          },
          {
            id: "tm-ga-ai",
            links: [
              {
                label:
                  "Unity マニュアル「エージェントに一連の地点を巡回させる」",
                url: "https://docs.unity3d.com/ja/2022.3/Manual/nav-AgentPatrol.html",
              },
              {
                label: "Qiita「よくわかるA*(A-star)アルゴリズム」",
                url: "https://qiita.com/2dgames_jp/items/f29e915357c1decbc4b7",
              },
              {
                label: "Game Programming Patterns「State」",
                url: "https://gameprogrammingpatterns.com/state.html",
              },
            ],
            summary:
              "敵や仲間のキャラクターが、状況に応じて動きを選ぶ仕組みを作ってみる。経路の探し方や、行動の切り替え方を学ぶ。",
            timing: "ゲームを一つ作ったら",
            title: "ゲームAI",
          },
          {
            id: "tm-ga-physics",
            links: [
              {
                label:
                  "かしろすのITラボ「FPS固定と固定タイムステップの違い｜C++での実装とすり抜け対策」",
                url: "https://kashiroslog.com/game_development/fps_fixed_timestep/",
              },
              {
                label: "The Nature of Code「Forces」",
                url: "https://natureofcode.com/forces/",
              },
              {
                label: "Box2D 公式「Hello Box2D」",
                url: "https://box2d.org/documentation/hello.html",
              },
            ],
            summary:
              "物体の落下や衝突を、計算で再現する方法を学ぶ。計算を簡単にすると、すり抜けや揺れが起きることを確かめる。",
            timing: "ゲームを一つ作ったら",
            title: "物理シミュレーション",
          },
          {
            id: "tm-ga-ecs",
            links: [
              {
                label:
                  "Qiita「ECS (Entity Component System) ざっくり概念解説」",
                url: "https://qiita.com/aobat/items/262293651fbbd696c171",
              },
              {
                label: "Bevy 公式「Quick Start: ECS」",
                url: "https://bevy.org/learn/quick-start/getting-started/ecs/",
              },
            ],
            summary:
              "ゲームの状態を構成する要素（Entity と Component）と、それを処理する仕組み（System）を分ける ECS を学ぶ。小さなゲームで、オブジェクト指向で書いた場合と比べる。",
            timing: "ゲームエンジンに触れたら",
            title: "ECS",
          },
          {
            id: "tm-ga-state-machine",
            links: [
              {
                label:
                  "Game Foundry Studio「UnityでStateMachineを作ってみる 前編」",
                url: "https://crdg.jp/studio-tech-1/2025/09/08/1004/",
              },
              {
                label: "GDQuest「Make a Finite State Machine in Godot 4」",
                url: "https://www.gdquest.com/tutorial/godot/design-patterns/finite-state-machine/",
              },
            ],
            summary:
              "キャラクターや画面の状態と、その移り変わりをステートマシンとして書いてみる。状態が増えたときに見通しがどう変わるかを確かめる。",
            timing: "ゲームエンジンに触れたら",
            title: "ステートマシン",
          },
          {
            id: "tm-ga-frame-time",
            links: [
              {
                label:
                  "Godot 公式ドキュメント（日本語）「プレイヤーのコーディング」",
                url: "https://docs.godotengine.org/ja/4.x/getting_started/first_2d_game/03.coding_the_player.html",
              },
              {
                label: "MDN「Window: requestAnimationFrame() メソッド」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/Window/requestAnimationFrame",
              },
              {
                label: "Fix Your Timestep!（Glenn Fiedler）",
                url: "https://gafferongames.com/post/fix_your_timestep/",
              },
            ],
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
            links: [
              {
                label:
                  "PlayCanvas「Colyseusを使ったリアルタイムマルチプレイヤー」",
                url: "https://developer.playcanvas.com/ja/tutorials/real-time-multiplayer-colyseus/",
              },
              {
                label: "Gabriel Gambetta「Fast-Paced Multiplayer」",
                url: "https://www.gabrielgambetta.com/client-server-game-architecture.html",
              },
            ],
            summary:
              "サーバーの状態を正とするクライアント・サーバーモデルで、複数人で遊べる小さなゲームを作ってみる。",
            timing: "ゲームエンジンに触れたら",
            title: "クライアント・サーバーモデル",
          },
          {
            id: "tm-ga-sync",
            links: [
              {
                label: "Photon Fusion 2「3 - 予測」",
                url: "https://doc.photonengine.com/ja-jp/fusion/v2/tutorials/host-mode-basics/3-prediction",
              },
              {
                label: "Colyseus「Phaser #2: Linear Interpolation」",
                url: "https://docs.colyseus.io/learn/tutorial/phaser/linear-interpolation",
              },
              {
                label:
                  "Gabriel Gambetta「Client-Side Prediction and Server Reconciliation」",
                url: "https://www.gabrielgambetta.com/client-side-prediction-server-reconciliation.html",
              },
            ],
            summary:
              "操作結果の予測や、過去の状態の補間で、遅延があっても滑らかに見せる仕組みを学ぶ。食い違いが起きたときに誰の判断を採用するかを考える。",
            timing: "ゲームエンジンに触れたら",
            title: "状態同期・予測・補間",
          },
          {
            id: "tm-ga-latency",
            links: [
              {
                label:
                  "Unreal Engine「ネットワーク エミュレーションを使用する」",
                url: "https://dev.epicgames.com/documentation/ja-jp/unreal-engine/using-network-emulation-in-unreal-engine",
              },
              {
                label:
                  "Gabriel Gambetta「Fast-Paced Multiplayer: Sample Code and Live Demo」",
                url: "https://www.gabrielgambetta.com/client-side-prediction-live-demo.html",
              },
              {
                label: "Gabriel Gambetta「Lag Compensation」",
                url: "https://www.gabrielgambetta.com/lag-compensation.html",
              },
            ],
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
            links: [
              {
                label: "デジタルハリウッド「ブレンダー（Blender）の使い方」",
                url: "https://school.dhw.co.jp/course/3dcg/contents/r_blender-how-to-beginner.html",
              },
              {
                label: "Blender マニュアル（日本語）「モデリング」",
                url: "https://docs.blender.org/manual/ja/latest/modeling/index.html",
              },
            ],
            summary:
              "Blender などの道具で、簡単な物体の3Dモデルを作ってみる。形のデータが、点と面の集まりでできていることを確かめる。",
            timing: "いつでも",
            title: "3Dモデリング",
          },
          {
            id: "tm-ga-blender",
            links: [
              {
                label: "デジタルハリウッド「ブレンダー（Blender）の使い方」",
                url: "https://school.dhw.co.jp/course/3dcg/contents/r_blender-how-to-beginner.html",
              },
              {
                label:
                  "PERSC JOURNAL「BlenderのglTFのエクスポートとインポート」",
                url: "https://journal.persc.jp/blender-gltf-export-import/",
              },
              {
                label:
                  "Godot 公式ドキュメント（日本語）「3Dシーンのインポート」",
                url: "https://docs.godotengine.org/ja/4.x/tutorials/assets_pipeline/importing_3d_scenes/index.html",
              },
            ],
            summary:
              "Blender で簡単なモデルを作り、ゲームエンジンに取り込んでみる。",
            timing: "いつでも",
            title: "Blender",
          },
          {
            id: "tm-ga-rigging",
            links: [
              {
                label: "Blender Studio「Creating a Skeleton」",
                url: "https://studio.blender.org/training/blender-fundamentals-45-lts/blender_4-5_lts_rigging_skeleton/",
              },
              {
                label:
                  "Godot 公式ドキュメント（日本語）「キャラクターのアニメーション」",
                url: "https://docs.godotengine.org/ja/4.x/getting_started/first_3d_game/09.adding_animations.html",
              },
              {
                label: "Blender マニュアル（日本語）「リギング」",
                url: "https://docs.blender.org/manual/ja/latest/animation/armatures/index.html",
              },
            ],
            summary:
              "モデルに骨を入れて動かすリギングと、動きを付けるアニメーションを試す。",
            timing: "3Dモデリングを試したら",
            title: "リギング・アニメーション",
          },
          {
            id: "tm-ga-sound-assets",
            links: [
              {
                label: "Godot 公式ドキュメント（日本語）「仕上げ」",
                url: "https://docs.godotengine.org/ja/4.x/getting_started/first_2d_game/07.finishing-up.html",
              },
              {
                label: "クリエイティブ・コモンズ・ライセンスとは",
                url: "https://creativecommons.jp/licenses/",
              },
            ],
            summary:
              "効果音や音楽をゲームに組み込み、素材のファイルや権利、利用条件を整理して管理してみる。",
            timing: "いつでも",
            title: "サウンド・アセット管理",
          },
        ],
      },
      {
        id: "tm-ga-meaningful-choice",
        lines: TECH_LESSON_LINES["tm-ga-meaningful-choice"],
        summary:
          "プレイヤーに与える選択肢の数が増えることと、何を選ぶのかについて考える余地が増えることは異なり、何を感じ、何を考え、どんな理由で次の行動を選ぶのかという関係を作ることにゲームデザインの専門性があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "選ぶ意味を作る",
      },
      {
        id: "tm-ga-balance",
        lines: TECH_LESSON_LINES["tm-ga-balance"],
        summary:
          "勝率がほぼ揃ったことでバランスの問題がすべて解決したとは限らず、異なる選択をする人同士にどんな関係や経験が生まれるのかも設計の対象であり、負けたときに何を理解し次に何を試したいと思えるのかも遊びが続くための重要な性質であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "勝率だけでは測れない",
      },
      {
        id: "tm-ga-procedural",
        lines: TECH_LESSON_LINES["tm-ga-procedural"],
        summary:
          "手続き型生成で作られたものの量と、その世界を体験して得られる価値は別であり、生成されるものが何で、どんな関係を持ち、何を人間が意図して残すのかを設計することにも創造性があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "生成で世界を描く",
      },
      {
        id: "tm-ga-frame-timing",
        lines: TECH_LESSON_LINES["tm-ga-frame-timing"],
        summary:
          "平均FPSが高いことと違和感なく操作できることは必ずしも一致せず、いつ、どの程度描画が遅れるのかも重要であり、どの時間にどの仕事を割り当てるのかを理解することにも性能の専門性があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "平均FPSの罠",
      },
      {
        id: "tm-ga-netcode-fairness",
        lines: TECH_LESSON_LINES["tm-ga-netcode-fairness"],
        summary:
          "通信の遅延を小さくするだけでは、すべてのプレイヤーが同じ条件で遊べることは実現できず、どの操作をいつ成立させ、どんな食い違いを許し、誰にどの負担を求めるのかというネットワークの設計がゲームの規則の一部になることがあると、案内役と話しながら知る。",
        timing: "いつでも",
        title: "通信と公平性",
      },
      {
        id: "tm-ga-dev-tools",
        lines: TECH_LESSON_LINES["tm-ga-dev-tools"],
        summary:
          "地形の編集やキャラクターの性能の調整に使う制作の道具は、最終的な画面には存在しないかもしれないが、作る人がどれだけ仮説を試し、発見を作品へ反映できるのかに関わり、良いゲームが生まれる制作環境を整えることにもエンジニアリングの価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "制作環境もゲームの一部",
      },
      {
        id: "tm-ga-accessibility",
        lines: TECH_LESSON_LINES["tm-ga-accessibility"],
        summary:
          "作品として意図した困難と、楽しむための操作や情報を利用できないことは必ずしも同じではなく、アクセシビリティを考えるうえでも、ゲームを簡単にするか難しくするかの二択ではなく、プレイヤーにどんな困難に向き合ってほしいのかを理解することが重要であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "何を難しくするのか？",
      },
      {
        id: "tm-ga-end-of-service",
        lines: TECH_LESSON_LINES["tm-ga-end-of-service"],
        summary:
          "オンラインのゲームの運営終了は、事業や組織の都合で起きることがあり、作品の価値がなくなったことを必ずしも意味せず、運営を終えた後に何が残り、作品を長く楽しめる可能性をどう作れるのかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "運営終了のその先",
      },
    ],
  },
  {
    id: "tm-ga-xr",
    lines: TECH_LESSON_LINES["tm-ga-xr"],
    summary:
      "デジタルな情報を画面の外に置くことで広がる体験の可能性を、案内役と話しながら知る。",
    timing: "いつでも",
    title: "XR（VR・AR・MR）",
    under: [
      {
        id: "tm-xr-setup",
        lines: TECH_LESSON_LINES["tm-xr-setup"],
        summary:
          "異なるXR機器の特徴を活かしながら体験を作るための開発環境の考え方を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "XRの開発環境",
        under: [
          {
            id: "tm-xr-unity",
            links: [
              {
                label:
                  "フレームシンセシス「Unity VR開発メモ（XR Interaction Toolkit）」",
                url: "https://tech.framesynthesis.co.jp/unity/xr/",
              },
              {
                label: "XR Interaction Simulator",
                url: "https://docs.unity3d.com/Packages/com.unity.xr.interaction.toolkit@3.3/manual/xr-interaction-simulator-overview.html",
              },
            ],
            summary:
              "UnityのXR Interaction Toolkitを導入し、シミュレーターを使って仮想空間を見回してみる。専用機器がなくてもXRの入力や視点を扱う開発ができることを知る。",
            timing: "Unity に触れたら",
            title: "Unity XR",
          },
          {
            id: "tm-xr-webxr",
            links: [
              {
                label: "MDN「移動、向き、モーション: WebXR の例」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/WebXR_Device_API/Movement_and_motion",
              },
              {
                label: "WebXR Samples",
                url: "https://immersive-web.github.io/webxr-samples/",
              },
              {
                label: "MDN「WebXR 機器 API」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/WebXR_Device_API",
              },
            ],
            summary:
              "WebXRのInline Sessionのサンプルを対応ブラウザで動かし、マウスやタッチ操作で視点を変えたり、表示する物体を変更したりしてみる。WebアプリケーションからXRの表示機能へアクセスする仕組みに触れる。",
            timing: "Web開発に触れたら",
            title: "WebXR",
          },
          {
            id: "tm-xr-phone-ar",
            links: [
              {
                label: "Unity Learn「Create a plane detection AR app」",
                url: "https://learn.unity.com/project/create-a-plane-detection-ar-app",
              },
              {
                label:
                  "C-BA Unity-memo「Unity AR Foundation入門｜スマホ向けARアプリの作り方」",
                url: "https://cbagames.jp/2026/08/23/unity-ar-foundation-guide/",
              },
              {
                label: "AR Foundation Samples",
                url: "https://github.com/Unity-Technologies/arfoundation-samples",
              },
            ],
            summary:
              "AR Foundationのサンプルを対応するスマートフォンで動かし、カメラを通して現実空間に仮想物体を表示してみる。身近な機器でも現実空間を利用するアプリケーションを作れることを知る。ARに対応したスマートフォンが要る。iPhone で動かす場合は Mac も要る。",
            timing: "Unity に触れたら",
            title: "スマートフォンAR",
          },
          {
            id: "tm-xr-visionos",
            links: [
              {
                label: "Apple Developer「最初のvisionOSアプリを作成する」",
                url: "https://developer.apple.com/jp/documentation/visionos/creating-your-first-visionos-app",
              },
              {
                label:
                  "Apple「Add depth to your app」（Develop in Swift Tutorials）",
                url: "https://developer.apple.com/tutorials/develop-in-swift/add-depth-to-your-app",
              },
            ],
            summary:
              "XcodeのvisionOS向けプロジェクトをシミュレーターで動かし、空間内に表示されるウィンドウを移動させてみる。ウィンドウを空間の中で扱うアプリケーションの開発に触れる。Apple Silicon 搭載の Mac が要る。",
            timing: "興味を持ったら",
            title: "visionOS",
          },
        ],
      },
      {
        id: "tm-xr-tracking",
        lines: TECH_LESSON_LINES["tm-xr-tracking"],
        summary:
          "身体や機器の位置と向きを扱うための座標系と、推定された情報の不確かさを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "トラッキングと座標系",
        under: [
          {
            id: "tm-xr-pose",
            links: [
              {
                label: "MDN「移動、向き、モーション: WebXR の例」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/WebXR_Device_API/Movement_and_motion",
              },
              {
                label: "MDN「WebXR の基礎」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/WebXR_Device_API/Fundamentals",
              },
            ],
            summary:
              "仮想のカメラの位置と向きを数値で表示し、向きだけを反映する場合と、位置の変化も反映する場合の見え方を比べてみる。3DoFと6DoFの違いや、視点の位置を表す座標系について知る。",
            timing: "3D空間を扱い始めたら",
            title: "位置・姿勢トラッキング",
          },
          {
            id: "tm-xr-input",
            links: [
              {
                label: "Qiita「UnityEditorでXRの基本動作を実装」",
                url: "https://qiita.com/m-bibou-hash/items/2faf67287c053f6d7953",
              },
              {
                label: "XR Interaction Simulator",
                url: "https://docs.unity3d.com/Packages/com.unity.xr.interaction.toolkit@3.3/manual/xr-interaction-simulator-overview.html",
              },
            ],
            summary:
              "シミュレーター上でコントローラーや手の位置に合わせて仮想物体を動かしてみる。身体や入力機器の位置・向きを取得し、仮想空間の中で利用する仕組みを知る。",
            timing: "XR のサンプルを動かせたら",
            title: "入力トラッキング",
          },
          {
            id: "tm-xr-tracking-loss",
            links: [
              {
                label:
                  "MDN「Spaces and reference spaces: Spatial tracking in WebXR」",
                url: "https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API/Spatial_tracking",
              },
            ],
            summary:
              "トラッキング情報が一時的に取得できなくなった状態を模擬し、直前の位置を維持する場合と、追跡対象の表示を消す場合を比べてみる。位置や向きの情報を取得できないときの振る舞いについて考える。",
            timing: "トラッキングを扱い始めたら",
            title: "トラッキング喪失",
          },
          { also: "tm-ga-math" },
        ],
      },
      {
        id: "tm-xr-overlay",
        lines: TECH_LESSON_LINES["tm-xr-overlay"],
        summary:
          "コンピュータが認識した現実空間と仮想物体の整合性を保つための考え方を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "空間認識と重ね合わせ",
        under: [
          {
            id: "tm-xr-anchor",
            links: [
              {
                label:
                  "C-BA Unity-memo「Unity AR Foundation入門｜スマホ向けARアプリの作り方」",
                url: "https://cbagames.jp/2026/08/23/unity-ar-foundation-guide/",
              },
              {
                label: "ARCore「アンカーの使用」",
                url: "https://developers.google.com/ar/develop/anchors?hl=ja",
              },
              {
                label: "AR Foundation「Anchors」",
                url: "https://docs.unity3d.com/Packages/com.unity.xr.arfoundation@6.3/manual/features/anchors.html",
              },
            ],
            summary:
              "AR FoundationのXR Simulationで床や机の平面を検出し、アンカーを利用して仮想物体を配置してみる。視点が移動しても物体を同じ場所に存在させるための仕組みを知る。",
            timing: "AR のサンプルを動かせたら",
            title: "平面検出・アンカー",
          },
          {
            id: "tm-xr-occlusion",
            links: [
              {
                label:
                  "ARCore「AR Foundation Android アプリで Depth を使用する」",
                url: "https://developers.google.com/ar/develop/unity-arf/depth/developer-guide?hl=ja",
              },
              {
                label: "Immersive Web SDK「Chapter 15: Depth Occlusion」",
                url: "https://iwsdk.dev/guides/15-depth-occlusion.html",
              },
            ],
            summary:
              "模擬された現実空間に仮想物体を置き、手前にある物体が仮想物体を隠す場合と隠さない場合の見え方を比べてみる。現実と仮想の前後関係が、空間の一貫性に与える影響を知る。",
            timing: "AR で物体を配置できたら",
            title: "オクルージョン",
          },
          {
            id: "tm-xr-light-estimation",
            links: [
              {
                label:
                  "C-BA Unity-memo「Unity AR Foundation入門｜スマホ向けARアプリの作り方」",
                url: "https://cbagames.jp/2026/08/23/unity-ar-foundation-guide/",
              },
              {
                label:
                  "ARCore「Lighting estimation developer guide for Unity (AR Foundation)」",
                url: "https://developers.google.com/ar/develop/unity-arf/lighting-estimation/developer-guide",
              },
            ],
            summary:
              "現実空間から推定した明るさや光の色を仮想物体の照明に反映し、固定した照明の場合と比べてみる。機器がない場合は模擬した照明情報でも、周囲の光に合わせることによる見え方の変化を確かめられる。",
            timing: "AR で物体を配置できたら",
            title: "環境光推定",
          },
        ],
      },
      {
        id: "tm-xr-interaction",
        lines: TECH_LESSON_LINES["tm-xr-interaction"],
        summary:
          "身体の動きや空間的な位置関係を踏まえて操作を設計する考え方を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "空間インタラクション",
        under: [
          {
            id: "tm-xr-selection",
            links: [
              {
                label:
                  "gihyo.jp「VR上のオブジェクトを「触る」「つかむ」「持ち運ぶ」仕組みを実装しよう」",
                url: "https://gihyo.jp/article/2023/12/vr-apps-development-guide-03",
              },
              {
                label:
                  'Qiita「XR Interaction Toolkitのサンプルから理解する"つかむ処理"」',
                url: "https://qiita.com/OKsaiyowa/items/746de627b0f8d75fb903",
              },
              {
                label:
                  "Unity Learn「2.3 - Near-Far and Ray Interactors」（Create with VR）",
                url: "https://learn.unity.com/course/create-with-vr/unit/vr-events-and-interactions/tutorial/2-3-near-far-and-ray-interactors",
              },
            ],
            summary:
              "近くの物体に直接触れて選択する方法と、離れた物体をレイキャストで指し示して選択する方法を作ってみる。対象との距離によって適した操作方法が変わることを知る。",
            timing: "XR の入力を扱い始めたら",
            title: "直接・遠隔選択",
          },
          {
            id: "tm-xr-grab",
            links: [
              {
                label: "Qiita「UnityEditorでXRの基本動作を実装」",
                url: "https://qiita.com/m-bibou-hash/items/2faf67287c053f6d7953",
              },
              {
                label:
                  "gihyo.jp「VR上のオブジェクトを「触る」「つかむ」「持ち運ぶ」仕組みを実装しよう」",
                url: "https://gihyo.jp/article/2023/12/vr-apps-development-guide-03",
              },
              {
                label: "XR Interaction Toolkit「XR Grab Interactable」",
                url: "https://docs.unity3d.com/Packages/com.unity.xr.interaction.toolkit@3.3/manual/xr-grab-interactable.html",
              },
            ],
            summary:
              "仮想物体をつかみ、手やコントローラーに追従させ、離した場所に置けるようにしてみる。物体をつかんでいる状態や、入力と物体の動きを結び付ける仕組みを知る。",
            timing: "仮想物体を選択できたら",
            title: "把持操作",
          },
          {
            id: "tm-xr-spatial-ui",
            links: [
              {
                label: "Qiita「Apple Vision Pro でカメラに追従するUIの作り方」",
                url: "https://qiita.com/Cova8bitdot/items/3c5c8145c957b18045f0",
              },
              {
                label: "Unity Learn「2.4 - User Interface」（Create with VR）",
                url: "https://learn.unity.com/course/create-with-vr/unit/vr-events-and-interactions/tutorial/2-4-user-interface-2",
              },
            ],
            summary:
              "同じボタンを空間に固定した場合と、視点に追従させた場合を作り、位置や向きを変えたときの見え方を比べてみる。UIの位置や距離が操作のしやすさに関わることを知る。",
            timing: "3D空間に物体を配置できたら",
            title: "空間UI",
          },
        ],
      },
      {
        id: "tm-xr-comfort",
        lines: TECH_LESSON_LINES["tm-xr-comfort"],
        summary:
          "身体の感覚と仮想空間の見え方のずれを抑えるための描画や体験設計の考え方を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "知覚・快適性とリアルタイム描画",
        under: [
          {
            id: "tm-xr-stereo",
            links: [
              {
                label:
                  "MDN「レンダリングと WebXR フレームアニメーションコールバック」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/WebXR_Device_API/Rendering",
              },
              {
                label: "Chrome DevTools「Analyze runtime performance」",
                url: "https://developer.chrome.com/docs/devtools/performance?hl=ja",
              },
              {
                label: "Three.js Demos「Stereo Rig Sandbox」",
                url: "https://threejsdemos.com/demos/camera/stereo-rig-lab",
              },
            ],
            summary:
              "通常のディスプレイ上で、少し離れた二つの視点から同じ3D空間を描画し、映像の違いや単一視点での描画との処理時間の違いを調べてみる。立体的な見え方を作るための視点と、複数の視点を描画する際の負荷について知る。",
            timing: "3Dカメラを扱えるようになったら",
            title: "ステレオ描画",
          },
          {
            id: "tm-xr-latency",
            links: [
              {
                label: "MDN「Window: requestAnimationFrame() メソッド」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/Window/requestAnimationFrame",
              },
              {
                label:
                  "Apple Developer「visionOSアプリのパフォーマンスを解析中」",
                url: "https://developer.apple.com/jp/documentation/visionos/analyzing-the-performance-of-your-visionos-app",
              },
            ],
            summary:
              "通常のディスプレイ上で模擬した視点の動きを即座に反映する場合と、時間差をつけて反映する場合を並べて表示してみる。フレームの更新頻度が同じでも、入力と表示の間にずれが生まれ得ることを知る。",
            timing: "視点の制御ができたら",
            title: "視点追従・遅延",
          },
          {
            id: "tm-xr-locomotion",
            links: [
              {
                label: "gihyo.jp「VR開発の基礎「移動と酔い対策」を点検しよう」",
                url: "https://gihyo.jp/article/2023/11/vr-apps-development-guide-02",
              },
              {
                label: "Qiita「UnityEditorでXRの基本動作を実装」",
                url: "https://qiita.com/m-bibou-hash/items/2faf67287c053f6d7953",
              },
              {
                label: "XR Interaction Toolkit「Locomotion」",
                url: "https://docs.unity3d.com/Packages/com.unity.xr.interaction.toolkit@3.3/manual/locomotion.html",
              },
            ],
            summary:
              "仮想空間を連続的に移動する方法と、指定した場所へ瞬間的に移動する方法をシミュレーター上で作り比べてみる。利用者の身体を実際に移動させずに、仮想空間内を移動させる方法の違いを知る。",
            timing: "XR の入力を扱い始めたら",
            title: "ロコモーション",
          },
          { also: "tm-ga-frame-time" },
        ],
      },
      {
        id: "tm-xr-responsibility",
        lines: TECH_LESSON_LINES["tm-xr-responsibility"],
        summary:
          "XRが扱う生活空間や身体の情報、利用者と周囲の人への配慮を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "現実空間への責任",
        under: [
          {
            id: "tm-xr-boundary",
            links: [
              {
                label: "MDN「XRBoundedReferenceSpace」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/XRBoundedReferenceSpace",
              },
              {
                label: "MDN「WebXR セッションの起動と停止」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/WebXR_Device_API/Startup_and_shutdown",
              },
            ],
            summary:
              "模擬した活動範囲の境界に近づいたときに警告を表示し、いつでも体験を中断できる小さなデモを作ってみる。現実の身体が存在する場所を意識した体験設計について考える。",
            timing: "仮想空間を作れたら",
            title: "活動境界・没入解除",
          },
          {
            id: "tm-xr-spatial-data",
            links: [
              {
                label: "Apple Developer「ARKitデータへのアクセスを設定中」",
                url: "https://developer.apple.com/jp/documentation/visionos/setting-up-access-to-arkit-data",
              },
              {
                label: "Immersive Web「WebXR Privacy and Security Explainer」",
                url: "https://immersive-web.github.io/webxr/privacy-security-explainer.html",
              },
            ],
            summary:
              "自分が作った、あるいは作ってみたいXRアプリケーションについて、取得する空間や身体の情報、その保存先・送信先を図にしてみる。体験の実現に必要な情報と、取得や保存を省略できる情報を考える。",
            timing: "いつでも",
            title: "空間データの扱い",
          },
          {
            id: "tm-xr-permission-fallback",
            links: [
              {
                label: "MDN「MediaDevices: getUserMedia() メソッド」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/MediaDevices/getUserMedia",
              },
              {
                label: "MDN「権限 API の使用」",
                url: "https://developer.mozilla.org/ja/docs/Web/API/Permissions_API/Using_the_Permissions_API",
              },
            ],
            summary:
              "カメラや空間認識の利用を許可しなかった状態を模擬し、通常の3D表示や手動での物体配置など、センサー情報を利用しない操作に切り替えられるようにしてみる。利用者が情報の提供を選択できる体験設計について考える。",
            timing: "センサー情報を扱い始めたら",
            title: "権限拒否時の代替体験",
          },
        ],
      },
      {
        id: "tm-xr-avatar-likeness",
        lines: TECH_LESSON_LINES["tm-xr-avatar-likeness"],
        summary:
          "アバターの写実性だけでは決まらない仮想空間での交流の価値と、利用者が望む表現の違いを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "人に似た姿は必要なのか？",
      },
      {
        id: "tm-xr-arm-fatigue",
        lines: TECH_LESSON_LINES["tm-xr-arm-fatigue"],
        summary:
          "身体を使う操作に伴う疲労と、負担を減らすために操作方法を調整することの難しさを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "手を伸ばし続ける代償",
      },
      {
        id: "tm-xr-sickness-score",
        lines: TECH_LESSON_LINES["tm-xr-sickness-score"],
        summary:
          "VR体験の不快感を単一の指標で評価する際に見落とされる症状や体験の違いを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "酔いを一つの点数で測る？",
      },
      {
        id: "tm-xr-shared-view",
        lines: TECH_LESSON_LINES["tm-xr-shared-view"],
        summary:
          "仮想物体を共有する人たちの視点や注目する場所を、共同作業に応じて設計する考え方を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "同じ模型を見ているか？",
      },
      {
        id: "tm-xr-unseen-workspace",
        lines: TECH_LESSON_LINES["tm-xr-unseen-workspace"],
        summary:
          "同じ現実空間に存在する異なる仮想の作業領域と、互いの場所の使い方を伝えることの意味を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "見えない作業場所の共有",
      },
      {
        id: "tm-xr-who-adapts",
        lines: TECH_LESSON_LINES["tm-xr-who-adapts"],
        summary:
          "XR体験の利用を妨げる要因と、利用者自身の工夫や他者の支援から設計の課題を見つける考え方を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "使うための工夫は誰がする？",
      },
      {
        id: "tm-xr-watching",
        lines: TECH_LESSON_LINES["tm-xr-watching"],
        summary:
          "仮想空間の物語に対して、利用者が自分の望む関わり方を選べるようにする体験設計の考え方を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "触れなくても物語にいられる",
      },
    ],
  },
  {
    id: "tm-embedded",
    lines: TECH_LESSON_LINES["tm-embedded"],
    summary:
      "ソフトウェアと電子回路や機械を組み合わせて現実世界に働きかけることと、設計と実物の差を理解し、物理的な制約のもとで検証することの意味を、案内役と話しながら知る。",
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
            links: [
              {
                label: "苦しんで覚えるC言語",
                url: "https://9cguide.appspot.com/",
              },
              {
                label: "cppreference「C 言語」",
                url: "https://ja.cppreference.com/w/c",
              },
            ],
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
            links: [
              {
                label:
                  "Arduino 公式ドキュメント日本語訳「Arduinoを使い始める」",
                url: "https://garretlab.web.fc2.com/arduino.cc/docs/learn/starting-guide/getting-started-arduino/",
              },
              {
                label: "garretlab「Arduinoサンプルプログラム解説」",
                url: "https://garretlab.web.fc2.com/arduino/examples/",
              },
            ],
            summary:
              "Arduino で、LED を点滅させたり、センサーの値を読んだりしてみる。資料が多く、初めての電子工作でも始めやすい。",
            timing: "いつでも",
            title: "Arduino",
          },
          {
            id: "tm-em-esp32",
            links: [
              {
                label: "CHIRIMEN「WiFi経由でセンサーデータを送信する」",
                url: "https://chirimen.org/electronics/sending-sensor-data-over-wifi.html",
              },
              {
                label: "ESP-IDF Programming Guide「Get Started」",
                url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/get-started/index.html",
              },
            ],
            summary:
              "ESP32 で、Wi-Fi につないでセンサーの値を送ってみる。通信の機能を持つ小さなコンピュータでできることを確かめる。",
            timing: "いつでも",
            title: "ESP32",
          },
          {
            id: "tm-em-pico",
            links: [
              {
                label: "Indoor Corgi「Raspberry Pi Pico C言語開発の始め方」",
                url: "https://www.indoorcorgielec.com/resources/pico/csdk/",
              },
              {
                label:
                  "MicroPython 日本語ドキュメント「RP2 用クイックリファレンス」",
                url: "https://micropython-docs-ja.readthedocs.io/ja/latest/rp2/quickref.html",
              },
            ],
            summary:
              "Raspberry Pi Pico で、ボタンや LED を動かすプログラムを書いてみる。C や MicroPython など、書き方を選べることを確かめる。",
            timing: "いつでも",
            title: "Raspberry Pi Pico",
          },
          {
            id: "tm-em-stm32",
            links: [
              {
                label:
                  "STマイクロエレクトロニクス「STM32マイコン体験実習（導入編）」",
                url: "https://www.stmcu.jp/video/handson/stm32_handson_introduction/",
              },
              {
                label: "STM32CubeIDE（ST）",
                url: "https://www.st.com/ja/development-tools/stm32cubeide.html",
              },
            ],
            summary:
              "STM32 の開発ボードで、LED を点滅させたり、センサーの値を読んだりしてみる。メーカーの開発環境とレジスタに近い書き方に触れる。",
            timing: "いつでも",
            title: "STM32",
          },
          {
            id: "tm-em-nrf52",
            links: [
              {
                label: "Nordic Developer Academy",
                url: "https://academy.nordicsemi.com/",
              },
              {
                label: "nRF Connect SDK ドキュメント",
                url: "https://nrfconnectdocs.nordicsemi.com/ncs/latest/nrf/index.html",
              },
            ],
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
            links: [
              {
                label: "CHIRIMEN「電気とは何か」",
                url: "https://chirimen.org/electronics/what-is-electricity",
              },
              {
                label: "CHIRIMEN「電圧、電流、抵抗とオームの法則」",
                url: "https://chirimen.org/electronics/voltage-current-resistance-and-ohms-law",
              },
            ],
            summary:
              "電圧、電流、抵抗の関係を学び、ブレッドボードで LED を光らせる回路を組んでみる。部品の値を変えて、明るさがどう変わるのかを確かめる。",
            timing: "いつでも",
            title: "電子回路",
          },
          {
            id: "tm-em-digital",
            links: [
              {
                label: "CHIRIMEN「デジタルロジック」",
                url: "https://chirimen.org/electronics/digital-logic",
              },
              { label: "Nand2Tetris", url: "https://www.nand2tetris.org/" },
            ],
            summary:
              "0 と 1 の信号を組み合わせて計算や記憶をする、論理回路の仕組みを学ぶ。コンピュータの中で足し算がどう行われているのかが分かる。",
            timing: "いつでも",
            title: "デジタル回路",
          },
          {
            id: "tm-em-power-parts",
            links: [
              {
                label: "CHIRIMEN「抵抗器」",
                url: "https://chirimen.org/electronics/resistors",
              },
              {
                label: "CHIRIMEN「コンデンサ」",
                url: "https://chirimen.org/electronics/capacitors",
              },
              {
                label: "CHIRIMEN「トランジスタ」",
                url: "https://chirimen.org/electronics/transistors",
              },
            ],
            summary:
              "電源の作り方や信号の扱い、抵抗やコンデンサ、トランジスタなどの電子部品の役割を学ぶ。低電圧の教材で、部品の定格を確かめてから使う。",
            timing: "いつでも",
            title: "電源・信号・電子部品",
          },
          {
            id: "tm-em-multimeter",
            links: [
              {
                label: "CHIRIMEN「テスターの使い方」",
                url: "https://chirimen.org/electronics/how-to-use-a-multimeter",
              },
            ],
            summary:
              "マルチメーターで、電圧、電流、抵抗、導通を測ってみる。設計した値と、実物で測った値を比べる。",
            timing: "いつでも",
            title: "マルチメーター",
          },
          {
            id: "tm-em-scope-la",
            links: [
              {
                label: "CHIRIMEN「オシロスコープの使い方」",
                url: "https://chirimen.org/electronics/how-to-use-an-oscilloscope",
              },
              {
                label: "sigrok / PulseView",
                url: "https://sigrok.org/wiki/PulseView",
              },
            ],
            summary:
              "オシロスコープで信号の波形を、ロジックアナライザーでデジタル信号の並びを見てみる。コードでは正しいのに動かない原因を、測定から切り分ける。",
            timing: "電子回路を組んだら",
            title: "オシロスコープ・ロジックアナライザー",
          },
          {
            id: "tm-em-spice",
            links: [
              {
                label: "LTspice（Analog Devices）",
                url: "https://www.analog.com/jp/resources/design-tools-and-calculators/ltspice-simulator.html",
              },
              {
                label: "Falstad Circuit Simulator",
                url: "https://www.falstad.com/circuit/",
              },
            ],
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
            links: [
              {
                label: "The Embedded Rust Book",
                url: "https://docs.rust-embedded.org/book/",
              },
              {
                label: "Interrupt（組み込み開発の技術ブログ）",
                url: "https://interrupt.nordicsemi.com/",
              },
            ],
            summary:
              "機器の電源が入ってから動き続ける、ファームウェアを書いてみる。限られたメモリと処理能力の中で、どう作るのかを学ぶ。",
            timing: "マイクロコントローラを動かしたら",
            title: "ファームウェア",
          },
          {
            id: "tm-em-rtos",
            links: [
              {
                label:
                  "TOPPERSプロジェクト「ソフトウェアプラットフォームとRTOSの基礎」",
                url: "https://toppers.jp/trac_user/ev3pf/raw-attachment/wiki/seminar_text/SPF%E3%81%A8RTOS%E3%81%AE%E5%9F%BA%E7%A4%8E2021.pdf",
              },
            ],
            summary:
              "決められた時間までに処理を終えることを守るリアルタイムOSを試す。複数の処理を切り替えながら動かす仕組みを確かめる。",
            timing: "ファームウェアを書いたら",
            title: "リアルタイムOS",
          },
          {
            id: "tm-em-baremetal",
            links: [
              {
                label: "Zenn「STM32F3Discoveryでベアメタル開発Part1」",
                url: "https://zenn.dev/132005/articles/41a604e5ece2c2",
              },
              {
                label: "Interrupt「From Zero to main(): Bare metal C」",
                url: "https://interrupt.nordicsemi.com/blog/zero-to-main-1/",
              },
            ],
            summary:
              "OS を使わずにマイコンを直接動かすベアメタル開発を試す。起動してから自分のコードが動くまでに何が行われているかを調べる。",
            timing: "マイコンを動かしたら",
            title: "ベアメタル開発",
          },
          {
            id: "tm-em-gpio-pwm-adc",
            links: [
              {
                label: "Arduino 公式ドキュメント日本語訳「デジタルピン」",
                url: "https://garretlab.web.fc2.com/arduino.cc/docs/learn/microcontrollers/digital-pins/",
              },
              {
                label: "Arduino 公式ドキュメント日本語訳「PWMの基本」",
                url: "https://garretlab.web.fc2.com/arduino.cc/docs/learn/microcontrollers/analog-output/",
              },
              {
                label: "CHIRIMEN「アナログ-デジタル変換 (ADC)」",
                url: "https://chirimen.org/electronics/analog-to-digital-conversion",
              },
            ],
            summary:
              "GPIO でピンの入出力を、PWM で明るさや速さの調整を、ADC でアナログ値の読み取りを試す。",
            timing: "マイコンを動かしたら",
            title: "GPIO・PWM・ADC",
          },
          {
            id: "tm-em-interrupt-timer-dma",
            links: [
              {
                label: "CHIRIMEN「Arduinoにおけるプロセッサ割り込み」",
                url: "https://chirimen.org/electronics/processor-interrupts-with-arduino",
              },
              {
                label:
                  "STマイクロエレクトロニクス AN4031「STM32F2、STM32F4、および STM32F7 シリーズの DMA コントローラの使用」",
                url: "https://www.st.com/resource/ja/application_note/an4031-using-the-stm32f2-stm32f4-and-stm32f7-series-dma-controller-stmicroelectronics.pdf",
              },
            ],
            summary:
              "割り込みやタイマーで処理を始め、DMA で CPU を使わずにデータを転送する仕組みを試す。処理がいつ完了するかを測る。",
            timing: "マイコンを動かしたら",
            title: "割り込み・タイマー・DMA",
          },
          {
            id: "tm-em-freertos",
            links: [
              {
                label: "Lang-ship「ESP32のFreeRTOS入門 その3 マルチタスク」",
                url: "https://lang-ship.com/blog/work/esp32-freertos-l03-multitask/",
              },
              {
                label:
                  "Lang-ship「ESP32のFreeRTOS入門 その6 セマフォとミューテックス」",
                url: "https://lang-ship.com/blog/work/esp32-freertos-l06-semaphore-mutex/",
              },
              {
                label: "FreeRTOS 公式「Beginner's guide」",
                url: "https://www.freertos.org/Documentation/01-FreeRTOS-quick-start/01-Beginners-guide/00-Overview",
              },
            ],
            summary:
              "FreeRTOS で、複数のタスクを優先度をつけて動かしてみる。共有する資源の扱い方を確かめる。",
            timing: "RTOS を学んだら",
            title: "FreeRTOS",
          },
          {
            id: "tm-em-zephyr",
            links: [
              {
                label:
                  "ZEPエンジニアリング「高移植性リアルタイムOS『Zephyr』入門」",
                url: "https://www.zep.co.jp/magazine/nxp_zephyr_1/",
              },
            ],
            summary:
              "Zephyr で、複数のボードで動くファームウェアを作ってみる。",
            timing: "RTOS を学んだら",
            title: "Zephyr",
          },
          {
            id: "tm-em-jtag-swd",
            links: [
              {
                label: "Interface「オープンソース OpenOCD 入門」（CQ出版）",
                url: "https://interface.cqpub.co.jp/wp-content/uploads/interface/2015/03/if03_096.pdf",
              },
              {
                label: "OpenOCD User's Guide",
                url: "https://openocd.org/doc/html/index.html",
              },
            ],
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
            links: [
              {
                label: "CHIRIMEN「シリアル通信」",
                url: "https://chirimen.org/electronics/serial-communication",
              },
              {
                label: "CHIRIMEN「I2C」",
                url: "https://chirimen.org/electronics/i2c",
              },
              {
                label:
                  "CHIRIMEN「SPI（シリアルペリフェラルインターフェース）」",
                url: "https://chirimen.org/electronics/serial-peripheral-interface-spi",
              },
            ],
            summary:
              "UART、I²C、SPI で、マイコンとセンサーなどの部品をつないで通信してみる。配線の数や速さの違いを比べる。",
            timing: "マイコンを動かしたら",
            title: "UART・I²C・SPI",
          },
          {
            id: "tm-em-can",
            links: [
              {
                label: "マクニカ「CAN通信プロトコルの基礎」",
                url: "https://emb.macnica.co.jp/articles/33225/",
              },
            ],
            summary:
              "自動車や産業機器で使われる CAN の仕組みを学ぶ。複数の機器が一本の線を共有して通信する方法を調べる。",
            timing: "マイコンを動かしたら",
            title: "CAN",
          },
          {
            id: "tm-em-ble-wifi",
            links: [
              {
                label: "araisun.com「はじめてのBLE通信、iOSからESP32のLチカ」",
                url: "https://araisun.com/esp32-bluetooth-blink-led/",
              },
              {
                label: "ムセンコネクト「無線通信規格の種類を一覧比較」",
                url: "https://www.musen-connect.co.jp/blog/course/planning/wireless-technology-comparison/",
              },
            ],
            summary:
              "Bluetooth LE や Wi-Fi で、機器同士や機器とスマートフォンを無線でつないでみる。消費電力や届く距離の違いを比べる。",
            timing: "マイコンを動かしたら",
            title: "Bluetooth LE・Wi-Fi",
          },
          {
            id: "tm-em-mqtt",
            links: [
              {
                label: "CHIRIMEN「MQTT入門」",
                url: "https://chirimen.org/electronics/introduction-to-mqtt",
              },
              { label: "MQTT.org", url: "https://mqtt.org/" },
            ],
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
            links: [
              {
                label: "CHIRIMEN「FPGAはどうやって動いているのか」",
                url: "https://chirimen.org/electronics/how-does-an-fpga-work",
              },
              { label: "HDLBits", url: "https://hdlbits.01xz.net/" },
            ],
            summary:
              "回路の構成を後から書き換えられる FPGA で、簡単な回路を作ってみる。ハードウェアの動きを、プログラムのような言葉で書く方法を知る。",
            timing: "デジタル回路を学んだら",
            title: "FPGA",
          },
          {
            id: "tm-em-hdl",
            links: [
              {
                label:
                  "京都大学 計算機科学実験及演習3「Verilog-HDLによる回路記述」",
                url: "https://isle3hw.kuis.kyoto-u.ac.jp/kuis_le3a_hdl.pdf",
              },
              { label: "HDLBits", url: "https://hdlbits.01xz.net/" },
            ],
            summary:
              "Verilog、SystemVerilog、VHDL などのハードウェア記述言語で、簡単な回路を書いてみる。命令を順に実行するプログラムとの違いを確かめる。",
            timing: "デジタル回路を学んだら",
            title: "Verilog・SystemVerilog・VHDL",
          },
          {
            id: "tm-em-synthesis-timing",
            links: [
              {
                label: "VLSI.JP「OpenLANEと半導体設計入門」",
                url: "https://vlsi.jp/learn_lsi.html",
              },
              {
                label: "Verilator 公式ドキュメント",
                url: "https://verilator.org/guide/latest/",
              },
              {
                label: "OpenSTA（静的タイミング解析、GitHub）",
                url: "https://github.com/parallaxsw/OpenSTA",
              },
            ],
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
            links: [
              {
                label: "CHIRIMEN「PCB基板の基礎」",
                url: "https://chirimen.org/electronics/pcb-basics",
              },
              {
                label: "KiCad「Getting Started in KiCad」",
                url: "https://docs.kicad.org/9.0/ja/getting_started_in_kicad/getting_started_in_kicad.html",
              },
            ],
            summary:
              "ブレッドボードで組んだ回路を、プリント基板の設計に起こしてみる。部品の配置や配線の引き方で、動きやすさが変わることを知る。",
            timing: "電子回路を組んだら",
            title: "PCB設計",
          },
          {
            id: "tm-em-kicad",
            links: [
              {
                label:
                  "ソースに絡まるエスカルゴ「KiCadでの回路図作成から発注用基板データ出力までのやり方」",
                url: "https://rikoubou.hatenablog.com/entry/2024/08/19/174058",
              },
              {
                label: "KiCad「Getting Started in KiCad」（日本語）",
                url: "https://docs.kicad.org/9.0/ja/getting_started_in_kicad/getting_started_in_kicad.html",
              },
            ],
            summary: "KiCad で、回路図を描いて基板を設計してみる。",
            timing: "電子回路を組んだら",
            title: "KiCad",
          },
          {
            id: "tm-em-easyeda",
            links: [
              {
                label:
                  "JLCPCB「EasyEDAで初めてのPCB設計：ゼロから発注までの全手順」",
                url: "https://jlcpcb.com/jp/blog/easyeda-pcb-design-for-beginners",
              },
            ],
            summary: "EasyEDA で、ブラウザから回路図と基板を設計してみる。",
            timing: "電子回路を組んだら",
            title: "EasyEDA",
          },
          {
            id: "tm-em-erc-drc",
            links: [
              {
                label: "KiCad「回路図エディター」（ERC）",
                url: "https://docs.kicad.org/9.0/ja/eeschema/eeschema.html",
              },
              {
                label: "KiCad「PCB エディター」（DRC）",
                url: "https://docs.kicad.org/9.0/ja/pcbnew/pcbnew.html",
              },
            ],
            summary:
              "回路図を描き、電気的なルールチェック（ERC）と設計ルールチェック（DRC）で誤りを見つけてみる。ルールを満たすことと、望ましい製品になることの違いを考える。",
            timing: "基板を設計したら",
            title: "回路図・ERC・DRC",
          },
          {
            id: "tm-em-bom-manufacturing",
            links: [
              {
                label: "JLCPCB「PCBアセンブリの部品表(BOM)ファイル」",
                url: "https://jlcpcb.com/jp/help/article/bill-of-materials-for-pcb-assembly",
              },
              {
                label: "JLCPCB「プリント基板の製造と組立能力」",
                url: "https://jlcpcb.com/jp/capabilities/pcb-capabilities",
              },
            ],
            summary:
              "部品表（BOM）を作り、基板を試作・製造して、届いた基板を検査してみる。部品の入手性や再製造にかかる時間と費用を確かめる。",
            timing: "基板を設計したら",
            title: "BOM・試作・製造・検査",
          },
        ],
      },
      {
        id: "tm-em-cad",
        links: [
          {
            label: "FreeCAD 公式ドキュメント（日本語）",
            url: "https://wiki.freecad.org/Getting_started/ja",
          },
          {
            label: "Fusion 公式「学習とサポート」",
            url: "https://help.autodesk.com/view/fusion360/JPN/",
          },
        ],
        summary:
          "CAD で、基板や部品を収める筐体や機構を設計してみる。基板の大きさや取り付け穴を、筐体の設計と合わせる。",
        timing: "電子回路を組んだら",
        title: "CAD・機構設計",
      },
      {
        id: "tm-em-iot",
        links: [
          {
            label: "AWS IoT Core デベロッパーガイド",
            url: "https://docs.aws.amazon.com/ja_jp/iot/latest/developerguide/what-is-aws-iot.html",
          },
          {
            label: "IPA「IoT開発におけるセキュリティ設計の手引き」",
            url: "https://www.ipa.go.jp/security/iot/iotguide.html",
          },
        ],
        summary:
          "センサーの値をインターネット経由で集め、離れた場所から確かめられる仕組みを作ってみる。電池の持ちや通信の安全性も考える。",
        timing: "マイクロコントローラを動かしたら",
        title: "IoT",
      },
      {
        id: "tm-em-control",
        links: [
          {
            label: "制御工学ブログ「PID制御の基本理論と設計法」",
            url: "https://blog.control-theory.com/entry/pid-control",
          },
        ],
        summary:
          "センサーで測った値をもとに、モーターなどの動きを目標に近づける制御の方法を学ぶ。設定する値によって、行き過ぎや揺れが起きることを確かめる。",
        timing: "マイクロコントローラを動かしたら",
        title: "制御工学",
      },
      {
        id: "tm-em-robotics",
        links: [
          {
            label: "ROS 2 公式ドキュメント「Tutorials」",
            url: "https://docs.ros.org/en/jazzy/Tutorials.html",
          },
        ],
        summary:
          "センサーとモーターを組み合わせて、周りの様子に応じて動くロボットを作ってみる。機械、電子回路、ソフトウェアのどこで問題が起きているのかを切り分ける。",
        timing: "制御工学を学んだら",
        title: "ロボティクス",
      },
      {
        id: "tm-em-design-automation",
        lines: TECH_LESSON_LINES["tm-em-design-automation"],
        summary:
          "人間が配線を一本ずつ引けることだけが基板設計の専門性ではなく、より多くの設計を試せるようになったとき、何を実現するためにどんな制約を設け、どの証拠で設計の妥当性を判断するのかという関係を理解することにハードウェア設計を学ぶ意味があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "自動配線は設計の一部",
      },
      {
        id: "tm-em-datasheet",
        lines: TECH_LESSON_LINES["tm-em-datasheet"],
        summary:
          "データシートに書かれた値を知ることと、手元の部品がどんな条件でどう動くのかを知ることは同じではなく、仕様がどの条件で成り立ち、どこに例外があり、実物とどう対応しているのかを理解することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "データシートの外側",
      },
      {
        id: "tm-em-measurement",
        lines: TECH_LESSON_LINES["tm-em-measurement"],
        summary:
          "測定器に数値や波形が表示されたことと、知りたい現象を正しく観察できたことは同じではなく、数字を得る能力とその数字が何を表しているのかを理解する能力は別であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "測定を疑う",
      },
      {
        id: "tm-em-timing",
        lines: TECH_LESSON_LINES["tm-em-timing"],
        summary:
          "機器の利用目的によっては、平均してどれだけ速く動くかよりも、必要な処理を定められた時間内に実行できるかの方が重要になり、出力される値だけでなく、その値が得られる時刻も機能の一部になることがあると、案内役と話しながら知る。",
        timing: "いつでも",
        title: "時間も仕様である",
      },
      {
        id: "tm-em-battery-life",
        lines: TECH_LESSON_LINES["tm-em-battery-life"],
        summary:
          "部品単体の消費電力が小さいことと、実際の機器が電池で長く安定して動くことは異なり、利用者に必要なことを実現しながら、使える電力をいつ、何のために割り当てるのかを決めることが低消費電力の設計であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "電池の寿命を設計する",
      },
      {
        id: "tm-em-hardware-in-loop",
        lines: TECH_LESSON_LINES["tm-em-hardware-in-loop"],
        summary:
          "実機を必要とする開発でも、あらゆる変更を実機でしか検証できないわけではなく、実機への依存が必要な場所と必要でない場所を見極めることも組み込みの開発環境を設計する能力であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "実機で確かめるべきこと",
      },
      {
        id: "tm-em-safe-updates",
        lines: TECH_LESSON_LINES["tm-em-safe-updates"],
        summary:
          "OTAで更新できる仕組みを作ることと、更新に失敗しても利用者が機器を使い続けられるようにすることは別であり、失敗を避けることに加えて、失敗が起きても利用者が著しい不利益を受けない構造を作ることが、機器を届けた後まで含めた設計であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "更新に失敗しても",
      },
      {
        id: "tm-em-manufacturing",
        lines: TECH_LESSON_LINES["tm-em-manufacturing"],
        summary:
          "一台の試作品を動かすことと、同じ機器を多くの人に届けることは異なる問題であり、作ったものを使う人、製造する人、検査する人、修理する人にとってどんな構造が成り立つのかを想像することにも価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "試作と量産の壁",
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
            links: [
              {
                label: "アルゴリズムビジュアル大事典（アニメーション）",
                url: "https://yutaka-watanobe.github.io/star-aida/books/",
              },
              {
                label: "AtCoder Beginners Selection",
                url: "https://atcoder.jp/contests/abs",
              },
              {
                label: "MIT 6.006 Introduction to Algorithms（OpenCourseWare）",
                url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
              },
            ],
            summary:
              "探索や並べ替えなどの手順を学び、自分で書いてみる。同じ結果でも、手順の選び方で処理の速さが大きく変わることが分かる。",
            timing: "プログラムを書けるようになったら",
            title: "アルゴリズム",
          },
          {
            id: "tm-cs-ds",
            links: [
              {
                label: "アルゴリズムビジュアル大事典（アニメーション）",
                url: "https://yutaka-watanobe.github.io/star-aida/books/",
              },
              {
                label: "Open Data Structures（日本語訳）",
                url: "https://sites.google.com/view/open-data-structures-ja/home",
              },
            ],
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
            links: [
              {
                label: "筑波大学「離散構造」講義テキスト",
                url: "https://www.logic.cs.tsukuba.ac.jp/~kam/lecture/discrete2013/text/main.pdf",
              },
            ],
            summary:
              "集合、論理、グラフなど、とびとびの値を扱う数学を学ぶ。アルゴリズムやデータベースを説明するときの言葉になる。",
            timing: "いつでも",
            title: "離散数学",
          },
          {
            id: "tm-cs-automata",
            links: [
              {
                label: "佐賀大学「形式言語とオートマトン」講義テキスト",
                url: "https://www.fu.is.saga-u.ac.jp/yaman/AUTOMATA2/auto.pdf",
              },
              { label: "regex101", url: "https://regex101.com/" },
            ],
            summary:
              "有限オートマトンや正規表現、文脈自由文法など、言語を扱う計算のモデルを学ぶ。正規表現で表せるものと表せないものを確かめる。",
            timing: "離散数学を学んだら",
            title: "オートマトン・形式言語",
          },
          {
            id: "tm-cs-computability",
            links: [
              {
                label:
                  "コンピューター科学概論「コンピューターでは解けない問題」",
                url: "https://tkub.github.io/edu/cs/11-halting/cs-11.html",
              },
            ],
            summary:
              "どんなプログラムでも解けない問題があることを、計算のモデルを使って学ぶ。プログラムが止まるかどうかを判定できない理由を追ってみる。",
            timing: "離散数学を学んだら",
            title: "計算可能性理論",
          },
          {
            id: "tm-cs-complexity",
            links: [
              {
                label: "神戸大学「計算量理論」第1章",
                url: "https://www2.kobe-u.ac.jp/~ky/complexity/chap1.pdf",
              },
              {
                label: "東京都立大学「計算可能性理論（第II部 計算複雑性）」",
                url: "https://mathsuzuki.fpark.tmu.ac.jp/lec/np24/computability_part2_k1.pdf",
              },
            ],
            summary:
              "問題を解くのに必要な時間や記憶の量が、入力の大きさに応じてどう増えるのかを学ぶ。効率よく解く方法が知られていない問題があることを知る。",
            timing: "アルゴリズムを学んだら",
            title: "計算量理論",
          },
        ],
      },
      {
        id: "tm-cs-arch",
        links: [
          {
            label: "法政大学「コンピュータ構成と設計」講義資料",
            url: "https://yamin.cis.k.hosei.ac.jp/lectures/cod/index.html",
          },
          { label: "Nand2Tetris", url: "https://www.nand2tetris.org/" },
        ],
        summary:
          "CPU やメモリがどのように命令を実行しているのかを学ぶ。書いたプログラムが実際にどう動くのかの見通しが立つ。",
        timing: "いつでも",
        title: "コンピュータアーキテクチャ",
      },
      {
        id: "tm-cs-os",
        links: [
          {
            label: "1000行でOSを作ってみよう",
            url: "https://1000os.seiya.me/ja",
          },
          {
            label: "RISC-V 版 xv6 テキストの和訳（菅原研究室）",
            url: "https://www.sugawara-lab.jp/lecture",
          },
        ],
        summary:
          "プロセスやメモリ、ファイルを OS がどう管理しているのかを学ぶ。複数のプログラムが同時に動ける理由が分かる。",
        timing: "コンピュータアーキテクチャを学んだら",
        title: "オペレーティングシステム",
      },
      {
        id: "tm-cs-network",
        links: [
          {
            label: "3 Minutes Networking「第40回 レイヤ4 TCP シーケンス番号」",
            url: "https://www5e.biglobe.ne.jp/~aji/3min/40.html",
          },
          {
            label: "3 Minutes Networking「第41回 レイヤ4 TCP ウィンドウ」",
            url: "https://www5e.biglobe.ne.jp/~aji/3min/41.html",
          },
        ],
        summary:
          "データを小さな単位に分けて送り、届いたかを確かめる通信の仕組みを、層に分けて学ぶ。通信が失われたり遅れたりしても届く理由が分かる。",
        timing: "いつでも",
        title: "コンピュータネットワーク",
      },
      {
        id: "tm-cs-plt",
        links: [
          {
            label:
              "京都大学「プログラミング言語処理系」講義資料（IoPLMaterials）",
            url: "https://kuis-isle3sw.github.io/IoPLMaterials/",
          },
        ],
        summary:
          "型や評価の仕組みなど、プログラミング言語がどう作られているのかを学ぶ。言語ごとの違いを説明できるようになる。",
        timing: "二つ以上の言語を書いたら",
        title: "プログラミング言語理論",
      },
      {
        id: "tm-cs-compiler",
        links: [
          {
            label:
              "京都大学「プログラミング言語処理系」講義資料（IoPLMaterials）",
            url: "https://kuis-isle3sw.github.io/IoPLMaterials/",
          },
          {
            label: "低レイヤを知りたい人のためのCコンパイラ作成入門",
            url: "https://www.sigbus.info/compilerbook",
          },
        ],
        summary:
          "書いたプログラムを読み取り、実行できる形に変える仕組みを学ぶ。小さな計算式を読んで計算するプログラムを作ってみる。",
        timing: "データ構造を学んだら",
        title: "コンパイラ・インタプリタ",
      },
      {
        id: "tm-cs-types",
        links: [
          {
            label:
              "ソフトウェアの基礎 第2巻「プログラミング言語の基礎」（日本語訳）",
            url: "https://www.chiguri.info/sfja/plf/toc.html",
          },
        ],
        summary:
          "型を使って、プログラムが実行前に誤りを含まないことを確かめる理論を学ぶ。型の付け方の規則を、自分の手で追ってみる。",
        timing: "プログラミング言語理論を学んだら",
        title: "型理論",
      },
      {
        id: "tm-cs-information",
        links: [
          {
            label: "西田豊明「情報符号理論」講義スライドとノート",
            url: "https://sites.google.com/view/toyoakinishida-j/%E6%83%85%E5%A0%B1%E7%AC%A6%E5%8F%B7%E7%90%86%E8%AB%96",
          },
        ],
        summary:
          "情報の量を数値で測る考え方を学ぶ。データをどこまで小さく圧縮できるのか、雑音の中でどう正しく伝えるのかが分かる。",
        timing: "確率を学んだら",
        title: "情報理論",
      },
      {
        id: "tm-cs-crypto",
        links: [
          {
            label: "クラウドを支えるこれからの暗号技術（無料PDF）",
            url: "https://herumi.github.io/ango/",
          },
          { label: "CryptoHack", url: "https://cryptohack.org/" },
        ],
        summary:
          "暗号の安全性を、数学を使ってどう示すのかを学ぶ。鍵を知らない人には、内容を現実的な時間で読めないと言える理由を追ってみる。",
        timing: "離散数学を学んだら",
        title: "暗号理論",
      },
      {
        id: "tm-cs-concurrency",
        links: [
          {
            label: "慶應義塾大学 プログラミング言語論「並行プログラミング」",
            url: "https://web.sfc.keio.ac.jp/~hattori/prog-theory/ja/concurrent.html",
          },
          {
            label: "The Rust Programming Language 日本語版「状態共有並行性」",
            url: "https://doc.rust-jp.rs/book-ja/ch16-03-shared-state.html",
          },
        ],
        summary:
          "複数の処理を同時に進めるときに起こる問題と、その防ぎ方を学ぶ。同じデータを同時に書き換えると何が起こるのかを確かめる。",
        timing: "オペレーティングシステムを学んだら",
        title: "並行・並列計算",
      },
      {
        id: "tm-cs-formal",
        links: [
          {
            label:
              "Zenn「TLA+とTLC入門：順番によって起きるバグを形式検証で発見する」",
            url: "https://zenn.dev/polysoft/articles/613da360ca673c",
          },
          { label: "Learn TLA+", url: "https://learntla.com/" },
        ],
        summary:
          "プログラムや設計が仕様どおりに動くことを、数学的に確かめる方法を学ぶ。小さな仕様を書いて、検証の道具で確かめてみる。考え方と限界は、共通技術の「形式手法」で詳しく扱う。",
        timing: "論理を学んだら",
        title: "形式手法・形式検証",
      },
      {
        id: "tm-cs-db-theory",
        links: [
          {
            label: "名古屋大学「データベース1・2」講義資料",
            url: "https://www.db.is.i.nagoya-u.ac.jp/~ishikawa/lectures/db19/",
          },
        ],
        summary:
          "関係モデル、関係代数、正規化、トランザクションの理論など、データベースを支える理論を学ぶ。",
        timing: "SQL を書いたら",
        title: "データベース理論",
      },
      {
        id: "tm-cs-distributed",
        links: [
          {
            label: "分散システムについて語らせてくれ（kumagi）",
            url: "https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system",
          },
          {
            label: "Distributed Systems（Martin Kleppmann の講義ノート）",
            url: "https://www.cl.cam.ac.uk/teaching/2425/ConcDisSys/dist-sys-notes.pdf",
          },
        ],
        summary:
          "複数の計算主体が通信しながら協調するときの、通信の遅れ、故障、合意などのモデルを学ぶ。特定のクラウド製品ではなく、成り立つことと成り立たないことを考える。",
        timing: "アルゴリズムを学んだら",
        title: "分散計算",
      },
      {
        id: "tm-cs-hci",
        links: [
          {
            label:
              "東京大学「ユーザインタフェース」第1回 講義資料（五十嵐健夫）",
            url: "https://www-ui.is.s.u-tokyo.ac.jp/~takeo/course/2019/ui/introduction.pdf",
          },
          {
            label: "CHI 2026 のプログラム（論文一覧）",
            url: "https://programs.sigchi.org/chi/2026",
          },
        ],
        summary:
          "人とコンピュータの関わりを研究し評価する学問としての HCI を学ぶ。論文を一本読み、どのように評価しているかを確かめる。",
        timing: "いつでも",
        title: "人間とコンピュータの相互作用（HCI）",
      },
      {
        id: "tm-cs-limits-of-computation",
        lines: TECH_LESSON_LINES["tm-cs-limits-of-computation"],
        summary:
          "計算量や計算可能性には基本的な関係でさえまだ分かっていないことが多く、当然と思われていた制約が覆ることもあることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "計算の限界を探る",
      },
      {
        id: "tm-cs-meaning-of-optimal",
        lines: TECH_LESSON_LINES["tm-cs-meaning-of-optimal"],
        summary:
          "長く使われているデータ構造でも効率の限界がすべて分かっているわけではなく、最良の計算量を覚えるだけでなく、「最適」が何を効率と定義し、どの条件のもとで成り立つのかを知ることにも価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "何について最適か？",
      },
      {
        id: "tm-cs-language-machine",
        lines: TECH_LESSON_LINES["tm-cs-language-machine"],
        summary:
          "プログラミング言語は物理的な機械の上に別の機械を定義していると考えられ、構文やライブラリの使い方を知ることと、言語が何を保証し、どういう意味でプログラムを実行しているのかを知ることは異なることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "言語が定める約束",
      },
      {
        id: "tm-cs-numerical-computing",
        lines: TECH_LESSON_LINES["tm-cs-numerical-computing"],
        summary:
          "数学では同じ結果になる式がコンピュータの上では異なる結果になることがあり、数学の対象と有限の表現との差を扱う数値計算という分野を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "有限精度の世界",
      },
      {
        id: "tm-cs-information-discard",
        lines: TECH_LESSON_LINES["tm-cs-information-discard"],
        summary:
          "圧縮は保存の費用を減らすだけでなく、情報の何が重要で何を省いてよいかを扱うことでもあり、ある世界をどんな表現へ写し取り、何を同じものとして扱うかが、情報を利用する可能性と限界を形作ることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "何を捨てられるか？",
      },
      {
        id: "tm-cs-prove-without-revealing",
        lines: TECH_LESSON_LINES["tm-cs-prove-without-revealing"],
        summary:
          "学生であることを示すために学生証のすべてを見せる必要があるとは限らず、暗号学では、ある人が何を知り、何を知る必要がなく、何を根拠に相手の主張を信頼できるのかという関係を数学的な対象として扱えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "秘密のまま証明する",
      },
      {
        id: "tm-cs-programming-for-whom",
        lines: TECH_LESSON_LINES["tm-cs-programming-for-whom"],
        summary:
          "コンピュータで表現したり考えたりする人のすべてがエンジニアを目指すわけではなく、エンジニアではない人が計算を使えるようにする研究にも独立した価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "誰のためのプログラミング？",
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
        links: [
          {
            label: "IPA「情報セキュリティ」",
            url: "https://www.ipa.go.jp/security/index.html",
          },
          {
            label: "インターネットの安全・安心ハンドブック",
            url: "https://security-portal.cyber.go.jp/guidance/handbook.html",
          },
        ],
        summary:
          "情報を守るとはどういうことか、守るべきものと脅威、対策の考え方を学ぶ。身近なサービスで、何が守られているのかを考えてみる。",
        timing: "いつでも",
        title: "セキュリティの基礎",
      },
      {
        id: "tm-se-risk",
        lines: TECH_LESSON_LINES["tm-se-risk"],
        summary:
          "何を守り、どのような脅威によって誰が影響を受けるのかを考え、データの流れや権限から防ぐべき問題を具体化することと、設計や運用の変化に合わせて脅威を捉え直すことを、案内役と話しながら知る。",
        timing: "セキュリティの基礎を学んだら",
        title: "リスク・脅威モデリング",
        under: [
          {
            id: "tm-se-assets-threats",
            links: [
              {
                label:
                  "Microsoft Learn「データフロー ダイアグラムの要素を使用して脅威モデルを作成する」",
                url: "https://learn.microsoft.com/ja-jp/training/modules/tm-create-a-threat-model-using-foundational-data-flow-diagram-elements/",
              },
              {
                label:
                  "脅威モデリング宣言（Threat Modeling Manifesto 日本語訳）",
                url: "https://coky-t.github.io/threatmodelingmanifesto-ja/",
              },
            ],
            summary:
              "自分のサービスで、守りたい資産、それを脅かす相手や事故、データの流れと信頼境界を図に書き出してみる。",
            timing: "セキュリティの基礎を学んだら",
            title: "資産・脅威・信頼境界",
          },
          {
            id: "tm-se-stride",
            links: [
              {
                label:
                  "Microsoft Learn「Threat Modeling Tool の脅威」（STRIDE）",
                url: "https://learn.microsoft.com/ja-jp/azure/security/develop/threat-modeling-tool-threats",
              },
              {
                label:
                  "Microsoft Learn「フレームワークを使用して、脅威を特定し、リスクを軽減または排除する方法を見つける」",
                url: "https://learn.microsoft.com/ja-jp/training/modules/tm-use-a-framework-to-identify-threats-and-find-ways-to-reduce-or-eliminate-risk/",
              },
            ],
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
            links: [
              {
                label: "OWASP Top 10:2025（日本語）",
                url: "https://top10.owasp.org/2025/ja/",
              },
            ],
            summary:
              "OWASP Top 10 を読み、よく起きる脆弱性の種類と、それぞれがどの入力や境界の扱いから生まれるのかを学ぶ。",
            timing: "セキュリティの基礎を学んだら",
            title: "OWASP Top 10",
          },
          {
            id: "tm-be-auth",
            links: [
              {
                label: "OWASP Top 10:2025「認証の不備」",
                url: "https://top10.owasp.org/2025/ja/A07_2025-Authentication_Failures/",
              },
              {
                label: "OWASP Top 10:2025「アクセス制御の不備」",
                url: "https://top10.owasp.org/2025/ja/A01_2025-Broken_Access_Control/",
              },
            ],
            summary:
              "利用者が誰かを確かめる認証と、何をしてよいかを決める認可の仕組みを学ぶ。安全に作るために気をつける点を知る。",
            timing: "API を作れるようになったら",
            title: "認証・認可",
          },
          {
            id: "tm-se-injection",
            links: [
              {
                label: "IPA「安全なウェブサイトの作り方」",
                url: "https://www.ipa.go.jp/security/vuln/websecurity/index.html",
              },
              {
                label: "OWASP Juice Shop",
                url: "https://owasp.org/www-project-juice-shop/",
              },
            ],
            summary:
              "インジェクション、XSS、CSRF、SSRF が起きる仕組みを、自分の管理する環境で再現して確かめる。データが命令として解釈されていないかを考える。",
            timing: "セキュリティの基礎を学んだら",
            title: "インジェクション・XSS・CSRF・SSRF",
          },
          {
            id: "tm-se-cookie-csp",
            links: [
              {
                label: "MDN「HTTP Cookie の使用」",
                url: "https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/Cookies",
              },
              {
                label: "MDN「コンテンツセキュリティポリシー (CSP)」",
                url: "https://developer.mozilla.org/ja/docs/Web/HTTP/Guides/CSP",
              },
              {
                label:
                  "IPA「安全なウェブサイトの作り方 - 1.4 セッション管理の不備」",
                url: "https://www.ipa.go.jp/security/vuln/websecurity/session-management.html",
              },
            ],
            summary:
              "Cookie の属性やセッションの管理、Content Security Policy で、ブラウザ側の守りを設定してみる。",
            timing: "セキュリティの基礎を学んだら",
            title: "Cookie・セッション・CSP",
          },
          {
            id: "tm-se-coding",
            links: [
              {
                label: "IPA「安全なウェブサイトの作り方」",
                url: "https://www.ipa.go.jp/security/vuln/websecurity/about.html",
              },
              {
                label: "OWASP Top 10:2025 日本語版",
                url: "https://top10.owasp.org/2025/ja/",
              },
            ],
            summary:
              "入力の確かめ方や、秘密の情報の扱い方など、脆弱性を作り込まないための書き方を学ぶ。自分の書いたコードを見直してみる。",
            timing: "プログラムを書けるようになったら",
            title: "セキュアコーディング",
          },
        ],
      },
      {
        id: "tm-se-network",
        links: [
          {
            label:
              "ネットワークエンジニアとして「Wiresharkでパケットキャプチャ」",
            url: "https://www.infraexpert.com/info/wiresharkindex.html",
          },
          {
            label: "Cloudflare Learning Center「中間者攻撃とは？」",
            url: "https://www.cloudflare.com/ja-jp/learning/security/threats/on-path-attack/",
          },
        ],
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
            links: [
              {
                label: "とほほのWWW入門「とほほの暗号化入門」",
                url: "https://www.tohoho-web.com/ex/crypt.html",
              },
              {
                label: "Cloudflare Learning Center「公開鍵暗号とは？」",
                url: "https://www.cloudflare.com/ja-jp/learning/ssl/how-does-public-key-encryption-work/",
              },
            ],
            summary:
              "共通鍵暗号と公開鍵暗号の仕組みと、それぞれが向いている場面を学ぶ。",
            timing: "セキュリティの基礎を学んだら",
            title: "共通鍵・公開鍵暗号",
          },
          {
            id: "tm-se-hash-sig",
            links: [
              {
                label: "ネットワークエンジニアとして「デジタル署名とは」",
                url: "https://www.infraexpert.com/study/security5.html",
              },
              {
                label: "とほほのWWW入門「とほほの暗号化入門」",
                url: "https://www.tohoho-web.com/ex/crypt.html",
              },
            ],
            summary:
              "ハッシュ関数とデジタル署名が、それぞれ何を保証するのかを学ぶ。暗号化との違いを確かめる。",
            timing: "セキュリティの基礎を学んだら",
            title: "ハッシュ・デジタル署名",
          },
          {
            id: "tm-se-keys-random",
            links: [
              {
                label: "IPA「暗号鍵設定ガイダンス」",
                url: "https://www.ipa.go.jp/security/crypto/guideline/ckms_setting.html",
              },
              {
                label: "OWASP「Cryptographic Storage Cheat Sheet」",
                url: "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html",
              },
            ],
            summary:
              "鍵の生成、保管、更新、廃棄と、安全な乱数の作り方を学ぶ。暗号の強さが鍵の扱いに左右されることを確かめる。",
            timing: "セキュリティの基礎を学んだら",
            title: "鍵管理・乱数",
          },
          {
            id: "tm-se-tls-pki",
            links: [
              {
                label:
                  "PKIちゃんねる「TLSハンドシェイクとは：TLS 1.3の鍵共有と証明書認証を図解」",
                url: "https://pki-channel.com/ja/articles/what-is-tls-handshake",
              },
              {
                label: "Let's Encrypt「Let's Encrypt の仕組み」",
                url: "https://letsencrypt.org/ja/how-it-works/",
              },
            ],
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
            links: [
              {
                label:
                  "脆弱性診断士スキルマッププロジェクト「Webアプリケーション脆弱性診断ガイドライン」",
                url: "https://github.com/WebAppPentestGuidelines/WebAppPentestGuidelines",
              },
              {
                label: "IPA「ウェブ健康診断仕様」（PDF）",
                url: "https://www.ipa.go.jp/security/vuln/websecurity/ug65p900000196e2-att/000017319.pdf",
              },
            ],
            summary:
              "システムに脆弱性がないかを、決められた手順で調べる方法を学ぶ。許可を得たものだけを調べるという決まりも知る。",
            timing: "Webアプリケーションセキュリティを学んだら",
            title: "脆弱性診断",
          },
          {
            id: "tm-se-zap-burp",
            links: [
              {
                label: "サンアットマーク「OWASP ZAP 基本的な使い方」",
                url: "https://sunatmark.co.jp/blog/tech/development-testing/owaspzap",
              },
              {
                label: "PortSwigger「Burp Suite documentation」",
                url: "https://portswigger.net/burp/documentation",
              },
            ],
            summary:
              "OWASP ZAP や Burp Suite で、自分の管理する環境や明示的に許可された演習環境のアプリケーションを診断してみる。",
            timing: "脆弱性診断を学んだら",
            title: "OWASP ZAP・Burp Suite",
          },
          {
            id: "tm-se-cve-cvss",
            links: [
              {
                label: "IPA「共通脆弱性識別子CVE概説」",
                url: "https://www.ipa.go.jp/security/vuln/scap/cve.html",
              },
              {
                label:
                  "SecuShard「CVSSとは？CVEとの違い・深刻度の目安と「スコアだけで判断しない」理由」",
                url: "https://secushard.co.jp/media/cvss/",
              },
            ],
            summary:
              "公開された脆弱性の識別番号（CVE）と深刻度の指標（CVSS）を読んでみる。数値だけで優先順位が決まらない理由を考える。",
            timing: "セキュリティの基礎を学んだら",
            title: "CVE・CVSS",
          },
          {
            id: "tm-se-disclosure",
            links: [
              {
                label: "IPA「脆弱性関連情報の届出受付」",
                url: "https://www.ipa.go.jp/security/todokede/vuln/index.html",
              },
              {
                label: "GitHub Docs「セキュリティ脆弱性の調整された開示」",
                url: "https://docs.github.com/ja/code-security/concepts/vulnerability-reporting-and-management/coordinated-disclosure",
              },
            ],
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
            links: [
              {
                label:
                  "Qiita「package-lock.json をコミットしないと何がずれるか」",
                url: "https://qiita.com/ennagara128/items/c51dec406b105899c41f",
              },
              {
                label: "GitHub「依存関係グラフ」",
                url: "https://docs.github.com/ja/code-security/concepts/supply-chain-security/dependency-graph",
              },
            ],
            summary:
              "依存関係とロックファイルの役割を学ぶ。自分のプロジェクトが何にどの版で依存しているかを確かめる。",
            timing: "セキュリティの基礎を学んだら",
            title: "依存関係・ロックファイル",
          },
          {
            id: "tm-se-sca-sbom",
            links: [
              {
                label:
                  "GitHub Docs「リポジトリのソフトウェア部品表のエクスポート」",
                url: "https://docs.github.com/ja/code-security/how-tos/secure-your-supply-chain/establish-provenance-and-integrity/export-dependencies-as-sbom",
              },
              {
                label: "OWASP Dependency-Check",
                url: "https://owasp.org/www-project-dependency-check/",
              },
            ],
            summary:
              "依存関係の既知の脆弱性を調べる SCA と、構成要素の一覧である SBOM を作ってみる。",
            timing: "セキュリティの基礎を学んだら",
            title: "SCA・SBOM",
          },
          {
            id: "tm-se-slsa",
            links: [
              {
                label: "GitHub Docs「アーティファクト証明書」",
                url: "https://docs.github.com/ja/actions/concepts/security/artifact-attestations",
              },
              { label: "SLSA 公式サイト", url: "https://slsa.dev/" },
            ],
            summary:
              "成果物の出所や生成過程を確かめる SLSA、来歴、署名の考え方を学ぶ。",
            timing: "セキュリティの基礎を学んだら",
            title: "SLSA・来歴・署名",
          },
          {
            id: "tm-se-cicd-secrets",
            links: [
              {
                label: "OWASP Top 10 CI/CD セキュリティリスク 日本語訳",
                url: "https://github.com/coky-t/owasp-top-10-ci-cd-security-risks-ja/blob/main/Document/index.md",
              },
              {
                label:
                  "GitHub「ワークフローでの認証に GITHUB_TOKEN を使用する」",
                url: "https://docs.github.com/ja/actions/tutorials/authenticate-with-github_token",
              },
            ],
            summary:
              "CI/CD に与えている権限と、使っている秘密情報を洗い出し、必要な分だけに絞ってみる。",
            timing: "セキュリティの基礎を学んだら",
            title: "CI/CDの権限と秘密情報",
          },
        ],
      },
      {
        id: "tm-se-forensics",
        links: [
          {
            label: "JPCERT/CC「Log Analysis Training」",
            url: "https://jpcertcc.github.io/log-analysis-training/",
          },
          {
            label:
              "IPA「インシデント対応へのフォレンジック技法の統合に関するガイド」（SP 800-86 日本語訳、PDF）",
            url: "https://www.ipa.go.jp/security/reports/oversea/nist/ug65p90000019cp4-att/begoj9000000bf0q.pdf",
          },
        ],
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
        summary:
          "安全な設定を選べることと多くの利用者が安全に使えていることは異なり、利用する側の役割は残りつつも、利用者の能力や環境によって安全性に大きな差が生まれないようにすることもセキュリティに関わる設計の一つであることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "安全を利用者任せにしない",
      },
      {
        id: "tm-se-vulnerability-classes",
        lines: TECH_LESSON_LINES["tm-se-vulnerability-classes"],
        summary:
          "見つかった脆弱性を修正し続けることとは別に、似た種類の問題が発生する仕組みそのものを変えられることがあり、将来同じ問題を修正しなくて済むようにする能力にもセキュリティの専門性があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "脆弱性を根から減らす",
      },
      {
        id: "tm-se-human-error",
        lines: TECH_LESSON_LINES["tm-se-human-error"],
        summary:
          "知識があり普段から気をつけている人でも判断を誤ることはあり、誤った利用者を責めるのではなく、人間が誤ることを前提に被害につながりにくい仕組みを作るという見方を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "人は間違えるもの",
      },
      {
        id: "tm-se-whom-encryption-protects",
        lines: TECH_LESSON_LINES["tm-se-whom-encryption-protects"],
        summary:
          "暗号化されていると知っただけでは誰から情報を守れるのかは分からず、鍵を誰が使えるのかで安全性の性質が変わり、提供者が中身を読めないことは提供者が復旧できないことでもあるという点と、善意に頼らずに約束を仕組みで実現するという暗号技術の意味を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "誰を信頼するのか？",
      },
      {
        id: "tm-se-patch-delivery",
        lines: TECH_LESSON_LINES["tm-se-patch-delivery"],
        summary:
          "脆弱性の修正版を公開しても古いバージョンを使い続ける人にはまだ問題が残り、修正によっていつ、どの利用者が実際に守られるようになったのかまでがセキュリティの問題であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "修正を届けるまで",
      },
      {
        id: "tm-se-after-easy-discovery",
        lines: TECH_LESSON_LINES["tm-se-after-easy-discovery"],
        summary:
          "AIで脆弱性を見つけやすくなっても、それだけで安全な社会が実現するわけではなく、発見した問題を確認し、対応し、修正を届ける人や仕組みも必要で、発見した人とその情報を受け取って改善する人の協力が問われることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "脆弱性発見のその先",
      },
      {
        id: "tm-se-silent-alerts",
        lines: TECH_LESSON_LINES["tm-se-silent-alerts"],
        summary:
          "警告が一つも出ていないことは攻撃がないことを意味するとは限らず、得られた証拠から何を主張でき、別の説明が成り立たないか、何がまだ判断できないのかを扱うこともセキュリティの検知であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "沈黙は安全ではない",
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
          "異なるシステムのデータを意味を揃えて届ける仕組みと、処理の失敗や変更があっても安全に再実行し、データを継続して届けられるように設計することを、案内役と話しながら知る。",
        timing: "SQL を書いたら",
        title: "データパイプライン",
        under: [
          {
            id: "tm-de-etl",
            links: [
              {
                label: "Google Cloud「ETL とは」",
                url: "https://cloud.google.com/learn/what-is-etl?hl=ja",
              },
              {
                label: "AWS「ETL と ELT の違い」",
                url: "https://aws.amazon.com/jp/compare/the-difference-between-etl-and-elt/",
              },
            ],
            summary:
              "データを加工してから保存する ETL と、保存してから加工する ELT の違いを学ぶ。それぞれが向いている場面を比べる。",
            timing: "データパイプラインを作ったら",
            title: "ETL・ELT",
          },
          {
            id: "tm-de-cdc",
            links: [
              {
                label: "Debezium 公式「Tutorial」",
                url: "https://debezium.io/documentation/reference/stable/kc-tutorial.html",
              },
            ],
            summary:
              "データベースの変更を順に取り出して別のシステムへ届ける CDC を、Debezium で試してみる。",
            timing: "データパイプラインを作ったら",
            title: "CDC・Debezium",
          },
          {
            id: "tm-de-airbyte",
            links: [
              {
                label: "Airbyte 公式ドキュメント「Getting Started」",
                url: "https://docs.airbyte.com/platform/using-airbyte/getting-started/oss-quickstart",
              },
            ],
            summary:
              "Airbyte で、外部のサービスやデータベースからデータを取り込んでみる。",
            timing: "SQL を書いたら",
            title: "Airbyte",
          },
          {
            id: "tm-de-dbt",
            links: [
              {
                label: "Zenn「dbt入門」",
                url: "https://zenn.dev/psc/articles/f1bd403b3a3d95",
              },
              {
                label: "dbt 公式「Add data tests to your DAG」",
                url: "https://docs.getdbt.com/docs/build/data-tests",
              },
            ],
            summary:
              "dbt で、データウェアハウスの中の変換を SQL で書き、テストやドキュメントと一緒に管理してみる。",
            timing: "SQL を書いたら",
            title: "dbt",
          },
          {
            id: "tm-de-airflow",
            links: [
              {
                label: "Apache Airflow 公式「Tutorials」",
                url: "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/index.html",
              },
            ],
            summary:
              "Airflow で、処理の順序と依存関係をワークフローとして定義し、定期的に動かしてみる。",
            timing: "データパイプラインを作ったら",
            title: "Airflow",
          },
          {
            id: "tm-de-dagster",
            links: [
              {
                label:
                  "Zenn「Dagster入門 - Docker Composeで始めるデータパイプライン」",
                url: "https://zenn.dev/toshiro3/articles/dagster-introduction",
              },
              {
                label: "Dagster 公式「Quickstart」",
                url: "https://dagster.io/docs/getting-started/quickstart",
              },
            ],
            summary:
              "Dagster で、作られるデータを中心にパイプラインを定義してみる。Airflow と考え方を比べる。",
            timing: "データパイプラインを作ったら",
            title: "Dagster",
          },
          {
            id: "tm-de-idempotency",
            links: [
              {
                label:
                  "Google Cloud 公式ブログ「Airflow DAG の改良による Cloud Composer の最適化」",
                url: "https://cloud.google.com/blog/ja/products/data-analytics/optimize-cloud-composer-via-better-airflow-dags?hl=ja",
              },
              {
                label:
                  "Google Cloud「Airflow DAG のスケジュール設定とトリガー」",
                url: "https://docs.cloud.google.com/composer/docs/composer-3/schedule-and-trigger-dags?hl=ja",
              },
            ],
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
          "データウェアハウス、データレイク、レイクハウスの保存・処理・利用の仕組みの違いと、現在のデータ利用における課題を明らかにした上で基盤を選ぶことを、案内役と話しながら知る。",
        timing: "SQL を書いたら",
        title: "データ基盤",
        under: [
          {
            id: "tm-de-warehouse",
            links: [
              {
                label: "BigQuery「サンドボックスを使用して BigQuery を試す」",
                url: "https://docs.cloud.google.com/bigquery/docs/sandbox?hl=ja",
              },
              {
                label: "AWS「データウェアハウスとは」",
                url: "https://aws.amazon.com/jp/what-is/data-warehouse/",
              },
            ],
            summary:
              "分析のために、さまざまなデータを一か所に整えて集めるデータウェアハウスを使ってみる。大量のデータを速く集計できる仕組みを知る。",
            timing: "SQL を書いたら",
            title: "データウェアハウス",
          },
          {
            id: "tm-de-lake",
            links: [
              {
                label: "AWS「データレイクとは」",
                url: "https://aws.amazon.com/jp/what-is/data-lake/",
              },
              {
                label:
                  "AWS「データウェアハウス、データレイク、データマートの違い」",
                url: "https://aws.amazon.com/jp/compare/the-difference-between-a-data-warehouse-data-lake-and-data-mart/",
              },
            ],
            summary:
              "形式の違うデータを、元の形のまま大量にためておくデータレイクの仕組みを学ぶ。データウェアハウスとの使い分けを考える。",
            timing: "データウェアハウスを使ったら",
            title: "データレイク",
          },
          {
            id: "tm-de-lakehouse",
            links: [
              {
                label: "Databricks「データレイクハウスとは」",
                url: "https://docs.databricks.com/aws/ja/lakehouse/",
              },
            ],
            summary:
              "データレイクの上で、データウェアハウスのようにテーブルとして扱えるレイクハウスの仕組みを学ぶ。",
            timing: "データレイクを学んだら",
            title: "レイクハウス",
          },
          {
            id: "tm-de-parquet",
            links: [
              {
                label:
                  "Qiita「DuckDBハンズオン これまでのDBとの違いを体感しよう！」",
                url: "https://qiita.com/ys-yoshida/items/63058b9f6682bd66362d",
              },
              {
                label:
                  "PKSHAテックブログ「分析基盤でParquetが選ばれやすい理由をDuckDBで検証してみた」",
                url: "https://zenn.dev/pksha/articles/038bcf47e627c2",
              },
            ],
            summary:
              "列指向のファイル形式 Parquet でデータを保存し、CSV と大きさや読み取りの速さを比べる。",
            timing: "SQL を書いたら",
            title: "Parquet",
          },
          {
            id: "tm-de-iceberg",
            links: [
              {
                label:
                  "apache-iceberg-101-ja「はじめようApache Icebergハンズオン」（GitHub）",
                url: "https://github.com/lawofcycles/apache-iceberg-101-ja",
              },
              {
                label: "Apache Iceberg「Evolution」",
                url: "https://iceberg.apache.org/docs/latest/evolution/",
              },
            ],
            summary:
              "Apache Iceberg で、ファイルの集まりをテーブルとして扱い、スキーマの変更や過去の時点の読み取りを試す。",
            timing: "データレイクを学んだら",
            title: "Apache Iceberg",
          },
          {
            id: "tm-de-delta",
            links: [
              {
                label: "Qiita「Delta Lake のデータフォーマットを理解する」",
                url: "https://qiita.com/c-irei/items/66dfdad42c27548aa27c",
              },
              {
                label: "Delta Lake 公式「Quickstart」",
                url: "https://docs.delta.io/quick-start/",
              },
            ],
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
            links: [
              {
                label:
                  "Databricks「バッチデータ処理とストリーミングデータ処理」",
                url: "https://docs.databricks.com/aws/ja/data-engineering/batch-vs-streaming",
              },
              {
                label: "Apache Spark「Quick Start」",
                url: "https://spark.apache.org/docs/latest/quick-start.html",
              },
            ],
            summary:
              "蓄積したデータをまとめて処理するバッチ処理を作ってみる。処理する範囲と実行の頻度を決める。",
            timing: "データパイプラインを作ったら",
            title: "バッチ処理",
          },
          {
            id: "tm-de-stream",
            links: [
              {
                label:
                  "Databricks「バッチデータ処理とストリーミングデータ処理」",
                url: "https://docs.databricks.com/aws/ja/data-engineering/batch-vs-streaming",
              },
              {
                label: "Apache Flink「Learn Flink」",
                url: "https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/overview/",
              },
            ],
            summary:
              "次々に届くデータを、届いた順にその場で処理する仕組みを学ぶ。まとめて処理する方法と、結果が出るまでの時間を比べる。",
            timing: "データパイプラインを作ったら",
            title: "ストリーム処理",
          },
          {
            id: "tm-de-distributed",
            links: [
              {
                label:
                  "Qiita「Spark SQLによるビッグデータ集計をチューニングするために分散処理の基礎から駈けぬける速習ガイド」",
                url: "https://qiita.com/piyo7/items/b2b26ca5a91b813562d4",
              },
              {
                label:
                  "MapReduce: Simplified Data Processing on Large Clusters（論文）",
                url: "https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/",
              },
            ],
            summary:
              "一台では扱いきれない量のデータを、複数のコンピュータで分けて処理する方法を学ぶ。分け方によって速さが変わることを確かめる。",
            timing: "データパイプラインを作ったら",
            title: "分散データ処理",
          },
          {
            id: "tm-de-spark",
            links: [
              {
                label:
                  "神戸デジタル・ラボ「【PySpark】Pythonで分散処理を体験してみよう」",
                url: "https://kdl-di.hatenablog.com/entry/2023/02/13/090000",
              },
              {
                label: "Apache Spark「Quick Start」",
                url: "https://spark.apache.org/docs/latest/quick-start.html",
              },
            ],
            summary:
              "Apache Spark で、大量のデータを複数のコンピュータに分けて処理してみる。",
            timing: "データパイプラインを作ったら",
            title: "Apache Spark",
          },
          {
            id: "tm-de-flink",
            links: [
              {
                label:
                  "SIOS Tech Lab「Apache Kafka で体験する『イベントストリーミング入門』」",
                url: "https://tech-lab.sios.jp/archives/54310",
              },
              {
                label: "Apache Flink「First steps」",
                url: "https://nightlies.apache.org/flink/flink-docs-stable/docs/getting-started/local_installation/",
              },
            ],
            summary:
              "Apache Flink で、届き続けるイベントを処理してみる。Spark との役割の違いを比べる。",
            timing: "データパイプラインを作ったら",
            title: "Apache Flink",
          },
          {
            id: "tm-de-kafka",
            links: [
              {
                label:
                  "SIOS Tech Lab「Apache Kafka で体験する『イベントストリーミング入門』」",
                url: "https://tech-lab.sios.jp/archives/54310",
              },
            ],
            summary:
              "Apache Kafka で、イベントを記録し、複数の処理が読み出せるようにしてみる。処理基盤である Spark や Flink との役割の違いを確かめる。",
            timing: "データパイプラインを作ったら",
            title: "Apache Kafka",
          },
          {
            id: "tm-de-event-time",
            links: [
              {
                label:
                  "Google Cloud「ストリーミング パイプライン」（Dataflow）",
                url: "https://docs.cloud.google.com/dataflow/docs/concepts/streaming-pipelines?hl=ja",
              },
              {
                label:
                  "Databricks「ウォーターマークを適用してデータ処理のしきい値を制御する」",
                url: "https://docs.databricks.com/aws/ja/structured-streaming/watermarks",
              },
            ],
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
          "データが何を意味するのかを理解し、必要な人が適切なデータを利用できるようにすることと、何を収集・利用しないかを決めることを、案内役と話しながら知る。",
        timing: "データパイプラインを作ったら",
        title: "データ品質・ガバナンス",
        under: [
          {
            id: "tm-de-governance",
            links: [
              {
                label: "個人情報保護委員会「法令・ガイドライン等」",
                url: "https://www.ppc.go.jp/personalinfo/legal/",
              },
              {
                label: "Google Cloud「データ ガバナンスとは」",
                url: "https://cloud.google.com/learn/what-is-data-governance?hl=ja",
              },
            ],
            summary:
              "データの意味、持ち主、使ってよい範囲を決めて管理する方法を学ぶ。個人に関するデータを扱うときの決まりも知る。",
            timing: "データを扱う仕組みを作ったら",
            title: "データガバナンス",
          },
          {
            id: "tm-de-data-tests",
            links: [
              {
                label: "Zenn「ローカル環境のみ利用したdbtチュートリアル」",
                url: "https://zenn.dev/yutaro/articles/dbt_tutorial_with_duckdb",
              },
              {
                label: "dbt 公式「Add data tests to your DAG」",
                url: "https://docs.getdbt.com/docs/build/data-tests",
              },
            ],
            summary:
              "データの欠けや重複、範囲外の値を検査するテストを書き、パイプラインに組み込んでみる。",
            timing: "データパイプラインを作ったら",
            title: "データ品質・データテスト",
          },
          {
            id: "tm-de-contracts",
            links: [
              {
                label: "primeNumber「データコントラクト」超入門",
                url: "https://primenumber.com/blog/datacontract/",
              },
              {
                label: "Open Data Contract Standard",
                url: "https://bitol-io.github.io/open-data-contract-standard/latest/",
              },
            ],
            summary:
              "データを作る側と使う側で、スキーマや意味を取り決めるデータコントラクトを学ぶ。変更が利用者に与える影響を考える。",
            timing: "データパイプラインを作ったら",
            title: "スキーマ・データコントラクト",
          },
          {
            id: "tm-de-catalog-lineage",
            links: [
              {
                label: "Google Cloud「Knowledge Catalog の概要」",
                url: "https://docs.cloud.google.com/knowledge-catalog/docs/introduction?hl=ja",
              },
              {
                label: "Google Cloud「データリネージについて」",
                url: "https://docs.cloud.google.com/knowledge-catalog/docs/about-data-lineage?hl=ja",
              },
            ],
            summary:
              "データの所在や意味を探せるデータカタログと、データの出所と変換の過程をたどるリネージを学ぶ。",
            timing: "データパイプラインを作ったら",
            title: "データカタログ・リネージ",
          },
          {
            id: "tm-de-access-retention",
            links: [
              {
                label:
                  "個人情報保護委員会「個人情報保護法ガイドライン（通則編）」",
                url: "https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/",
              },
              {
                label: "BigQuery「列レベルのアクセス制御」",
                url: "https://docs.cloud.google.com/bigquery/docs/column-level-security-intro?hl=ja",
              },
            ],
            summary:
              "誰がどのデータを使えるかの権限と、個人情報などを保存しておく期間を決めてみる。使わないことを決めることも含めて考える。",
            timing: "データパイプラインを作ったら",
            title: "アクセス権限・保存期間",
          },
        ],
      },
      {
        id: "tm-de-viz",
        links: [
          {
            label:
              "デジタル庁「ダッシュボードデザインの実践ガイドブックとデザインテンプレート」",
            url: "https://www.digital.go.jp/resources/dashboard-guidebook",
          },
          {
            label: "Fundamentals of Data Visualization（Claus O. Wilke）",
            url: "https://clauswilke.com/dataviz/",
          },
        ],
        summary:
          "集計した結果を、グラフやダッシュボードにして見せてみる。同じデータでも、見せ方で受け取られ方が変わることを確かめる。",
        timing: "SQL を書いたら",
        title: "データ可視化",
      },
      {
        id: "tm-de-modeling-with-ai",
        lines: TECH_LESSON_LINES["tm-de-modeling-with-ai"],
        summary:
          "AIがテーブルの定義やSQLを生成できるようになっても、現実をどう理解し、どんな前提を共有し、誤っていたときにどこを変えるのかという判断をデータの構造として残すことにもモデリングの価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "データモデリングは要るのか？",
      },
      {
        id: "tm-de-data-contracts",
        lines: TECH_LESSON_LINES["tm-de-data-contracts"],
        summary:
          "データコントラクトの数を増やしても、それだけでデータを信頼できるとは限らず、守る価値のある約束を理解し、仕組みとして維持できるようにすることも設計であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "データ契約の限界",
      },
      {
        id: "tm-de-scale-of-compute",
        lines: TECH_LESSON_LINES["tm-de-scale-of-compute"],
        summary:
          "たくさんのデータを保存していることは、処理に必ずたくさんのコンピュータが要ることを意味せず、分散技術を扱えることに価値があるのと同じように、分散させずに要求を満たせる条件を見つけられることにも専門性があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "本当に分散が必要か？",
      },
      {
        id: "tm-de-delivering-data",
        lines: TECH_LESSON_LINES["tm-de-delivering-data"],
        summary:
          "処理が成功したと表示されることと、利用者が必要なデータを必要なときに使える状態にあることは異なり、何をもって正常や完了とするのかを利用者の視点から定義することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "データが届くまで",
      },
      {
        id: "tm-de-bitemporal",
        lines: TECH_LESSON_LINES["tm-de-bitemporal"],
        summary:
          "ある時点で実際に成り立っていたことと、その時点で私たちが知っていたことを区別する必要がある場合があり、何を後から知ることができる状態にするのかを設計することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "いつの事実か？",
      },
      {
        id: "tm-de-open-formats",
        lines: TECH_LESSON_LINES["tm-de-open-formats"],
        summary:
          "オープンな形式で保存していることと、別の仕組みへ移っても同じようにデータを扱えることは必ずしも同じではなく、どの情報が標準の仕様で保たれ、どの機能が特定のサービスに委ねられているのかを把握することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "オープン形式の限界",
      },
      {
        id: "tm-de-semantic-metrics",
        lines: TECH_LESSON_LINES["tm-de-semantic-metrics"],
        summary:
          "自然言語の問い合わせからSQLを生成して数値を返せるだけでは、知りたかったことに答えられているとは限らず、指標の意味を問い合わせのたびに作り直さずに共有できる状態にすることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "指標に共通の意味を",
      },
    ],
  },
];
