import type { RoadmapNode } from "./graph.ts";
import { LIFE_LESSON_LINES } from "./life-lessons.content.ts";
import type { OutlineEntry } from "./outline.ts";
import { OPENS_BELOW, TRACK_LESSON_LINES } from "./track-lessons.content.ts";

/** The ending every group's summary shares: what finishing it lets the student do with the prompts below it. */
const REFLECTS_BELOW =
  "話し終えて「完了」を押すと、この下の項目に「触れた・考えた」の印をつけられるようになる。印は、つけてもつけなくてもよい。";

/** The ending of a group's summary whose items below are lessons and prompts both. */
const OPENS_AND_REFLECTS_BELOW = `${OPENS_BELOW}「触れた・考えた」の印をつける項目は、印をつけてもつけなくてもよい。`;

/** The lesson that opens 「人生経験・自己形成」, whose groups hang on a wide comb below it. */
export const LIFE_INTRO = {
  branches: "wide-comb",
  category: "self",
  id: "life-intro",
  mode: { kind: "dialog", lines: TRACK_LESSON_LINES.life },
  summary: `案内役の話を聞いて、人生のすべてを自分の成長や社会的な価値に結びつけなくてよいことと、自分が何者になるのかと同じように、どのような人間として生きていきたいのかを考えることについて知る。あわせて、この領域の項目はすべてを経験して完了するためのものではないこと、今の自分に必要ないと思う項目は読み飛ばしてよいこと、この領域を終えることよりも考え続けることを大切にしてほしいことを聞く。${OPENS_BELOW}`,
  tier: 1,
  timing: "いつでも",
  title: "自分の人生との向き合い方",
  track: "life",
} satisfies RoadmapNode;

