import type { RoadmapNode } from "./graph.ts";
import { NETWORK_LESSON_LINES } from "./network-lessons.content.ts";
import type { OutlineEntry } from "./outline.ts";
import { OPENS_BELOW, TRACK_LESSON_LINES } from "./track-lessons.content.ts";

/** The lesson that opens 「人脈・社会的資産」, whose groups hang on a wide comb below it. */
export const NETWORK_INTRO = {
  branches: "wide-comb",
  category: "society",
  id: "network-intro",
  mode: { kind: "dialog", lines: TRACK_LESSON_LINES.network },
  summary: `案内役の話を聞いて、人との関係をキャリアや成長の手段としてだけ捉えず、互いに知識や機会を共有し、新たな可能性を生み出せる関係を築くことについて考える。${OPENS_BELOW}`,
  tier: 1,
  timing: "いつでも",
  title: "人とのつながり方",
  track: "network",
} satisfies RoadmapNode;

/** The groups under 「人とのつながり方」, each a lesson with the items listed under it. */
export const NETWORK_OUTLINE: readonly OutlineEntry[] = [
  {
    id: "nw-ties",
    lines: NETWORK_LESSON_LINES["nw-ties"],
    summary: `普段関わる人が自分の知識や価値観に影響を与えること、異なる世代や専門性、人生経験を持つ人と関わると自分の常識を捉え直せること、既に周囲にいる人との関係も大切にすることを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "人とのつながり",
    under: [
      {
        id: "nw-generations",
        summary:
          "アルバイト先や地域の活動、大学の行事などで、年の離れた人と話してみる。その人が普段何を考え、何を大事にして過ごしているのかを聞いてみる。",
        timing: "いつでも",
        title: "異なる世代の人と関わる",
      },
      {
        id: "nw-other-fields",
        summary:
          "自分とは違う分野を学んでいる学生や、別の仕事をしている人と話してみる。その人が普段どんな問題を考えているのかを聞き、自分の分野で当然とされていることと比べてみる。",
        timing: "いつでも",
        title: "異なる専門性を持つ人と関わる",
      },
      {
        id: "nw-shared-interest",
        summary:
          "好きな技術や趣味、大事にしていることが近い人と、それについて話してみる。共通の話題で過ごす時間は、何かの役に立たなくても楽しんでよい。",
        timing: "いつでも",
        title: "興味や価値観を共有する",
      },
      {
        id: "nw-respect",
        summary:
          "身近な人や、本や記事で知った人の中から、考え方や行動を尊敬できる人を探してみる。その人のどこを尊敬しているのかを言葉にしておく。",
        timing: "いつでも",
        title: "尊敬できる人を見つける",
      },
      {
        id: "nw-existing",
        summary:
          "友人や家族、同じ授業やサークルの人など、すでに周りにいる人との時間を大切にする。しばらく話していない人に連絡して、近況を聞いてみる。",
        timing: "いつでも",
        title: "既存の人間関係を大切にする",
      },
    ],
  },
  {
    id: "nw-community",
    lines: NETWORK_LESSON_LINES["nw-community"],
    summary: `コミュニティが共通の興味や価値観を持つ人々が知識や経験、機会を共有する場所であること、一つのコミュニティだけに価値観や人間関係を閉じ込めなくてよいこと、場所を作り維持する側として関わる楽しさを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "コミュニティ",
    under: [
      { also: "te-community-students" },
      {
        id: "nw-tech-community",
        summary:
          "特定の言語やツール、分野について話す技術コミュニティを探して参加する。勉強会の告知サイトやSNSで、学生も参加できるものを探す。",
        timing: "気になる分野ができたら",
        title: "技術コミュニティに参加する",
      },
      {
        id: "nw-online-community",
        summary:
          "住んでいる場所に関係なく参加できる、オンラインのコミュニティに入ってみる。最初は他の人の投稿を読み、慣れてきたら質問や感想を書き込んでみる。",
        timing: "いつでも",
        title: "オンラインコミュニティに参加する",
      },
      {
        id: "nw-events",
        summary:
          "勉強会やハッカソン、カンファレンスなどのイベントに参加してみる。発表を聞いたあと、休憩時間や懇親会で、発表者や近くの参加者と話してみる。",
        timing: "気になるイベントがあれば",
        title: "イベントに参加する",
      },
      {
        id: "nw-run-events",
        summary:
          "参加したことのあるイベントで、運営のスタッフやボランティアに応募してみる。受付や会場の準備、配信などを手伝うと、イベントを開くのに何が要るのかが分かる。",
        timing: "イベントに何度か参加したら",
        title: "イベントの運営に関わる",
      },
      {
        id: "nw-start-community",
        summary:
          "話したいテーマや一緒に学びたいことがあれば、自分で集まりを始めてみる。数人での読書会や、学内での小さな勉強会から始めてよい。",
        timing: "やりたいテーマがあるとき",
        title: "自らコミュニティを立ち上げる",
      },
      {
        id: "nw-community-festival",
        lines: NETWORK_LESSON_LINES["nw-community-festival"],
        summary:
          "技術コミュニティにはメリットを得る場所としてだけでなく、同じものに興味を持つ人たちが集まるお祭りのような側面があり、その時間のすべてを将来のための投資として説明できる必要はないことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "技術コミュニティというお祭り",
      },
    ],
  },
  {
    id: "nw-output",
    lines: NETWORK_LESSON_LINES["nw-output"],
    summary: `自分が何を知り、何を考えているのかは自分から発信しなければ他者に分からないこと、発信の評価をフォロワー数や閲覧数だけで判断しなくてよいこと、学び始めたばかりの時点での疑問や経験を共有することにも意味があることを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "発信・アウトプット",
    under: [
      {
        id: "nw-sns",
        summary:
          "学んだことや作ったもの、考えたことを、SNSに短く書いてみる。その日に試したことを一つ書くところから始めてよい。",
        timing: "いつでも",
        title: "SNSで発信する",
      },
      {
        id: "nw-tech-article",
        summary:
          "自分が調べたことや、つまずいて解決したことを、技術記事にまとめて公開する。手順だけでなく、何に困り、どう考えたのかも書く。",
        timing: "何かを調べて解決したら",
        title: "技術記事を書く",
      },
      {
        id: "nw-publish-work",
        summary:
          "作ったアプリやツール、作品を、GitHubなどで公開する。何を作ったのか、どう動かすのかを説明する文章も添える。",
        timing: "何かを作ったら",
        title: "成果物を公開する",
      },
      {
        id: "nw-talk",
        summary:
          "勉強会やイベントで、5分ほどのLT（ライトニングトーク）をしてみる。学び始めたばかりのことや、作ってみて分かったことを題材にしてよい。",
        timing: "話してみたいことができたら",
        title: "LT・技術登壇を経験する",
      },
      {
        id: "nw-own-views",
        summary:
          "技術の話だけでなく、自分が大事にしていることや、ある出来事について考えたことを文章にして公開する。なぜそう考えたのかも書く。",
        timing: "いつでも",
        title: "自身の考えや価値観を発信する",
      },
      {
        id: "nw-respond",
        summary:
          "読んで参考になった記事や、面白いと思った発信に、感想や質問を送ってみる。どこが参考になったのかを具体的に書く。",
        timing: "いつでも",
        title: "他者の発信に反応する",
      },
    ],
  },
  {
    id: "nw-credibility",
    lines: NETWORK_LESSON_LINES["nw-credibility"],
    summary: `自分が持つ能力と他者が認識している能力は必ずしも一致しないこと、社会的な認知を得ることと信用を得ることは異なること、信用は日々の活動や発言、自分の能力と限界を誠実に伝える姿勢などによっても徐々に形成されることを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "社会的信用・認知",
    under: [
      {
        id: "nw-record",
        summary:
          "取り組んだことや作ったもの、参加したイベントを、日付と一緒に記録しておく。あとから振り返ったり、人に説明したりするときに読み返せる。",
        timing: "いつでも",
        title: "自身の活動を記録する",
      },
      {
        id: "nw-show-expertise",
        summary:
          "自分が詳しい分野や取り組んでいるテーマを、SNSのプロフィールや自己紹介のページに書いておく。できることと、まだできないことを正直に書く。",
        timing: "いつでも",
        title: "自身の専門性を公開する",
      },
      {
        id: "nw-portfolio",
        summary:
          "ポートフォリオのページへのリンクを、SNSのプロフィールや自己紹介に載せて、ほかの人が見られるようにする。新しく作ったものや書いた記事ができたら、そのページに足しておく。",
        timing: "ポートフォリオを作ったら",
        title: "ポートフォリオを公開する",
      },
      {
        id: "nw-keep-going",
        summary:
          "記事を書く、作ったものを更新する、勉強会に参加するなど、続けられる活動を一つ決めて続ける。頻度は自分の生活に合わせて決めてよい。",
        timing: "いつでも",
        title: "継続的に活動する",
      },
      {
        id: "nw-others-view",
        summary:
          "友人や一緒に活動した人に、自分がどんな人に見えているのか、何が得意そうに見えるのかを聞いてみる。自分の認識と違うところを書き出す。",
        timing: "いつでも",
        title: "自身に対する他者の認識を知る",
      },
      {
        id: "nw-fame-vs-ability",
        lines: NETWORK_LESSON_LINES["nw-fame-vs-ability"],
        summary:
          "認知されていることと能力を持っていることは異なり、能力を獲得すること、他者に伝えること、他者から認知されることをそれぞれ区別して考えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "知名度と能力は異なる",
      },
      {
        id: "nw-unadorned-trust",
        lines: NETWORK_LESSON_LINES["nw-unadorned-trust"],
        summary:
          "自分の能力や知識の範囲を正しく認識して誠実に伝えることから生まれる信頼と、飾らないことと他者への配慮を欠くことは異なることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "飾らないことによって得られる信頼",
      },
    ],
  },
  {
    id: "nw-opportunity",
    lines: NETWORK_LESSON_LINES["nw-opportunity"],
    summary: `機会は十分な能力を身につければ必ず自然に与えられるものではなく、興味や挑戦したいことを他者に伝えて初めて生まれる機会もあること、与えられた機会をすべて受け入れなくてよいこと、機会は自ら作ることもできることを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "機会の獲得・創出",
    under: [
      {
        id: "nw-find-activities",
        summary:
          "大学の掲示板やイベントの告知サイト、SNSなどから、参加してみたい活動を探す。気になったものは、締め切りや参加の条件と一緒に書き留めておく。",
        timing: "いつでも",
        title: "興味のある活動を探す",
      },
      {
        id: "nw-seek",
        summary:
          "参加したい活動や、やってみたい役割があれば、自分から応募したり、担当している人に頼んだりしてみる。自分に務まるか分からないときは、相手に聞いてみる。",
        timing: "やってみたいことがあれば",
        title: "自ら機会を求める",
      },
      {
        id: "nw-tell-interests",
        summary:
          "何に興味を持っていて、何に挑戦したいのかを、周りの人に話しておく。SNSのプロフィールや自己紹介にも書いておく。",
        timing: "いつでも",
        title: "興味や希望を他者に伝える",
      },
      {
        id: "nw-accept-invites",
        summary:
          "誘われた活動に少しでも興味があれば、参加してみる。自分の時間や今の状況から難しいときは、断ってもよい。",
        timing: "誘われたとき",
        title: "他者からの誘いに応じる",
      },
      {
        id: "nw-plan",
        summary:
          "興味のあるテーマでイベントを開いたり、仲間を集めて開発を始めたりしてみる。何をするのか、いつ、誰に声をかけるのかを決めて、小さく始める。",
        timing: "やりたいことができたら",
        title: "自ら新しい活動を企画する",
      },
      {
        id: "nw-connect",
        summary:
          "話が合いそうな知り合い同士や、相手が探している分野に詳しい人を知っていたら、紹介してみる。紹介する前に、それぞれに紹介してよいかを確かめる。",
        timing: "いつでも",
        title: "人と人をつなぐ",
      },
    ],
  },
  {
    id: "nw-give-back",
    lines: NETWORK_LESSON_LINES["nw-give-back"],
    summary: `学びや挑戦の機会がさまざまな人々の活動によって得られていること、初心者として感じた疑問もこれから学ぶ人にとって価値があること、他者を支援するときは相手が自分で考え選択できる余地を残すこと、還元を義務と感じなくてよいことを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "他者・社会への還元",
    under: [
      {
        id: "nw-share-knowledge",
        summary:
          "自分が学んだことや、つまずいて解決したことを、記事や勉強会、友人との会話で共有する。初心者のときに感じた疑問も、これから学ぶ人の参考になる。",
        timing: "いつでも",
        title: "自身の知識を共有する",
      },
      {
        id: "nw-support-learning",
        summary:
          "勉強会で質問に答えたり、一緒に課題に取り組んだりして、ほかの人の学習を手伝う。答えをそのまま教えず、相手が自分で考えられるように、調べ方や考え方を伝える。",
        timing: "いつでも",
        title: "他者の学習を支援する",
      },
      {
        id: "nw-mentor",
        summary:
          "授業や研究室、サークルの後輩から相談を受けたら、自分の経験を話す。自分の選んだ道を勧めるのでなく、相手が自分で選べるように、考えられる選択肢をいくつか伝える。",
        timing: "相談されたとき",
        title: "後輩の相談に乗る",
      },
      {
        id: "nw-offer",
        summary:
          "自分が参加しているイベントやコミュニティに、興味を持っていそうな人を誘う。発表や開発に加わりたい人がいれば、その人が加われる役割を一緒に探す。",
        timing: "いつでも",
        title: "他者に機会を提供する",
      },
      {
        id: "nw-oss",
        summary:
          "使っているOSSのドキュメントの誤りを直したり、不具合を報告したりする。参加しているコミュニティでは、運営を手伝ったり、新しく来た人を案内したりする。",
        timing: "使っているものがあれば",
        title: "OSS・コミュニティに貢献する",
      },
      {
        id: "nw-reflect-support",
        summary:
          "これまでに学びや挑戦を助けてくれた人や、使ってきた教材、ツール、イベントを書き出してみる。お礼を伝えたい人がいれば伝える。",
        timing: "いつでも",
        title: "自身が受けた支援を振り返る",
      },
    ],
  },
];
