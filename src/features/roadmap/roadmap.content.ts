import type {
  Category,
  NodeMode,
  RoadmapEdge,
  RoadmapNode,
  Track,
} from "./graph.ts";
import { START_LESSON_LINES } from "./start-lesson.content.ts";

const PROGRESS: NodeMode = { kind: "progress" };

export const CATEGORIES: readonly Category[] = [
  { id: "start", label: "スタート" },
  { id: "tech", label: "技術" },
  { id: "communication", label: "コミュニケーション" },
];

/**
 * The paths inside each category, in the order the map lays them clockwise
 * from the top: the technical paths down the right, the communication paths
 * up the left.
 */
export const TRACKS: readonly Track[] = [
  { category: "start", id: "start", label: "スタート" },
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
    category: "start",
    id: "start",
    mode: { kind: "dialog", lines: START_LESSON_LINES },
    summary:
      "案内役と話しながら、この地図の読み方を知る。項目は線でつながっていて、前の項目をすべて完了すると次の項目に着手できる。話し終えて「完了」を押すと、外側の最初の項目に着手できるようになる。",
    tier: 0,
    timing: "いつでも",
    title: "はじめに",
    track: "start",
  },
  // 技術・プログラミング
  {
    category: "tech",
    id: "p-try",
    mode: PROGRESS,
    summary:
      "手を動かして何かを作ると、授業で聞いた知識が自分のものになる。最初は小さく、すぐ終わるものでいい。",
    tier: 1,
    timing: "いつでも",
    title: "小さく作ってみる",
    track: "programming",
  },
  {
    category: "tech",
    id: "p-tool",
    mode: PROGRESS,
    summary:
      "あれこれ手を出すより、一つの道具を深く使えるようになると、作れるものの幅が一気に広がる。",
    tier: 2,
    timing: "作る楽しさを知ったら",
    title: "道具を一つ深める",
    track: "programming",
  },
  {
    category: "tech",
    id: "t-debug",
    mode: PROGRESS,
    summary:
      "エラーは失敗ではなく手がかり。自分で原因を絞り込めるようになると、詰まる時間がぐっと短くなる。",
    tier: 2,
    timing: "最初にエラーで止まったとき",
    title: "エラーを自分で調べる",
    track: "programming",
  },
  {
    category: "tech",
    id: "t-git",
    mode: PROGRESS,
    summary:
      "変更の履歴を残しておけば、壊しても戻せるので思い切って試せる。チームで作るときの共通語にもなる。",
    tier: 3,
    timing: "ファイルが増えてきたら",
    title: "変更の履歴を残す",
    track: "programming",
  },
  // 技術・作品づくり
  {
    category: "tech",
    id: "t-idea",
    mode: PROGRESS,
    summary:
      "題材が身近だと、作る理由がはっきりして最後まで続けやすい。使う人の顔が浮かぶものを選ぶ。",
    tier: 1,
    timing: "作りたいものに迷ったら",
    title: "身近な困りごとを題材にする",
    track: "making",
  },
  {
    category: "tech",
    id: "t-web",
    mode: PROGRESS,
    summary:
      "自分の Web ページは、作品の置き場所であり、Web の仕組みを体で覚える教材にもなる。",
    tier: 2,
    timing: "作品がひとつできたら",
    title: "自分の Web ページを作る",
    track: "making",
  },
  {
    category: "tech",
    id: "t-app",
    mode: PROGRESS,
    summary:
      "自分以外の人が使えるところまで仕上げると、作る力に加えて相手の立場で考える力が育つ。",
    tier: 3,
    timing: "動くものができたら",
    title: "使ってもらえる形に仕上げる",
    track: "making",
  },
  // 技術・公開と発信
  {
    category: "tech",
    id: "p-share",
    mode: PROGRESS,
    summary:
      "公開すると、見てくれた人からの反応が次の制作の力になる。完成品でなくても、途中経過を出してよい。",
    tier: 1,
    timing: "作品がひとつできたら",
    title: "作ったものを公開する",
    track: "sharing",
  },
  {
    category: "tech",
    id: "p-write",
    mode: PROGRESS,
    summary:
      "学んだことを文章にすると、理解が整理され、同じことで困っている誰かの役にも立つ。",
    tier: 2,
    timing: "学びがたまってきたら",
    title: "学んだことを文章で発信する",
    track: "sharing",
  },
  {
    category: "tech",
    id: "p-safe",
    mode: PROGRESS,
    summary:
      "発信には、個人情報や著作権への配慮がつきもの。安全に続けるための基本を押さえておく。",
    tier: 2,
    timing: "公開を始めるとき",
    title: "安全に発信するための基本",
    track: "sharing",
  },
  {
    category: "tech",
    id: "t-lt",
    mode: PROGRESS,
    summary:
      "短い技術発表は、学んだことを整理する機会であり、同じ分野の人とつながるきっかけにもなる。",
    tier: 3,
    timing: "記事を何本か書いたら",
    title: "勉強会で短く発表する",
    track: "sharing",
  },
  // 技術・チーム開発
  {
    category: "tech",
    id: "t-read",
    mode: PROGRESS,
    summary:
      "人の書いたコードを読むと、自分では思いつかない書き方や考え方に出会える。チームで作る準備にもなる。",
    tier: 1,
    timing: "自分で書けるようになってきたら",
    title: "人のコードを読んでみる",
    track: "team",
  },
  {
    category: "tech",
    id: "t-review",
    mode: PROGRESS,
    summary:
      "コードを読み合うと、書き方の癖に気づける。伝え方次第で、指摘は相手を助ける贈り物になる。",
    tier: 2,
    timing: "一緒に学ぶ仲間ができたら",
    title: "コードを読み合う",
    track: "team",
  },
  {
    category: "tech",
    id: "p-team",
    mode: PROGRESS,
    summary:
      "人と一緒に作ると、一人では届かない規模のものに挑戦できる。役割を分けて進める経験は仕事にもつながる。",
    tier: 2,
    timing: "2年以降",
    title: "仲間とチームで作る",
    track: "team",
  },
  {
    category: "tech",
    id: "t-oss",
    mode: PROGRESS,
    summary:
      "公開されているソフトウェアに貢献すると、世界中の開発者と同じ流れで作る経験ができる。",
    tier: 3,
    timing: "Git に慣れたら",
    title: "オープンソースに小さく貢献する",
    track: "team",
  },
  // コミュニケーション・話す・伝える
  {
    category: "communication",
    id: "co-intro",
    mode: PROGRESS,
    summary:
      "短い自己紹介を用意しておくと、新しい場で最初の一言に迷わずに済み、会話のきっかけを作りやすい。",
    tier: 1,
    timing: "新しい場に行く前",
    title: "自己紹介を用意する",
    track: "talk",
  },
  {
    category: "communication",
    id: "co-ask",
    mode: PROGRESS,
    summary:
      "質問の仕方を工夫すると、相手が答えやすくなり、助けてもらえる関係が続く。",
    tier: 2,
    timing: "困りごとを人に聞くとき",
    title: "上手に質問・相談する",
    track: "talk",
  },
  {
    category: "communication",
    id: "co-feedback",
    mode: PROGRESS,
    summary:
      "感想を具体的に伝え合えると、作品も関係も良くなる。受け取り方を練習しておくと、指摘が怖くなくなる。",
    tier: 2,
    timing: "一緒に何かを作るとき",
    title: "感想を具体的に伝え合う",
    track: "talk",
  },
  {
    category: "communication",
    id: "co-present",
    mode: PROGRESS,
    summary:
      "人前で話す力は、授業の発表から勉強会、面談まで幅広く役立つ。準備の型を持つと緊張が和らぐ。",
    tier: 3,
    timing: "発表の機会が来たら",
    title: "人前で発表する",
    track: "talk",
  },
  // コミュニケーション・友達づくり
  {
    category: "communication",
    id: "f-hello",
    mode: PROGRESS,
    summary:
      "友達づくりは大きなイベントより、同じ場所で何度も顔を合わせる小さな会話から始まることが多い。",
    tier: 1,
    timing: "1年の4〜5月",
    title: "隣の席の人に話しかける",
    track: "friends",
  },
  {
    category: "communication",
    id: "f-lunch",
    mode: PROGRESS,
    summary:
      "授業の外で一緒に過ごす時間が、顔見知りを友達に変える。昼ごはんは誘う側も誘われる側も気軽な入口になる。",
    tier: 2,
    timing: "1年前期",
    title: "一緒にごはんに行く",
    track: "friends",
  },
  {
    category: "communication",
    id: "f-group",
    mode: PROGRESS,
    summary:
      "グループワークは、学科の知り合いを一気に増やせる機会。役割をひとつ持つと会話に入りやすくなる。",
    tier: 2,
    timing: "授業で機会があるとき",
    title: "グループワークを楽しむ",
    track: "friends",
  },
  {
    category: "communication",
    id: "f-listen",
    mode: PROGRESS,
    summary:
      "何でも話せる相手が一人いるだけで、学生生活の不安はずっと軽くなる。聞く姿勢が信頼を育てる。",
    tier: 3,
    timing: "1年後期以降",
    title: "相談できる関係を育てる",
    track: "friends",
  },
  {
    category: "communication",
    id: "f-distance",
    mode: PROGRESS,
    summary:
      "人間関係は多ければよいわけではない。疲れたときに距離を調整できると、長く付き合える関係が残る。",
    tier: 3,
    timing: "疲れを感じたとき",
    title: "心地よい距離感を保つ",
    track: "friends",
  },
  // コミュニケーション・サークル・学外
  {
    category: "communication",
    id: "c-explore",
    mode: PROGRESS,
    summary:
      "サークルや部活は入ってみないとわからない。まずは複数の団体を見比べて、自分に合う雰囲気を探す。",
    tier: 1,
    timing: "1年の4月",
    title: "新歓・説明会をのぞく",
    track: "community",
  },
  {
    category: "communication",
    id: "c-join",
    mode: PROGRESS,
    summary:
      "続けられる居場所がひとつあると、授業以外の友達や先輩とのつながりが生まれる。",
    tier: 2,
    timing: "1年前期",
    title: "サークルや部活に入る",
    track: "community",
  },
  {
    category: "communication",
    id: "c-volunteer",
    mode: PROGRESS,
    summary:
      "地域活動やボランティアでは、年齢も立場も違う人と出会える。大学の外に視点を広げるきっかけになる。",
    tier: 2,
    timing: "長期休みが狙い目",
    title: "ボランティアや地域活動に参加する",
    track: "community",
  },
  {
    category: "communication",
    id: "c-event",
    mode: PROGRESS,
    summary:
      "学外のイベントには、同じ興味を持つ他大学の学生や社会人が集まる。大学の中だけでは出会えない人とつながれる。",
    tier: 3,
    timing: "2年以降",
    title: "学外の勉強会・イベントに行く",
    track: "community",
  },
  {
    category: "communication",
    id: "c-role",
    mode: PROGRESS,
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
];
