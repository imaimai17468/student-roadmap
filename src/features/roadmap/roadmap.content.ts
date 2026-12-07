import type { Category, RoadmapEdge, RoadmapNode, Track } from "./graph.ts";

export const CATEGORIES: readonly Category[] = [
  { id: "start", label: "はじめに" },
  { id: "tech", label: "技術" },
  { id: "communication", label: "コミュニケーション" },
];

/**
 * The paths inside each category, in the order the map lays them clockwise
 * from the top: the technical paths down the right, the communication paths
 * up the left, so the few links between the two meet where they touch.
 */
export const TRACKS: readonly Track[] = [
  { category: "start", id: "start", label: "はじめに" },
  { category: "tech", id: "team", label: "チーム開発" },
  { category: "tech", id: "programming", label: "プログラミング" },
  { category: "tech", id: "making", label: "作品づくり" },
  { category: "tech", id: "sharing", label: "公開と発信" },
  { category: "communication", id: "talk", label: "話す・伝える" },
  { category: "communication", id: "friends", label: "友達づくり" },
  { category: "communication", id: "community", label: "サークル・学外" },
];

export const NODES: readonly RoadmapNode[] = [
  {
    actions: [
      "技術とコミュニケーションのうち、今気になる方の最初の項目を開く",
      "全部やろうとせず、今月はひとつだけ「進行中」にしてみる",
      "迷ったら「小さく作ってみる」か「隣の席の人に話しかける」から始める",
    ],
    category: "start",
    id: "start",
    summary:
      "このマップは順番どおりに進む必修科目ではない。興味のある項目から選び、線をたどって次の一歩を見つけるための地図として使う。",
    tier: 0,
    timing: "いつでも",
    title: "大学生活の地図を広げる",
    track: "start",
  },
  // 技術・プログラミング
  {
    actions: [
      "週末の数時間で完成する小さなプログラムや作品をひとつ決める",
      "完成度より「最後まで作り切る」ことを目標にする",
      "動いた画面のスクリーンショットを残しておく",
    ],
    category: "tech",
    id: "p-try",
    summary:
      "手を動かして何かを作ると、授業で聞いた知識が自分のものになる。最初は小さく、すぐ終わるものでいい。",
    tier: 1,
    timing: "いつでも",
    title: "小さく作ってみる",
    track: "programming",
  },
  {
    actions: [
      "使うプログラミング言語やツールを一つに絞る",
      "公式のチュートリアルを最後まで通す",
      "学んだことを使って、前に作ったものを作り直す",
    ],
    category: "tech",
    id: "p-tool",
    summary:
      "あれこれ手を出すより、一つの道具を深く使えるようになると、作れるものの幅が一気に広がる。",
    tier: 2,
    timing: "作る楽しさを知ったら",
    title: "道具を一つ深める",
    track: "programming",
  },
  {
    actions: [
      "エラーメッセージを最後まで読み、どの行で止まったかを確かめる",
      "メッセージをそのまま検索し、公式ドキュメントの説明と見比べる",
      "解決した方法を自分用のメモに一行で残す",
    ],
    category: "tech",
    id: "t-debug",
    summary:
      "エラーは失敗ではなく手がかり。自分で原因を絞り込めるようになると、詰まる時間がぐっと短くなる。",
    tier: 2,
    timing: "最初にエラーで止まったとき",
    title: "エラーを自分で調べる",
    track: "programming",
  },
  {
    actions: [
      "Git をインストールし、作りかけのフォルダで履歴を取り始める",
      "区切りのよいところで、何を変えたかを一行で書いて記録する",
      "ブランチを作って試し、うまくいかなければ元に戻してみる",
    ],
    category: "tech",
    id: "t-git",
    summary:
      "変更の履歴を残しておけば、壊しても戻せるので思い切って試せる。チームで作るときの共通語にもなる。",
    tier: 3,
    timing: "ファイルが増えてきたら",
    title: "変更の履歴を残す",
    track: "programming",
  },
  // 技術・作品づくり
  {
    actions: [
      "毎日少し面倒だと感じることを 5 つ書き出す",
      "そのうち、自分や友達が実際に使いそうなものを一つ選ぶ",
      "画面の手書きスケッチを一枚描いてから作り始める",
    ],
    category: "tech",
    id: "t-idea",
    summary:
      "題材が身近だと、作る理由がはっきりして最後まで続けやすい。使う人の顔が浮かぶものを選ぶ。",
    tier: 1,
    timing: "作りたいものに迷ったら",
    title: "身近な困りごとを題材にする",
    track: "making",
  },
  {
    actions: [
      "HTML と CSS で、自己紹介と作ったものを載せた 1 ページを作る",
      "スマートフォンで開いて、文字の大きさや並びを確かめる",
      "無料の公開サービスを使ってインターネットに置いてみる",
    ],
    category: "tech",
    id: "t-web",
    summary:
      "自分の Web ページは、作品の置き場所であり、Web の仕組みを体で覚える教材にもなる。",
    tier: 2,
    timing: "作品がひとつできたら",
    title: "自分の Web ページを作る",
    track: "making",
  },
  {
    actions: [
      "友達に使ってもらい、迷った場面を横で見せてもらう",
      "一番多かった困りごとから順に直す",
      "使い方を 3 行で説明する文を用意する",
    ],
    category: "tech",
    id: "t-app",
    summary:
      "自分以外の人が使えるところまで仕上げると、作る力に加えて相手の立場で考える力が育つ。",
    tier: 3,
    timing: "動くものができたら",
    title: "使ってもらえる形に仕上げる",
    track: "making",
  },
  // 技術・公開と発信
  {
    actions: [
      "作品を公開できる場所を一つ選び、アカウントをつくる",
      "作品に、作った理由と工夫した点を短く添える",
      "もらった反応や感想を次の制作のメモに残す",
    ],
    category: "tech",
    id: "p-share",
    summary:
      "公開すると、見てくれた人からの反応が次の制作の力になる。完成品でなくても、途中経過を出してよい。",
    tier: 1,
    timing: "作品がひとつできたら",
    title: "作ったものを公開する",
    track: "sharing",
  },
  {
    actions: [
      "授業や制作で学んだことを、月に一本記事にまとめる",
      "読んだ人が再現できるよう、手順と参考にした資料を書く",
      "書いた記事を見返して、自分の成長を確かめる",
    ],
    category: "tech",
    id: "p-write",
    summary:
      "学んだことを文章にすると、理解が整理され、同じことで困っている誰かの役にも立つ。",
    tier: 2,
    timing: "学びがたまってきたら",
    title: "学んだことを文章で発信する",
    track: "sharing",
  },
  {
    actions: [
      "投稿する画面や写真に、個人情報やパスワードが写っていないか確認する",
      "他人のコードや画像を使うときは、ライセンスや利用条件を確かめる",
      "強い言葉を投稿する前に、一晩おいて読み直す",
    ],
    category: "tech",
    id: "p-safe",
    summary:
      "発信には、個人情報や著作権への配慮がつきもの。安全に続けるための基本を押さえておく。",
    tier: 2,
    timing: "公開を始めるとき",
    title: "安全に発信するための基本",
    track: "sharing",
  },
  {
    actions: [
      "学内外の勉強会で、5 分の発表枠（LT）に申し込む",
      "伝えたいことを一つに絞り、スライドは 5 枚程度にする",
      "発表後に、質問してくれた人と少し話してみる",
    ],
    category: "tech",
    id: "t-lt",
    summary:
      "短い技術発表は、学んだことを整理する機会であり、同じ分野の人とつながるきっかけにもなる。",
    tier: 3,
    timing: "記事を何本か書いたら",
    title: "勉強会で短く発表する",
    track: "sharing",
  },
  // 技術・チーム開発
  {
    actions: [
      "興味のあるツールや授業の課題のコードを一つ選んで読む",
      "分からない書き方に印をつけ、調べてメモする",
      "読みやすいと感じた書き方を自分のコードにまねてみる",
    ],
    category: "tech",
    id: "t-read",
    summary:
      "人の書いたコードを読むと、自分では思いつかない書き方や考え方に出会える。チームで作る準備にもなる。",
    tier: 1,
    timing: "自分で書けるようになってきたら",
    title: "人のコードを読んでみる",
    track: "team",
  },
  {
    actions: [
      "友達と互いのコードを見せ合い、良いところを一つずつ挙げる",
      "直してほしい点は、理由と代わりの案をセットで伝える",
      "もらった指摘は、まず意図を質問してから直す",
    ],
    category: "tech",
    id: "t-review",
    summary:
      "コードを読み合うと、書き方の癖に気づける。伝え方次第で、指摘は相手を助ける贈り物になる。",
    tier: 2,
    timing: "一緒に学ぶ仲間ができたら",
    title: "コードを読み合う",
    track: "team",
  },
  {
    actions: [
      "学内外のハッカソンや共同制作の募集に参加する",
      "最初に役割分担と締切を全員で確認する",
      "終わったら、うまくいったことと次に変えたいことを話し合う",
    ],
    category: "tech",
    id: "p-team",
    summary:
      "人と一緒に作ると、一人では届かない規模のものに挑戦できる。役割を分けて進める経験は仕事にもつながる。",
    tier: 2,
    timing: "2年以降",
    title: "仲間とチームで作る",
    track: "team",
  },
  {
    actions: [
      "よく使うツールの Issue の中から、初心者向けの印がついたものを探す",
      "直す前に、取り組みたいことをコメントで伝える",
      "ドキュメントの誤字の修正など、小さな変更から送ってみる",
    ],
    category: "tech",
    id: "t-oss",
    summary:
      "公開されているソフトウェアに貢献すると、世界中の開発者と同じ流れで作る経験ができる。",
    tier: 3,
    timing: "Git に慣れたら",
    title: "オープンソースに小さく貢献する",
    track: "team",
  },
  // コミュニケーション・話す・伝える
  {
    actions: [
      "名前、所属、最近夢中なことを 30 秒で話せるようにまとめる",
      "相手が質問しやすい話題を一つ入れておく",
      "初対面の場で一度使い、反応を見て言い方を直す",
    ],
    category: "communication",
    id: "co-intro",
    summary:
      "短い自己紹介を用意しておくと、新しい場で最初の一言に迷わずに済み、会話のきっかけを作りやすい。",
    tier: 1,
    timing: "新しい場に行く前",
    title: "自己紹介を用意する",
    track: "talk",
  },
  {
    actions: [
      "質問する前に、自分で調べたことと分からない点を分けて書く",
      "「何をしたら、何が起きて、何を期待していたか」の順で伝える",
      "答えてもらったら、解決したかどうかを必ず返す",
    ],
    category: "communication",
    id: "co-ask",
    summary:
      "質問の仕方を工夫すると、相手が答えやすくなり、助けてもらえる関係が続く。",
    tier: 2,
    timing: "困りごとを人に聞くとき",
    title: "上手に質問・相談する",
    track: "talk",
  },
  {
    actions: [
      "良かった点を、具体的な場面と一緒に伝える",
      "気になった点は「自分はこう感じた」と主語を自分にして伝える",
      "もらった感想には、まずお礼を言ってから考える",
    ],
    category: "communication",
    id: "co-feedback",
    summary:
      "感想を具体的に伝え合えると、作品も関係も良くなる。受け取り方を練習しておくと、指摘が怖くなくなる。",
    tier: 2,
    timing: "一緒に何かを作るとき",
    title: "感想を具体的に伝え合う",
    track: "talk",
  },
  {
    actions: [
      "伝えたいことを一文で書いてから、話の順番を組み立てる",
      "友達の前で一度通して話し、時間を計る",
      "本番では、会場の数人の顔を見ながら話す",
    ],
    category: "communication",
    id: "co-present",
    summary:
      "人前で話す力は、授業の発表から勉強会、面談まで幅広く役立つ。準備の型を持つと緊張が和らぐ。",
    tier: 3,
    timing: "発表の機会が来たら",
    title: "人前で発表する",
    track: "talk",
  },
  // コミュニケーション・友達づくり
  {
    actions: [
      "授業の前に、隣の人へ「この授業、課題多いですかね」と一言かける",
      "名前を聞いたら、次に会ったときに名前で呼ぶ",
      "連絡先は無理に聞かず、同じ授業に出続けることを優先する",
    ],
    category: "communication",
    id: "f-hello",
    summary:
      "友達づくりは大きなイベントより、同じ場所で何度も顔を合わせる小さな会話から始まることが多い。",
    tier: 1,
    timing: "1年の4〜5月",
    title: "隣の席の人に話しかける",
    track: "friends",
  },
  {
    actions: [
      "授業のあとに「学食行きません？」と誘ってみる",
      "相手の出身地や好きなものを一つ覚えて、次の話題にする",
      "断られても気にせず、別の日にもう一度誘う",
    ],
    category: "communication",
    id: "f-lunch",
    summary:
      "授業の外で一緒に過ごす時間が、顔見知りを友達に変える。昼ごはんは誘う側も誘われる側も気軽な入口になる。",
    tier: 2,
    timing: "1年前期",
    title: "一緒にごはんに行く",
    track: "friends",
  },
  {
    actions: [
      "最初の打ち合わせで、連絡手段と締切を全員で決める",
      "自分から議事メモを取る役を引き受けてみる",
      "終わったら「おつかれさま」とひとこと送る",
    ],
    category: "communication",
    id: "f-group",
    summary:
      "グループワークは、学科の知り合いを一気に増やせる機会。役割をひとつ持つと会話に入りやすくなる。",
    tier: 2,
    timing: "授業で機会があるとき",
    title: "グループワークを楽しむ",
    track: "friends",
  },
  {
    actions: [
      "相手の話を途中でさえぎらず、最後まで聞いてから意見を言う",
      "自分の小さな悩みも打ち明けて、相談し合える関係をつくる",
      "困っている友達がいたら、大学の相談窓口も一緒に調べる",
    ],
    category: "communication",
    id: "f-listen",
    summary:
      "何でも話せる相手が一人いるだけで、学生生活の不安はずっと軽くなる。聞く姿勢が信頼を育てる。",
    tier: 3,
    timing: "1年後期以降",
    title: "相談できる関係を育てる",
    track: "friends",
  },
  {
    actions: [
      "気が乗らない誘いは「今回はやめておくね」と短く断る",
      "SNS の通知を切る時間を一日の中につくる",
      "一人で過ごす時間を予定として手帳に書く",
    ],
    category: "communication",
    id: "f-distance",
    summary:
      "人間関係は多ければよいわけではない。疲れたときに距離を調整できると、長く付き合える関係が残る。",
    tier: 3,
    timing: "疲れを感じたとき",
    title: "心地よい距離感を保つ",
    track: "friends",
  },
  // コミュニケーション・サークル・学外
  {
    actions: [
      "新歓期間に、興味の違う団体の説明会を 3 つのぞく",
      "活動頻度、費用、雰囲気をメモして比べる",
      "上級生に「入ってよかったこと・大変なこと」を聞く",
    ],
    category: "communication",
    id: "c-explore",
    summary:
      "サークルや部活は入ってみないとわからない。まずは複数の団体を見比べて、自分に合う雰囲気を探す。",
    tier: 1,
    timing: "1年の4月",
    title: "新歓・説明会をのぞく",
    track: "community",
  },
  {
    actions: [
      "気になった団体の活動に 2 回以上参加してから決める",
      "兼サーや途中参加ができるかを確認する",
      "合わなければ辞めてもよいと自分に許可しておく",
    ],
    category: "communication",
    id: "c-join",
    summary:
      "続けられる居場所がひとつあると、授業以外の友達や先輩とのつながりが生まれる。",
    tier: 2,
    timing: "1年前期",
    title: "サークルや部活に入る",
    track: "community",
  },
  {
    actions: [
      "大学のボランティアセンターや自治体の募集ページを見る",
      "一日だけ参加できる活動に申し込む",
      "参加後に、印象に残った出来事を 3 行で書き残す",
    ],
    category: "communication",
    id: "c-volunteer",
    summary:
      "地域活動やボランティアでは、年齢も立場も違う人と出会える。大学の外に視点を広げるきっかけになる。",
    tier: 2,
    timing: "長期休みが狙い目",
    title: "ボランティアや地域活動に参加する",
    track: "community",
  },
  {
    actions: [
      "興味のある分野の勉強会やイベントを検索サイトで探す",
      "参加したら、一人にだけでも話しかけて感想を交換する",
      "主催者に一言お礼を伝え、次回の案内を受け取れるようにする",
    ],
    category: "communication",
    id: "c-event",
    summary:
      "学外のイベントには、同じ興味を持つ他大学の学生や社会人が集まる。大学の中だけでは出会えない人とつながれる。",
    tier: 3,
    timing: "2年以降",
    title: "学外の勉強会・イベントに行く",
    track: "community",
  },
  {
    actions: [
      "会計、広報、イベント係など小さな役割に手を挙げる",
      "引き継ぎ資料を読み、わからない点を前任者に聞く",
      "任期の終わりに、やったことと次への改善点を書き残す",
    ],
    category: "communication",
    id: "c-role",
    summary:
      "運営側に回ると、段取りや人に頼む力が身につく。人と一緒に何かを進める経験の土台になる。",
    tier: 3,
    timing: "2年以降",
    title: "運営の役割を引き受ける",
    track: "community",
  },
];

