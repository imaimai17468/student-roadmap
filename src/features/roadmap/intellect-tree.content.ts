import type { RoadmapNode } from "./graph.ts";
import { INTELLECT_LESSON_LINES } from "./intellect-lessons.content.ts";
import type { OutlineEntry } from "./outline.ts";
import { TRACK_LESSON_LINES } from "./track-lessons.content.ts";

/** The lesson that opens 「教養・知的能力」, whose groups hang on a wide comb below it. */
export const INTELLECT_INTRO = {
  branches: "wide-comb",
  category: "self",
  id: "intellect-intro",
  mode: { kind: "dialog", lines: TRACK_LESSON_LINES.intellect },
  summary:
    "案内役の話を聞いて、何ができるようになるのかだけでなく、何を知り、どのように世界を捉えられるようになるのかという視点から、自分の成長を考える。",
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
    summary:
      "事実・前提・推論を区別し、論理的思考を他者の誤りを指摘するためではなく、自分自身の考えや判断を検討するための能力として身につけることを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "論理的思考・推論",
    under: [
      {
        id: "il-fact-interpretation",
        summary:
          "ニュースや友人の話を一つ選び、実際に起きたことと、話し手がそれをどう受け取ったのかを分けて書き出してみる。同じ出来事から、人によって違う解釈が生まれていることに気づくことがある。",
        timing: "いつでも",
        title: "事実と解釈を区別する",
      },
      {
        id: "il-premise-ground",
        summary:
          "評論や広告、話し合いでの意見を一つ選び、主張と、それを支える根拠、口に出されていない前提を書き出してみる。前提が成り立たない場面を考えると、その主張が当てはまる範囲が分かる。",
        timing: "いつでも",
        title: "主張の前提と根拠を考える",
      },
      {
        id: "il-causation-correlation",
        summary:
          "ニュースや記事で「〜すると〜になる」という主張を見つけたら、ほかの原因が考えられないかを考えながら読んでみる。二つの数値が一緒に増えたり減ったりしていても、一方がもう一方の原因とは限らないことに気づくことがある。",
        timing: "ニュースや記事を読むとき",
        title: "因果関係と相関関係を区別する",
      },
      {
        id: "il-counterexample",
        summary:
          "自分が正しいと思っている意見を一つ選び、それが当てはまらない例を探してみる。反例が見つかったら、意見を取り下げるのか、当てはまる範囲を絞るのかを考えてみる。",
        timing: "自分の意見を持ったとき",
        title: "自分の主張に対する反例を考える",
      },
      {
        id: "il-reasoning-methods",
        links: [
          {
            label: "『論理トレーニング101題』（野矢茂樹、産業図書）",
            url: "https://www.hanmoto.com/bd/isbn/9784782801369",
          },
          {
            label: "『「科学的思考」のレッスン』（戸田山和久、NHK出版新書）",
            url: "https://www.nhk-book.co.jp/detail/000000883652011.html",
          },
        ],
        summary:
          "一般的な決まりから個別の結論を導く演繹、いくつかの例から決まりを見いだす帰納、起きたことを最もよく説明する仮説を考えるアブダクションのような推論の方法を、入門書や解説で知る。身近な主張を一つ選び、どの方法で結論が出されているのかを考えてみる。",
        timing: "いつでも",
        title: "異なる推論方法を知る",
      },
      {
        id: "il-similar-vs-same",
        lines: INTELLECT_LESSON_LINES["il-similar-vs-same"],
        summary:
          "ある性質が似ていることは他の性質まで同じであることを保証せず、類推を理解の手段として使っているのか証明の根拠として使っているのかを区別することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "似ていることと、同じであること",
      },
      {
        id: "il-structural-problems",
        lines: INTELLECT_LESSON_LINES["il-structural-problems"],
        summary:
          "個々の人間が合理的に行動した結果として全体では望ましくない状態が生まれることがあり、人間の振る舞いを生み出している条件に目を向けることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "構造によって生まれる問題",
      },
    ],
  },
  {
    id: "il-inquiry",
    lines: INTELLECT_LESSON_LINES["il-inquiry"],
    summary:
      "与えられた問いに答えるのとは別に、まだ問題として認識されていないことに気づき、自分で問いを持つことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "問い・探究",
    under: [
      {
        id: "il-note-questions",
        summary:
          "普段使っている道具やサービス、身の回りの決まりについて「なぜこうなっているのか」と思ったことを、メモ帳やスマートフォンに書き留めておく。しばらくしてから読み返すと、自分が繰り返し気にしていることに気づくことがある。",
        timing: "いつでも",
        title: "日常の疑問を書き留める",
      },
      {
        id: "il-question-obvious",
        links: [
          {
            label: "岩波文庫『生物から見た世界』（ユクスキュル, クリサート）",
            url: "https://www.iwanami.co.jp/book/b247066.html",
          },
          {
            label:
              "『センス・オブ・ワンダー』（レイチェル・カーソン、新潮文庫）",
            url: "https://www.shinchosha.co.jp/book/207402/",
          },
        ],
        summary:
          "毎日の習慣や、学校やアルバイト先の決まりのように、理由を考えずに従っていることを一つ選び、なぜそうなっているのかを考えてみる。理由を調べると、もとの目的がなくなっても続いている決まりが見つかることがある。",
        timing: "いつでも",
        title: "当たり前だと思っていることを疑う",
      },
      {
        id: "il-question-premise",
        summary:
          "「どうすれば勉強の時間を増やせるか」のような問いを立てたら、その問いが何を当然のこととしているのかを書き出してみる。この例なら、勉強が進まないのは時間が足りないからだ、という前提がある。前提を変えると、別の問いを考えるべきだったと気づくことがある。",
        timing: "課題に取り組むとき",
        title: "問いの前提を見直す",
      },
      {
        id: "il-long-inquiry",
        summary:
          "気になった問いを一つ選び、数週間から数か月かけて、本や論文を読んだり人に聞いたりして調べてみる。調べるうちに出てきた新しい疑問や、最初の問いがどう変わったのかも記録しておく。",
        timing: "気になる問いができたら",
        title: "一つの問いを時間をかけて調べる",
      },
      {
        id: "il-open-questions",
        summary:
          "「働くことの意味は何か」「幸せとは何か」のような、一つの正解がない問いについて、自分の考えを書いたり人と話したりしてみる。結論が出なくても、考えるうちに自分が何を大事にしているのかが分かってくることがある。",
        timing: "いつでも",
        title: "答えの出ない問いについて考える",
      },
      {
        id: "il-accumulated-thinking",
        lines: INTELLECT_LESSON_LINES["il-accumulated-thinking"],
        summary:
          "思考が速く見えることの理由はその場の能力だけでなく、それまでに積み重ねてきた思考の時間にもあることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "思考の蓄積",
      },
      {
        id: "il-acquiring-questions",
        lines: INTELLECT_LESSON_LINES["il-acquiring-questions"],
        summary:
          "学ぶことには、これまで疑問にすら思わなかったことを疑問として認識できるようになる側面があり、自分が何を問えるのかは持っている知識や概念に依存することを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "問いを獲得するということ",
      },
    ],
  },
  {
    id: "il-info",
    lines: INTELLECT_LESSON_LINES["il-info"],
    summary:
      "得た情報の確かさを判断し、自分の受け取り方の偏りにも気づくための考え方を、案内役と話しながら知る。",
    timing: "いつでも",
    title: "情報リテラシー",
    under: [
      {
        id: "il-check-source",
        links: [
          {
            label: "世界の奇書をゆっくり解説 第2回「台湾誌」（三崎律日）",
            url: "https://www.youtube.com/watch?v=V2f2f84Pbe4",
          },
          {
            label:
              "世界の奇書をゆっくり解説 第13回「シオン賢者の議定書」（三崎律日）",
            url: "https://www.youtube.com/watch?v=T5dywBXX7rc",
          },
        ],
        summary:
          "記事やSNSの投稿を読んだら、誰が発信しているのか、いつの情報なのか、元になった資料が示されているのかを確かめ、元の資料を探して読んでみる。紹介のされ方と元の内容が違うことに気づくことがある。",
        timing: "ニュースや記事を読むとき",
        title: "情報の出典を確かめ、一次情報に触れる",
      },
      {
        id: "il-compare-sources",
        summary:
          "同じ出来事を伝える記事を、新聞やテレビ、ネットのメディアのようないくつかの情報源で読み比べる。見出しや、取り上げる事実の選び方によって、受ける印象が変わることがある。",
        timing: "いつでも",
        title: "複数の情報源を比較する",
      },
      {
        id: "il-sender-stance",
        summary:
          "商品の紹介記事や企業の発表、政治家の発言に触れたら、発信した人がその情報を広めることで何を得るのかを考えてみる。あわせて、その立場からは書かれにくいことが何かも考えてみる。",
        timing: "ニュースや記事を読むとき",
        title: "情報発信者の立場や利害を考える",
      },
      {
        id: "il-own-bias",
        summary:
          "自分の考えに合う情報ばかりを集めてしまう確証バイアスのような、人の判断が偏りやすい傾向を、入門書や解説で知る。自分が最近した判断に、同じ偏りがなかったかを振り返ってみる。",
        timing: "いつでも",
        title: "自身の認知バイアスについて知る",
      },
    ],
  },
  {
    id: "il-quant",
    lines: INTELLECT_LESSON_LINES["il-quant"],
    summary:
      "物事を数値で捉えることと、その数値が何を表し、何を表していないのかを理解することを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "定量的思考",
    under: [
      {
        id: "il-in-numbers",
        summary:
          "一日の過ごし方やお金の使い方を、時間や金額として一週間ほど記録してみる。数字にすると、感覚で思っていたことと実際との違いに気づくことがある。",
        timing: "いつでも",
        title: "物事を数値で捉えてみる",
      },
      {
        id: "il-read-statistics",
        links: [
          {
            label: "なるほど統計学園（総務省統計局）",
            url: "https://www.stat.go.jp/naruhodo/",
          },
          {
            label: "『統計でウソをつく法』（ダレル・ハフ、ブルーバックス）",
            url: "https://www.kodansha.co.jp/book/products/0000128748",
          },
          {
            label:
              "『FACTFULNESS』（ハンス・ロスリング、オーラ・ロスリング、アンナ・ロスリング・ロンランド、日経BP）",
            url: "https://bookplus.nikkei.com/atcl/catalog/19/P89600/",
          },
        ],
        summary:
          "国や自治体が公開している統計や、ニュースで紹介される調査結果を一つ選び、誰を対象に、どのように集めたデータなのかを確かめる。平均だけでなく、ばらつきやグラフの軸の取り方を見ると、受ける印象が変わることがある。",
        timing: "グラフや表を見るとき",
        title: "統計データを読み解く",
      },
      {
        id: "il-estimate",
        summary:
          "「日本に自動販売機はいくつあるか」のような、すぐには調べられない量を、分かっている数を組み合わせて見積もってみる。途中で置いた仮定を書き出すと、どこが不確かなのかが分かる。",
        timing: "いつでも",
        title: "概算によって規模を推定する",
      },
      {
        id: "il-metric-validity",
        summary:
          "テストの点数やSNSのフォロワー数のような、何かを測るための数値を一つ選び、その数値が本当に測りたいものを表しているのかを考えてみる。数値を上げること自体が目的になり、もともと大事にしていたことから離れてしまった例も探してみる。",
        timing: "いつでも",
        title: "指標の妥当性を考える",
      },
      {
        id: "il-beyond-numbers",
        summary:
          "友人と過ごす時間や趣味に打ち込む時間のように、数値にしにくいものを一つ選び、それが自分にとってなぜ大事なのかを言葉にしてみる。数値で比べられるものだけで決めると、何が抜け落ちるのかを考えてみる。",
        timing: "何かを決めるとき",
        title: "数値では捉えられない価値を考える",
      },
    ],
  },
  {
    id: "il-language",
    lines: INTELLECT_LESSON_LINES["il-language"],
    summary:
      "言葉を知ることでそれまで見えていなかった区別に気づけることと、文章や異なる言語を通じて、他者がどのように世界を捉えているのかに触れられることを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "言語・読解",
    under: [
      {
        id: "il-unfamiliar-genre",
        summary:
          "書店や図書館で、いつもは行かない棚から本を一冊選んで読んでみる。読み終えたら、印象に残ったところと、そこから考えたことを書き留めておく。",
        timing: "いつでも",
        title: "普段読まないジャンルの本を読む",
      },
      {
        id: "il-text-context",
        summary:
          "文章を読むときに、誰が、いつ、誰に向けて、何のために書いたのかを調べてみる。書かれた時代や読み手が分かると、同じ文章の受け取り方が変わることがある。",
        timing: "いつでも",
        title: "文章の背景や文脈を考える",
      },
      {
        id: "il-look-up-words",
        summary:
          "本や記事、会話の中で意味の分からない言葉に出会ったら、辞書や入門書で調べて、意味と使われる場面を書き留める。調べた言葉が、別の場所でも使われていることに気づくことがある。",
        timing: "知らない言葉に出会ったとき",
        title: "自分の知らない概念や言葉を調べる",
      },
      {
        id: "il-foreign-info",
        summary:
          "興味のあることについて、英語やほかの外国語で書かれた記事や動画に触れてみる。日本語の情報と比べると、取り上げられ方や手に入る情報の量が違うことがある。",
        timing: "いつでも",
        title: "外国語の情報に触れる",
      },
      {
        id: "il-own-words",
        summary:
          "本や記事を読んだら、要点を自分の言葉で短くまとめたり、読んでいない人に説明したりしてみる。うまく説明できないところがあれば、そこがまだ理解できていないところだと分かる。",
        timing: "本や記事を読んだあと",
        title: "読んだ内容を自分の言葉で表現する",
      },
      {
        id: "il-lost-in-summary",
        lines: INTELLECT_LESSON_LINES["il-lost-in-summary"],
        summary:
          "文章を読むことと文章に含まれる情報を取得することは必ずしも同じではなく、要約には何を重要とするかの判断が含まれ、読む過程そのものにも価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "要約することで失われるもの",
      },
      {
        id: "il-writing-and-thinking",
        lines: INTELLECT_LESSON_LINES["il-writing-and-thinking"],
        summary:
          "書くことは完成している思考を出力するだけでなく思考そのものを形成する行為でもあり、文章としての完成度と思考としての成熟度は異なることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "書くことと考えること",
      },
    ],
  },
  {
    id: "il-humanities",
    lines: INTELLECT_LESSON_LINES["il-humanities"],
    summary:
      "人間と社会を対象にする学問が、どんな問いを立てているのかを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "人文科学・社会科学",
    under: [
      {
        id: "il-philosophy-thought",
        links: [
          {
            label: "『史上最強の哲学入門』（飲茶、河出文庫）",
            url: "https://www.kawade.co.jp/np/isbn/9784309414133/",
          },
          {
            label:
              "『ソフィーの世界』新装版 上（ヨースタイン・ゴルデル、NHK出版）",
            url: "https://www.nhk-book.co.jp/detail/000000814782011.html",
          },
          {
            label: "岩波文庫『物の本質について』（ルクレーティウス）",
            url: "https://www.iwanami.co.jp/book/b246663.html",
          },
          {
            label:
              "世界の奇書をゆっくり解説 番外編2「物の本質について」（三崎律日）",
            url: "https://www.youtube.com/watch?v=leGbcfY0h3w",
          },
        ],
        summary:
          "「知るとはどういうことか」「正しい行いとは何か」のような、当たり前に思えることを根本から問い直す学問に、入門書や講義で触れる。気になった問いを一つ選び、自分ならどう答えるかを考えてみる。",
        timing: "いつでも",
        title: "哲学・思想に触れる",
      },
      {
        id: "il-touch-history",
        links: [
          {
            label: "『サピエンス全史』上（ユヴァル・ノア・ハラリ、河出文庫）",
            url: "https://www.kawade.co.jp/np/isbn/9784309467887/",
          },
          {
            label: "歴史を面白く学ぶコテンラジオ（YouTube）",
            url: "https://www.youtube.com/@cotenradio",
          },
          {
            label: "世界の奇書をゆっくり解説（三崎律日、再生リスト）",
            url: "https://www.youtube.com/playlist?list=PLLHhXXBWokoK0xEMhsMvsq46dqAxKaKsq",
          },
        ],
        summary:
          "入門書や講義、博物館の展示を通して、過去の出来事とその背景に触れる。今ある社会の仕組みや技術が、どのような経緯で生まれたのかを考えてみる。",
        timing: "いつでも",
        title: "歴史に触れる",
      },
      {
        id: "il-economics-management",
        links: [
          {
            label:
              "『ヤバい経済学』増補改訂版（スティーヴン・D・レヴィット、スティーヴン・J・ダブナー、東洋経済新報社）",
            url: "https://str.toyokeizai.net/books/9784492313787/",
          },
          {
            label: "『ザ・ゴール』（エリヤフ・ゴールドラット、ダイヤモンド社）",
            url: "https://www.diamond.co.jp/book/9784478420409.html",
          },
        ],
        summary:
          "人や企業が限られたお金や時間をどう使うのかを考える経済学と、組織をどう運営するのかを考える経営学に、入門書や講義で触れる。身近な商品の値段や、よく行く店の営業時間や品ぞろえが、どのように決まっているのかを考えてみる。",
        timing: "いつでも",
        title: "経済学・経営学に触れる",
      },
      {
        id: "il-law-politics-society",
        links: [
          {
            label: "『憲法と君たち』復刻新装版（佐藤功、時事通信出版局）",
            url: "https://bookpub.jiji.com/book/b374073.html",
          },
          {
            label: "『民主主義とは何か』（宇野重規、講談社現代新書）",
            url: "https://www.kodansha.co.jp/book/products/0000324372",
          },
          { label: "e-Gov 法令検索", url: "https://laws.e-gov.go.jp/" },
        ],
        summary:
          "法律や選挙、社会保障のような社会の制度が、どのような考え方で作られているのかに、入門書や講義、ニュースで触れる。著作権や奨学金の制度のような、自分に関わる決まりを一つ選び、誰がどのように決めたのかを調べてみる。",
        timing: "いつでも",
        title: "法律・政治・社会制度に触れる",
      },
      {
        id: "il-psychology-sociology",
        links: [
          {
            label:
              "『ファスト&スロー』上（ダニエル・カーネマン、ハヤカワ文庫NF）",
            url: "https://www.hayakawa-online.co.jp/shop/g/g0000090410/",
          },
          {
            label:
              "『影響力の武器』新版（ロバート・B・チャルディーニ、誠信書房）",
            url: "https://www.seishinshobo.co.jp/book/b10033616.html",
          },
          {
            label: "『14歳からの社会学』（宮台真司、ちくま文庫）",
            url: "https://www.chikumashobo.co.jp/product/9784480430267/",
          },
        ],
        summary:
          "人がどのように感じ、考え、行動するのかを調べる心理学と、集団の中で人がどのように関わり合うのかを考える社会学に、入門書や講義で触れる。自分や周りの人の行動を、学んだ考え方に当てはめてみる。",
        timing: "いつでも",
        title: "心理学・社会学に触れる",
      },
      {
        id: "il-social-issues",
        summary:
          "少子高齢化や気候変動、地域の過疎化のような社会の課題を一つ選び、ニュースや統計、関わっている人の話から、何が問題になっているのかを調べる。立場によって、何を問題と捉えているのかが違うことに気づくことがある。",
        timing: "いつでも",
        title: "現代の社会課題を調べる",
      },
    ],
  },
  {
    id: "il-science",
    lines: INTELLECT_LESSON_LINES["il-science"],
    summary:
      "自然の現象を観察と実験で確かめていく学問の考え方を、案内役と話しながら知る。",
    timing: "いつでも",
    title: "自然科学",
    under: [
      {
        id: "il-touch-physics",
        links: [
          {
            label: "予備校のノリで学ぶ「大学の数学・物理」（YouTube）",
            url: "https://www.youtube.com/@Yobinori",
          },
          {
            label:
              "『ご冗談でしょう、ファインマンさん』上（R・P・ファインマン、岩波現代文庫）",
            url: "https://www.iwanami.co.jp/book/b656079.html",
          },
          {
            label: "『これが物理学だ！』（ウォルター・ルーウィン、文藝春秋）",
            url: "https://books.bunshun.jp/ud/book/num/9784163757704",
          },
        ],
        summary:
          "物の運動や力、電気、光、熱のような現象の決まりを扱う学問に、入門書や講義で触れる。身の回りの道具が、どんな物理の決まりを使って動いているのかを考えてみる。",
        timing: "いつでも",
        title: "物理学に触れる",
      },
      {
        id: "il-chemistry-biology",
        links: [
          {
            label: "岩波文庫『ロウソクの科学』（ファラデー）",
            url: "https://www.iwanami.co.jp/book/b247004.html",
          },
          {
            label: "『生物と無生物のあいだ』（福岡伸一、講談社現代新書）",
            url: "https://www.kodansha.co.jp/book/products/0000147351",
          },
          {
            label: "岩波文庫『生物から見た世界』（ユクスキュル, クリサート）",
            url: "https://www.iwanami.co.jp/book/b247066.html",
          },
        ],
        summary:
          "物質がどのように変化するのかを扱う化学と、生き物の体の仕組みや進化を扱う生物学に、入門書や講義で触れる。料理や洗濯、自分の体のような身近なところで起きていることを、学んだ見方で考えてみる。",
        timing: "いつでも",
        title: "化学・生物学に触れる",
      },
      {
        id: "il-earth-space",
        links: [
          {
            label: "『宇宙は何でできているのか』（村山斉、幻冬舎新書）",
            url: "https://www.gentosha.co.jp/book/detail/9784344981881/",
          },
          {
            label: "国立天文台「天文情報」",
            url: "https://www.nao.ac.jp/astro/",
          },
          { label: "ファン!ファン!JAXA!", url: "https://fanfun.jaxa.jp/" },
          {
            label: "気象庁「地震発生のしくみ」",
            url: "https://www.jma.go.jp/jma/kishou/know/jishin/jishin/about_eq.html",
          },
        ],
        summary:
          "地震や火山、天気のような地球で起きる現象や、星や銀河、宇宙の成り立ちを扱う学問に、入門書や講義、科学館で触れる。住んでいる地域の地形や、夜空に見える星について調べてみる。",
        timing: "いつでも",
        title: "地球科学・宇宙科学に触れる",
      },
      {
        id: "il-hypothesis-testing",
        links: [
          {
            label:
              "『「原因と結果」の経済学』（中室牧子・津川友介、ダイヤモンド社）",
            url: "https://www.diamond.co.jp/book/9784478039472.html",
          },
          {
            label:
              "世界の奇書をゆっくり解説 番外編4「産褥熱の病理」（三崎律日）",
            url: "https://www.youtube.com/watch?v=NotUb6He9wY",
          },
        ],
        summary:
          "仮説を立て、実験や観察で確かめ、結果をもとに仮説を直すという科学の進め方を、入門書や講義で知る。一つの科学的な発見を選び、それがどのように確かめられたのかを調べてみる。",
        timing: "いつでも",
        title: "科学的な仮説検証の方法を知る",
      },
      {
        id: "il-science-history",
        links: [
          {
            label: "世界の奇書をゆっくり解説（三崎律日、再生リスト）",
            url: "https://www.youtube.com/playlist?list=PLLHhXXBWokoK0xEMhsMvsq46dqAxKaKsq",
          },
          {
            label:
              "世界の奇書をゆっくり解説 番外編「天体の回転について」（三崎律日）",
            url: "https://www.youtube.com/watch?v=MVMCN1ZAaqA",
          },
          {
            label: "世界の奇書をゆっくり解説 第12回「農業生物学」（三崎律日）",
            url: "https://www.youtube.com/watch?v=W0tAqoPmPHE",
          },
          {
            label: "『二重らせん』（ジェームス・D・ワトソン、ブルーバックス）",
            url: "https://www.kodansha.co.jp/book/products/0000194753",
          },
        ],
        summary:
          "かつて正しいとされていた説が新しい観察や実験で改められた例や、今も答えが分かっていない問題を、本や科学ニュースで調べる。調べるうちに、科学の知識が確かめ直されながら変わってきたことに気づくことがある。",
        timing: "いつでも",
        title: "科学の歴史や未解決問題を調べる",
      },
    ],
  },
  {
    id: "il-arts",
    lines: INTELLECT_LESSON_LINES["il-arts"],
    summary:
      "芸術や文化には機能や効率では説明できない価値があることと、自分が何に魅力を感じるのかを大切にすることを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "芸術・文化",
    under: [
      {
        id: "il-museum",
        summary:
          "近くの美術館や博物館を訪れ、気になった展示を時間をかけて見てみる。その展示が何を伝えようとしているのか、なぜ自分がその展示に惹かれたのかを考えてみる。",
        timing: "機会があったら",
        title: "美術館や博物館を訪れる",
      },
      {
        id: "il-works",
        summary:
          "小説や詩、普段は聞かないジャンルの音楽、映画やドキュメンタリーを一つ選んで、読んだり聞いたり観たりしてみる。触れたあとに、印象に残ったところと、なぜそう感じたのかを書き留めてみる。",
        timing: "いつでも",
        title: "文学・音楽・映像作品に触れる",
      },
      {
        id: "il-work-background",
        summary:
          "好きな作品や気になった作品について、作られた時代や地域、作り手の考えを調べてみる。背景を知ってからもう一度触れると、受け取り方が変わることがある。",
        timing: "気になる作品ができたら",
        title: "作品の時代背景や思想を調べる",
      },
      {
        id: "il-other-cultures",
        summary:
          "留学生と話したり、旅行先や地域の行事に参加したりして、自分の育った環境と違う文化や暮らし方に触れる。違いに気づいたら、その背景にある考え方を調べてみる。",
        timing: "機会があったら",
        title: "異なる文化や生活様式に触れる",
      },
      {
        id: "il-self-expression",
        summary:
          "絵や写真、文章、音楽のように、何か一つ自分で作ってみる。上手に作れるかどうかに関わらず、作りながら自分が何にこだわったのかを振り返ってみる。",
        timing: "いつでも",
        title: "自分なりの表現活動をしてみる",
      },
    ],
  },
  {
    id: "il-ethics",
    lines: INTELLECT_LESSON_LINES["il-ethics"],
    summary:
      "対立する価値に唯一の正解があるとは限らないことと、自分の価値観を認識し、他者の価値観にも向き合いながら自ら判断することを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "倫理・価値判断",
    under: [
      {
        id: "il-ethical-views",
        links: [
          {
            label:
              "『これからの「正義」の話をしよう』（マイケル・サンデル、ハヤカワ文庫NF）",
            url: "https://www.hayakawa-online.co.jp/shop/g/g0000090376/",
          },
          {
            label: "『功利主義入門』（児玉聡、ちくま新書）",
            url: "https://www.chikumashobo.co.jp/product/9784480066718/",
          },
        ],
        summary:
          "行いの結果を重く見る考え方や、守るべき義務を重く見る考え方のような、倫理学の代表的な考え方に入門書や講義で触れる。身近な問題に、それぞれの考え方を当てはめてみる。",
        timing: "いつでも",
        title: "異なる倫理観について学ぶ",
      },
      {
        id: "il-tech-impact",
        summary:
          "個人情報の扱いやAIの判断の偏りのように、技術が人や社会に与える影響が問題になった事例を調べる。自分がその技術を作る立場だったら、どう判断したかを考えてみる。",
        timing: "技術を学び始めたら",
        title: "技術が社会に与える影響を考える",
      },
      {
        id: "il-conflicting-interests",
        summary:
          "駅前の再開発や新しい規制のように、立場によって得をする人と損をする人が分かれる問題を一つ選ぶ。それぞれの立場の人が何を求めているのかを書き出し、自分ならどう決めるかを考えてみる。",
        timing: "いつでも",
        title: "利害が対立する問題について考える",
      },
      {
        id: "il-legal-vs-ethical",
        summary:
          "法律では禁止されていないけれど、してよいのか迷う行為の例を、ニュースや身近な出来事から探してみる。法律が決めていることと、望ましいかどうかの判断が、どこで分かれるのかを考えてみる。",
        timing: "いつでも",
        title: "合法性と倫理性の違いを考える",
      },
      {
        id: "il-own-criteria",
        summary:
          "最近自分が下した判断を一つ選び、そのときに何を大切にしていたのかを書き出す。ほかの人の判断と比べると、自分の判断基準の特徴が分かる。",
        timing: "何かを判断したあと",
        title: "自身の判断基準を振り返る",
      },
    ],
  },
];
