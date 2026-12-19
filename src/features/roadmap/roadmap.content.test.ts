import { String } from "effect";
import { describe, expect, it } from "vite-plus/test";
import { layoutGraph } from "./graph.ts";
import { CATEGORIES, EDGES, NODES, TRACKS } from "./roadmap.content.ts";

const ids = new Set(NODES.map((node) => node.id));
const below = (id: string) =>
  EDGES.filter((edge) => edge.from === id).map((edge) => edge.to);
const childrenOf = (id: string) => below(id).join(" ");
const titleOf = new Map(NODES.map((node) => [node.id, node.title]));
const modeOf = new Map(NODES.map((node) => [node.id, node.mode.kind]));
const labelOf = (id: string) => `${titleOf.get(id)} ${modeOf.get(id)}`;
/** Each item below `id` as its title and mode, with the items below it the same way. */
const groupsBelow = (id: string) =>
  below(id).map((group) => ({
    group: labelOf(group),
    steps: below(group).map(labelOf),
  }));
/** What `groupsBelow` gives for groups that are lessons over steps to mark progress on. */
const asLessonGroups = (
  groups: readonly (readonly [string, readonly string[]])[]
) =>
  groups.map(([group, steps]) => ({
    group: `${group} dialog`,
    steps: steps.map((step) => `${step} progress`),
  }));
const kindsInto = (id: string) =>
  EDGES.filter((edge) => edge.to === id).map((edge) => edge.kind);
const categoryOfTrack = new Map(
  TRACKS.map((track) => [track.id, track.category])
);
const categoryOfNode = new Map(NODES.map((node) => [node.id, node.category]));