export const EDGES: readonly RoadmapEdge[] = [
  { from: "start", kind: "next", to: "t-read" },
  { from: "start", kind: "next", to: "p-try" },
  { from: "start", kind: "next", to: "t-idea" },
  { from: "start", kind: "next", to: "p-share" },
  { from: "start", kind: "next", to: "co-intro" },
  { from: "start", kind: "next", to: "f-hello" },
  { from: "start", kind: "next", to: "c-explore" },
  // 技術
  { from: "p-try", kind: "next", to: "p-tool" },
  { from: "p-try", kind: "next", to: "t-debug" },
  { from: "p-tool", kind: "next", to: "t-git" },
  { from: "t-debug", kind: "next", to: "t-git" },
  { from: "t-idea", kind: "next", to: "t-web" },
  { from: "t-web", kind: "next", to: "t-app" },
  { from: "p-share", kind: "next", to: "p-write" },
  { from: "p-share", kind: "next", to: "p-safe" },
  { from: "p-write", kind: "next", to: "t-lt" },
  { from: "t-read", kind: "next", to: "t-review" },
  { from: "t-read", kind: "next", to: "p-team" },
  { from: "t-review", kind: "next", to: "t-oss" },
  { from: "p-team", kind: "next", to: "t-oss" },
  { from: "p-tool", kind: "related", to: "t-web" },
  { from: "t-app", kind: "related", to: "p-share" },
  { from: "t-git", kind: "related", to: "p-team" },
  { from: "t-debug", kind: "related", to: "t-read" },
  // コミュニケーション
  { from: "co-intro", kind: "next", to: "co-ask" },
  { from: "co-intro", kind: "next", to: "co-feedback" },
  { from: "co-ask", kind: "next", to: "co-present" },
  { from: "co-feedback", kind: "next", to: "co-present" },
  { from: "f-hello", kind: "next", to: "f-lunch" },
  { from: "f-hello", kind: "next", to: "f-group" },
  { from: "f-lunch", kind: "next", to: "f-listen" },
  { from: "f-group", kind: "next", to: "f-listen" },
  { from: "f-lunch", kind: "next", to: "f-distance" },
  { from: "c-explore", kind: "next", to: "c-join" },
  { from: "c-explore", kind: "next", to: "c-volunteer" },
  { from: "c-join", kind: "next", to: "c-role" },
  { from: "c-join", kind: "next", to: "c-event" },
  { from: "c-volunteer", kind: "next", to: "c-event" },
  { from: "co-intro", kind: "related", to: "f-hello" },
  { from: "f-listen", kind: "related", to: "co-ask" },
  { from: "f-group", kind: "related", to: "co-feedback" },
  { from: "c-join", kind: "related", to: "f-lunch" },
  // 技術とコミュニケーションをまたぐ関係
  { from: "p-team", kind: "related", to: "c-role" },
  { from: "t-review", kind: "related", to: "co-feedback" },
  { from: "t-lt", kind: "related", to: "co-present" },
  { from: "c-event", kind: "related", to: "t-lt" },
];
