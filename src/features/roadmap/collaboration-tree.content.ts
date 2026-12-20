import { COLLABORATION_LESSON_LINES } from "./collaboration-lessons.content.ts";
import type { RoadmapNode } from "./graph.ts";
import type { OutlineEntry } from "./outline.ts";
import { OPENS_BELOW, TRACK_LESSON_LINES } from "./track-lessons.content.ts";

/** The lesson that opens 「対人・協働能力」, whose groups hang on a wide comb below it. */
export const COLLABORATION_INTRO = {
  branches: "wide-comb",
  category: "self",
  id: "collaboration-intro",
  mode: { kind: "dialog", lines: TRACK_LESSON_LINES.collaboration },
  summary: `案内役の話を聞いて、エンジニアとして人と一緒に働くために、どんな力が求められるのかを知る。${OPENS_BELOW}`,
  tier: 1,
  timing: "いつでも",
  title: "他者との向き合い方",
  track: "collaboration",
} satisfies RoadmapNode;

/** The groups under 「他者との向き合い方」, each a lesson with the items listed under it. */
export const COLLABORATION_OUTLINE: readonly OutlineEntry[] = [
  {
    id: "cw-understand",
    lines: COLLABORATION_LESSON_LINES["cw-understand"],
    summary: `自分とは異なる経験や価値観を持つ相手の考えを、賛同するかどうかとは別に理解しようとすることを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "相互理解",
    under: [
      {
        id: "cw-listen",
        summary:
          "相手の話を途中でさえぎらず、最後まで聞く。聞き終えたら、相手の言ったことを自分の言葉で言い直して、受け取り方が合っているかを確かめる。",
        timing: "いつでも",
        title: "傾聴する",
      },
      {
        id: "cw-ask",
        summary:
          "話の中で分からなかったことや、もっと知りたいことを相手に質問する。「はい」か「いいえ」で終わらない聞き方をすると、相手の考えを詳しく聞ける。",
        timing: "いつでも",
        title: "相手に質問する",
      },
      {
        id: "cw-perspective",
        summary:
          "相手がなぜその意見を持つのかを、その人の役割や経験、置かれている状況から考えてみる。同じ出来事でも、立場が違えば見え方が違うことが分かる。",
        timing: "意見が食い違ったとき",
        title: "相手の立場や背景を理解する",
      },
      {
        id: "cw-values",
        summary:
          "学部や学年、年齢、育った国や地域が自分と違う人と話してみる。自分が当たり前だと思っていたことが、ほかの人には当たり前でないことに気づける。",
        timing: "いつでも",
        title: "自分と異なる価値観に触れる",
      },
      {
        id: "cw-attitude-vs-ability",
        lines: COLLABORATION_LESSON_LINES["cw-attitude-vs-ability"],
        summary:
          "望ましい姿勢を理解していることとその姿勢を行動として表現できることは異なり、人に望ましい姿勢を求めるのであればその姿勢を発揮できる条件についても考える必要があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "態度と能力",
      },
      {
        id: "cw-listen-to-expertise",
        lines: COLLABORATION_LESSON_LINES["cw-listen-to-expertise"],
        summary:
          "問題を自分が認識できていないことはその問題が存在しないことを意味せず、専門性を尊重するとはその専門性によって得られた知見を意思決定に正しく反映することでもあることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "専門性に耳を傾ける",
      },
    ],
  },
  {
    id: "cw-express",
    lines: COLLABORATION_LESSON_LINES["cw-express"],
    summary: `自分の考えを言葉にし、相手に合わせて伝えることを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "言語化・伝達",
    under: [
      {
        id: "cw-verbalize",
        summary:
          "考えていることを、話したり書いたりして言葉にしてみる。うまく言葉にできないところは、まだ考えが整理できていないところだと分かる。",
        timing: "いつでも",
        title: "自分の考えを言語化する",
      },
      {
        id: "cw-explain-tech",
        summary:
          "自分が学んだ技術や作ったものの仕組みを、人に説明してみる。説明しながら、自分がどこまで理解しているのかを確かめられる。",
        timing: "技術を学び始めたら",
        title: "技術的な内容を説明する",
      },
      {
        id: "cw-audience",
        summary:
          "同じ内容を、技術に詳しい人と詳しくない人の両方に説明してみる。相手が知っている言葉や例を選ぶと、伝わり方が変わることが分かる。",
        timing: "人に説明する機会があったら",
        title: "相手の専門性に応じて説明する",
      },
      {
        id: "cw-writing",
        summary:
          "メールやチャット、レポートを、読む人が質問しなくても分かるように書く。結論を先に書き、必要な情報を過不足なく入れることを意識する。",
        timing: "いつでも",
        title: "文章で情報を伝える",
      },
      {
        id: "cw-present",
        summary:
          "授業やゼミ、勉強会で、自分の調べたことや作ったものを発表する。聞き手の反応や質問から、伝わったところと伝わらなかったところが分かる。",
        timing: "発表の機会があったら",
        title: "人前で発表する",
      },
    ],
  },
  {
    id: "cw-team",
    lines: COLLABORATION_LESSON_LINES["cw-team"],
    summary: `チームで同じ目的に向かって動くために、一人ひとりが何をするのかを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "チームで活動する前に",
    title: "協働・チームワーク",
    under: [
      {
        id: "cw-goal",
        summary:
          "チームで取り組むときに、何のために、何を作るのかを全員で確かめる。目的が共有されていると、迷ったときに同じ基準で判断できる。",
        timing: "チームで活動を始めるとき",
        title: "共通の目的を理解する",
      },
      {
        id: "cw-role",
        summary:
          "チームの中で自分が何を任されていて、いつまでに何を終えるのかを確かめる。ほかの人の役割も知っておくと、誰に何を相談すればよいかが分かる。",
        timing: "チームで活動を始めるとき",
        title: "役割と責任を理解する",
      },
      {
        id: "cw-help",
        summary:
          "自分だけでは解決できないことを、早めにチームの人に相談する。何を試して、どこで困っているのかを添えると、相手も手を貸しやすい。",
        timing: "困ったとき",
        title: "他者に助けを求める",
      },
      {
        id: "cw-support",
        summary:
          "困っている人や作業が遅れている人に気づいたら、自分にできることを申し出る。手伝うことで、チーム全体の作業が前に進む。",
        timing: "チームで活動しているとき",
        title: "他者の活動を支援する",
      },
      {
        id: "cw-cross",
        summary:
          "学部や専門の違う人と、一つのものを作ったり、一つの課題に取り組んだりする。自分にはない知識や見方が、チームの結果を変えることを経験できる。",
        timing: "専門の違う人と組む機会があったら",
        title: "異なる専門性を持つ人と協働する",
      },
      {
        id: "cw-entrusted-not-alone",
        lines: COLLABORATION_LESSON_LINES["cw-entrusted-not-alone"],
        summary:
          "仕事やチームでの活動は自分の能力を証明するための試験ではなく、誰の力を借りどのような手段を選択すれば任された目的を達成できるのかを考えることも責任を果たすための能力であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "任されることと、一人で解決すること",
      },
      {
        id: "cw-work-between-roles",
        lines: COLLABORATION_LESSON_LINES["cw-work-between-roles"],
        summary:
          "役割を分けることと役割の間に生まれる問題に対処することを別々の設計課題として認識し、自分がいなくなってもチームが同じ問題に対処できる状態を作ることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "役割の境界に落ちる仕事",
      },
      {
        id: "cw-align-expectations",
        lines: COLLABORATION_LESSON_LINES["cw-align-expectations"],
        summary:
          "自分がどのような問題を解決することを期待されているのかを明らかにすること自体が仕事の一部であり、期待される役割は実際の活動を通じてすり合わせ続けるものであることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "期待される役割をすり合わせる",
      },
    ],
  },
  {
    id: "cw-discuss",
    lines: COLLABORATION_LESSON_LINES["cw-discuss"],
    summary: `意見の違う人と話し合い、チームとして結論を出すことを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "グループで話し合う前に",
    title: "議論・合意形成",
    under: [
      {
        id: "cw-opinion",
        summary:
          "話し合いの場で、自分の意見を、そう考える理由と一緒に伝える。根拠が示されていると、ほかの人も賛成か反対かを判断しやすい。",
        timing: "話し合いのときに",
        title: "自分の意見と根拠を示す",
      },
      {
        id: "cw-fact",
        summary:
          "話し合いや資料の中の発言を、確かめられる事実と、人によって評価が分かれる意見に分けてみる。分けると、どこで考えが食い違っているのかが見えてくる。",
        timing: "いつでも",
        title: "事実と意見を区別する",
      },
      {
        id: "cw-compare",
        summary:
          "出てきた意見を並べ、それぞれの良い点と気になる点を書き出してみる。比べる基準をそろえると、どの案を選ぶかを話し合いやすくなる。",
        timing: "話し合いのときに",
        title: "異なる意見を比較する",
      },
      {
        id: "cw-conflict",
        summary:
          "自分と相手の意見がぶつかる場面で、感情的にならずに話し合いを続けてみる。対立のあとに、どうすればよかったかを振り返ると、次の話し合いに生かせる。",
        timing: "意見がぶつかったとき",
        title: "意見の対立を経験する",
      },
      {
        id: "cw-decide",
        summary:
          "話し合いの最後に、何をどう決めるのかをはっきりさせて、結論を出す。決めた理由と、決まったことを全員に共有するところまで行う。",
        timing: "グループで何かを決めるとき",
        title: "合意形成・意思決定を行う",
      },
      {
        id: "cw-right-vs-moving",
        lines: COLLABORATION_LESSON_LINES["cw-right-vs-moving"],
        summary:
          "技術的に正しいことを主張するだけでは他者が従うとは限らず、正しさを手放すことなく、その正しさを他者の意思決定に接続するための能力を身につけることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "正しさと、人を動かすこと",
      },
      {
        id: "cw-why-opinions-differ",
        lines: COLLABORATION_LESSON_LINES["cw-why-opinions-differ"],
        summary:
          "意見が異なることは必ずしも価値観が異なることを意味せず、持っている情報や時間軸、責任の範囲など、意見の違いを生み出しているものを理解することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "意見が異なる理由",
      },
    ],
  },
  {
    id: "cw-feedback",
    lines: COLLABORATION_LESSON_LINES["cw-feedback"],
    summary: `他者の意見を受け取ることと、他者に意見を伝えることを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "フィードバック",
    under: [
      {
        id: "cw-receive",
        summary:
          "作ったものや発表について、先生や友人に感想や評価をもらう。自分では気づかなかった良い点や改善点が分かる。",
        timing: "何かを作ったり発表したりしたら",
        title: "他者から評価を受ける",
      },
      {
        id: "cw-give",
        summary:
          "ほかの人の発表や作ったものに、良かった点と改善できる点を具体的に伝える。相手が次に何をすればよいかが分かるように、事実をもとに伝える。",
        timing: "人の発表や作品を見たとき",
        title: "他者にフィードバックを行う",
      },
      {
        id: "cw-judge",
        summary:
          "受けた指摘を、なぜそう言われたのかを考えてから受け止める。自分の目的に照らして、取り入れるものと取り入れないものを自分で判断する。",
        timing: "指摘を受けたら",
        title: "指摘の妥当性を考える",
      },
      {
        id: "cw-improve",
        summary:
          "受けた指摘をもとに、作ったものや進め方を実際に直してみる。直したあとにもう一度見てもらうと、改善できたかを確かめられる。",
        timing: "取り入れる指摘が決まったら",
        title: "フィードバックをもとに改善する",
      },
    ],
  },
  {
    id: "cw-lead",
    lines: COLLABORATION_LESSON_LINES["cw-lead"],
    summary: `役職に関係なく提案や判断をするリーダーシップと、それを支えるフォロワーシップを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "チームで活動するようになったら",
    title: "リーダーシップ・フォロワーシップ",
    under: [
      {
        id: "cw-propose",
        summary:
          "チームの中で気づいたことや、試してみたいことを、自分から提案する。案が一つ出ると、話し合いが具体的に進み始める。",
        timing: "いつでも",
        title: "自ら提案する",
      },
      {
        id: "cw-involve",
        summary:
          "自分の始めたいことに、ほかの人にも加わってもらう。目的と、相手に頼みたいことをはっきり伝えると、協力してもらいやすい。",
        timing: "やりたいことができたら",
        title: "他者を巻き込む",
      },
      {
        id: "cw-own",
        summary:
          "自分が決めたことについて、結果がうまくいかなかったときも理由を説明し、次の対応を考える。決めた理由を残しておくと、あとから振り返りやすい。",
        timing: "何かを決める役になったら",
        title: "意思決定に責任を持つ",
      },
      {
        id: "cw-delegate",
        summary:
          "自分ですべてを抱えずに、仕事の一部をほかの人に任せる。何を、いつまでに、どこまでやってほしいのかを伝え、進め方は相手に任せてみる。",
        timing: "チームをまとめる役になったら",
        title: "他者に仕事を任せる",
      },
      {
        id: "cw-back",
        summary:
          "誰かが決める立場にいるとき、判断に必要な情報を集めたり、気になる点を伝えたりする。決まったあとは、その決定に沿って動く。",
        timing: "誰かがまとめ役のとき",
        title: "他者の意思決定を支援する",
      },
      {
        id: "cw-grow",
        summary:
          "自分の知っていることを教えたり、振り返りの場を作ったりして、チームの一人ひとりができることを増やす。次に同じような活動をするとき、チームとしてより上手に進められるようになる。",
        timing: "チームで活動を続けているとき",
        title: "チームの成長を支援する",
      },
      {
        id: "cw-point-to-proposal",
        lines: COLLABORATION_LESSON_LINES["cw-point-to-proposal"],
        summary:
          "問題を発見できることとその問題を解決する方向へ物事を進められることは異なり、他者が判断し行動できる状態を作ることにも価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "指摘から提案へ",
      },
    ],
  },
  {
    id: "cw-trust",
    lines: COLLABORATION_LESSON_LINES["cw-trust"],
    summary: `周りの人から安心して任せてもらえるようになるための行動を、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "信頼・責任",
    under: [
      {
        id: "cw-limits",
        summary:
          "引き受ける前に、自分にできることと、できないこと、時間がかかりそうなことを正直に伝える。無理な約束を避けると、相手も計画を立てやすい。",
        timing: "仕事を引き受けるとき",
        title: "自分の能力と限界を伝える",
      },
      {
        id: "cw-expect",
        summary:
          "予定どおりに進まなそうなときは、期限が来る前に相手に伝え、内容や期限を話し合って決め直す。相手の期待と自分の見通しのずれを、早めに小さくする。",
        timing: "遅れそうなとき",
        title: "期待値を調整する",
      },
      {
        id: "cw-share",
        summary:
          "問題や失敗に気づいたら、隠さずに早く関係する人に伝える。何が起きたのか、どんな影響があるのかを添えると、一緒に対処しやすい。",
        timing: "問題が起きたとき",
        title: "問題や失敗を共有する",
      },
      {
        id: "cw-promise",
        summary:
          "引き受けたことや約束したことを、最後までやり遂げる。守れなくなったときは、そのことを自分から伝え、どうするかを相談する。",
        timing: "いつでも",
        title: "約束や責任と向き合う",
      },
      {
        id: "cw-reflect",
        summary:
          "活動が一区切りしたら、自分の行動で良かったことと、次に変えたいことを書き出す。振り返りを続けると、同じ失敗を繰り返しにくくなる。",
        timing: "活動が一区切りしたら",
        title: "自身の行動を振り返る",
      },
      {
        id: "cw-bad-news",
        lines: COLLABORATION_LESSON_LINES["cw-bad-news"],
        summary:
          "悪い知らせは早い段階で事実と分かっていないことを区別して伝えることと、受け取る側の反応がその人が次に問題を報告できるかどうかにも影響することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "悪い知らせを伝えること、受け取ること",
      },
    ],
  },
];
