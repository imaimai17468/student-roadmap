import { EXPLORE_LESSON_LINES } from "./explore-lessons.content.ts";
import type { NodeMode, RoadmapEdge, RoadmapNode } from "./graph.ts";

const PROGRESS: NodeMode = { kind: "progress" };

/**
 * The items under 探索駆動: the lessons it leads to, and under each the
 * lessons and steps that lesson leads to, all at once and in no order.
 */
export const EXPLORE_NODES: readonly RoadmapNode[] = [
  {
    branches: "comb",
    category: "ability",
    id: "te-start",
    mode: { kind: "dialog", lines: EXPLORE_LESSON_LINES["te-start"] },
    summary:
      "自分に合った学び方は最初から決めなくてよく、いろいろな方法を試して見つけていけばよいことを、案内役と話しながら知る。生成 AI を学習に使う方法は、「AIの扱い方」の「AIを用いた学習」で扱う。",
    tier: 3,
    timing: "いつでも",
    title: "勉強の始め方",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-start-improving",
    mode: { kind: "dialog", lines: EXPLORE_LESSON_LINES["te-start-improving"] },
    summary:
      "上達とは以前できなかったことができるようになることだけでなく、以前の自分にはできなかった判断ができるようになり、世界の見え方が変化することでもあることを、案内役と話しながら知る。",
    tier: 4,
    timing: "いつでも",
    title: "上達するということ",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-start-being-bad",
    mode: { kind: "dialog", lines: EXPLORE_LESSON_LINES["te-start-being-bad"] },
    summary:
      "何かができるようになるまでの間、まだ十分にできない状態を受け入れることの意味と、下手であることは現在の自分の状態を示しているに過ぎないことを、案内役と話しながら知る。",
    tier: 4,
    timing: "いつでも",
    title: "下手である時間",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-start-unlearning",
    mode: {
      kind: "dialog",
      lines: EXPLORE_LESSON_LINES["te-start-unlearning"],
    },
    summary:
      "それまで正しいと思っていたものを見直し、場合によっては手放すことも学びの一部であり、専門性とは方法を使う理由と使わない理由を持てることでもあることを、案内役と話しながら知る。",
    tier: 4,
    timing: "いつでも",
    title: "学び捨てるということ",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-start-find-materials",
    links: [
      {
        label: "MDN「ウェブ開発を学ぶ」",
        url: "https://developer.mozilla.org/ja/docs/Learn_web_development",
      },
      {
        label: "The Missing Semester（日本語訳）",
        url: "https://missing-semester-jp.github.io/",
      },
    ],
    mode: PROGRESS,
    summary:
      "興味のある分野について、入門書、学習サイト、動画、公式チュートリアルなどから一つ選んで少し試してみる。更新日や対象バージョンも確認する。最後まで読み切る必要はない。",
    tier: 4,
    timing: "いつでも",
    title: "入門教材を探してみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-start-read-docs",
    links: [
      { label: "MDN Web Docs", url: "https://developer.mozilla.org/ja/" },
      { label: "DeepL 翻訳", url: "https://www.deepl.com/translator" },
    ],
    mode: PROGRESS,
    summary:
      "気になる技術の公式資料を探し、一つの機能や概念について調べてみる。英語の資料には翻訳ツールを使っても構わない。必要に応じ、関連する記事やGitHub Issueにも触れてみる。",
    tier: 4,
    timing: "いつでも",
    title: "公式ドキュメントを読んでみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-start-errors",
    links: [
      { label: "Stack Overflow", url: "https://stackoverflow.com/" },
      {
        label: "MDN「JavaScript エラーリファレンス」",
        url: "https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Errors",
      },
    ],
    mode: PROGRESS,
    summary:
      "自分の作ったプログラムでエラーが出たとき、メッセージや実行環境、再現条件を手掛かりに調べる。見つけた情報が自分の環境にも当てはまるか確かめる。",
    tier: 4,
    timing: "いつでも",
    title: "エラーメッセージから原因を調べる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-start-verbalize",
    links: [
      {
        label: "Zenn「答えやすい質問、答えづらい質問」",
        url: "https://zenn.dev/praha/articles/9aeaed6a0cd975",
      },
    ],
    mode: PROGRESS,
    summary:
      "学習や開発中の疑問を一つ選び、予想、実際に起きたこと、試したことを整理する。必要であれば、友人や先輩、コミュニティの人に聞いてみる。",
    tier: 4,
    timing: "いつでも",
    title: "分からないことを言語化する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-start-methods",
    mode: PROGRESS,
    summary:
      "同じ分野について、書籍、動画、実践、人から教わる、AIに相談するなど異なる方法で学んでみる。自分の理解や楽しさがどう変わるかを振り返る。",
    tier: 4,
    timing: "いつでも",
    title: "異なる学習方法を試してみる",
    track: "expertise",
  },
  {
    branches: "comb",
    category: "ability",
    id: "te-world",
    mode: { kind: "dialog", lines: EXPLORE_LESSON_LINES["te-world"] },
    summary:
      "身近な環境によってエンジニア像が形成されること、技術領域ごとに向き合う対象や専門性が異なること、知らない選択肢は自分の意思で選べないことを、案内役と話しながら知る。",
    tier: 3,
    timing: "いつでも",
    title: "技術の世界を知る",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-world-find-jobs",
    links: [
      {
        label: "厚生労働省「職業情報提供サイト（job tag）」",
        url: "https://shigoto.mhlw.go.jp/User/",
      },
    ],
    mode: PROGRESS,
    summary:
      "複数の企業の求人・職種紹介やエンジニアの仕事紹介を読み、同じ職種名でも担う責任や仕事が異なることを知る。",
    tier: 4,
    timing: "いつでも",
    title: "エンジニアの職種を調べる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-world-find-software",
    mode: PROGRESS,
    summary:
      "Webサービス、モバイルアプリ、ゲーム、組み込み、CLI、ライブラリなどから、普段使っているものとは異なる種類を一つ選び、使われ方や技術を調べる。",
    tier: 4,
    timing: "いつでも",
    title: "ソフトウェアの種類を調べる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-world-find-how",
    links: [
      {
        label: "MDN「ウェブのしくみ」",
        url: "https://developer.mozilla.org/ja/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
      },
    ],
    mode: PROGRESS,
    summary:
      "身近なWebサービスなどを一つ選び、入力、通信、処理、保存、表示の関係をおおまかに調べる。すべての技術を理解する必要はない。",
    tier: 4,
    timing: "いつでも",
    title: "ソフトウェアが動く仕組みを調べる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-world-find-society",
    mode: PROGRESS,
    summary:
      "身近な技術や最近知ったサービスを一つ選び、誰が利用し、何が変化したのか、どんな制約や課題があるのかを調べる。",
    tier: 4,
    timing: "いつでも",
    title: "技術と社会の関係を調べる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-world-services",
    links: [
      {
        label: "企業の技術ブログ一覧（yamadashy/tech-blog-rss-feed）",
        url: "https://yamadashy.github.io/tech-blog-rss-feed/",
      },
    ],
    mode: PROGRESS,
    summary:
      "普段使うサービスを選び、企業の技術ブログや求人などを参考に、何のためにどの技術を使っているのかを調べてみる。他のサービスとの違いに興味があれば比較してもよい。",
    tier: 4,
    timing: "いつでも",
    title: "身近なサービスの技術を調べる",
    track: "expertise",
  },
  {
    branches: "comb",
    category: "ability",
    id: "te-touch",
    mode: { kind: "dialog", lines: EXPLORE_LESSON_LINES["te-touch"] },
    summary:
      "技術に実際に触れ、何を面白いと感じるのかを知ることと、途中で別の技術に移ったり、自分には合わないことを知ったりしてもよいということを、案内役と話しながら知る。",
    tier: 3,
    timing: "いつでも",
    title: "技術に触れてみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-programming",
    links: [
      { label: "Progate", url: "https://progate.com/" },
      { label: "paizaラーニング", url: "https://paiza.jp/works" },
    ],
    mode: PROGRESS,
    summary:
      "入門の教材や学習サイトで、実際にコードを書いて動かしてみる。思った通りに動いたときと動かないときの両方を経験する。",
    tier: 4,
    timing: "いつでも",
    title: "プログラミングを体験する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-web",
    links: [
      {
        label: "MDN「はじめてのウェブサイト」",
        url: "https://developer.mozilla.org/ja/docs/Learn_web_development/Getting_started/Your_first_website",
      },
      {
        label: "GitHub Pages のドキュメント",
        url: "https://docs.github.com/ja/pages",
      },
    ],
    mode: PROGRESS,
    summary:
      "HTML と CSS で自分のページを作り、ブラウザで表示してみる。無料の公開サービスを使えば、ほかの人にも見てもらえる。",
    tier: 4,
    timing: "いつでも",
    title: "Webサイトを作ってみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-api",
    links: [
      {
        label: "MDN「フェッチ API の使用」",
        url: "https://developer.mozilla.org/ja/docs/Web/API/Fetch_API/Using_Fetch",
      },
      {
        label: "天気予報 API（livedoor 天気互換）",
        url: "https://weather.tsukumijima.net/",
      },
    ],
    mode: PROGRESS,
    summary:
      "天気や地図など、公開されている API にリクエストを送り、返ってきたデータを表示してみる。ほかのサービスの機能を自分のプログラムから使えることが分かる。",
    tier: 4,
    timing: "プログラムを書いてみたら",
    title: "APIを使ってみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-server",
    links: [
      {
        label: "MDN「フレームワークなしの Node.js サーバー」",
        url: "https://developer.mozilla.org/ja/docs/Learn_web_development/Extensions/Server-side/Node_server_without_framework",
      },
      {
        label: "Python ドキュメント「http.server」",
        url: "https://docs.python.org/ja/3/library/http.server.html",
      },
    ],
    mode: PROGRESS,
    summary:
      "自分のパソコンで小さなサーバーを動かし、ブラウザからアクセスしてみる。リクエストを受けて応答が返る流れが分かる。",
    tier: 4,
    timing: "プログラムを書いてみたら",
    title: "サーバーを動かしてみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-ai",
    links: [
      {
        label: "Claude のドキュメント「Claude を使い始める」",
        url: "https://platform.claude.com/docs/ja/get-started",
      },
      {
        label: "Gemini API「Getting started」",
        url: "https://aistudio.google.com/docs/get-started?hl=ja",
      },
    ],
    mode: PROGRESS,
    summary:
      "生成AIに相談しながら小さなアプリを作ったり、AI の API を自分のプログラムから呼び出したりしてみる。AI に任せられることと、自分で確かめる必要があることが分かる。",
    tier: 4,
    timing: "いつでも",
    title: "AIを使った開発をしてみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-game",
    links: [
      { label: "Scratch", url: "https://scratch.mit.edu/" },
      {
        label: "Godot 公式ドキュメント（日本語）「はじめての 2D ゲーム」",
        url: "https://docs.godotengine.org/ja/4.x/getting_started/first_2d_game/index.html",
      },
    ],
    mode: PROGRESS,
    summary:
      "ゲームエンジンや入門向けの環境で、簡単なゲームを一つ作ってみる。動きや当たり判定を自分で書くと、画面の裏で何が計算されているのかが分かる。",
    tier: 4,
    timing: "いつでも",
    title: "ゲームを作ってみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-hardware",
    links: [
      {
        label: "Arduino 公式ドキュメント（日本語訳）「Arduinoを使い始める」",
        url: "https://garretlab.web.fc2.com/arduino.cc/docs/learn/starting-guide/getting-started-arduino/",
      },
      { label: "micro:bit 公式サイト", url: "https://microbit.org/ja/" },
    ],
    mode: PROGRESS,
    summary:
      "マイコンのボードに LED やセンサーをつないで、プログラムで動かしてみる。ソフトウェアが現実の物を動かす仕組みに触れられる。",
    tier: 4,
    timing: "いつでも",
    title: "電子工作をしてみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-algo",
    links: [
      {
        label: "AtCoder Beginners Selection",
        url: "https://atcoder.jp/contests/abs",
      },
    ],
    mode: PROGRESS,
    summary:
      "競技プログラミングや練習サイトの、易しい問題を解いてみる。同じ答えを出すプログラムでも、手順の選び方で速さが変わることが分かる。",
    tier: 4,
    timing: "プログラムを書いてみたら",
    title: "アルゴリズム問題を解いてみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-mobile",
    links: [
      {
        label: "Android Developers「Jetpack Compose のチュートリアル」",
        url: "https://developer.android.com/develop/ui/compose/tutorial?hl=ja",
      },
      {
        label:
          "Alteil「Swift入門：SwiftUIで『押すと増える』最初のiOS画面を作ろう」",
        url: "https://alteil.net/blog/swift-getting-started/",
      },
    ],
    mode: PROGRESS,
    summary:
      "入門環境やチュートリアルで小さなアプリを作り、エミュレーターまたは手持ちの端末で動かしてみる。",
    tier: 4,
    timing: "いつでも",
    title: "モバイルアプリを作ってみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-data",
    links: [
      {
        label: "e-Stat（政府統計の総合窓口）",
        url: "https://www.e-stat.go.jp/",
      },
      {
        label: "東京大学 Pythonプログラミング入門「pandasライブラリ」",
        url: "https://utokyo-ipp.github.io/7/7-1.html",
      },
    ],
    mode: PROGRESS,
    summary:
      "公開されているデータや自分で記録したデータを使い、集計やグラフ化をしてみる。何を読み取れるか、何は分からないかを考える。",
    tier: 4,
    timing: "いつでも",
    title: "データを分析してみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-cloud",
    links: [
      {
        label: "AWS「最初の Lambda 関数を作成する」",
        url: "https://docs.aws.amazon.com/ja_jp/lambda/latest/dg/getting-started.html",
      },
      {
        label: "Google Cloud の無料プログラム",
        url: "https://cloud.google.com/free?hl=ja",
      },
    ],
    mode: PROGRESS,
    summary:
      "無料教材やサンドボックス、利用上限が確認できる環境で、小さなサービスを公開するか、ストレージ等を利用してみる。料金と公開範囲を事前に確認し、不要なリソースは片付ける。",
    tier: 4,
    timing: "いつでも",
    title: "クラウドサービスを使ってみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-touch-ctf",
    links: [
      {
        label: "Satoooon1024 CTF Wiki「CTFの始め方」",
        url: "https://scrapbox.io/satoooon-ctf-wiki/CTF%E3%81%AE%E5%A7%8B%E3%82%81%E6%96%B9",
      },
    ],
    mode: PROGRESS,
    summary:
      "明示的に許可された初心者向けCTFの演習問題を一つ選んで取り組んでみる。解けなくても解説を読み、どの仕組みが関係していたのかを知る。対象外の実サービスには試さない。",
    tier: 4,
    timing: "いつでも",
    title: "CTFに挑戦してみる",
    track: "expertise",
  },
  {
    branches: "comb",
    category: "ability",
    id: "te-works",
    mode: { kind: "dialog", lines: EXPLORE_LESSON_LINES["te-works"] },
    summary:
      "ほかの人の成果を自分の価値を判断するためだけの材料にせず、その人が成果に至った背景や、自分が憧れる能力や価値観にも目を向けることを、案内役と話しながら知る。",
    tier: 3,
    timing: "いつでも",
    title: "他者の成果に触れる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-works-articles",
    links: [
      { label: "Zenn", url: "https://zenn.dev/" },
      { label: "Qiita", url: "https://qiita.com/" },
    ],
    mode: PROGRESS,
    summary:
      "技術記事の投稿サイトで、気になる言葉や技術の記事を読んでみる。分からない言葉は調べながら読む。",
    tier: 4,
    timing: "いつでも",
    title: "技術記事を読んでみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-works-books",
    links: [{ label: "O'Reilly Japan", url: "https://www.oreilly.co.jp/" }],
    mode: PROGRESS,
    summary:
      "気になる分野の入門書を一冊選んで読んでみる。記事よりも順を追って、まとまった知識を得られる。",
    tier: 4,
    timing: "いつでも",
    title: "技術書を読んでみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-works-talks",
    links: [
      { label: "Speaker Deck", url: "https://speakerdeck.com/" },
      { label: "connpass", url: "https://connpass.com/" },
    ],
    mode: PROGRESS,
    summary:
      "カンファレンスや勉強会の発表を、動画や資料で見てみる。エンジニアが何に取り組み、どう工夫したのかを知ることができる。",
    tier: 4,
    timing: "いつでも",
    title: "技術登壇を見てみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-works-oss",
    links: [
      { label: "GitHub Explore", url: "https://github.com/explore" },
      {
        label: "Open Source Guides（日本語）",
        url: "https://opensource.guide/ja/",
      },
    ],
    mode: PROGRESS,
    summary:
      "気になるOSSを動かしたり、ソースコードを読んだりしてみる。魅力に感じた機能がどう実現されているのかを調べてもよい。",
    tier: 4,
    timing: "プログラムを書いてみたら",
    title: "OSSを触ってみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-works-students",
    links: [
      { label: "Topa'z「プロジェクト」", url: "https://topaz.dev/projects" },
      { label: "ProtoPedia", url: "https://protopedia.net/" },
    ],
    mode: PROGRESS,
    summary:
      "ハッカソンや個人開発などの作品を見て、自分なら選ばなかった発想や技術に触れてみる。比較して優劣をつける必要はない。",
    tier: 4,
    timing: "いつでも",
    title: "他の学生の成果物を見てみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-works-blogs",
    links: [
      {
        label: "企業の技術ブログ一覧（yamadashy/tech-blog-rss-feed）",
        url: "https://yamadashy.github.io/tech-blog-rss-feed/",
      },
    ],
    mode: PROGRESS,
    summary:
      "企業が公開している技術ブログを読んでみる。実際のサービスでどんな問題が起き、どう解決したのかを知ることができる。",
    tier: 4,
    timing: "いつでも",
    title: "企業の技術ブログを読んでみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-works-papers",
    links: [
      {
        label:
          "エナゴ学術英語アカデミー「論文の読み方の基本ステップ：初心者のためのガイド」",
        url: "https://www.enago.jp/academy/steps-to-read-academic-papers/",
      },
      { label: "Google Scholar", url: "https://scholar.google.com/" },
    ],
    mode: PROGRESS,
    summary:
      "気になる技術や分野の論文を一つ選び、要旨や図、結論などから何を研究しているのか知る。全文を理解する必要はない。",
    tier: 4,
    timing: "いつでも",
    title: "興味のある研究論文を読んでみる",
    track: "expertise",
  },
  {
    branches: "comb",
    category: "ability",
    id: "te-community",
    mode: { kind: "dialog", lines: EXPLORE_LESSON_LINES["te-community"] },
    summary:
      "同じ技術や関心を持つ人が集まる場のことを、案内役と話しながら知る。",
    tier: 3,
    timing: "いつでも",
    title: "技術コミュニティに触れる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-community-events",
    links: [
      { label: "connpass", url: "https://connpass.com/" },
      { label: "Doorkeeper", url: "https://www.doorkeeper.jp/" },
    ],
    mode: PROGRESS,
    summary:
      "カンファレンスや技術イベントに参加して、発表を聞いたり、展示を見たりする。学生は無料や割引で参加できるものも多い。",
    tier: 4,
    timing: "気になるイベントがあれば",
    title: "技術イベントに参加する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-community-study",
    links: [{ label: "connpass", url: "https://connpass.com/" }],
    mode: PROGRESS,
    summary:
      "少人数の勉強会に参加して、発表を聞いたり、参加者と話したりする。オンラインで参加できるものもある。",
    tier: 4,
    timing: "気になる勉強会があれば",
    title: "勉強会に参加する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-community-students",
    mode: PROGRESS,
    summary:
      "大学のサークルや、学校の外の学生向けコミュニティに参加する。同じように学んでいる人と、情報を交換したり、一緒に作ったりできる。",
    tier: 4,
    timing: "いつでも",
    title: "学生コミュニティに参加する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-community-engineers",
    mode: PROGRESS,
    summary:
      "イベントやインターンシップ、知り合いの紹介などで、働いているエンジニアと話してみる。仕事の内容や、学生のうちにしておいてよかったことを聞いてみる。",
    tier: 4,
    timing: "機会があれば",
    title: "エンジニアと話してみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-community-learning",
    mode: PROGRESS,
    summary:
      "ほかの学生やエンジニアが、何をどう学んできたのかを聞いたり、記事で読んだりする。自分の学び方を見直すきっかけになる。",
    tier: 4,
    timing: "いつでも",
    title: "他者の学び方を知る",
    track: "expertise",
  },
  {
    branches: "comb",
    category: "ability",
    id: "te-beyond",
    mode: { kind: "dialog", lines: EXPLORE_LESSON_LINES["te-beyond"] },
    summary:
      "専門性がものの見方に与える影響や、過去に価値を感じなかったものを捉え直す面白さ、技術に役立たなくても経験そのものに価値があることを、案内役と話しながら知る。",
    tier: 3,
    timing: "いつでも",
    title: "技術以外の世界に触れる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-beyond-fields",
    links: [
      {
        label: "UTokyo Channel（東京大学公式動画メディア）",
        url: "https://ch.u-tokyo.ac.jp/",
      },
      { label: "JMOOC", url: "https://www.jmooc.jp/" },
    ],
    mode: PROGRESS,
    summary:
      "自分の専攻とは異なる分野の授業や本に触れてみる。ほかの分野の考え方や課題を知ることができる。",
    tier: 4,
    timing: "授業を選ぶとき",
    title: "異なる学問に触れてみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-beyond-industries",
    mode: PROGRESS,
    summary:
      "医療、農業、金融、物流など、さまざまな産業で技術がどう使われているのかを調べる。技術が役に立つ場面の広さが分かる。",
    tier: 4,
    timing: "いつでも",
    title: "異なる産業について調べる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-beyond-issues",
    links: [
      {
        label: "e-Stat（政府統計の総合窓口）",
        url: "https://www.e-stat.go.jp/",
      },
      { label: "Code for Japan", url: "https://www.code4japan.org/" },
    ],
    mode: PROGRESS,
    summary:
      "地域や大学、身の回りで起きている困りごとを調べてみる。技術で解決できることと、できないことを考えてみる。",
    tier: 4,
    timing: "いつでも",
    title: "身近な社会課題を調べる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-beyond-people",
    mode: PROGRESS,
    summary:
      "デザイン、経営、研究など、技術とは異なる専門を持つ人と話してみる。同じ課題でも、見ているところが違うことが分かる。",
    tier: 4,
    timing: "機会があれば",
    title: "異なる専門性を持つ人と話す",
    track: "expertise",
  },
  {
    branches: "comb",
    category: "ability",
    id: "te-interest",
    mode: { kind: "dialog", lines: EXPLORE_LESSON_LINES["te-interest"] },
    summary:
      "興味は知識や経験によって育つものであり、好きな対象と、その中の何に面白さを感じているのかの両方に目を向けることを、案内役と話しながら知る。",
    tier: 3,
    timing: "いくつかのことに触れたら",
    title: "自分の興味・関心を知る",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-interest-ride",
    mode: { kind: "dialog", lines: EXPLORE_LESSON_LINES["te-interest-ride"] },
    summary:
      "他者が面白いと思っていることに触れることで初めて自分の興味に気づくことがあり、自分が何を好きなのかは他者や世界との関わりの中で新しく形成されていくものでもあることを、案内役と話しながら知る。",
    tier: 4,
    timing: "いつでも",
    title: "他者の興味に便乗する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-interest-reflect",
    mode: PROGRESS,
    summary:
      "最近または過去に面白いと感じたものを振り返り、どこに魅力があったか考えてみる。経験が現在の技術や将来の能力に結びつかなくても構わない。",
    tier: 4,
    timing: "いくつかのことに触れたら",
    title: "面白いと感じたことを振り返る",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-interest-question",
    mode: PROGRESS,
    summary:
      "触れる中で「なぜこう動くのか」と思ったことを一つ選び、調べたり試したりして答えを探す。",
    tier: 4,
    timing: "疑問が浮かんだら",
    title: "疑問に思ったことを深掘りする",
    track: "expertise",
  },
  {
    category: "ability",
    id: "te-interest-new",
    mode: PROGRESS,
    summary:
      "これまで避けてきた、あるいは知らなかった分野の技術を一つ選んで、少し触れてみる。思っていたより面白いと感じることもある。",
    tier: 4,
    timing: "いつでも",
    title: "今まで触れてこなかった技術に触れる",
    track: "expertise",
  },
];

