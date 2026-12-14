import type {
  Category,
  NodeMode,
  RoadmapEdge,
  RoadmapNode,
  Track,
} from "./graph.ts";
import { START_LESSON_LINES } from "./start-lesson.content.ts";
import { TRACK_LESSON_LINES } from "./track-lessons.content.ts";

const PROGRESS: NodeMode = { kind: "progress" };

export const CATEGORIES: readonly Category[] = [
  { id: "start", label: "スタート" },
  { id: "ability", label: "能力形成" },
  { id: "society", label: "社会接続" },
  { id: "self", label: "自己形成" },
];

/**
 * The paths inside each category, in the order the map lays them clockwise
 * from the top: the ability paths first, then the society paths, then the
 * self paths.
 */
export const TRACKS: readonly Track[] = [
  { category: "start", id: "start", label: "スタート" },
  { category: "ability", id: "expertise", label: "技術・専門性" },
  { category: "ability", id: "collaboration", label: "対人・協働能力" },
  { category: "ability", id: "intellect", label: "教養・知的能力" },
  { category: "society", id: "career", label: "キャリア・社会理解" },
  { category: "society", id: "network", label: "人脈・社会的資産" },
  { category: "self", id: "experience", label: "人生経験" },
  { category: "self", id: "values", label: "価値観・自己理解" },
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
  // 能力形成・技術・専門性
  {
    category: "ability",
    id: "expertise-intro",
    mode: { kind: "dialog", lines: TRACK_LESSON_LINES.expertise },
    summary:
      "案内役と話しながら、「技術・専門性」の道で何をするのかを知る。話し終えて「完了」を押すと、この道の最初の項目に着手できるようになる。",
    tier: 1,
    timing: "いつでも",
    title: "技術・専門性",
    track: "expertise",
  },
  {
    category: "ability",
    id: "ex-dig",
    mode: PROGRESS,
    summary:
      "授業で気になったことを、教科書の先の章や参考文献まで追いかけてみる。一つのテーマを深く調べると、ほかの授業の内容とのつながりも見えてくる。",
    tier: 2,
    timing: "1年前期",
    title: "興味を持った授業を一つ深掘りする",
    track: "expertise",
  },
  {
    category: "ability",
    id: "ex-make",
    mode: PROGRESS,
    summary:
      "習った知識を使って、小さな作品や道具など、レポートとは違う形のものを作ってみる。実際に使うと、分かったつもりのところと本当に分かっているところの違いがはっきりする。",
    tier: 3,
    timing: "授業に慣れたら",
    title: "学んだことを使って何か作る",
    track: "expertise",
  },
  {
    category: "ability",
    id: "ex-cert",
    mode: PROGRESS,
    summary:
      "資格や検定は試験日と出題範囲が決まっているので、勉強の計画を立てやすい。合格すれば、身につけたことを人に示す材料にもなる。",
    tier: 3,
    timing: "目標がほしいとき",
    title: "資格や検定に挑戦する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "ex-seminar",
    mode: PROGRESS,
    summary:
      "ゼミや研究室を選ぶと、大学の後半で何を専門に学ぶかが決まる。説明会や先輩の話で、研究テーマに加えて指導の進め方や雰囲気も確かめておく。",
    tier: 4,
    timing: "2〜3年",
    title: "ゼミや研究室で専門を決める",
    track: "expertise",
  },
  // 能力形成・対人・協働能力
  {
    category: "ability",
    id: "collaboration-intro",
    mode: { kind: "dialog", lines: TRACK_LESSON_LINES.collaboration },
    summary:
      "案内役と話しながら、「対人・協働能力」の道で何をするのかを知る。話し終えて「完了」を押すと、この道の最初の項目に着手できるようになる。",
    tier: 1,
    timing: "いつでも",
    title: "対人・協働能力",
    track: "collaboration",
  },
  {
    category: "ability",
    id: "co-question",
    mode: PROGRESS,
    summary:
      "分からないところを早めに人に聞くと、一人で悩む時間が短くなる。どこまで分かっていて、どこから分からないのかを添えると、相手も答えやすい。",
    tier: 2,
    timing: "いつでも",
    title: "分からないことを人に聞く",
    track: "collaboration",
  },
  {
    category: "ability",
    id: "co-role",
    mode: PROGRESS,
    summary:
      "司会、記録、発表など、グループの中で役割を一つ引き受けると、話し合いに加わりやすくなる。役割ごとに求められることを知っておくと、次のグループでも動きやすい。",
    tier: 3,
    timing: "授業で機会があるとき",
    title: "グループワークで役割を持つ",
    track: "collaboration",
  },
  {
    category: "ability",
    id: "co-differ",
    mode: PROGRESS,
    summary:
      "自分と違う意見を聞いたら、すぐに言い返さず、相手がそう考える理由をまず尋ねてみる。理由が分かると、どこが同じでどこが違うのかを整理して話し合える。",
    tier: 3,
    timing: "いつでも",
    title: "意見の違う人と話し合う",
    track: "collaboration",
  },
  {
    category: "ability",
    id: "co-finish",
    mode: PROGRESS,
    summary:
      "発表や作品をチームで最後まで仕上げるには、作業の分担と締め切りの管理が必要になる。途中の行き違いをどう解決したかは、就職活動で話せる経験にもなる。",
    tier: 4,
    timing: "2年以降",
    title: "チームで一つのものを仕上げる",
    track: "collaboration",
  },
  // 能力形成・教養・知的能力
  {
    category: "ability",
    id: "intellect-intro",
    mode: { kind: "dialog", lines: TRACK_LESSON_LINES.intellect },
    summary:
      "案内役と話しながら、「教養・知的能力」の道で何をするのかを知る。話し終えて「完了」を押すと、この道の最初の項目に着手できるようになる。",
    tier: 1,
    timing: "いつでも",
    title: "教養・知的能力",
    track: "intellect",
  },
  {
    category: "ability",
    id: "in-outside",
    mode: PROGRESS,
    summary:
      "専門と関係のない授業を一つ取ると、ふだん使わない考え方や調べ方に触れられる。専門の授業が増える前の、1年のうちに取っておく。",
    tier: 2,
    timing: "1年前期",
    title: "専門外の授業を一つ取る",
    track: "intellect",
  },
  {
    category: "ability",
    id: "in-book",
    mode: PROGRESS,
    summary:
      "月に 1 冊と決めておくと、忙しい時期でも読む習慣が途切れにくい。読み終えたら印象に残ったところを一言メモしておくと、内容を思い出しやすい。",
    tier: 3,
    timing: "いつでも",
    title: "月に 1 冊、本を読む",
    track: "intellect",
  },
  {
    category: "ability",
    id: "in-news",
    mode: PROGRESS,
    summary:
      "気になったニュースを一つ選び、賛成か反対かとその理由を短く書いてみる。書こうとすると、記事のどこが事実でどこが書き手の意見なのかを読み分けるようになる。",
    tier: 3,
    timing: "いつでも",
    title: "ニュースを読んで自分の意見を書く",
    track: "intellect",
  },
  {
    category: "ability",
    id: "in-report",
    mode: PROGRESS,
    summary:
      "調べたことを並べるだけでなく、「なぜ〜なのか」という問いを一つ立て、根拠を挙げて答えるレポートを書く。問いを立てて論じる力は、卒業論文でもそのまま使う。",
    tier: 4,
    timing: "レポート課題が出たら",
    title: "レポートで問いを立てて論じる",
    track: "intellect",
  },
  // 社会接続・キャリア・社会理解
  {
    category: "society",
    id: "career-intro",
    mode: { kind: "dialog", lines: TRACK_LESSON_LINES.career },
    summary:
      "案内役と話しながら、「キャリア・社会理解」の道で何をするのかを知る。話し終えて「完了」を押すと、この道の最初の項目に着手できるようになる。",
    tier: 1,
    timing: "いつでも",
    title: "キャリア・社会理解",
    track: "career",
  },
  {
    category: "society",
    id: "ca-job",
    mode: PROGRESS,
    summary:
      "アルバイトでは、お金を稼ぐことに加えて、職場のきまりや年齢の違う人との働き方を実際に経験できる。授業と無理なく両立できる時間帯から探す。",
    tier: 2,
    timing: "1年の夏までに",
    title: "アルバイトをしてみる",
    track: "career",
  },
  {
    category: "society",
    id: "ca-basics",
    mode: PROGRESS,
    summary:
      "収入が一定の額を超えると、所得税がかかったり、親の税金や健康保険の扶養から外れたりする。雇用契約書や給与明細の読み方を知っておくと、働く条件で困ったときに自分で確かめられる。",
    tier: 3,
    timing: "アルバイトを始めたら",
    title: "税金・保険・契約の基本を知る",
    track: "career",
  },
  {
    category: "society",
    id: "ca-listen",
    mode: PROGRESS,
    summary:
      "家族や先輩、大学の説明会に来る社会人に、仕事の中身や一日の流れを聞いてみる。求人情報には書かれていない仕事の様子を知ると、進路を考える材料が増える。",
    tier: 3,
    timing: "1〜2年",
    title: "働く人の話を聞く",
    track: "career",
  },
  {
    category: "society",
    id: "ca-intern",
    mode: PROGRESS,
    summary:
      "インターンシップでは、企業や団体の中で実際の仕事を一定期間体験できる。興味のある業界が自分に合うかどうかを、就職活動の前に確かめられる。",
    tier: 4,
    timing: "2〜3年の長期休み",
    title: "インターンシップに参加する",
    track: "career",
  },
  // 社会接続・人脈・社会的資産
  {
    category: "society",
    id: "network-intro",
    mode: { kind: "dialog", lines: TRACK_LESSON_LINES.network },
    summary:
      "案内役と話しながら、「人脈・社会的資産」の道で何をするのかを知る。話し終えて「完了」を押すと、この道の最初の項目に着手できるようになる。",
    tier: 1,
    timing: "いつでも",
    title: "人脈・社会的資産",
    track: "network",
  },
  {
    category: "society",
    id: "ne-club",
    mode: PROGRESS,
    summary:
      "サークルや部活に入ると、学科の外にも知り合いができ、授業以外で定期的に人と会う場所ができる。新歓の時期にいくつか見学して、雰囲気の合うところを選ぶ。",
    tier: 2,
    timing: "1年の4〜5月",
    title: "サークルや部活に入る",
    track: "network",
  },
  {
    category: "society",
    id: "ne-senior",
    mode: PROGRESS,
    summary:
      "先輩は、履修の組み方やゼミの選び方、就職活動の進め方を実際に経験している。サークルや授業で知り合った先輩に、気になっていることを聞いてみる。",
    tier: 3,
    timing: "1年後期以降",
    title: "先輩とつながる",
    track: "network",
  },
  {
    category: "society",
    id: "ne-teacher",
    mode: PROGRESS,
    summary:
      "オフィスアワーは、先生が学生の質問や相談を受けるために空けている時間。授業の質問のほかに、進路や学び方の相談もできる。",
    tier: 3,
    timing: "オフィスアワーに",
    title: "先生に相談しに行く",
    track: "network",
  },
  {
    category: "society",
    id: "ne-outside",
    mode: PROGRESS,
    summary:
      "勉強会や地域の活動、趣味の集まりなど、大学の外のコミュニティには他大学の学生や社会人が集まる。大学の中だけでは会えない人と知り合える。",
    tier: 4,
    timing: "2年以降",
    title: "学外のコミュニティに参加する",
    track: "network",
  },
  // 自己形成・人生経験
  {
    category: "self",
    id: "experience-intro",
    mode: { kind: "dialog", lines: TRACK_LESSON_LINES.experience },
    summary:
      "案内役と話しながら、「人生経験」の道で何をするのかを知る。話し終えて「完了」を押すと、この道の最初の項目に着手できるようになる。",
    tier: 1,
    timing: "いつでも",
    title: "人生経験",
    track: "experience",
  },
  {
    category: "self",
    id: "li-solo",
    mode: PROGRESS,
    summary:
      "行ったことのない町に一人で出かけ、行き方や泊まる場所を自分で決めてみる。予定どおりにいかないことに一人で対応すると、自分で判断する経験が積める。",
    tier: 2,
    timing: "長期休みが狙い目",
    title: "一人で知らない場所に行く",
    track: "experience",
  },
  {
    category: "self",
    id: "li-challenge",
    mode: PROGRESS,
    summary:
      "夏休みや春休みには、授業期間には取れないまとまった時間がある。短期の講座、旅、作品づくりなど、休みの始めに一つ決めて取り組む。",
    tier: 3,
    timing: "長期休みに",
    title: "長期休みに一つ挑戦する",
    track: "experience",
  },
  {
    category: "self",
    id: "li-volunteer",
    mode: PROGRESS,
    summary:
      "ボランティアでは、年齢も立場も違う人と一緒に活動できる。大学のボランティアセンターや自治体の募集から、短い時間で参加できるものを探すとよい。",
    tier: 3,
    timing: "いつでも",
    title: "ボランティアに参加する",
    track: "experience",
  },
  {
    category: "self",
    id: "li-abroad",
    mode: PROGRESS,
    summary:
      "留学や海外研修では、言葉も習慣も違う場所で暮らしながら学ぶ。大学の国際交流の窓口で、期間や費用、奨学金の情報を早めに集めておく。",
    tier: 4,
    timing: "2年以降",
    title: "留学や海外に出る",
    track: "experience",
  },
  // 自己形成・価値観・自己理解
  {
    category: "self",
    id: "values-intro",
    mode: { kind: "dialog", lines: TRACK_LESSON_LINES.values },
    summary:
      "案内役と話しながら、「価値観・自己理解」の道で何をするのかを知る。話し終えて「完了」を押すと、この道の最初の項目に着手できるようになる。",
    tier: 1,
    timing: "いつでも",
    title: "価値観・自己理解",
    track: "values",
  },
  {
    category: "self",
    id: "va-journal",
    mode: PROGRESS,
    summary:
      "一日や一週間の終わりに、やったことと感じたことを数行書いておく。あとで読み返すと、自分が何に時間を使い、何をうれしく感じたのかが分かる。",
    tier: 2,
    timing: "いつでも",
    title: "振り返りを書く習慣をつける",
    track: "values",
  },
  {
    category: "self",
    id: "va-strength",
    mode: PROGRESS,
    summary:
      "たまった振り返りを読み返し、うまくいったことと苦労したことを書き出す。得意と苦手が言葉になっていると、授業や活動を選ぶときの手がかりになる。",
    tier: 3,
    timing: "振り返りがたまったら",
    title: "得意と苦手を書き出す",
    track: "values",
  },
  {
    category: "self",
    id: "va-priority",
    mode: PROGRESS,
    summary:
      "これまでの経験から、自分が何を大事にして選んできたのかを短い言葉にまとめる。言葉にしておくと、進路や働き方を選ぶときに比べる基準になる。",
    tier: 4,
    timing: "進路を考える前に",
    title: "大事にしたいことを言葉にする",
    track: "values",
  },
];