/** The groups under 「自分の人生との向き合い方」, each a lesson with the items listed under it. */
export const LIFE_OUTLINE: readonly OutlineEntry[] = [
  {
    id: "lf-self",
    lines: LIFE_LESSON_LINES["lf-self"],
    summary: `自分の未熟さと同じように優秀さも認識すること、悩んでいる自分を恥じなくてよいこと、自分をできる限りありのままに理解することを、案内役と話しながら知る。${OPENS_AND_REFLECTS_BELOW}`,
    timing: "いつでも",
    title: "自己理解・自己認識",
    under: [
      {
        id: "lf-strengths-weaknesses",
        summary:
          "授業やアルバイト、趣味などを思い出し、楽にできたことと、時間がかかったり避けたくなったりしたことを書き出してみる。書き出したものに良し悪しをつけず、今の自分の傾向として眺める。",
        timing: "いつでも",
        title: "自分の得意なことと苦手なことを考える",
      },
      {
        id: "lf-own-strength",
        summary:
          "これまで積み重ねてきた経験や、ほかの人より得意なことを書き出してみる。謙遜して小さく書かず、できることはできると書く。",
        timing: "いつでも",
        title: "自分の優秀さを認識する",
      },
      {
        id: "lf-seen-by-others",
        summary:
          "家族や友人に、自分がどんな人に見えているのかを聞いてみる。自分の思う自分と違うところがあれば、なぜ違って見えるのかを考える。",
        timing: "いつでも",
        title: "他者から見た自分を知る",
      },
      {
        id: "lf-suppressed-side",
        summary:
          "本当はやりたいのに、恥ずかしさや失敗への恐れからやらずにいることや、人に見せないようにしている感情を思い出してみる。それを抑えるようになったきっかけを考える。",
        timing: "いつでも",
        title: "自分が抑圧している側面について考える",
      },
      {
        id: "lf-then-and-now",
        summary:
          "数年前の自分が何を考え、何に時間を使っていたのかを、写真や昔書いたものを見ながら思い出してみる。今の自分と比べて、変わったところと変わらないところを書き出す。",
        timing: "いつでも",
        title: "過去と現在の自分を比較する",
      },
      {
        id: "lf-self-and-other-blame",
        lines: LIFE_LESSON_LINES["lf-self-and-other-blame"],
        summary:
          "自分に改善できる余地があることと問題の原因が自分にあることは異なり、極端な二つの仮説を持つことで一つの視点では認識できなかった改善の可能性を見つけることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "自責と他責",
      },
    ],
  },
  {
    id: "lf-values",
    lines: LIFE_LESSON_LINES["lf-values"],
    summary: `何に価値があるのかは必ずしも絶対的なものではないこと、楽観的虚無主義という捉え方、自分の中にある無数の「べき」が本当に自分の望んでいることなのかを問い直すことを、案内役と話しながら知る。${REFLECTS_BELOW}`,
    timing: "いつでも",
    title: "価値観・人生観",
    under: [
      {
        id: "lf-value-to-me",
        summary:
          "自分が大切にしているものを一つ選び、なぜ大切だと感じるのかを考えてみる。その理由が自分の考えから来ているのか、周りの評価から来ているのかも確かめる。",
        timing: "いつでも",
        title: "自分にとっての価値とは何かを考える",
      },
      {
        id: "lf-once-worthless",
        summary:
          "以前は無価値だと思っていたのに、今は大切に感じるものを思い出してみる。そのあいだに自分の何が変わったのかを考える。",
        timing: "いつでも",
        title: "無価値だと思っていたものを振り返る",
      },
      {
        id: "lf-other-views",
        summary:
          "自分とは違う考え方で生きている人の本や話、哲学や宗教の考え方に触れてみる。共感できるところと、共感できないところを考える。",
        timing: "いつでも",
        title: "異なる人生観や思想に触れる",
      },
      {
        id: "lf-own-shoulds",
        summary:
          "「優秀であるべき」「有意義な時間を過ごすべき」のように、自分に課している「べき」を書き出してみる。それぞれが自分の望んでいることなのか、誰かから受け取ったものなのかを考える。",
        timing: "いつでも",
        title: "自分が抱えている「べき論」を見直す",
      },
      {
        id: "lf-success-to-me",
        summary:
          "どうなったら自分の人生がうまくいったと思えるのかを、今の時点の言葉で書いてみる。周りが成功と呼ぶものと、自分の書いたものを比べてみる。",
        timing: "いつでも",
        title: "自分にとっての成功とは何かを考える",
      },
    ],
  },
  {
    id: "lf-emotion",
    lines: LIFE_LESSON_LINES["lf-emotion"],
    summary: `真剣に何かに取り組む人に冷笑的な感情を抱いたとき、その感情がどこから生まれているのかを考えることと、シャドーという考え方を、案内役と話しながら知る。${REFLECTS_BELOW}`,
    timing: "いつでも",
    title: "感情・内面との向き合い方",
    under: [
      {
        id: "lf-word-feelings",
        summary:
          "最近気持ちが動いた出来事を一つ選び、そのとき感じたことを言葉にしてみる。「うれしい」「腹が立つ」の一言で終わらせず、何に対してそう感じたのかまで書く。",
        timing: "気持ちが動いたとき",
        title: "自分の感情を言語化してみる",
      },
      {
        id: "lf-inferiority",
        summary:
          "誰かと比べて落ち込んだときや、焦りを感じたときのことを思い出してみる。そのとき何と何を比べていたのか、自分に何が足りないと感じていたのかを考える。",
        timing: "焦りを感じたとき",
        title: "劣等感や焦燥感の背景を考える",
      },
      {
        id: "lf-why-cynical",
        summary:
          "何かに熱中している人を見て、冷ややかな気持ちになったときのことを思い出してみる。その気持ちがどこから来ていたのかを考える。",
        timing: "いつでも",
        title: "自分が冷笑する理由を考える",
      },
      {
        id: "lf-absorbing",
        summary:
          "時間を忘れて取り組んだことを思い出してみる。何が楽しかったのか、今も同じように熱中できそうかを考える。",
        timing: "いつでも",
        title: "自分が熱中できるものを振り返る",
      },
      {
        id: "lf-talk-worries",
        summary:
          "一人で考え続けている悩みを、友人や家族、大学の学生相談室などに話してみる。解決しなくても、話すうちに自分の考えがまとまることがある。",
        timing: "悩みがあるとき",
        title: "悩みを誰かに話してみる",
      },
    ],
  },
  {
    id: "lf-others",
    lines: LIFE_LESSON_LINES["lf-others"],
    summary: `社会や他者を過度に神格化せず、自分もその中にいる一人の人間だと認識した上で敬意を持つこと、苦手な人と適切な距離を取ることも一つの関わり方であることを、案内役と話しながら知る。${REFLECTS_BELOW}`,
    timing: "いつでも",
    title: "他者との距離・敬意",
    under: [
      {
        id: "lf-human-side",
        summary:
          "尊敬している人が、迷ったことや失敗したことについて書いた文章やインタビューを読んでみる。その人も悩みを持つ一人の人間であることを知る。",
        timing: "いつでも",
        title: "尊敬する人の人間的な側面を知る",
      },
      {
        id: "lf-difficult-relations",
        summary:
          "苦手だと感じる人を一人思い浮かべ、どんな場面でそう感じるのかを考えてみる。無理に仲良くならず、距離を取ることも一つの関わり方になる。",
        timing: "苦手な人がいるとき",
        title: "苦手な人との関係を振り返る",
      },
      {
        id: "lf-authority",
        summary:
          "先生や先輩、有名なエンジニアの言うことを、理由を考えずに正しいと受け取っていないかを振り返ってみる。相手も、分からないことや間違えることがある一人の人間である。",
        timing: "いつでも",
        title: "他者に対する過度な権威視を見直す",
      },
      {
        id: "lf-other-lives",
        summary:
          "自分とは違う進路や働き方、暮らし方を選んだ人の話を聞いたり読んだりしてみる。その人がなぜその生き方を選んだのかを考える。",
        timing: "いつでも",
        title: "自分とは異なる生き方を知る",
      },
      {
        id: "lf-right-distance",
        summary:
          "自分が引き受けることと、相手に任せることの境目を考えてみる。相手の期待にすべて応えようとしていないか、反対に相手に求めすぎていないかを振り返る。",
        timing: "いつでも",
        title: "他者との適切な距離について考える",
      },
    ],
  },
  {
    id: "lf-slack",
    lines: LIFE_LESSON_LINES["lf-slack"],
    summary: `人生のすべての時間を何かに最適化しなくてよいこと、逃げるという選択肢を持っておくこと、自分の健康や生活を蔑ろにしないことを、案内役と話しながら知る。${REFLECTS_BELOW}`,
    timing: "いつでも",
    title: "余裕・健康・生活",
    under: [
      {
        id: "lf-habits",
        summary:
          "睡眠、食事、運動の様子を一週間ほど書き留めて、無理をしているところがないかを見てみる。",
        timing: "いつでも",
        title: "自分の生活習慣を振り返る",
      },
      {
        id: "lf-do-nothing",
        summary:
          "予定を入れない時間をあらかじめ決めて、その時間は何もせずに過ごしてみる。罪悪感が出てきたら、それがどこから来るのかを考える。",
        timing: "いつでも",
        title: "何もしない時間を過ごす",
      },
      {
        id: "lf-safe-place",
        summary:
          "どんな場所で、誰といるときに、自分が落ち着いていられるのかを思い出してみる。疲れたときに行ける場所や会える人を書き出しておく。",
        timing: "いつでも",
        title: "自分が安心できる環境を知る",
      },
      {
        id: "lf-step-back",
        summary:
          "続けるのがつらいのに、やめられずにいることを一つ書き出してみる。しばらく離れるとしたら、何が困り、何が困らないのかを考える。",
        timing: "つらいと感じたとき",
        title: "無理をしていることから距離を置く",
      },
      {
        id: "lf-enjoy-living",
        summary:
          "好きなものを作ったり、行ってみたかった店で食べたりして、食事の時間を楽しんでみる。掃除や散歩のような毎日のことにも、楽しめるところがあるかを探す。",
        timing: "いつでも",
        title: "食事や生活そのものを楽しむ",
      },
      {
        id: "lf-body-mind",
        summary:
          "疲れや気分の落ち込みが続いていないかを、ときどき確かめてみる。続いているときは、大学の保健センターや学生相談室に相談できる。",
        timing: "ときどき",
        title: "自分の心身の状態に目を向ける",
      },
    ],
  },
  {
    id: "lf-time",
    lines: LIFE_LESSON_LINES["lf-time"],
    summary: `時間が過ぎていくことに抱く言葉にしにくい感情、自分で始めた挑戦に判断するための区切りを設けること、失敗を認識することは自分を否定することではないことを、案内役と話しながら知る。${OPENS_AND_REFLECTS_BELOW}`,
    timing: "いつでも",
    title: "時間・挑戦・失敗",
    under: [
      {
        id: "lf-time-values",
        summary:
          "「この年齢までに〜しておくべき」と感じていることを書き出してみる。その基準を誰が決めたのか、自分も同じ基準を持ちたいのかを考える。",
        timing: "いつでも",
        title: "時間や年齢に対する価値観を考える",
      },
      {
        id: "lf-own-deadline",
        summary:
          "やってみたいことを一つ選び、結果を確かめる日を自分で決めて取り組んでみる。その日が来たら、続けるのか、別のことをするのかを考える。",
        timing: "何かに挑戦するとき",
        title: "自分で期限を設けて何かに取り組む",
      },
      {
        id: "lf-success-criteria",
        summary:
          "取り組んでいることについて、どうなったら成功で、どうなったら失敗と考えるのかを、始める前に書いておく。",
        timing: "何かに挑戦するとき",
        title: "成功・失敗の判断基準を考える",
      },
      {
        id: "lf-failures",
        summary:
          "失敗したと思う経験を一つ選び、そのとき何が起きて、そのあと自分がどうしたのかを書いてみる。",
        timing: "いつでも",
        title: "失敗した経験を振り返る",
      },
      {
        id: "lf-stop-trying",
        summary:
          "続けるかどうか迷っていることを一つ選び、やめたときに空く時間で何をしたいのかを考えてみる。やめることも、自分で選べる結果の一つである。",
        timing: "迷っていることがあるとき",
        title: "挑戦をやめるという選択について考える",
      },
      {
        id: "lf-past-choices",
        summary:
          "進学先や、始めたこと、やめたことのように、これまでの選択を一つ思い出してみる。そのとき何を考えて選んだのか、今の自分ならどう考えるのかを書いてみる。",
        timing: "いつでも",
        title: "過去の選択を現在の視点で見直す",
      },
      {
        id: "lf-beyond-current-ability",
        lines: LIFE_LESSON_LINES["lf-beyond-current-ability"],
        summary:
          "役割を担うことによって能力を獲得するという順序もあり、現在の能力はこれからの自分が何をできるようになるのかを決めるものではないことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "現在の能力を超えた挑戦",
      },
    ],
  },
  {
    id: "lf-play",
    lines: LIFE_LESSON_LINES["lf-play"],
    summary: `将来役に立つのか、他者から評価されるのかを考えずに、楽しそうだからやってみることや、過去の自分が好きだったものにもう一度触れることを、案内役と話しながら知る。${REFLECTS_BELOW}`,
    timing: "いつでも",
    title: "好奇心・遊び",
    under: [
      {
        id: "lf-useless-absorbed",
        summary:
          "将来役に立つかどうかを考えずに、面白そうだと思ったことに時間を使ってみる。",
        timing: "いつでも",
        title: "役に立たないことに没頭する",
      },
      {
        id: "lf-detour",
        summary:
          "気になった場所に行ったり、目に入った本を手に取ったりして、予定になかったことをしてみる。",
        timing: "休みの日に",
        title: "興味の赴くままに寄り道する",
      },
      {
        id: "lf-start-hobby",
        summary:
          "これまでやったことのない趣味を一つ試してみる。続けるかどうかは、やってみてから決めればよい。",
        timing: "いつでも",
        title: "新しい趣味を始めてみる",
      },
      {
        id: "lf-childhood-likes",
        summary:
          "子供の頃に夢中だったことや、いつの間にかやらなくなったことを思い出し、もう一度触れてみる。",
        timing: "いつでも",
        title: "子供の頃に好きだったことを振り返る",
      },
      {
        id: "lf-make-freely",
        summary:
          "料理、絵、文章、工作のように、人に見せることも上達することも目標にせずに、何かを作ってみる。",
        timing: "いつでも",
        title: "成果を求めず何かを作ってみる",
      },
    ],
  },
  {
    id: "lf-campus",
    lines: LIFE_LESSON_LINES["lf-campus"],
    summary: `学生生活のすべてがエンジニアになるための準備期間である必要はないこと、今の自分にとって価値がないように見えるものが将来も価値を持たないとは限らないこと、技術に熱中することと青春を楽しむことは対立しないこと、他者から見て正しい学生生活を送ることよりも、自分が何を大切にしたいのかを知ることが大切だということを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "学生生活・青春",
    under: [
      {
        id: "lf-campus-study",
        lines: LIFE_LESSON_LINES["lf-campus-study"],
        summary: `学校に価値を見いだせないことと学校に価値が存在しないことは異なり、自分が得たいものと得る必要のあるものを区別することも自分の学びを設計することの一部であることを、案内役と話しながら知る。${OPENS_AND_REFLECTS_BELOW}`,
        timing: "いつでも",
        title: "学業との向き合い方",
        under: [
          {
            id: "lf-tech-and-academic",
            lines: LIFE_LESSON_LINES["lf-tech-and-academic"],
            summary:
              "テックとアカデミックでは知識に求めるものが異なり、どちらか一方の知識でもう一方を代替できるわけではないことと、今使える知識とまだ使い道の分からない知識の両方に触れることを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "テックとアカデミック",
          },
          {
            id: "lf-study-balance",
            lines: LIFE_LESSON_LINES["lf-study-balance"],
            summary:
              "両立はすべての活動に同じだけの力を注ぐことではなく、自分が何を大切にし、何を一時的に手放しているのかを理解しながら時間を使うことでもあることを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "学業と技術活動の両立",
          },
          {
            id: "lf-earning-credits",
            lines: LIFE_LESSON_LINES["lf-earning-credits"],
            summary:
              "制度の妥当性とその中で自分が行う判断は別の問題であり、制度を理解してその中で自分の自由を確保することにも価値があることを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "単位を取るということ",
          },
          {
            id: "lf-use-school",
            lines: LIFE_LESSON_LINES["lf-use-school"],
            summary:
              "教員や設備、異なる専門性を持つ学生など、学校には自分では用意することが難しい環境があり、そこで自由に興味を広げられることを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "学校という環境を活用する",
          },
          {
            id: "lf-outside-major",
            summary:
              "自分の専門とは関係のない分野の授業を、一つ選んで受けてみる。興味がなかった分野でも、受けてみて初めて面白さに気づくことがある。",
            timing: "履修を決めるときに",
            title: "専門外の授業を履修・聴講する",
          },
          {
            id: "lf-meet-faculty",
            summary:
              "授業のあとに教員へ質問しに行ったり、研究室の見学や説明会に参加したりして、教員や研究室の学生と話してみる。",
            timing: "いつでも",
            title: "教員や研究室と交流する",
          },
        ],
      },
      {
        id: "lf-campus-path",
        lines: LIFE_LESSON_LINES["lf-campus-path"],
        summary: `進路を選ぶことはある程度の不確実性を引き受けることであり、正しい人生を選び取ることではなく、これから自分が生きていく環境を選ぶことであることを、案内役と話しながら知る。${OPENS_AND_REFLECTS_BELOW}`,
        timing: "いつでも",
        title: "進路の選択",
        under: [
          {
            id: "lf-going-on",
            lines: LIFE_LESSON_LINES["lf-going-on"],
            summary:
              "進学には機会費用があり、大学院へ行ったという事実ではなく、そこで過ごす数年間を自分がどのような時間にしたいのかが重要であることを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "進学するということ",
          },
          {
            id: "lf-research-vs-dev",
            lines: LIFE_LESSON_LINES["lf-research-vs-dev"],
            summary:
              "動くものを作ることと新しい知識を生み出すことは異なり、技術を使って何をすることが好きなのかによって自分に合った環境が異なることを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "研究と開発の違い",
          },
          {
            id: "lf-degree-vs-ability",
            lines: LIFE_LESSON_LINES["lf-degree-vs-ability"],
            summary:
              "学歴はその人が歩んできた道の一部を示すものであり、ある領域で得られた評価を他の領域にまで無条件に適用しないことを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "学歴と能力は異なる",
          },
          {
            id: "lf-look-into-labs",
            summary:
              "興味のある分野の研究室が、どんなテーマに取り組んでいるのかを、研究室のウェブサイトや発表された論文の一覧で調べてみる。",
            timing: "進路を考えるときに",
            title: "研究室について調べる",
          },
          {
            id: "lf-talk-seniors",
            summary:
              "進学した先輩や就職した先輩に、その進路を選んだ理由と、実際に進んでから分かったことを聞いてみる。",
            timing: "進路を考えるときに",
            title: "進学・就職した先輩と話す",
          },
        ],
      },
      {
        id: "lf-campus-friends",
        lines: LIFE_LESSON_LINES["lf-campus-friends"],
        summary: `人との関係には必ずしも成長や刺激が求められるわけではなく、居場所とは自分が自分であることを許容できる場所でもあることを、案内役と話しながら知る。${OPENS_AND_REFLECTS_BELOW}`,
        timing: "いつでも",
        title: "友人と居場所",
        under: [
          {
            id: "lf-friendships",
            lines: LIFE_LESSON_LINES["lf-friendships"],
            summary:
              "友人の価値を自分に提供してくれる利益によって決めなくてよく、一緒にいて楽しいという理由はそれだけで十分であることを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "友人との関わり方",
          },
          {
            id: "lf-hard-to-talk",
            lines: LIFE_LESSON_LINES["lf-hard-to-talk"],
            summary:
              "社交的であることとコミュニケーションができることは異なり、自分が望む関係を、苦手であるという理由だけで諦めずに済むための選択肢を、案内役と話しながら知る。",
            timing: "いつでも",
            title: "コミュニケーションが苦手なとき",
          },
          {
            id: "lf-clubs",
            lines: LIFE_LESSON_LINES["lf-clubs"],
            summary:
              "サークルには個人では得にくい経験があり、何者でもない自分が誰かと時間を過ごせる場所でもあることを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "サークルとの向き合い方",
          },
          {
            id: "lf-drinks-and-meals",
            lines: LIFE_LESSON_LINES["lf-drinks-and-meals"],
            summary:
              "食事を共にすることの価値は、お酒によって人間関係を作ることではなく、互いの能力や役割から離れ、一人の人間として時間を共有できることにあることを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "飲みニケーションと飯コミュニケーション",
          },
          {
            id: "lf-non-tech-friends",
            summary:
              "アルバイトや趣味の集まり、専門外の授業のように、技術と関係のない場で知り合った人と、友人として過ごしてみる。",
            timing: "いつでも",
            title: "技術以外の友人を持つ",
          },
          {
            id: "lf-shared-meal",
            summary:
              "友人と食事に行ったり、誰かの家で一緒に作って食べたりしてみる。",
            timing: "いつでも",
            title: "友人と食事をする",
          },
          {
            id: "lf-try-clubs",
            summary:
              "気になるサークルや部活動の見学や体験に行ってみる。入るかどうかは、行ってみてから決めればよい。",
            timing: "いつでも",
            title: "サークル・部活動に触れる",
          },
        ],
      },
      {
        id: "lf-campus-time",
        lines: LIFE_LESSON_LINES["lf-campus-time"],
        summary: `学生という時間が貴重であることを意識しすぎると焦りが生まれ、学生生活は将来のために使い切らなければならない資源ではないことを、案内役と話しながら知る。${OPENS_AND_REFLECTS_BELOW}`,
        timing: "いつでも",
        title: "学生という時間",
        under: [
          {
            id: "lf-geek-and-youth",
            lines: LIFE_LESSON_LINES["lf-geek-and-youth"],
            summary:
              "ギークであることと青春を楽しむことは両立し、技術に夢中になることも人と過ごすことも同じ人生の中にあってよいことを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "ギークであれ、青春を楽しめ",
          },
          {
            id: "lf-not-someone-yet",
            lines: LIFE_LESSON_LINES["lf-not-someone-yet"],
            summary:
              "何かを成し遂げたいという気持ちと、成し遂げなければ自分には価値がないという気持ちは異なり、まだ何者でもない自分を否定しながら生きる必要はないことを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "何者かになろうとしすぎない",
          },
          {
            id: "lf-aimless-value",
            lines: LIFE_LESSON_LINES["lf-aimless-value"],
            summary:
              "すべての活動について別の目的への貢献によって価値を説明する必要はなく、時間はそれ自体が人生を構成しているものでもあることを、案内役と話しながら知る。",
            timing: "いつでも",
            title: "目的のない時間の価値",
          },
          {
            id: "lf-aimless-time",
            summary:
              "友人と、予定も目的も決めずに一緒に過ごしてみる。授業や開発の場では知らなかった相手の一面を知ることがある。",
            timing: "いつでも",
            title: "友人と目的のない時間を過ごす",
          },
          {
            id: "lf-outing",
            summary: "行ったことのない土地へ、一人でも友人とでも出かけてみる。",
            timing: "長期休みに",
            title: "旅行や遠出をする",
          },
          {
            id: "lf-camp-and-make",
            summary:
              "友人と合宿をしたり、ゲームや作品、アプリを一緒に作ったりしてみる。",
            timing: "長期休みに",
            title: "仲間との合宿・共同制作",
          },
          {
            id: "lf-student-only",
            summary:
              "長い休みを使った旅行や、学割で入れる施設、大学の留学制度のように、学生のうちに使える機会を調べて、一つ試してみる。",
            timing: "いつでも",
            title: "学生だからできる経験をする",
          },
        ],
      },
    ],
  },
  {
    id: "lf-livelihood",
    lines: LIFE_LESSON_LINES["lf-livelihood"],
    summary: `私たちの自由は自分の能力や意思だけでなく生活を支える環境や他者の助けによっても成立していることと、生活を整えることは自分が自分の人生を選べる状態を作ることでもあることを、案内役と話しながら知る。${OPENS_AND_REFLECTS_BELOW}`,
    timing: "いつでも",
    title: "生活基盤・自立",
    under: [
      {
        id: "lf-sustaining-life",
        lines: LIFE_LESSON_LINES["lf-sustaining-life"],
        summary:
          "生活には効率だけでは評価できない側面があり、生活は人生で達成したいことを支える基盤であると同時に、それ自体が人生でもあることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "生活を成立させるということ",
      },
      {
        id: "lf-money-and-freedom",
        lines: LIFE_LESSON_LINES["lf-money-and-freedom"],
        summary:
          "お金には何かを得るための価値だけでなく何かを断ることができるという価値もあり、自分が望む人生を選択するための手段の一つであることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "お金と自由の関係",
      },
      {
        id: "lf-family-and-independence",
        lines: LIFE_LESSON_LINES["lf-family-and-independence"],
        summary:
          "支援を受けていることと自分の人生の判断を他者に委ねることは異なり、自立とは誰にも頼らずに生きることではなく、自分の人生について自分で判断できる状態に近づくことであることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "家族との距離・経済的な自立",
      },
      {
        id: "lf-unequal-start",
        lines: LIFE_LESSON_LINES["lf-unequal-start"],
        summary:
          "表面上は同じ機会でもアクセスするための条件は異なり、異なる条件の中で生きている人同士の成果を比べるだけで努力を判断しなくてよいことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "成長できる環境は平等ではない",
      },
      {
        id: "lf-know-living-costs",
        summary:
          "住居費や食費、交通費、通信費、趣味に使う費用など、ひと月の生活に何にいくらかかっているのかを書き出してみる。",
        timing: "いつでも",
        title: "自分の生活費を把握する",
      },
      {
        id: "lf-know-support",
        summary:
          "在籍している学校や自治体、財団などに、どのような奨学金や支援制度があるのかを調べてみる。",
        timing: "いつでも",
        title: "奨学金・支援制度を知る",
      },
      {
        id: "lf-try-housework",
        summary:
          "料理や洗濯、掃除、支払いや手続きのように、普段は誰かが担っている生活の仕事を、一つ自分でやってみる。",
        timing: "いつでも",
        title: "家事や生活管理を経験する",
      },
    ],
  },
  {
    id: "lf-changing-choice",
    lines: LIFE_LESSON_LINES["lf-changing-choice"],
    summary: `選択はその時点の知識や経験、価値観をもとに行うものであり、過去の自分が選んだから続けるのではなく、現在の自分もその選択を支持できるかどうかが大切であることを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "選択を変えるということ",
    under: [
      {
        id: "lf-losing-interest",
        lines: LIFE_LESSON_LINES["lf-losing-interest"],
        summary:
          "好きだったものを好きでなくなるのは必ずしも向上心を失ったということではなく、かつてそれを好きだった自分まで否定する必要はないことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "好きだったものを好きでなくなる",
      },
      {
        id: "lf-not-suited",
        lines: LIFE_LESSON_LINES["lf-not-suited"],
        summary:
          "自分が何に向いていないのかを慎重に考えることと、適性は人生を決める判決ではなく人生を選択するための情報の一つであることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "向いていないという感覚",
      },
      {
        id: "lf-letting-go-effort",
        lines: LIFE_LESSON_LINES["lf-letting-go-effort"],
        summary:
          "過去に費やした時間それ自体と、その時間によって現在持っている能力を区別して考えることと、回収されない努力があってもおかしくないことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "これまでの努力を手放す",
      },
      {
        id: "lf-not-becoming-engineer",
        lines: LIFE_LESSON_LINES["lf-not-becoming-engineer"],
        summary:
          "職業は自分がどのように社会と関わり生活を成立させるのかという選択の一つであり、エンジニアになることは数多くの選択肢の一つであることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "エンジニアにならなくてもいい",
      },
    ],
  },
  {
    id: "lf-protect-self",
    lines: LIFE_LESSON_LINES["lf-protect-self"],
    summary: `自分にとって耳の痛い指摘と自分の人格や尊厳を傷つける行為を区別することと、自分を成長させる責任を持つことと自分が置かれた環境の問題まで引き受けることは異なることを、案内役と話しながら知る。${OPENS_AND_REFLECTS_BELOW}`,
    timing: "いつでも",
    title: "自分を守ること",
    under: [
      {
        id: "lf-respect-not-obey",
        lines: LIFE_LESSON_LINES["lf-respect-not-obey"],
        summary:
          "ある領域において優れていることはその人があらゆる領域において正しいことを意味せず、他者を尊敬しながら自分自身の判断を持ち続けられることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "尊敬と服従は異なる",
      },
      {
        id: "lf-leave-unreasonable",
        lines: LIFE_LESSON_LINES["lf-leave-unreasonable"],
        summary:
          "困難な環境に身を置くことと不合理な環境に身を置くことは異なり、自分の時間や能力をどの困難に費やすのかを自分自身で選択できることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "不合理な環境から離れる",
      },
      {
        id: "lf-not-exploited",
        lines: LIFE_LESSON_LINES["lf-not-exploited"],
        summary:
          "善意による活動と搾取の違いは金銭的な対価の有無だけでは判断できず、善意は自分の意思で他者に与えるものであって他者から当然に要求されるものではないことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "善意を搾取されない",
      },
      {
        id: "lf-know-where-to-consult",
        summary:
          "学校の学生相談室、学外の相談窓口、信頼できる教員や先輩など、自分が所属する環境で問題が生じたときに相談できる相手や場所を把握しておく。実際に問題が起きてから相談先を探すことは、心理的にも負担になる場合があります。現在困っていることがなくても、相談できる選択肢を知っておくことには価値があります。無理に相談する経験を作る必要はありません。",
        timing: "いつでも",
        title: "相談できる場所を知る",
      },
    ],
  },
  {
    id: "lf-happiness",
    lines: LIFE_LESSON_LINES["lf-happiness"],
    summary: `未来について不安を感じることとその未来が実際に訪れることは異なること、期待値を調整すること、平和であることも幸福の一つであることを、案内役と話しながら知る。${REFLECTS_BELOW}`,
    timing: "いつでも",
    title: "不安・期待・幸福",
    under: [
      {
        id: "lf-anxiety-roots",
        summary:
          "将来について不安に感じていることを書き出し、それぞれが今起きていることなのか、まだ起きていないことなのかを分けてみる。",
        timing: "不安を感じたとき",
        title: "自分の不安の背景を考える",
      },
      {
        id: "lf-expectation-levels",
        summary:
          "自分や身近な人に、どんなことを期待しているのかを書き出してみる。期待どおりにならなかったとき、どう受け止めたいのかを考える。",
        timing: "いつでも",
        title: "自分や他者への期待値を見直す",
      },
      {
        id: "lf-glad-moments",
        summary:
          "一日の終わりに、その日に嬉しかったことを一つ書いてみる。好きなものを食べた、よく眠れた、といった小さなことでよい。",
        timing: "一日の終わりに",
        title: "日常の嬉しかったことを振り返る",
      },
      {
        id: "lf-peaceful-life",
        summary:
          "特に何も起きなかった日を一つ思い出し、その日をどう過ごしたのかを考えてみる。何も成し遂げていない日にも、自分にとって良かったところがあるかを探す。",
        timing: "いつでも",
        title: "平穏な生活そのものの価値を考える",
      },
      {
        id: "lf-happiness-to-me",
        summary:
          "自分がどんなときに幸せだと感じるのかを考えてみる。大きな出来事だけでなく、普段の過ごし方の中にあるものも書き出す。",
        timing: "いつでも",
        title: "自分にとっての幸福について考える",
      },
    ],
  },
];