export const EXPLORE_EDGES: readonly RoadmapEdge[] = [
  { from: "tech-explore", kind: "next", to: "te-start" },
  { from: "te-start", kind: "next", to: "te-start-improving" },
  { from: "te-start", kind: "next", to: "te-start-being-bad" },
  { from: "te-start", kind: "next", to: "te-start-unlearning" },
  { from: "te-start", kind: "next", to: "te-start-find-materials" },
  { from: "te-start", kind: "next", to: "te-start-read-docs" },
  { from: "te-start", kind: "next", to: "te-start-errors" },
  { from: "te-start", kind: "next", to: "te-start-verbalize" },
  { from: "te-start", kind: "next", to: "te-start-methods" },
  { from: "tech-explore", kind: "next", to: "te-world" },
  { from: "te-world", kind: "next", to: "te-world-find-jobs" },
  { from: "te-world", kind: "next", to: "te-world-find-software" },
  { from: "te-world", kind: "next", to: "te-world-find-how" },
  { from: "te-world", kind: "next", to: "te-world-find-society" },
  { from: "te-world", kind: "next", to: "te-world-services" },
  { from: "tech-explore", kind: "next", to: "te-touch" },
  { from: "te-touch", kind: "next", to: "te-touch-programming" },
  { from: "te-touch", kind: "next", to: "te-touch-web" },
  { from: "te-touch", kind: "next", to: "te-touch-api" },
  { from: "te-touch", kind: "next", to: "te-touch-server" },
  { from: "te-touch", kind: "next", to: "te-touch-ai" },
  { from: "te-touch", kind: "next", to: "te-touch-game" },
  { from: "te-touch", kind: "next", to: "te-touch-hardware" },
  { from: "te-touch", kind: "next", to: "te-touch-algo" },
  { from: "te-touch", kind: "next", to: "te-touch-mobile" },
  { from: "te-touch", kind: "next", to: "te-touch-data" },
  { from: "te-touch", kind: "next", to: "te-touch-cloud" },
  { from: "te-touch", kind: "next", to: "te-touch-ctf" },
  { from: "tech-explore", kind: "next", to: "te-works" },
  { from: "te-works", kind: "next", to: "te-works-articles" },
  { from: "te-works", kind: "next", to: "te-works-books" },
  { from: "te-works", kind: "next", to: "te-works-talks" },
  { from: "te-works", kind: "next", to: "te-works-oss" },
  { from: "te-works", kind: "next", to: "te-works-students" },
  { from: "te-works", kind: "next", to: "te-works-blogs" },
  { from: "te-works", kind: "next", to: "te-works-papers" },
  { from: "tech-explore", kind: "next", to: "te-community" },
  { from: "te-community", kind: "next", to: "te-community-events" },
  { from: "te-community", kind: "next", to: "te-community-study" },
  { from: "te-community", kind: "next", to: "te-community-students" },
  { from: "te-community", kind: "next", to: "te-community-engineers" },
  { from: "te-community", kind: "next", to: "te-community-learning" },
  { from: "tech-explore", kind: "next", to: "te-beyond" },
  { from: "te-beyond", kind: "next", to: "te-beyond-fields" },
  { from: "te-beyond", kind: "next", to: "te-beyond-industries" },
  { from: "te-beyond", kind: "next", to: "te-beyond-issues" },
  { from: "te-beyond", kind: "next", to: "te-beyond-people" },
  { from: "tech-explore", kind: "next", to: "te-interest" },
  { from: "te-interest", kind: "next", to: "te-interest-ride" },
  { from: "te-interest", kind: "next", to: "te-interest-reflect" },
  { from: "te-interest", kind: "next", to: "te-interest-question" },
  { from: "te-interest", kind: "next", to: "te-interest-new" },
];