export const EDGES: readonly RoadmapEdge[] = [
  { from: "start", kind: "next", to: "expertise-intro" },
  { from: "start", kind: "next", to: "collaboration-intro" },
  { from: "start", kind: "next", to: "intellect-intro" },
  { from: "start", kind: "next", to: "career-intro" },
  { from: "start", kind: "next", to: "network-intro" },
  { from: "start", kind: "next", to: "experience-intro" },
  { from: "start", kind: "next", to: "values-intro" },
  // 能力形成・技術・専門性
  { from: "expertise-intro", kind: "next", to: "ex-dig" },
  { from: "ex-dig", kind: "next", to: "ex-make" },
  { from: "ex-dig", kind: "next", to: "ex-cert" },
  { from: "ex-make", kind: "next", to: "ex-seminar" },
  { from: "ex-cert", kind: "next", to: "ex-seminar" },
  // 能力形成・対人・協働能力
  { from: "collaboration-intro", kind: "next", to: "co-question" },
  { from: "co-question", kind: "next", to: "co-role" },
  { from: "co-question", kind: "next", to: "co-differ" },
  { from: "co-role", kind: "next", to: "co-finish" },
  { from: "co-differ", kind: "next", to: "co-finish" },
  // 能力形成・教養・知的能力
  { from: "intellect-intro", kind: "next", to: "in-outside" },
  { from: "in-outside", kind: "next", to: "in-book" },
  { from: "in-outside", kind: "next", to: "in-news" },
  { from: "in-book", kind: "next", to: "in-report" },
  { from: "in-news", kind: "next", to: "in-report" },
  // 社会接続・キャリア・社会理解
  { from: "career-intro", kind: "next", to: "ca-job" },
  { from: "ca-job", kind: "next", to: "ca-basics" },
  { from: "ca-job", kind: "next", to: "ca-listen" },
  { from: "ca-basics", kind: "next", to: "ca-intern" },
  { from: "ca-listen", kind: "next", to: "ca-intern" },
  // 社会接続・人脈・社会的資産
  { from: "network-intro", kind: "next", to: "ne-club" },
  { from: "ne-club", kind: "next", to: "ne-senior" },
  { from: "ne-club", kind: "next", to: "ne-teacher" },
  { from: "ne-senior", kind: "next", to: "ne-outside" },
  { from: "ne-teacher", kind: "next", to: "ne-outside" },
  // 自己形成・人生経験
  { from: "experience-intro", kind: "next", to: "li-solo" },
  { from: "li-solo", kind: "next", to: "li-challenge" },
  { from: "li-solo", kind: "next", to: "li-volunteer" },
  { from: "li-challenge", kind: "next", to: "li-abroad" },
  { from: "li-volunteer", kind: "next", to: "li-abroad" },
  // 自己形成・価値観・自己理解
  { from: "values-intro", kind: "next", to: "va-journal" },
  { from: "va-journal", kind: "next", to: "va-strength" },
  { from: "va-strength", kind: "next", to: "va-priority" },
];
