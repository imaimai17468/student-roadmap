import type { RelatedLink } from "./related-items.ts";

/**
 * The items a reader of another item is pointed to, each with the one
 * sentence that says how the two are connected. A link goes one way, and the
 * way back takes a link and a reason of its own.
 */
export const RELATED_LINKS: readonly RelatedLink[] = [
  {
    fromId: "tm-fe-sharing",
    reason: "Webとモバイルでは、共通化する範囲と引き受けるコストが異なります。",
    toId: "tm-mo-why-share-code",
  },
  {
    fromId: "tm-fe-sharing",
    reason:
      "重複削減の話から、責務や変更の境界をどう設計するかにつながります。",
    toId: "tc-design",
  },
  {
    fromId: "tm-fe-a11y",
    reason:
      "Webもゲームも、意図した体験の難しさと、アクセス自体の障壁は区別できます。",
    toId: "tm-ga-accessibility",
  },
  {
    fromId: "tm-fe-a11y",
    reason:
      "実装による対応の前に、どのような人を想定して設計するかという問題があります。",
    toId: "tm-ux-a11y",
  },
  {
    fromId: "tm-be-unknown-outcome",
    reason:
      "処理の結果が不明なとき、障害そのものだけでなく、その影響をどこまで限定できるかが重要です。",
    toId: "tm-in-fail-small",
  },
  {
    fromId: "tm-in-fail-small",
    reason:
      "クラウドでも実機でも、変更に失敗した後の状態を設計する必要があります。",
    toId: "tm-em-safe-updates",
  },
  {
    fromId: "tm-de-bitemporal",
    reason:
      "システムが記録した時刻と現実の事象が起きた時刻を区別することは、何をモデル化するのかという設計の話でもあります。",
    toId: "tm-be-modeling",
  },
  {
    fromId: "ai-question-metrics",
    reason:
      "AIの性能評価に限らず、測定する指標と本来得たい結果の違いを考えられます。",
    toId: "il-metric-validity",
  },
  {
    fromId: "ai-question-metrics",
    reason:
      "数値や評価制度は、組織で求められる価値の一部を観測する仕組みでもあります。",
    toId: "cr-being-evaluated",
  },
  {
    fromId: "ai-delegating-responsibility",
    reason:
      "AIでも人でも、委ねる仕事・判断に必要な情報・責任の境界を考える必要があります。",
    toId: "cw-delegate",
  },
  {
    fromId: "ai-learning",
    reason:
      "説明が得られることと、説明の妥当性を確かめられることは異なります。",
    toId: "il-check-source",
  },
  {
    fromId: "ai-learning",
    reason:
      "すぐに成果を出せる時代に、自分が能力を獲得する過程をどう残すかを考えられます。",
    toId: "te-start-being-bad",
  },
  {
    fromId: "te-works",
    reason:
      "他者の成果に刺激を受けつつ、その差を単純に自分の努力不足とは捉えない視点です。",
    toId: "lf-unequal-start",
  },
  {
    fromId: "tp-product",
    reason:
      "作りたいものを作ることと、組織で利用者や事業のために開発することの違いです。",
    toId: "cr-work-vs-personal-dev",
  },
  {
    fromId: "te-community",
    reason:
      "知識や機会を受け取るだけでなく、誰かに渡すという関わり方もあります。",
    toId: "nw-give-back",
  },
  {
    fromId: "te-beyond",
    reason:
      "技術と無関係な経験を、将来役立つかどうかだけで評価する必要はありません。",
    toId: "lf-aimless-value",
  },
  {
    fromId: "cr-choice",
    reason:
      "職業は人生の目的ではなく、生活や社会との関係を選ぶ手段の一つです。",
    toId: "lf-not-becoming-engineer",
  },
  {
    fromId: "tp-hackathon",
    reason:
      "制限時間やルールに合わせて技術を駆使し、勝つための戦略を考える点は、ほかの技術競技にも共通します。",
    toId: "tp-contest",
  },
  {
    fromId: "tp-hackathon-for-whom",
    reason:
      "ハッカソンの目的と実際の審査や運営を一致させるには、イベントを設計する側の視点が必要です。",
    toId: "nw-run-events",
  },
  {
    fromId: "tp-hackathon-win",
    reason:
      "受賞という指標が示すものと示さないものを区別する考え方は、評価指標そのものを疑うことにつながります。",
    toId: "ai-question-metrics",
  },
  {
    fromId: "tp-hackathon-behind-demo",
    reason:
      "技術的な主張を実演や計測結果で裏付けるという考え方は、検証の根拠を問うことにつながります。",
    toId: "ai-verification-not-self-report",
  },
  {
    fromId: "tp-hackathon-day",
    reason:
      "利用者に届けると決めた後の設計や検証、運用は、個人開発・プロダクト開発の論点につながります。",
    toId: "tp-product",
  },
];