describe("the roadmap content", () => {
  it("should split the map into ability, society and self when the categories are listed", () => {
    expect(CATEGORIES.map((category) => category.id)).toStrictEqual([
      "start",
      "ability",
      "society",
      "self",
    ]);
  });

  it("should open every track with one lesson when the heads are listed", () => {
    expect(
      TRACKS.filter((track) => track.id !== "start").map((track) =>
        NODES.filter((node) => node.track === track.id && node.tier === 1).map(
          (node) => node.mode.kind
        )
      )
    ).toStrictEqual(
      TRACKS.filter((track) => track.id !== "start").map(() => ["dialog"])
    );
  });

  it("should lead from the start to each track's head once, in the tracks' order, when the edges are listed", () => {
    const nodeById = new Map(NODES.map((node) => [node.id, node]));
    expect(
      EDGES.filter((edge) => edge.from === "start").map((edge) => {
        const target = nodeById.get(edge.to);
        return `${target?.track} ${target?.tier}`;
      })
    ).toStrictEqual(
      TRACKS.filter((track) => track.id !== "start").map(
        (track) => `${track.id} 1`
      )
    );
  });

  it("should list each category's tracks side by side when the tracks are listed, so each category's sector holds only its own", () => {
    const order = TRACKS.filter((track) => track.id !== "start").map(
      (track) => track.category
    );
    expect(
      order.filter((category, index) => category !== order[index - 1])
    ).toStrictEqual([...new Set(order)]);
  });

  it("should give every node its track's category when the nodes are listed", () => {
    expect(
      NODES.filter((node) => categoryOfTrack.get(node.track) !== node.category)
    ).toStrictEqual([]);
  });

  it("should lead every step outward when the edges are listed, so no loop locks its items for good", () => {
    const tierOf = new Map(NODES.map((node) => [node.id, node.tier]));
    expect(
      EDGES.filter(
        (edge) => (tierOf.get(edge.from) ?? 0) >= (tierOf.get(edge.to) ?? 0)
      ).map((edge) => `${edge.from} -> ${edge.to}`)
    ).toStrictEqual([]);
  });

  it("should join only nodes that exist when the edges are listed", () => {
    expect(
      EDGES.filter((edge) => !ids.has(edge.from) || !ids.has(edge.to))
    ).toStrictEqual([]);
  });

  it("should give every node but the start a step before it when the nodes are listed", () => {
    expect(
      NODES.filter(
        (node) =>
          node.id !== "start" && !EDGES.some((edge) => edge.to === node.id)
      ).map((node) => node.id)
    ).toStrictEqual([]);
  });

  it("should keep each step inside one category, but for the items shared on purpose across categories, when an edge leaves anywhere but the start", () => {
    expect(
      EDGES.filter(
        (edge) =>
          categoryOfNode.get(edge.from) !== "start" &&
          categoryOfNode.get(edge.from) !== categoryOfNode.get(edge.to)
      ).map((edge) => `${edge.from} -> ${edge.to}`)
    ).toStrictEqual(["nw-community -> te-community-students"]);
  });

  it("should give an item shared across categories a box in each parent's track when the real roadmap is laid out", () => {
    expect(
      layoutGraph(NODES, EDGES, TRACKS, CATEGORIES)
        .nodes.filter((box) => box.node.id === "te-community-students")
        .map((box) => box.track)
    ).toStrictEqual(["expertise", "network"]);
  });

  it("should give every item hung on a comb a comb of its own when it leads on to items in its track, since the map lays such items out on combs alone", () => {
    const nodeOf = new Map(NODES.map((node) => [node.id, node]));
    const hangsCombs = (id: string) =>
      (nodeOf.get(id)?.branches ?? "ring") !== "ring";
    expect(
      NODES.filter(
        (node) =>
          !hangsCombs(node.id) &&
          EDGES.some((edge) => edge.to === node.id && hangsCombs(edge.from)) &&
          below(node.id).some((next) => nodeOf.get(next)?.track === node.track)
      ).map((node) => node.id)
    ).toStrictEqual([]);
  });

  it("should give every line of a lesson its own text when the dialog items are listed, so each bubble keeps its own key", () => {
    expect(
      NODES.flatMap((node) => {
        if (node.mode.kind !== "dialog") {
          return [];
        }
        const { lines } = node.mode;
        return lines.filter((line, index) => lines.indexOf(line) !== index);
      })
    ).toStrictEqual([]);
  });

  it("should write each title once in 技術を学ぶ, but for groups whose items differ, when the track is listed", () => {
    const expertise = NODES.filter((node) => node.track === "expertise");
    expect(
      expertise.filter((node) =>
        expertise.some(
          (other) =>
            other !== node &&
            other.title === node.title &&
            (String.isEmpty(childrenOf(other.id)) ||
              childrenOf(other.id) === childrenOf(node.id))
        )
      )
    ).toStrictEqual([]);
  });

  it("should open the seven groups of 対人・協働能力 from its opening lesson, each group a lesson over its own steps, when the track is listed", () => {
    expect(groupsBelow("collaboration-intro")).toStrictEqual(
      asLessonGroups([
        [
          "相互理解",
          [
            "傾聴する",
            "相手に質問する",
            "相手の立場や背景を理解する",
            "自分と異なる価値観に触れる",
          ],
        ],
        [
          "言語化・伝達",
          [
            "自分の考えを言語化する",
            "技術的な内容を説明する",
            "相手の専門性に応じて説明する",
            "文章で情報を伝える",
            "人前で発表する",
          ],
        ],
        [
          "協働・チームワーク",
          [
            "共通の目的を理解する",
            "役割と責任を理解する",
            "他者に助けを求める",
            "他者の活動を支援する",
            "異なる専門性を持つ人と協働する",
          ],
        ],
        [
          "議論・合意形成",
          [
            "自分の意見と根拠を示す",
            "事実と意見を区別する",
            "異なる意見を比較する",
            "意見の対立を経験する",
            "合意形成・意思決定を行う",
          ],
        ],
        [
          "フィードバック",
          [
            "他者から評価を受ける",
            "他者にフィードバックを行う",
            "指摘の妥当性を考える",
            "フィードバックをもとに改善する",
          ],
        ],
        [
          "リーダーシップ・フォロワーシップ",
          [
            "自ら提案する",
            "他者を巻き込む",
            "意思決定に責任を持つ",
            "他者に仕事を任せる",
            "他者の意思決定を支援する",
            "チームの成長を支援する",
          ],
        ],
        [
          "信頼・責任",
          [
            "自分の能力と限界を伝える",
            "期待値を調整する",
            "問題や失敗を共有する",
            "約束や責任と向き合う",
            "自身の行動を振り返る",
          ],
        ],
      ])
    );
  });

  it("should open the nine groups of 教養・知的能力 from its opening lesson, each group a lesson over its own steps, when the track is listed", () => {
    expect(groupsBelow("intellect-intro")).toStrictEqual(
      asLessonGroups([
        [
          "論理的思考・推論",
          [
            "事実と解釈を区別する",
            "主張の前提と根拠を考える",
            "因果関係と相関関係を区別する",
            "自分の主張に対する反例を考える",
            "異なる推論方法を知る",
          ],
        ],
        [
          "問い・探究",
          [
            "日常の疑問を書き留める",
            "当たり前だと思っていることを疑う",
            "問いの前提を見直す",
            "一つの問いを時間をかけて調べる",
            "答えの出ない問いについて考える",
          ],
        ],
        [
          "情報リテラシー",
          [
            "一次情報に触れる",
            "情報の出典を確認する",
            "複数の情報源を比較する",
            "情報発信者の立場や利害を考える",
            "自身の認知バイアスについて知る",
          ],
        ],
        [
          "定量的思考",
          [
            "物事を数値で捉えてみる",
            "統計データを読み解く",
            "概算によって規模を推定する",
            "指標の妥当性を考える",
            "数値では捉えられない価値を考える",
          ],
        ],
        [
          "言語・読解",
          [
            "普段読まないジャンルの本を読む",
            "文章の背景や文脈を考える",
            "自分の知らない概念や言葉を調べる",
            "外国語の情報に触れる",
            "読んだ内容を自分の言葉で表現する",
          ],
        ],
        [
          "人文科学・社会科学",
          [
            "哲学・思想に触れる",
            "歴史に触れる",
            "経済学・経営学に触れる",
            "法律・政治・社会制度に触れる",
            "心理学・社会学に触れる",
            "現代の社会課題を調べる",
          ],
        ],
        [
          "自然科学",
          [
            "物理学に触れる",
            "化学・生物学に触れる",
            "地球科学・宇宙科学に触れる",
            "科学的な仮説検証の方法を知る",
            "科学の歴史や未解決問題を調べる",
          ],
        ],
        [
          "芸術・文化",
          [
            "美術館や博物館を訪れる",
            "文学・音楽・映像作品に触れる",
            "作品の時代背景や思想を調べる",
            "異なる文化や生活様式に触れる",
            "自分なりの表現活動をしてみる",
          ],
        ],
        [
          "倫理・価値判断",
          [
            "異なる倫理観について学ぶ",
            "技術が社会に与える影響を考える",
            "利害が対立する問題について考える",
            "合法性と倫理性の違いを考える",
            "自身の判断基準を振り返る",
          ],
        ],
      ])
    );
  });

  it("should open the eight groups of キャリア・社会理解 from its opening lesson, each group a lesson over its own steps, when the track is listed", () => {
    expect(groupsBelow("career-intro")).toStrictEqual(
      asLessonGroups([
        [
          "産業・業界理解",
          [
            "IT産業の構造を調べる",
            "異なる業界のビジネスモデルを知る",
            "産業における価値の流れを調べる",
            "IT以外の産業に触れる",
            "技術革新が産業に与える影響を考える",
          ],
        ],
        [
          "企業・組織理解",
          [
            "企業が利益を生み出す仕組みを知る",
            "企業の規模や成長段階による違いを知る",
            "組織構造と意思決定の仕組みを知る",
            "企業の文化や評価制度を調べる",
            "企業で働く人の話を聞く",
          ],
        ],
        [
          "労働市場・採用の仕組み",
          [
            "企業が人を採用する理由を考える",
            "人材の需要と供給について知る",
            "給与が決まる仕組みを知る",
            "新卒採用と中途採用の違いを知る",
            "技術革新による労働市場の変化を調べる",
          ],
        ],
        [
          "キャリア選択",
          [
            "さまざまな職種について調べる",
            "インターンシップを経験する",
            "自分が働く上で大切にしたいことを考える",
            "仕事内容と労働条件を比較する",
            "就職以外の選択肢について知る",
            "キャリア選択の可逆性を考える",
          ],
        ],
        [
          "自己提示・選考",
          [
            "自身の経験や成果を整理する",
            "履歴書・職務経歴書の書き方を知る",
            "ポートフォリオを作成する",
            "面接を経験する",
            "技術選考を経験する",
            "他者から自身の評価を聞く",
          ],
        ],
        [
          "就職活動の戦略",
          [
            "採用のスケジュールを把握する",
            "自身の選択基準を整理する",
            "複数の企業や選考に触れる",
            "選考結果やフィードバックを振り返る",
            "内定先の労働条件を比較する",
            "就職活動の終わり方を考える",
          ],
        ],
        [
          "長期的なキャリア形成",
          [
            "専門性と市場価値の違いを考える",
            "異なるキャリアを歩む人の話を聞く",
            "スペシャリストとマネジメントの違いを知る",
            "転職・独立・起業について知る",
            "キャリア選択を見直す機会を設ける",
          ],
        ],
        [
          "働くことと社会",
          [
            "労働と所得の関係を知る",
            "雇用形態や労働契約について学ぶ",
            "税金・社会保険・社会保障について学ぶ",
            "労働者の権利について知る",
            "仕事と生活の関係を考える",
            "経済的価値と社会的価値の違いを考える",
          ],
        ],
      ])
    );
  });

  it("should open the nine groups of 人生経験・自己形成 from its opening lesson, each group a lesson over its own steps, when the track is listed", () => {
    expect(groupsBelow("life-intro")).toStrictEqual(
      asLessonGroups([
        [
          "自己理解・自己認識",
          [
            "自分の優秀さを認識する",
            "自分の未熟さを認識する",
            "自分が悩んでいることを考える",
            "過去の自分を振り返る",
            "自分と他者を比較する理由を考える",
          ],
        ],
        [
          "価値観・人生観",
          [
            "価値とは何かを考える",
            "無価値に感じるものを振り返る",
            "楽観的虚無主義に触れる",
            "自分の中にあるべき論を考える",
            "自分なりの人生観を考える",
          ],
        ],
        [
          "感情・内面との向き合い方",
          [
            "自分の感情を言語化する",
            "冷笑と熱血について考える",
            "自分が抑圧しているものを考える",
            "シャドーという考え方に触れる",
            "自分の弱さと向き合う",
          ],
        ],
        [
          "他者との距離・敬意",
          [
            "他者を過度に恐れていないか考える",
            "他者に対する尊敬について考える",
            "苦手な人との関わり方を考える",
            "自分と他者の境界を考える",
          ],
        ],
        [
          "余裕・健康・生活",
          [
            "意識的に何もしない時間を作る",
            "自分の生活習慣を振り返る",
            "心身の状態に目を向ける",
            "逃げるという選択肢について考える",
            "自分にとっての余裕を考える",
          ],
        ],
        [
          "時間・挑戦・失敗",
          [
            "時間や年齢について考える",
            "自ら期限を設定する",
            "成功・失敗の判断基準を考える",
            "失敗した経験を振り返る",
            "何かを諦めるという選択を考える",
          ],
        ],
        [
          "好奇心・遊び",
          [
            "役に立たないことを楽しむ",
            "興味の赴くままに行動する",
            "新しい趣味を見つける",
            "子供の頃の興味を振り返る",
            "成果を求めず何かに没頭する",
          ],
        ],
        [
          "学生生活・青春",
          [
            "サークル・部活動に触れる",
            "学園祭・大学行事を楽しむ",
            "友人と食事をする",
            "友人と旅行・合宿をする",
            "仲間と何かに没頭する",
            "学生生活の思い出を残す",
          ],
        ],
        [
          "不安・期待・幸福",
          [
            "自分が不安に感じることを考える",
            "自分の期待値を振り返る",
            "日常の小さな喜びに目を向ける",
            "自分にとっての幸福を考える",
            "平穏な時間の価値を考える",
          ],
        ],
      ])
    );
  });

  it("should open the six groups of 人脈・社会的資産 from its opening lesson, each group a lesson over its own steps, when the track is listed", () => {
    expect(groupsBelow("network-intro")).toStrictEqual(
      asLessonGroups([
        [
          "人とのつながり",
          [
            "異なる世代の人と関わる",
            "異なる専門性を持つ人と関わる",
            "興味や価値観を共有する",
            "尊敬できる人を見つける",
            "既存の人間関係を大切にする",
          ],
        ],
        [
          "コミュニティ",
          [
            "学生コミュニティに参加する",
            "技術コミュニティに参加する",
            "オンラインコミュニティに参加する",
            "イベントに参加する",
            "イベントの運営に関わる",
            "自らコミュニティを立ち上げる",
          ],
        ],
        [
          "発信・アウトプット",
          [
            "SNSで発信する",
            "技術記事を書く",
            "成果物を公開する",
            "LT・技術登壇を経験する",
            "自身の考えや価値観を発信する",
            "他者の発信に反応する",
          ],
        ],
        [
          "社会的信用・認知",
          [
            "自身の活動を記録する",
            "自身の専門性を公開する",
            "ポートフォリオを公開する",
            "継続的に活動する",
            "自身に対する他者の認識を知る",
          ],
        ],
        [
          "機会の獲得・創出",
          [
            "興味のある活動を探す",
            "自ら機会を求める",
            "興味や希望を他者に伝える",
            "他者からの誘いに応じる",
            "自ら新しい活動を企画する",
            "人と人をつなぐ",
          ],
        ],
        [
          "他者・社会への還元",
          [
            "自身の知識を共有する",
            "他者の学習を支援する",
            "後輩の相談に乗る",
            "他者に機会を提供する",
            "OSS・コミュニティに貢献する",
            "自身が受けた支援を振り返る",
          ],
        ],
      ])
    );
  });

  it("should lead into an item listed under several parents by either edges alone, at least two of them, when the edges are listed", () => {
    expect(
      NODES.map((node) => kindsInto(node.id)).filter(
        (kinds) =>
          kinds.includes("either") &&
          (kinds.length < 2 || kinds.some((kind) => kind !== "either"))
      )
    ).toStrictEqual([]);
  });
});
