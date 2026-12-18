import type { RoadmapNode } from "./graph.ts";
import { INTELLECT_LESSON_LINES } from "./intellect-lessons.content.ts";
import type { OutlineEntry } from "./outline.ts";
import { OPENS_BELOW, TRACK_LESSON_LINES } from "./track-lessons.content.ts";

/** The lesson that opens 「教養・知的能力」, whose groups hang on a wide comb below it. */
export const INTELLECT_INTRO = {
  branches: "wide-comb",
  category: "ability",
  id: "intellect-intro",
  mode: { kind: "dialog", lines: TRACK_LESSON_LINES.intellect },
  summary: `案内役の話を聞いて、何ができるようになるのかだけでなく、何を知り、どのように世界を捉えられるようになるのかという視点から、自分の成長を考える。${OPENS_BELOW}`,
  tier: 1,
  timing: "いつでも",
  title: "世界の捉え方",
  track: "intellect",
} satisfies RoadmapNode;

/** The groups under 「世界の捉え方」, each a lesson with the items listed under it. */
export const INTELLECT_OUTLINE: readonly OutlineEntry[] = [
  {
    id: "il-logic",
    lines: INTELLECT_LESSON_LINES["il-logic"],
    summary: `筋道を立てて考え、結論がどれだけ確かなのかを判断するための考え方を、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "論理的思考・推論",
    under: [
      {
        id: "il-reasoning",
        summary:
          "三つの推論の方法が、それぞれどのように結論を導くのかを、入門書や解説を読んで知る。身近な主張を一つ選び、どの方法で結論が出されているのかを考えてみる。",
        timing: "いつでも",
        title: "演繹法・帰納法・アブダクション",
      },
      {
        id: "il-causation",
        summary:
          "二つの数値が一緒に増えたり減ったりしていても、一方がもう一方の原因とは限らない理由を知る。ニュースや記事の「〜すると〜になる」という主張を、ほかの原因が考えられないか確かめながら読んでみる。",
        timing: "ニュースや記事を読むとき",
        title: "因果関係と相関関係",
      },
      {
        id: "il-fallacy",
        summary:
          "論点のすり替えや、少ない例から全体を決めつけることのような、筋道に誤りを含む議論の典型を知る。話し合いや広告の中に、同じ形の誤りがないかを探してみる。",
        timing: "いつでも",
        title: "論理的誤謬",
      },
      {
        id: "il-abstraction",
        summary:
          "いくつかの具体的な出来事から共通する性質を取り出したり、抽象的な説明に自分で具体例を挙げたりしてみる。授業の内容を整理するときや、人に説明するときに使える。",
        timing: "いつでも",
        title: "抽象化・具体化",
      },
      {
        id: "il-systems",
        summary:
          "物事を、互いに影響し合う要素のつながりとして捉える考え方を、入門書や解説で知る。身近な問題を一つ選び、関わる要素と、それぞれがほかの要素に与える影響を図に書き出してみる。",
        timing: "いつでも",
        title: "システム思考",
      },
    ],
  },
  {
    id: "il-inquiry",
    lines: INTELLECT_LESSON_LINES["il-inquiry"],
    summary: `与えられた問いに答えるのとは別に、まだ問題として認識されていないことに気づき、自分で問いを持つことを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "問い・探究",
    under: [
      {
        id: "il-wonder",
        summary:
          "普段使っている道具やサービス、身の回りの決まりについて、「なぜこうなっているのか」と考えてみる。気になったことを書き留めておくと、あとで調べるきっかけになる。",
        timing: "いつでも",
        title: "当たり前に疑問を持つ",
      },
      {
        id: "il-structure",
        summary:
          "大きな問題を、いくつかの小さな問題に分けて書き出してみる。分けた問題同士の関係を整理すると、どこから手を付ければよいかが分かる。",
        timing: "課題に取り組むとき",
        title: "問題を構造化する",
      },
      { also: "tp-research-hypothesis" },
      {
        id: "il-viewpoints",
        summary:
          "一つの出来事を、使う人、作る人、お金を出す人のような立場の違う人ならどう見るかを考えてみる。立場によって、問題に見えることが変わることが分かる。",
        timing: "いつでも",
        title: "異なる視点から考える",
      },
      {
        id: "il-assumption",
        summary:
          "自分の意見や判断が、どんな前提の上に成り立っているのかを書き出してみる。その前提が成り立たない場合を考えると、見落としていたことに気づける。",
        timing: "自分の意見を持ったとき",
        title: "自分の前提を疑う",
      },
    ],
  },
  {
    id: "il-info",
    lines: INTELLECT_LESSON_LINES["il-info"],
    summary: `得た情報の確かさを判断し、自分の受け取り方の偏りにも気づくための考え方を、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "情報リテラシー",
    under: [
      {
        id: "il-primary",
        summary:
          "ニュースや記事で紹介されている調査や発表について、元になった資料を探して読んでみる。紹介のされ方と元の内容が違うことがあると分かる。",
        timing: "ニュースや記事を読むとき",
        title: "一次情報に触れる",
      },
      {
        id: "il-source",
        summary:
          "情報を見つけたら、誰が発信しているのか、根拠は示されているのか、いつの情報なのかを確かめる。同じ内容を、ほかの情報源でも確かめてみる。",
        timing: "いつでも",
        title: "情報源の信頼性を評価する",
      },
      {
        id: "il-bias",
        summary:
          "自分の考えに合う情報ばかりを集めてしまう確証バイアスのような、人の判断が偏りやすい傾向を、入門書や解説で知る。自分が最近した判断に、同じ偏りがなかったかを振り返ってみる。",
        timing: "いつでも",
        title: "認知バイアス",
      },
      {
        id: "il-media",
        summary:
          "同じ出来事を伝える記事を、いくつかのメディアで読み比べる。見出しや、取り上げる事実の選び方によって、受ける印象が変わることが分かる。",
        timing: "いつでも",
        title: "メディアリテラシー",
      },
      {
        id: "il-papers",
        summary:
          "興味のある分野の論文を一つ選び、要旨と結論から読んでみる。大学の図書館や論文検索サービスを使うと、論文を探せる。",
        timing: "興味のある分野ができたら",
        title: "論文・研究成果を読む",
      },
      {
        id: "il-ai-check",
        summary:
          "生成AIに質問して得た答えについて、根拠となる資料をほかの方法で探して確かめる。答えのうち、確かめられたところと確かめられなかったところを分けてみる。",
        timing: "生成AIを使うとき",
        title: "AIが生成した情報を検証する",
      },
    ],
  },
  {
    id: "il-quant",
    lines: INTELLECT_LESSON_LINES["il-quant"],
    summary: `物事を数値で捉えることと、その数値が何を表し、何を表していないのかを理解することを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "定量的思考",
    under: [
      {
        id: "il-math",
        summary:
          "言葉の定義をはっきりさせ、そこから順に確かめながら結論を導く考え方を、入門書や講義で知る。数式を使わない問題でも、使う言葉の意味をそろえることから始めてみる。",
        timing: "いつでも",
        title: "数学的思考",
      },
      { also: "tm-ai-stats" },
      {
        id: "il-data",
        summary:
          "グラフや表を見るときに、軸の取り方、比べている対象、データの集め方を確かめる。同じデータでも、見せ方によって受ける印象が変わることが分かる。",
        timing: "グラフや表を見るとき",
        title: "データの解釈",
      },
      {
        id: "il-fermi",
        summary:
          "「日本に自動販売機はいくつあるか」のような、すぐには調べられない量を、分かっている数を組み合わせて見積もってみる。途中で置いた仮定を書き出すと、どこが不確かなのかが分かる。",
        timing: "いつでも",
        title: "フェルミ推定",
      },
      {
        id: "il-uncertainty",
        summary:
          "結果が確実には分からないことについて、起こりうる結果と、それぞれがどれくらい起こりそうかを書き出してから判断する。うまくいかなかった場合にどうするかも、あわせて考えておく。",
        timing: "何かを決めるとき",
        title: "不確実性を考慮した判断",
      },
    ],
  },
  {
    id: "il-language",
    lines: INTELLECT_LESSON_LINES["il-language"],
    summary: `文章から書き手が結論に至るまでの考えをたどることと、書くことで自分の考えを整理することを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "言語・読解",
    under: [
      {
        id: "il-reading",
        summary:
          "専門の分野に限らず、興味を持った本を一冊選んで読む。読み終えたら、印象に残ったところと、そこから考えたことを書き留めておく。",
        timing: "いつでも",
        title: "読書",
      },
      {
        id: "il-argument",
        summary:
          "評論や論説のような文章を読み、書き手の主張と、それを支える根拠を書き出してみる。主張と根拠のつながりに無理がないかも考えてみる。",
        timing: "いつでも",
        title: "文章の論旨を理解する",
      },
      {
        id: "il-writing",
        summary:
          "読んだことや経験したことについて、自分がどう考えたのかを、理由と一緒に文章に書く。書いたものを時間をおいて読み直すと、伝わりにくいところが分かる。",
        timing: "いつでも",
        title: "自分の考えを文章にする",
      },
      {
        id: "il-organize",
        summary:
          "学んだことを、項目ごとに分けたり、項目同士の関係を図にしたりして整理する。整理すると、まだ分かっていないところや、別の分野とのつながりに気づける。",
        timing: "学んだことが増えてきたら",
        title: "知識を体系化する",
      },
      {
        id: "il-english",
        summary:
          "興味のある分野について、英語で書かれた記事やドキュメント、講演の動画に触れてみる。分からない単語は調べながら、まずは要点を理解することを目指す。",
        timing: "いつでも",
        title: "英語で情報を得る",
      },
    ],
  },
  {
    id: "il-humanities",
    lines: INTELLECT_LESSON_LINES["il-humanities"],
    summary: `人間と社会を対象にする学問が、どんな問いを立てているのかを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "人文科学・社会科学",
    under: [
      {
        id: "il-philosophy",
        summary:
          "「知るとはどういうことか」「正しい行いとは何か」のような、当たり前に思えることを根本から問い直す学問に、入門書や講義で触れる。気になった問いを一つ選び、自分ならどう答えるかを考えてみる。",
        timing: "いつでも",
        title: "哲学",
      },
      {
        id: "il-history",
        summary:
          "入門書や講義、博物館の展示を通して、過去の出来事とその背景に触れる。今ある社会の仕組みや技術が、どのような経緯で生まれたのかを考えてみる。",
        timing: "いつでも",
        title: "歴史学",
      },
      {
        id: "il-economics",
        summary:
          "人や企業が、限られたお金や時間をどのように使うのかを考える学問に、入門書や講義で触れる。身近な商品の値段やサービスの料金が、どのように決まっているのかを考えてみる。",
        timing: "いつでも",
        title: "経済学",
      },
      {
        id: "il-sociology",
        summary:
          "家族や学校、地域のような集団の中で、人がどのように関わり合い、どんな決まりが生まれるのかを考える学問に、入門書や講義で触れる。自分が属している集団で、当たり前になっている決まりを書き出してみる。",
        timing: "いつでも",
        title: "社会学",
      },
      {
        id: "il-psychology",
        summary:
          "人がどのように感じ、考え、行動するのかを、実験や観察を通して調べる学問に、入門書や講義で触れる。自分や周りの人の行動を、学んだ考え方に当てはめてみる。",
        timing: "いつでも",
        title: "心理学",
      },
      {
        id: "il-politics",
        summary:
          "社会の中で物事がどのように決められ、権力がどのように使われるのかを考える学問に、入門書や講義で触れる。ニュースで取り上げられている政策が、誰によってどのように決められたのかを調べてみる。",
        timing: "いつでも",
        title: "政治学",
      },
      {
        id: "il-law",
        summary:
          "法律がどのような考え方で作られ、どのように解釈されるのかを考える学問に、入門書や講義で触れる。著作権や個人情報の保護のような、身近なサービスに関わる法律を一つ選んで調べてみる。",
        timing: "いつでも",
        title: "法学",
      },
      {
        id: "il-anthropology",
        summary:
          "さまざまな地域の人々の暮らしや習慣を、現地での観察を通して理解しようとする学問に、入門書や講義で触れる。自分にとって当たり前の習慣を一つ選び、ほかの地域ではどう違うのかを調べてみる。",
        timing: "いつでも",
        title: "文化人類学",
      },
    ],
  },
  {
    id: "il-science",
    lines: INTELLECT_LESSON_LINES["il-science"],
    summary: `自然の現象を観察と実験で確かめていく学問の考え方を、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "自然科学",
    under: [
      {
        id: "il-method",
        summary:
          "仮説を立て、実験や観察で確かめ、結果をもとに仮説を直すという科学の進め方を、入門書や講義で知る。一つの科学的な発見を選び、それがどのように確かめられたのかを調べてみる。",
        timing: "いつでも",
        title: "科学的方法",
      },
      {
        id: "il-physics",
        summary:
          "物の運動や力、電気、光、熱のような現象の決まりを扱う学問に、入門書や講義で触れる。身の回りの道具が、どんな物理の決まりを使って動いているのかを考えてみる。",
        timing: "いつでも",
        title: "物理学",
      },
      {
        id: "il-chemistry",
        summary:
          "物質が何からできていて、どのように変化するのかを扱う学問に、入門書や講義で触れる。料理や洗濯のような身近な場面で起きている変化を、化学の見方で考えてみる。",
        timing: "いつでも",
        title: "化学",
      },
      {
        id: "il-biology",
        summary:
          "生き物の体の仕組みや、遺伝、進化、生き物同士の関わりを扱う学問に、入門書や講義で触れる。自分の体や身近な生き物について、気になったことを一つ調べてみる。",
        timing: "いつでも",
        title: "生物学",
      },
      {
        id: "il-earth",
        summary:
          "地震や火山、天気、気候のような、地球で起きる現象を扱う学問に、入門書や講義で触れる。住んでいる地域の地形や、過去に起きた災害について調べてみる。",
        timing: "いつでも",
        title: "地球科学",
      },
    ],
  },
  {
    id: "il-arts",
    lines: INTELLECT_LESSON_LINES["il-arts"],
    summary: `芸術や文化には機能や効率では説明できない価値があることと、自分が何に魅力を感じるのかを大切にすることを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "芸術・文化",
    under: [
      {
        id: "il-art-design",
        summary:
          "美術館の展示や画集、身の回りのデザインを、時間をかけて見てみる。作り手が何を伝えようとしたのか、どんな工夫がされているのかを考えてみる。",
        timing: "いつでも",
        title: "美術・デザイン",
      },
      {
        id: "il-literature",
        summary:
          "小説や詩を一つ選んで読む。登場人物の考えや行動について、自分ならどうするかを考えてみる。",
        timing: "いつでも",
        title: "文学",
      },
      {
        id: "il-music",
        summary:
          "普段は聞かないジャンルの音楽や、演奏会を聞いてみる。曲が作られた時代や地域について調べると、聞こえ方が変わることがある。",
        timing: "いつでも",
        title: "音楽",
      },
      {
        id: "il-film",
        summary:
          "映画やドキュメンタリーを一本選んで観る。観たあとに、印象に残った場面と、なぜそう感じたのかを書き留めてみる。",
        timing: "いつでも",
        title: "映画・映像",
      },
      {
        id: "il-culture",
        summary:
          "留学生と話したり、旅行先や地域の行事に参加したりして、自分の育った環境と違う文化に触れる。違いに気づいたら、その背景にある考え方を調べてみる。",
        timing: "機会があったら",
        title: "異なる文化に触れる",
      },
    ],
  },
  {
    id: "il-ethics",
    lines: INTELLECT_LESSON_LINES["il-ethics"],
    summary: `何が望ましいのかを考え、自分の判断を振り返ることを、案内役と話しながら知る。${OPENS_BELOW}`,
    timing: "いつでも",
    title: "倫理・価値判断",
    under: [
      {
        id: "il-ethics-study",
        summary:
          "行いの結果を重く見る考え方や、守るべき義務を重く見る考え方のような、倫理学の代表的な考え方に入門書や講義で触れる。身近な問題に、それぞれの考え方を当てはめてみる。",
        timing: "いつでも",
        title: "倫理学",
      },
      {
        id: "il-tech-ethics",
        summary:
          "個人情報の扱いやAIの判断の偏りのように、技術が人や社会に与える影響が問題になった事例を調べる。自分がその技術を作る立場だったら、どう判断したかを考えてみる。",
        timing: "技術を学び始めたら",
        title: "技術倫理",
      },
      {
        id: "il-fairness",
        summary:
          "何をもって公平とするかには、全員を同じに扱う考え方や、必要に応じて扱いを変える考え方があることを知る。身近な決まりや制度が、どの考え方にもとづいているのかを考えてみる。",
        timing: "いつでも",
        title: "公平性・公正性",
      },
      {
        id: "il-value-conflict",
        summary:
          "便利さとプライバシー、自由と安全のように、どちらも大切な価値がぶつかる問題を一つ選ぶ。それぞれの立場の人が何を大切にしているのかを書き出してみる。",
        timing: "いつでも",
        title: "異なる価値観の対立を考える",
      },
      {
        id: "il-own-values",
        summary:
          "最近自分が下した判断を一つ選び、そのときに何を大切にしていたのかを書き出す。ほかの人の判断と比べると、自分の価値観の特徴が分かる。",
        timing: "何かを判断したあと",
        title: "自分自身の価値判断を振り返る",
      },
    ],
  },
];
