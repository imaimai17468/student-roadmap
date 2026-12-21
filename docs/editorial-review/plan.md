# #198 の編集計画

#197 の台帳（[ledger/](ledger/)）を基に、文章レッスン 360 本の重複を 47 のクラスターに分け、クラスターごとに各文章が担当する論点、ほかの文章に任せる論点、残す段落、処置案を決めた。改稿後の文章はこの計画に含めない。本文の差し替えと削除は #199〜#202 で、ChatGPT（執筆担当）とオーナーのレビューを経てから行う。

各 ID を改稿する段階は一つで、[status.md](status.md) の「段階」の列のとおりである。段階と判断の内訳は次のとおり。

| 段階 | 対象 | 維持 | 軽い編集 | 主張・構成の改稿 | 重複の調整候補 | 計 |
| --- | --- | --- | --- | --- | --- | --- |
| #199 | 技術分野の導入文 11 本 | 0 | 2 | 9 | 0 | 11 |
| #200 | [`tech-ai`](ledger/01-start-and-tech-paths.md#tech-ai--aiの扱い方) と `ai-*` のすべて | 30 | 16 | 0 | 6 | 52 |
| #201 | [`tech-explore`](ledger/01-start-and-tech-paths.md#tech-explore--探索駆動)、`te-*`、[`life-intro`](ledger/11-life.md#life-intro--自分の人生との向き合い方)、`lf-*` | 27 | 15 | 2 | 12 | 56 |
| #202 | 上記以外 | 139 | 72 | 7 | 23 | 241 |
| 計 | | 196 | 105 | 18 | 41 | 360 |

クラスターが複数の段階にまたがるときは、メンバーを持つ段階のうち最も早い段階が、この計画に書いた境界をクラスター全体に対して確定する。その段階は自分の担当の ID だけを直し、後の段階はその境界に合わせて自分の担当の ID を直す。

## 段階の順序と横断クラスターの扱い

- 段階は #199 → #200 → #201 → #202 の順に進める。#200 の対象は52本で、#198 の初期のハーネスと検証の二つのクラスターはすべて #200 の中で閉じる。
- クラスターの境界は、そのクラスターのメンバーを担当する段階のうち最も早い段階が確定する。各クラスターの「境界を決める文章」に、その段階と文章を書いた。境界を確定する段階は自分の担当の ID だけを改稿し、まだ担当でない ID の本文には手を入れない。後の段階は、確定した境界（担当する論点と任せる論点）に合わせて自分の担当の ID を改稿する。
- 境界を確定する段階で、この計画の境界と違う分け方が必要になったときは、改稿の前にこの計画を直し、オーナーの確認を得てから後の段階に引き継ぐ。
- 各 ID を改稿するのは一つの段階だけである（[status.md](status.md)）。前の段階で改稿した文章を後の段階でもう一度改稿しない。後の段階で前の段階の文章に問題を見つけたときは、本文を直さずに問題を記録してオーナーに渡す。
- 関連する文章への導線（#192 の関連）と重複の解消は別の作業として扱う。リンクを置いても、リンク先を読まなければ分からない文章にはしない。各文章は単独で読めるようにし、重複はリンクを足すことではなく、論点を担当する文章を決めて、担当しない文章の該当段落を短くすることで解消する。
- #127・#131・#132・#133・#136 で整理した配置と構成を巻き戻さない。この計画の処置案は、いまの地図上の親子と兄弟を前提にしている。
- 文章に求める役割は一つではない。技術の解説、設計思想、領域の導入、自己形成、学生生活、著者の思想のそれぞれに求めるものは [README.md](README.md) の「文章の役割ごとの尺度」にあり、各文章の役割は台帳の「文章の役割」と [status.md](status.md) にある。すべての文章に実用的な判断基準や行動を求めない。自己形成、学生生活、著者の思想の文章を改稿するときに、行動指針や短い結論を足さない。
- 削除、統合、ID・タイトル・ToDo・進捗と解放の変更は行わない。処置案の「短くする」「任せる」は、その文章の中の段落を短くすることを指し、文章そのものを削ることではない。

## 重複クラスター

各クラスターに、テーマ、メンバーと担当する段階、境界を決める文章、役割の表、意図した再登場と不要な反復の区別を書いた。表の「残す内容」は改稿でも残す段落で、処置案の判断の区分は台帳と同じである（維持の文章は、この計画では本文を変えない）。段落番号は各台帳の「現行本文」（`b0b7dac` 時点）のもので、改稿の前に現行の main と照らし直す。

| 番号 | テーマ | 境界を決める段階 |
| --- | --- | --- |
| C1 | ハーネス：環境・制約・手順 | #200 |
| C2 | 検証と評価 | #200 |
| C3 | 探索駆動の導入と子 | #201 |
| C4 | 学生生活と生活基盤の結論 | #201 |
| C5 | 議論と提案 | #202 |
| C6 | チーム開発と協働 | #202 |
| C7 | 市場・戦略・自己提示・評価・信用 | #202 |
| C8 | 指標と評価 | #200 |
| C9 | 共通化の判断 | #199 |
| C10 | AIを用いた学習と能力獲得 | #200 |
| C11 | エージェントと環境 | #200 |
| C12 | 開発プロセスと人の判断 | #200 |
| C13 | AIの安全と責任 | #200 |
| C14 | モデルの選択と利用環境 | #200 |
| C15 | モデルとシステムの能力 | #200 |
| C16 | 機械学習を使わない選択 | #202 |
| C17 | AIの時代に分野を学ぶ意味 | #199 |
| C18 | インフラ・バックエンド・セキュリティの導入と子 | #199 |
| C19 | 同時に更新される在庫と予約の例 | #199 |
| C20 | 結果が分からない通信 | #202 |
| C21 | 観測 | #202 |
| C22 | クラウドを使う理由 | #202 |
| C23 | 分析向けデータベース・指標・データ基盤 | #202 |
| C24 | データベースを足す運用負担 | #202 |
| C25 | ベンチマークとWebフレームワークの論点 | #202 |
| C26 | バックエンドの設計の留保 | #202 |
| C27 | ラベルと仕組み | #202 |
| C28 | 更新の予測と規律 | #202 |
| C29 | 抽象化を除いても残る問題 | #202 |
| C30 | 設計とアーキテクチャ | #202 |
| C31 | アクセシビリティ | #199 |
| C32 | UI/UXの導入と子 | #199 |
| C33 | ゲームの導入と子 | #199 |
| C34 | データ品質とAI | #199 |
| C35 | 技術ノードと設計思想の文章 | #202 |
| C36 | 自分を守る | #201 |
| C37 | 焦りと努力と自己定義 | #201 |
| C38 | 学生生活の親と子 | #201 |
| C39 | 寄り道と技術以外の経験 | #201 |
| C40 | 志向の見方と手段駆動 | #202 |
| C41 | 人とのつながりと機会 | #202 |
| C42 | 技術コミュニティ | #201 |
| C43 | 信用と信頼 | #202 |
| C44 | 言語化と書くこと | #202 |
| C45 | 若手の育成機会 | #200 |
| C46 | 生産性と報酬・価値 | #200 |
| C47 | 就職はマッチング | #202 |

### C1 ハーネス：環境・制約・手順

AIに仕事を委ねる環境の設計を、全体、反復する誤りへの対処、望ましい経路、目的と方法、制約と手順、強制力と例外、制約の維持費用に分ける。

- 構成: [`ai-harness`](ledger/02-ai-practice.md#ai-harness--ハーネスエンジニアリング)（#200）、[`ai-environment-over-prompt`](ledger/03-ai-harness-and-verification.md#ai-environment-over-prompt--プロンプトよりも環境を整える)（#200）、[`ai-shortest-path`](ledger/03-ai-harness-and-verification.md#ai-shortest-path--最短経路を正しい経路にする)（#200）、[`ai-goal-over-steps`](ledger/03-ai-harness-and-verification.md#ai-goal-over-steps--手順ではなく目的を伝える)（#200）、[`ai-constraints-vs-steps`](ledger/03-ai-harness-and-verification.md#ai-constraints-vs-steps--制約と手順は異なる)（#200）、[`ai-hard-soft-constraints`](ledger/03-ai-harness-and-verification.md#ai-hard-soft-constraints--hard-constraintssoft-constraints)（#200）、[`ai-fewer-constraints`](ledger/03-ai-harness-and-verification.md#ai-fewer-constraints--制約を増やしすぎない)（#200）、[`ai-adr`](ledger/03-ai-harness-and-verification.md#ai-adr--adrは何を残すためのものか)（#200）
- 境界を決める文章: `ai-harness`（#200）。全員が #200 の担当で、#200 が全体設計を基準に分担を確定する。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `ai-harness` | ツール・権限・実行環境・コードベース・検証機構を含む全体設計と、AIが自分で判断しても望ましい成果に着ける条件 | 個々の設計判断（子の各文章） | **6.**〜**8.**、**10.**〜**13.**。**11.** の子の予告は親の範囲として残す | 維持 |
| `ai-environment-over-prompt` | 同じ誤りが続くとき、指示違反以外の原因とフィードバックの設計を見て環境を変える | 指示を足し続ける導入（`ai-fewer-constraints`）、文章と構造の強制力の比較（`ai-hard-soft-constraints`）、画面を観測できるようにする例（[`ai-self-verification`](ledger/03-ai-harness-and-verification.md#ai-self-verification--aiが自身の成果を検証できるか)） | **11.**〜**16.**、**19.**〜**20.** | 重複の調整。**1.**〜**4.**・**7.**〜**10.**・**12.** を短くし、**11.**〜**16.** を中心にする |
| `ai-shortest-path` | 望ましい実装が最も簡単な実装になる設計と、逸脱をコード上で見えるようにすること | なし | 全体。特に **2.**〜**7.** の認可の例、**10.**〜**16.** | 維持（保護） |
| `ai-goal-over-steps` | 現在の問題、理由、解決した状態、犠牲にしてはいけないものを伝え、手段を委ねる | 実行順序を守る仕事（`ai-constraints-vs-steps`） | **3.**〜**9.** の表示速度の例、**11.** の四項目、**18.** | 軽い編集。**17.** を任せ、**19.**〜**20.** を **18.** で締め直す |
| `ai-constraints-vs-steps` | 手順が性質を保証する場合と過去の成功の再現にすぎない場合の区別、手順の遵守が目的より優先される危険 | 解法の余地を残す理由（`ai-goal-over-steps`）、能力が上がると手順が妨げになる指摘（`ai-fewer-constraints`） | **13.**〜**19.** | 重複の調整。**8.**〜**11.** を短くし、**1.**・**20.** の一般的な部分を整える |
| `ai-hard-soft-constraints` | 強制・委任・例外の境界と、制約で守られた範囲への信頼が守られていない範囲に広がる危険 | なし | **7.**〜**15.**、**22.**〜**23.** | 維持。**7.**〜**9.** との重なりは `ai-environment-over-prompt` の側で解消する |
| `ai-fewer-constraints` | 制約の維持費用・陳腐化・取り除く判断、能力不足を補う制約と性質を保証する制約の区別 | なし | 全体（**6.**〜**15.**、**18.**〜**20.**） | 維持。能力が上がると過去の制約が妨げになる論点の担当 |
| `ai-adr` | 判断の記録、事後的な正当化、モデルの進化に依存した判断の前提の残し方 | なし | 全体。特に **19.**、**30.**〜**33.** | 維持 |

意図した再登場：「指示を足すより環境を変える」という考えは `ai-harness` が述べ、子の文章はそれぞれの設計判断（`ai-shortest-path` の認可の例、`ai-hard-soft-constraints` の信頼の広がり）を加えるかぎり繰り返してよい。`ai-adr` **30.**〜**33.** と `ai-fewer-constraints` **8.**〜**11.** はどちらもモデルの進化に触れるが、前者は記録に残す前提、後者は制約を取り除く判断という別の理由を渡すので残す。不要な反復は、`ai-environment-over-prompt` **1.**〜**4.**（`ai-fewer-constraints` **1.**〜**3.** と同じ場面）と **7.**〜**10.**（`ai-hard-soft-constraints` **8.**〜**9.** と同じ対比）、`ai-constraints-vs-steps` **8.**〜**11.**、`ai-goal-over-steps` **17.** である。

### C2 検証と評価

成果物の正しさを確かめる仕組みを、事前の完了条件、全体像、修正のループ、証拠、基盤、独立性、成果物と仕組みの評価に分ける。

- 構成: [`ai-done-criteria`](ledger/03-ai-harness-and-verification.md#ai-done-criteria--完了条件を定義する)（#200）、[`ai-verification`](ledger/02-ai-practice.md#ai-verification--verification成果物の検証)（#200）、[`ai-self-verification`](ledger/03-ai-harness-and-verification.md#ai-self-verification--aiが自身の成果を検証できるか)（#200）、[`ai-verification-not-self-report`](ledger/03-ai-harness-and-verification.md#ai-verification-not-self-report--検証は自己申告ではない)（#200）、[`ai-verification-as-platform`](ledger/03-ai-harness-and-verification.md#ai-verification-as-platform--検証機構は開発基盤である)（#200）、[`ai-verification-independence`](ledger/03-ai-harness-and-verification.md#ai-verification-independence--検証機構の独立性)（#200）、[`ai-verification-vs-evaluation`](ledger/03-ai-harness-and-verification.md#ai-verification-vs-evaluation--検証と評価は異なる)（#200）、[`ai-evals`](ledger/02-ai-practice.md#ai-evals--evalsエージェントの評価)（#200）、[`ai-agent-vs-model`](ledger/03-ai-harness-and-verification.md#ai-agent-vs-model--モデルとエージェントの違い)（#200）
- 境界を決める文章: `ai-verification`（#200）。全員が #200 の担当。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `ai-done-criteria` | 実行前に観測可能な完了条件を利用者にとっての状態で定義する。探索段階の完了条件 | なし | 全体（**9.**、**13.**〜**18.**） | 維持 |
| `ai-verification` | 何で正しさを確かめるかの全体像。確かめたい性質と失敗の影響で手段と強さを選ぶ | 修正のループ、証拠、基盤、独立性（各子） | **7.**〜**14.**、**17.** | 維持 |
| `ai-self-verification` | 成果物を動かして観測し、差を見つけて直すループ。観測結果の判断と止める条件 | なし（テストの失敗から直す循環の説明はこの文章が持ち、`ai-agent-vs-model` が短くする） | **5.**〜**8.**、**13.**〜**15.** | 軽い編集。**13.**〜**15.** に原因に至れない場面や中断の条件の例を足し、**1.**〜**2.**・**18.** の一般論を整える |
| `ai-verification-not-self-report` | 完了報告と観測可能な証拠の区別、証拠が主張をどこまで支えるか | 複数のAIが同じ前提で確認しても保証にならないこと（`ai-verification-independence`） | **11.**〜**16.** | 軽い編集。**17.**〜**19.** を任せるか証拠の量と確認者の数の違いに絞り、**20.** を整理する |
| `ai-verification-as-platform` | 機能ごとに一から作っていた検証手段を、再利用できる基盤にする | なし（[`ai-human-bottleneck`](ledger/02-ai-practice.md#ai-human-bottleneck--人間をボトルネックにしない) **6.**〜**10.** との重なりは C12 でそちらが短くする） | **8.**、**13.** | 軽い編集。**9.**・**10.** の用語を初出で説明し、**22.**〜**23.** の締めの重なりを一つにする |
| `ai-verification-independence` | 実装を変える判断と正しさの基準を変える判断の分離 | なし | 全体。特に **8.**〜**12.**、**15.**〜**17.** | 維持（保護） |
| `ai-verification-vs-evaluation` | 今回の成果物を受け入れてよいかと、今後も委ねてよいかの区別 | なし | 全体 | 維持 |
| `ai-evals` | 複数のタスク・評価基準・比較条件を揃えて仕組みを比べる | 評価者の偏りの詳しい扱い（C8 の [`ai-question-metrics`](ledger/03-ai-harness-and-verification.md#ai-question-metrics--評価指標そのものを疑う)） | 全体 | 維持。**15.** の評価者の信頼性への一文は残す |
| `ai-agent-vs-model` | モデルとエージェントの定義と、失敗の原因の切り分け | テストを実行して直す繰り返しの説明（`ai-self-verification`）、環境が能力を左右するという結論（C11 の [`ai-harness`](ledger/02-ai-practice.md#ai-harness--ハーネスエンジニアリング)） | **1.**〜**3.**、**11.**〜**14.** | 軽い編集。**4.**〜**7.** を短くし、**14.** に具体的なツールの例を一つ足す |

意図した再登場：「検証できる範囲が委ねられる範囲を決める」は `ai-verification` が述べ、子は検証の対象や方法を変えて同じ考えを使ってよい。`ai-evals` **15.** と `ai-question-metrics` **21.**〜**23.** はどちらも評価する主体の信頼性に触れるが、前者は一文の注意、後者は偏りの具体例を持つので両方残す。不要な反復は、`ai-verification-not-self-report` **17.**〜**19.**（`ai-verification-independence` **15.**〜**17.** と同じ論点）、`ai-agent-vs-model` **4.**〜**7.**（`ai-self-verification` **9.**〜**12.** と同じ説明）である。

### C3 探索駆動の導入と子

探索する姿勢、世界の広さ、体験、興味の形成、学び方、他者の成果、他者の興味への便乗、専門性の外の経験を分ける（#201 の表）。

- 構成: [`tech-explore`](ledger/01-start-and-tech-paths.md#tech-explore--探索駆動)（#201）、[`te-world`](ledger/01-start-and-tech-paths.md#te-world--技術の世界を知る)（#201）、[`te-touch`](ledger/01-start-and-tech-paths.md#te-touch--技術に触れてみる)（#201）、[`te-interest`](ledger/01-start-and-tech-paths.md#te-interest--自分の興味関心を知る)（#201）、[`te-interest-ride`](ledger/01-start-and-tech-paths.md#te-interest-ride--他者の興味に便乗する)（#201）、[`te-start`](ledger/01-start-and-tech-paths.md#te-start--勉強の始め方)（#201）、[`te-works`](ledger/01-start-and-tech-paths.md#te-works--他者の成果に触れる)（#201）、[`te-beyond`](ledger/01-start-and-tech-paths.md#te-beyond--技術以外の世界に触れる)（#201）
- 境界を決める文章: `tech-explore`（#201）。全員が #201 の担当。[`te-community`](ledger/01-start-and-tech-paths.md#te-community--技術コミュニティに触れる) は C42 で扱う。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tech-explore` | 探索する姿勢全般。用意された選択肢を効率よく消化することではない探索 | 知らないものへの興味の難しさ（`te-interest-ride`）、道を決めるより世界を知る（`te-world`）、合わないと感じる経験（`te-touch`） | **6.** | 重複の調整。**3.**・**5.**・**8.**・**9.** を子に任せて短くし、**6.** を中心にする。**9.** の定型の締めを解消する |
| `te-world` | 自分が選べる世界を知る。知らない選択肢は選べない | なし | **2.**〜**4.** | 重複の調整。**5.**・**7.** の結論の重なりは親から外れるので、この文章が持つ。**3.** を領域ごとの違いが分かる例に広げ、**7.** の締めを解消する |
| `te-touch` | 調べるだけでなく、成果や挙動を体験して分かること | 手を動かして学び始める方法（`te-start`） | **1.**〜**2.** | 重複の調整。**3.** の合わない経験はこの文章が持つ。読むことと触ることで分かることの違いを具体にし、**6.**・**7.** を整える |
| `te-interest` | 興味を見つけることと、興味が形成される過程の違い | 他者を通じて興味が形成される経験（`te-interest-ride`）、興味が薄れること（[`lf-losing-interest`](ledger/11-life.md#lf-losing-interest--好きだったものを好きでなくなる)） | **7.** | 重複の調整。**1.**〜**6.** の一般論の往復を、見つけることと形成されることの違いを中心にした構成に組み直す |
| `te-interest-ride` | 他者の好きなものに便乗する経験 | なし | 全体（**3.**、**7.**〜**9.**、**11.**、**13.**） | 維持。**5.**〜**6.** は **7.** の理由として残し、重なりは親の側で解消する |
| `te-start` | 自分に合う学び方の発見 | なし | **5.**〜**12.**、**17.**〜**20.** | 軽い編集。**2.**〜**4.**・**15.**〜**16.** の類型の列挙を短くする |
| `te-works` | 他者の成果に触れたときの劣等感・焦燥と、複数のロールモデル | なし（C37 で [`lf-not-someone-yet`](ledger/11-life.md#lf-not-someone-yet--何者かになろうとしすぎない) の冒頭の焦りもこの文章に寄せる） | **3.**〜**5.**、**7.** | 軽い編集。**8.** の締めを整える |
| `te-beyond` | 専門性の外の経験そのもの、後から価値が見える経験、役に立たなくても楽しむこと | 寄り道を成長戦略にしないという思想の一般形（C39 の [`lf-aimless-value`](ledger/11-life.md#lf-aimless-value--目的のない時間の価値)） | **6.**〜**7.** | 主張・構成の改稿（C39） |

意図した再登場：「知らないものは選べない」「最短距離では得られない経験」は探索駆動の全体の思想で、`tech-explore` が姿勢として述べ、子はそれぞれの場面（世界、体験、他者の興味）で理由を加えるかぎり繰り返してよい。不要な反復は、`tech-explore` **3.**（`te-interest-ride` **6.** とほぼ同じ文）、**5.**（`te-touch` **3.**）、**8.**〜**9.**（`te-world` **5.**・**7.**）と、`te-interest` **1.**〜**2.**（`tech-explore` **3.**〜**4.**）である。親が子の結論を先に述べているので、子の側ではなく親の側を短くする。

### C4 学生生活と生活基盤の結論

学生生活と生活の文章が「将来のための手段であると同時に、人生それ自体でもある」という同じ結論で締めくくられている。結論を述べる文章を一つにし、ほかは固有の論点で締める。

- 構成: [`lf-campus`](ledger/11-life.md#lf-campus--学生生活青春)（#201）、[`lf-campus-time`](ledger/11-life.md#lf-campus-time--学生という時間)（#201）、[`lf-aimless-value`](ledger/11-life.md#lf-aimless-value--目的のない時間の価値)（#201）、[`lf-geek-and-youth`](ledger/11-life.md#lf-geek-and-youth--ギークであれ青春を楽しめ)（#201）、[`lf-livelihood`](ledger/11-life.md#lf-livelihood--生活基盤自立)（#201）、[`lf-sustaining-life`](ledger/11-life.md#lf-sustaining-life--生活を成立させるということ)（#201）、[`lf-family-and-independence`](ledger/11-life.md#lf-family-and-independence--家族との距離経済的な自立)（#201）、[`lf-slack`](ledger/11-life.md#lf-slack--余裕健康生活)（#201）、[`lf-happiness`](ledger/11-life.md#lf-happiness--不安期待幸福)（#201）
- 境界を決める文章: `lf-campus`（#201）。全員が #201 の担当。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `lf-campus` | 学生生活全体の入口。技術活動と青春の共存。学生生活を将来へも現在へも還元しないという結論 | 世間の青春を真似しなくてよいこと（`lf-geek-and-youth`） | **2.**〜**4.**、**8.** | 重複の調整。**8.** の結論をこのクラスターで述べる唯一の文章として残し、**5.** を短くする |
| `lf-campus-time` | 卒業や環境の変化で変わる時間と関係性、後悔の扱い | 自由な時間を持てない学生（[`lf-unequal-start`](ledger/11-life.md#lf-unequal-start--成長できる環境は平等ではない)）、学生生活の位置づけの結論（`lf-campus`） | **4.**〜**6.**、**14.**〜**18.** | 重複の調整。**19.**〜**20.**・**22.** を **6.** の論点で締め直し、**10.**〜**11.** を短くする |
| `lf-aimless-value` | 目的や生産性を問わない時間。寄り道を成長戦略として正当化しないこと | 休息の正当化（`lf-slack`）、学生生活の位置づけの結論（`lf-campus`） | **1.**〜**3.**、**19.**〜**20.**、**24.**、**28.** | 重複の調整。**21.**〜**23.** を短くし、**29.** を **28.** の論点で締める。**24.** の「何も生み出さなかった一日」はこの文章が持つ |
| `lf-geek-and-youth` | 技術への熱中と人と遊ぶことの共存、徹夜や合宿の具体的な文脈 | なし | 全体 | 維持。**17.**〜**19.** は **20.**〜**22.** の逆向きの留保と組み合わさるので残す |
| `lf-livelihood` | 生活基盤と自立の親。子にない **4.**〜**8.**・**11.**〜**12.** の論点 | 頼ってよいこと（`lf-family-and-independence`）、生活は成果のためではないという結論（`lf-slack`） | **4.**〜**8.**、**11.**〜**12.** | 軽い編集。**9.**〜**10.** を短くし、**15.** を除き、**16.** を **7.**〜**8.** に沿った締めにする |
| `lf-sustaining-life` | 自立と生活を維持する時間・お金・環境。見えない家事 | 休んでよいという許容（`lf-slack`）、学生生活の位置づけの結論（`lf-campus`） | **10.**〜**14.** | 重複の調整。**15.**〜**20.** を短くし、**10.**〜**14.** を中心に組み直して **24.** を置き換える |
| `lf-family-and-independence` | 家族と経済の状況の違い、支援を受けて集中すること、進路への反対や期待 | なし | 全体 | 維持。**18.**〜**20.** の重なりは `lf-livelihood` の側で解消する |
| `lf-slack` | 余裕や安心を成果の報酬にしない。休息と生活を成果より後に置かない | 環境から離れる話（C36 の [`lf-leave-unreasonable`](ledger/11-life.md#lf-leave-unreasonable--不合理な環境から離れる)） | **1.**、**3.**、**8.** | 重複の調整。**6.** を短くし、**7.** をこの文章の論点として **8.** に寄せる。題の「健康」に当たる段落がないことは改稿の段階で確かめる |
| `lf-happiness` | 平和を幸福として見ること、帳尻合わせ | 何も生み出さない一日を肯定すること（`lf-aimless-value`） | **6.**〜**10.** | 軽い編集。**5.** の期待値の調整を具体にし、**12.** を **6.**〜**10.** の論点で締める |

意図した再登場：将来と現在のどちらにも還元しないという思想は `lf-campus` が述べ、生活を成果の手段にしないという思想は `lf-slack` が述べる。ほかの文章は、それぞれの固有の論点（環境の変化、寄り道、見えない家事、家族と経済）から同じ思想に触れてよいが、締めの一文として同じ結論を置かない。不要な反復は、`lf-campus-time` **22.**、`lf-aimless-value` **29.**、`lf-sustaining-life` **24.**、`lf-livelihood` **16.** の締めと、`lf-aimless-value` **21.**〜**24.**・`lf-slack` **2.**〜**3.** の休息の正当化、`lf-sustaining-life` **15.**〜**20.**・`lf-slack` **4.**〜**6.**・`lf-livelihood` **13.**〜**14.** の許容の重なりである。

### C5 議論と提案

#198 の初期仮説の [`cw-point-to-proposal`](ledger/10-intellect-collaboration.md#cw-point-to-proposal--指摘から提案へ)／[`cw-right-vs-moving`](ledger/10-intellect-collaboration.md#cw-right-vs-moving--正しさと人を動かすこと)／[`tp-team`](ledger/01-start-and-tech-paths.md#tp-team--チーム開発) のうち、実際に重なるのは議論と合意形成の兄弟で、`tp-team` はこの二本と論点が重ならない（`tp-team` は C6）。

- 構成: [`cw-discuss`](ledger/10-intellect-collaboration.md#cw-discuss--議論合意形成)（#202）、`cw-right-vs-moving`（#202）、[`cw-why-opinions-differ`](ledger/10-intellect-collaboration.md#cw-why-opinions-differ--意見が異なる理由)（#202）、`cw-point-to-proposal`（#202）
- 境界を決める文章: `cw-right-vs-moving`（#202）。全員が #202 の担当で、この文章の分担を先に決めると残りの二本の直し方が決まる（台帳10）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `cw-discuss` | 合意形成が成り立つ条件。全員の一致まで議論を続けることが合理的とは限らない | なし | 全体 | 維持。子の `cw-why-opinions-differ` **15.**〜**18.** との重なりは子の側で解消する |
| `cw-right-vs-moving` | 正しさと、相手や組織の意思決定を進める能力の区別。相手が引き受ける負担、論理以外の要素、説得の悪用と取り下げてはいけない場合 | 意見の違いの原因の分析（`cw-why-opinions-differ`）、判断できる形の提案（`cw-point-to-proposal`）、議論に勝つことと現実を変えることの区別（`cw-discuss`） | **8.**、**10.**〜**14.** | 重複の調整。**3.**〜**5.** の例を既存システムの改善とほかの優先事項の対立以外の場面に替え、**4.**・**7.**・**16.** を短くし、**1.**・**17.** の定型を解消する |
| `cw-why-opinions-differ` | 立場ごとの関心の違いを分析する観点 | 誰が決めて責任を負うか、一致だけが目的ではない（`cw-discuss`） | **3.**〜**14.**（**3.** の大規模改修の例はこの文章が持つ） | 軽い編集。**15.**〜**18.** を短くする |
| `cw-point-to-proposal` | 指摘から代替案・負担・効果を示す提案への移り方。提案する側が引き受ける難しさ。解決策がなくても報告してよいこと | 意思決定しやすくなるという理由（`cw-right-vs-moving`）、専門家の観点（[`cw-listen-to-expertise`](ledger/10-intellect-collaboration.md#cw-listen-to-expertise--専門性に耳を傾ける)）、悪い知らせの報告（[`cw-bad-news`](ledger/10-intellect-collaboration.md#cw-bad-news--悪い知らせを伝えること受け取ること)） | **4.**〜**5.**、**8.**〜**14.** | 軽い編集。**4.**〜**7.** の例を提案まで続け、**7.** の重なりを短くし、**18.** の定型を解消する |

意図した再登場：「正しい指摘だけでは物事は動かない」という考えは三本に共通するが、原因の分析、説得の限界、提案の作り方という別の判断を渡すかぎり繰り返してよい。不要な反復は、三本が同じ種類の場面（既存システムの改修とほかの優先事項の対立）を例にしていること（`cw-right-vs-moving` **3.**、`cw-why-opinions-differ` **3.**、`cw-point-to-proposal` **4.**）と、`cw-why-opinions-differ` **15.**〜**18.**・`cw-right-vs-moving` **16.** が親の結論を言い直していることである。場面を替えるのは、分析に例を使う `cw-why-opinions-differ` と提案まで例を続ける `cw-point-to-proposal` ではなく、`cw-right-vs-moving` にする。

### C6 チーム開発と協働

[`tp-team`](ledger/01-start-and-tech-paths.md#tp-team--チーム開発) の共同制作の論点は、#198 の初期仮説にあった議論と提案の文章ではなく、対人・協働の入口と [`cw-team`](ledger/10-intellect-collaboration.md#cw-team--協働チームワーク) と重なっている（台帳10）。

- 構成: `tp-team`（#202）、[`collaboration-intro`](ledger/10-intellect-collaboration.md#collaboration-intro--他者との向き合い方)（#202）、`cw-team`（#202）、[`cw-lead`](ledger/10-intellect-collaboration.md#cw-lead--リーダーシップフォロワーシップ)（#202）
- 境界を決める文章: `tp-team`（#202）。全員が #202 の担当。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tp-team` | ソフトウェアを共同で作るときにだけ起きること。他者が理解し変更できるコード、共通の目的に向けた意思決定 | 技術的な判断の説明や専門性の理解（`collaboration-intro`）、自分が最も効率的に進めることがチームに最適とは限らない（`cw-team`） | **2.** | 重複の調整。**3.**〜**4.** を短くし、コードの共有やレビューなど共同制作に固有の制約と経験を中心にする。**6.** の定型を解消する |
| `collaboration-intro` | 技術力と対人能力を分けない立場、AIの時代にも協働に別の価値があること | なし | **2.**〜**3.**、**7.**、**9.** | 軽い編集。**10.** の締めを解消する |
| `cw-team` | チームワークの入口として、子の三本（任されること、役割の境界、期待のすり合わせ）へつなぐ | 共同制作に固有の制約（`tp-team`）、一人で背負わないこと（[`cw-entrusted-not-alone`](ledger/10-intellect-collaboration.md#cw-entrusted-not-alone--任されることと一人で解決すること)） | **3.**〜**4.** | 重複の調整。**3.**〜**4.** はこの文章が持ち、**5.** を子に任せ、**7.** の定型を解消する |
| `cw-lead` | リーダーシップと役職の区別 | 他者が能力を発揮できる状態を作ること（`cw-team`） | **1.**〜**3.** | 軽い編集。**4.** を短くし、場面を一つ足し、**8.** の定型を解消する |

意図した再登場：「自分が多く書くことだけが貢献ではない」は協働の思想として `cw-team` が述べ、`tp-team` は共同でコードを作る場面に限って触れてよい。不要な反復は、`tp-team` **3.**（`collaboration-intro` **3.**〜**5.** と同じ）と **4.**（`cw-team` **3.**〜**4.** とほぼ同じ）、`cw-lead` **4.** である。

### C7 市場・戦略・自己提示・評価・信用

就職と働くことを、市場の仕組み、就職活動の進め方、選考での自己提示、入社後の評価、信用に分ける。

- 構成: [`cr-market`](ledger/09-career-network.md#cr-market--労働市場採用の仕組み)（#202）、[`cr-strategy`](ledger/09-career-network.md#cr-strategy--就職活動の戦略)（#202）、[`cr-presenting`](ledger/09-career-network.md#cr-presenting--自己提示選考)（#202）、[`cr-being-evaluated`](ledger/09-career-network.md#cr-being-evaluated--企業から評価されるということ)（#202）、[`nw-credibility`](ledger/09-career-network.md#nw-credibility--社会的信用認知)（#202）、[`cw-align-expectations`](ledger/10-intellect-collaboration.md#cw-align-expectations--期待される役割をすり合わせる)（#202）
- 境界を決める文章: `cr-market`（#202）。全員が #202 の担当。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `cr-market` | なぜ企業が採用し、その需要が技術の変化でどう動くか。採用は育成への投資、代替・生産性・新しい需要の区別、労働供給 | 採用経路の違い（`cr-strategy`）、職業を移っても状況が改善するとは限らない（[`cr-choice`](ledger/09-career-network.md#cr-choice--キャリア選択)） | **1.**〜**3.**、**9.**〜**13.** | 重複の調整。**14.**〜**15.** を短くし（**4.**〜**5.** は C45 の企業の観点として残す）、**6.**〜**8.** の論点のずれを整え、需要の構造で締める。**16.** の定型を解消する |
| `cr-strategy` | 自分の現在地に応じた就職活動の進め方。強者と弱者の戦略、選考の結果から現在地を確かめる、立ち位置の定義。採用経路の説明 | 不採用を自分の価値の否定にしないこと（`cr-being-evaluated`）、就職はマッチングという結論（C47 の [`career-intro`](ledger/09-career-network.md#career-intro--社会との接続の仕方)） | **2.**〜**11.** | 重複の調整。**7.**〜**8.** の採用経路はこの文章が持つ。**12.**〜**16.** の同じ文の三回の繰り返しを **9.**〜**11.** の論点で締め直す |
| `cr-presenting` | 選考の場で能力を相手に理解できる形にすること。AIを使った成果物の説明 | 演じなくてよいこと（C43 の [`nw-unadorned-trust`](ledger/09-career-network.md#nw-unadorned-trust--飾らないことによって得られる信頼)）、マッチングの結論（`career-intro`） | **9.**、**11.**〜**13.**、**18.**〜**19.** | 軽い編集。**14.**〜**17.** を **7.**〜**10.** にまとめ、**21.**〜**22.** を **13.** か **20.** の論点で置き換える |
| `cr-being-evaluated` | 入社後の組織の評価。技術的な難しさと組織への価値、見えにくい貢献、伝えることは評価者への情報提供 | 期待のすり合わせ方（`cw-align-expectations`）、指標の代理性の理論（C8 の [`il-quant`](ledger/10-intellect-collaboration.md#il-quant--定量的思考)・[`ai-question-metrics`](ledger/03-ai-harness-and-verification.md#ai-question-metrics--評価指標そのものを疑う)） | **8.**〜**17.** | 軽い編集。**18.**〜**20.** を評価の食い違いとして一文で触れ、**3.**〜**7.** を **8.** の例へ短くつなぐ |
| `nw-credibility` | 認知の価値と、認知と信用の区別、活動の継続と休止、信用のために自分を縛らないこと | ふるまいによる信頼と演じなくてよいこと（`nw-unadorned-trust`・[`cw-trust`](ledger/10-intellect-collaboration.md#cw-trust--信頼責任)） | **1.**〜**5.**、**8.**〜**10.** | 重複の調整（C43）。**12.** の締めの向きを **4.**〜**8.** に揃える |
| `cw-align-expectations` | 期待される役割の事前のすり合わせ | なし | 全体 | 維持 |

意図した再登場：「評価は人間としての価値ではない」という立場は、選考（`cr-strategy`）と入社後（`cr-being-evaluated`）で場面が違うので両方に出てよい。`cr-presenting` **16.**〜**17.** と `cr-being-evaluated` **15.**〜**17.** は成果を伝えることを扱うが、選考と社内評価で場面が分かれている。不要な反復は、採用経路の説明（`cr-market` **14.**〜**15.** と `cr-strategy` **7.**〜**8.**）、`cr-being-evaluated` **18.**〜**20.**（`cw-align-expectations` **4.**〜**5.** とほぼ同じ例）、就職活動の文章の締めの重なり（C47）である。

### C8 指標と評価

#198 の初期仮説の「モデル評価／一般の測定／組織の評価／利用者行動の観察」の分担。#198 の表にある `il-metric-validity` は現行の ID に存在せず、一般の測定を扱うのは [`il-quant`](ledger/10-intellect-collaboration.md#il-quant--定量的思考) である（台帳06・10）。「モデル評価」をタイトルにする [`tm-ai-eval`](ledger/06-aiml-cs-security.md#tm-ai-eval--モデルの評価) と、範囲と期間の軸を持つ [`cr-whose-productivity`](ledger/09-career-network.md#cr-whose-productivity--誰のいつの生産性なのか) を加えた。

- 構成: [`ai-question-metrics`](ledger/03-ai-harness-and-verification.md#ai-question-metrics--評価指標そのものを疑う)（#200）、`tm-ai-eval`（#202）、`il-quant`（#202）、[`cr-being-evaluated`](ledger/09-career-network.md#cr-being-evaluated--企業から評価されるということ)（#202）、[`tm-ux-metrics`](ledger/08-embedded-uiux.md#tm-ux-metrics--指標は体験ではない)（#202）、[`tm-ux-friction`](ledger/08-embedded-uiux.md#tm-ux-friction--摩擦にも意味がある)（#202）、`cr-whose-productivity`（#202）
- 境界を決める文章: `ai-question-metrics`（#200）。#200 がこの表の境界を確定し、`ai-question-metrics` だけを改稿する。ほかは #202 で境界に合わせる。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `ai-question-metrics` | AIエージェントの評価での指標の偏り、一つの点数への集約、評価用タスクへの過適合、AIの評価者の偏り | コード行数で生産性を測る例（組織の評価は `cr-being-evaluated`）、あらゆる評価への一般化（`il-quant`）、機械学習モデルの評価（`tm-ai-eval`） | **6.**〜**9.**、**11.**〜**23.** | 重複の調整。**3.**〜**4.** をエージェントの評価の例に替え、**27.** の一般化を短くし、**24.**〜**26.** の型の締めを整える |
| `tm-ai-eval` | 機械学習モデルの評価に固有の落とし穴 | 指標の改善が目的になる問題（`ai-question-metrics`）、モデル単体とシステムの区別（C15 の [`ai-agent-vs-model`](ledger/03-ai-harness-and-verification.md#ai-agent-vs-model--モデルとエージェントの違い)）、単純な方法との比較（C16 の [`tm-ai-ml`](ledger/06-aiml-cs-security.md#tm-ai-ml--機械学習)） | **3.**〜**11.** | 重複の調整。**15.**〜**20.** を短くし、**21.** を本文の例に結びつけるか除く |
| `il-quant` | 一般の測定。数値で議論を具体にすること、限られた情報から不確実な現象を判断すること、数値が何を表し何を表さないか | エンジニアの能力をコード量で測る例（`cr-being-evaluated`）、AIエージェントでの指標の目的化（`ai-question-metrics`）、利用者の行動と体験の差（`tm-ux-metrics`） | **2.**〜**3.**、**4.**〜**5.**・**7.** の一般の形 | 重複の調整。**6.** の例を除き、**3.** を中心に厚くし、**8.** の定型を解消する |
| `cr-being-evaluated` | 組織の評価制度が見えにくい貢献を取りこぼすことと、それを伝えて補うこと | 指標の代理性の一般論（`il-quant`） | **11.**〜**17.** | 軽い編集（C7 と同時に扱う）。このクラスターでは本文を動かさない |
| `tm-ux-metrics` | 利用者行動の観察。行動と態度の指標、分母から消える離脱者、属性による平均の見え方、ランダム化比較実験の範囲、悪化させたくない性質の指標 | 指標と目的の一般論（`il-quant`）、学習サービスで完了を速める例（`tm-ux-friction`） | **2.**、**4.**〜**6.** | 重複の調整。**1.**・**7.** の一般化を絞り、**3.** を `tm-ux-friction` **6.** と重ならない例に替える |
| `tm-ux-friction` | 摩擦を残すか減らすかを、取り消せるか、誰のためかで判断する | なし | 全体（**6.** の学習サービスの例を含む） | 維持 |
| `cr-whose-productivity` | 誰の、いつの生産性かという範囲と期間の明示、何を評価の対象から外しているか | 指標の目的化そのもの（`ai-question-metrics`） | **3.**〜**9.**、**14.**〜**17.**、**20.** | 軽い編集（C45・C46 と同時に扱う）。このクラスターでは本文を動かさない |

意図した再登場：「指標は求める性質そのものではない」は `il-quant` が一般の形で述べ、ほかの文章はそれぞれの分野で指標と目的がずれる場面（エージェントの評価、機械学習の評価データ、利用者の離脱、組織の評価）を示すかぎり繰り返してよい。[`il-structural-problems`](ledger/10-intellect-collaboration.md#il-structural-problems--構造によって生まれる問題) **5.**〜**7.**、[`tm-ai-abstain`](ledger/06-aiml-cs-security.md#tm-ai-abstain--答えない能力)、[`tm-ai-what-changed`](ledger/06-aiml-cs-security.md#tm-ai-what-changed--学習で何が変わる)、[`tm-se-silent-alerts`](ledger/06-aiml-cs-security.md#tm-se-silent-alerts--沈黙は安全ではない) **5.** なども評価を題材にするが、行動を生む構造や各分野の判断を渡しているので、このクラスターに入れない。不要な反復は、コード量で能力を測る例が `ai-question-metrics` **3.**〜**4.** と `il-quant` **6.** にあり、組織の評価を担う `cr-being-evaluated` の領域に入っていること、`ai-question-metrics` **27.**・`tm-ux-metrics` **1.**・**7.** の一般化、`tm-ai-eval` **15.**（`ai-question-metrics` **9.** と同じ論点）、`tm-ux-metrics` **3.**（`tm-ux-friction` **6.** と同じ判断）である。

### C9 共通化の判断

#198 の初期仮説の「共有する変更理由、プラットフォーム差とコスト、設計全般」。台帳04・07とも、[`tm-fe-sharing`](ledger/04-means-and-frontend.md#tm-fe-sharing--共通化の罠)、[`tm-mo-why-share-code`](ledger/07-data-mobile-game.md#tm-mo-why-share-code--共通化の前提は変わる)、[`tc-design`](ledger/01-start-and-tech-paths.md#tc-design--ソフトウェア設計) は論点が重なっていないと判断している。この三本は統合や相互の言い直しで近づけない。調整が要るのは、共有の範囲を一般論で述べる [`tm-mo-cross`](ledger/07-data-mobile-game.md#tm-mo-cross--クロスプラットフォーム) と、#199 で改稿する [`tm-mobile`](ledger/04-means-and-frontend.md#tm-mobile--モバイルデスクトップ) **6.** である。

- 構成: `tm-mobile`（#199）、`tm-mo-cross`（#202）、`tm-mo-why-share-code`（#202）、`tm-fe-sharing`（#202）、`tc-design`（#202）、[`tc-placement-dependency-behavior`](ledger/01-start-and-tech-paths.md#tc-placement-dependency-behavior--配置依存関係振る舞い)（#202）、[`tm-ux-design-system`](ledger/08-embedded-uiux.md#tm-ux-design-system--デザインシステム)（#202）
- 境界を決める文章: `tm-mobile`（#199）。#199 は `tm-mobile` に共有の範囲の判断を持たせず、デバイスと生活の接点に絞る。この表の残りの境界は #202 がそのまま使う。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-mobile` | デバイスと生活の接点。通信、権限、OSのライフサイクル、入力や利用環境 | ネイティブとクロスプラットフォームの選び方（`tm-mo-cross`・`tm-mo-why-share-code`） | なし（#199 の改稿の対象） | 主張・構成の改稿（#199）。**6.** の一般論を持たせない |
| `tm-mo-cross` | 三種類の技術がそれぞれ何を抽象化しているか | どこを共有しどこを分けるか（`tm-mo-why-share-code`）、すべてを統一することが良い体験とは限らない（[`tm-mo-native-behavior`](ledger/07-data-mobile-game.md#tm-mo-native-behavior--ネイティブらしさとは)） | **2.** | 重複の調整。**3.**〜**4.** を短くし、**2.** と「何を抽象化しているか」で締め、**5.** の定型を解消する |
| `tm-mo-why-share-code` | 共通化を支える費用の前提が時間とともに変わること、コードではなく仕様と検証を共有する選択 | なし | 全体（**2.**〜**7.**） | 維持 |
| `tm-fe-sharing` | 一つのコードベースの中で、似ていることと同じ理由で変更されることを分ける | なし | 全体（**2.**、**4.**〜**6.**、**11.**〜**13.**） | 維持（保護） |
| `tc-design` | ソフトウェアを作り続けられる状態を作る設計全般 | なし | 全体 | 維持 |
| `tc-placement-dependency-behavior` | 配置・依存関係・振る舞いの三つの観点が独立していること | なし | 全体 | 維持 |
| `tm-ux-design-system` | UIの意味を共通化することと、変更できる人・例外・廃止の運用 | なし | 全体 | 維持 |

意図した再登場：`tm-fe-sharing` の「同じ理由で変更されるものを共通化する」は `tm-ux-design-system` と `tm-mo-why-share-code` にも思想として現れるが、前者はUIの意味と運用、後者はプラットフォーム間の費用の変化という別の判断を渡すので繰り返してよい。不要な反復は `tm-mo-cross` **3.**〜**4.** と `tm-mobile` **6.** の、共有の範囲を一般論で述べる段落だけである。

### C10 AIを用いた学習と能力獲得

AIを用いた学習の親と、答えと理解、能力獲得、肯定と摩擦の子、領域の親 [`ai-stance`](ledger/02-ai-practice.md#ai-stance--aiとの向き合い方)、比喩を問う [`ai-amplifier`](ledger/02-ai-practice.md#ai-amplifier--aiは増幅器なのか) の分担。

- 構成: `ai-stance`（#200）、[`ai-learning`](ledger/02-ai-practice.md#ai-learning--aiを用いた学習)（#200）、[`ai-answer-vs-understanding`](ledger/02-ai-practice.md#ai-answer-vs-understanding--答えを得ることと理解すること)（#200）、[`ai-keeping-growth`](ledger/02-ai-practice.md#ai-keeping-growth--能力獲得の機会を失わない)（#200）、[`ai-affirmation-friction`](ledger/02-ai-practice.md#ai-affirmation-friction--aiによる肯定と思考の摩擦)（#200）、`ai-amplifier`（#200）、[`ai-making`](ledger/02-ai-practice.md#ai-making--ai時代のものづくり)（#200）
- 境界を決める文章: `ai-keeping-growth`（#200）。能力獲得の論点はこの文章が担い、重なる段落はほかの文章の側で調整する（台帳02）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `ai-stance` | 領域の親としての定義と結論。設計・セキュリティ・テストを知っていればAIの成果を判断し権限を決め環境を作れること | 成果と能力の切り離し（`ai-keeping-growth`）、使い方を自分で決めてよいという許容（`ai-making`） | **4.**、**14.**、**21.**〜**23.** | 軽い編集。**6.**〜**12.** を予告にとどめ、**4.** から **13.**〜**15.**・**23.** につながる順に整え、**16.**〜**17.** の両論併記を整える |
| `ai-learning` | 最初の障壁が低くなったこと、作ってから理解する順序、これまで持てなかった興味を持つための道具 | 成果と能力の切り離し（`ai-stance`）、答えと理解（`ai-answer-vs-understanding`）、能力獲得（`ai-keeping-growth`） | **1.**〜**5.**、**12.**〜**16.**、**25.** | 重複の調整。**6.**〜**11.**・**19.**〜**21.**・**22.**〜**24.** を子への短い案内にする。行動指針を足さない |
| `ai-answer-vs-understanding` | 答えを得ることと理解することの区別と、理解が要る条件 | なし | 全体 | 維持 |
| `ai-keeping-growth` | 誰がどこで経験を失うか、AIの最短経路と人間の成長の対比 | なし | 全体（**4.**〜**8.**、**17.**〜**24.**） | 維持 |
| `ai-affirmation-friction` | AIの肯定で前提を疑わないまま深く考えた気になること | なし | 全体 | 維持 |
| `ai-amplifier` | 増幅器という比喩が説明できないもの（補完、誤りの増幅、増幅元の獲得） | なし | 全体（**17.**〜**19.** は **21.** の判断の前提として残す） | 維持 |
| `ai-making` | AIと作る喜び、作り方を自分で決めること | 希少性の話（C46 の [`ai-productivity-vs-value`](ledger/02-ai-practice.md#ai-productivity-vs-value--生産性と価値は異なる)） | **21.**〜**22.** | 軽い編集。**16.**〜**17.** を具体にするか短くし、**18.**〜**21.** の両論の流れを整え、**4.**〜**6.** を短くする |

意図した再登場：「成果と能力を切り離して考える」は `ai-keeping-growth` が具体的に担い、`ai-amplifier` は比喩の限界の一つとして、`ai-stance` は領域の前提として触れてよい。不要な反復は、`ai-learning` **6.**〜**11.**（`ai-stance` **6.**〜**12.**）・**19.**〜**21.**（`ai-answer-vs-understanding` **14.**〜**16.**）・**22.**〜**25.**（`ai-keeping-growth` **12.**〜**25.**）、`ai-stance` **6.**〜**12.**（`ai-keeping-growth` **1.**〜**11.**）と **18.**〜**20.**（`ai-making` **21.**〜**22.**）である。

### C11 エージェントと環境

「委ねるには環境が重要」という結論が、エージェントの親とハーネスに並んでいる。

- 構成: [`ai-agents`](ledger/02-ai-practice.md#ai-agents--エージェント開発環境)（#200）、[`ai-harness`](ledger/02-ai-practice.md#ai-harness--ハーネスエンジニアリング)（#200）、[`ai-agent-vs-model`](ledger/03-ai-harness-and-verification.md#ai-agent-vs-model--モデルとエージェントの違い)（#200）、[`ai-models`](ledger/02-ai-practice.md#ai-models--aiモデル利用環境)（#200）
- 境界を決める文章: `ai-harness`（#200）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `ai-agents` | 質問することと仕事を任せることの違い。調査・再現・変更・確認という試行錯誤の一連を委ねること。委ねる範囲で環境が変わること | 能力を発揮できる環境を整えること（`ai-harness`） | **3.**〜**5.**、**11.** | 重複の調整。**7.**〜**10.**・**12.** を短くし、子（`ai-agent-vs-model`、[`ai-coding-agent`](ledger/03-ai-harness-and-verification.md#ai-coding-agent--コーディングエージェント)、[`ai-ide`](ledger/03-ai-harness-and-verification.md#ai-ide--ai統合開発環境)）への案内に寄せる |
| `ai-harness` | 環境の全体設計 | なし | C1 と同じ | 維持 |
| `ai-agent-vs-model` | モデルとエージェントの定義、失敗の原因の切り分け | 環境が能力を左右するという結論（`ai-harness`） | **1.**〜**3.**、**11.**〜**12.** | 軽い編集（C2 と同時に扱う）。**8.**〜**10.** を短くする |
| `ai-models` | どこで実行し、時間・費用・品質をどう選ぶかが独立した設計上の選択であること | どのような情報や道具を与えるか（`ai-harness`） | **2.**、**7.** | 軽い編集（C14 と同時に扱う）。**6.** の各要素と子の文章を対応させる |

意図した再登場：環境の重要性は `ai-harness` が述べ、ほかの文章は自分の論点（働き方の特徴、定義、実行場所の選択）を示すための前提として一文で触れてよい。不要な反復は、`ai-agents` **7.**〜**10.**・**12.** と `ai-agent-vs-model` **8.**〜**10.** の、同じ結論を理由なしに繰り返す段落である。

### C12 開発プロセスと人の判断

並列化で人のレビューが詰まる問題と、その解き方を扱う文章の分担。

- 構成: [`ai-human-bottleneck`](ledger/02-ai-practice.md#ai-human-bottleneck--人間をボトルネックにしない)（#200）、[`ai-bottleneck`](ledger/03-ai-harness-and-verification.md#ai-bottleneck--ボトルネックはどこにあるのか)（#200）、[`ai-process`](ledger/02-ai-practice.md#ai-process--ai時代の開発プロセス)（#200）、[`ai-verification-as-platform`](ledger/03-ai-harness-and-verification.md#ai-verification-as-platform--検証機構は開発基盤である)（#200）、[`ai-risk-based-review`](ledger/02-ai-practice.md#ai-risk-based-review--リスクベースのレビュー)（#200）、[`ai-verification`](ledger/02-ai-practice.md#ai-verification--verification成果物の検証)（#200）
- 境界を決める文章: `ai-bottleneck`（#200）。台帳02は `ai-human-bottleneck` の重なりをこの文章を基準に調整するとしている。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `ai-human-bottleneck` | 判断のための情報と判断の分離、意図的な関与と仕組みの不十分さによる関与の区別 | レビューが詰まる指摘（`ai-bottleneck`）、人の確認を仕組みに置き換えること（`ai-verification-as-platform`・`ai-risk-based-review`）、育成が失われる理由（`ai-process`）、今の人の仕事が将来も人に残るとは限らない（`ai-bottleneck`） | **12.**〜**13.**、**18.**、**21.** | 重複の調整。**1.**〜**3.**・**6.**〜**10.**・**14.**〜**17.**・**19.**〜**20.** を短くし、人の判断の扱い方に寄せる |
| `ai-bottleneck` | 工程ごとの時間の計算と、次の制約の候補 | なし | 全体 | 維持 |
| `ai-process` | 工程が何を実現していたかを問い、作業と役割を分ける | なし | 全体 | 維持 |
| `ai-verification-as-platform` | 再利用できる検証基盤 | なし | C2 と同じ | 軽い編集（C2） |
| `ai-risk-based-review` | リスクの観点で人のレビューを集中させる | なし | 全体 | 維持 |
| `ai-verification` | 検証の全体像 | なし | C2 と同じ | 維持。**2.** は導入の一段落にとどまるので残す |

意図した再登場：「人の確認が制約になる」は `ai-bottleneck` が計算で示し、`ai-verification` **2.** は検証の導入として触れてよい。不要な反復は `ai-human-bottleneck` の前半と後半の大半で、固有の **12.**〜**13.**・**18.** 以外は兄弟と同じ論点である。

### C13 AIの安全と責任

- 構成: [`ai-safety`](ledger/02-ai-practice.md#ai-safety--aiの安全性責任)（#200）、[`ai-delegating-responsibility`](ledger/02-ai-practice.md#ai-delegating-responsibility--仕事を委ねることと責任を委ねること)（#200）
- 境界を決める文章: `ai-delegating-responsibility`（#200）。承認の形骸化と責任の要素を責任の側に置く。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `ai-safety` | 権限と実行環境の技術的な安全性 | 承認の形骸化（`ai-delegating-responsibility`） | 前半の技術的な安全性 | 軽い編集。**18.**〜**20.** を短くし、**24.**〜**26.** を前半と同じ具体度にするか範囲を絞る |
| `ai-delegating-responsibility` | 仕事を委ねることと責任を委ねることの区別、責任が人に残るから職業は安泰という結論まで切り離すこと | なし | **15.**〜**17.**、**21.**〜**22.** | 軽い編集。**24.**〜**27.** の否定の対句を整える |

意図した再登場はない。不要な反復は、`ai-safety` **18.**〜**20.** と `ai-delegating-responsibility` **15.**〜**17.**（承認の形骸化）、`ai-delegating-responsibility` **12.** と `ai-safety` **22.** である。

### C14 モデルの選択と利用環境

- 構成: [`ai-models`](ledger/02-ai-practice.md#ai-models--aiモデル利用環境)（#200）、[`ai-cloud`](ledger/02-ai-practice.md#ai-cloud--クラウドモデル)（#200）、[`ai-choice`](ledger/02-ai-practice.md#ai-choice--モデルの選択)（#200）、[`ai-choice-by-task`](ledger/02-ai-practice.md#ai-choice-by-task--モデルをタスク単位で評価する)（#200）、[`tm-ai-inference`](ledger/06-aiml-cs-security.md#tm-ai-inference--推論の最適化)（#202）
- 境界を決める文章: `ai-choice`（#200）。#200 がこの表の境界を確定し、`tm-ai-inference` は #202 で合わせる。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `ai-models` | 実行場所と時間・費用・品質の選択の入口 | モデルの能力と利用できる能力の区別（`ai-cloud`） | **2.**、**7.** | 軽い編集。**3.**〜**4.** を短くし、**9.** にクラウド・ローカル・APIで扱う問題の違いを一文ずつ添える |
| `ai-cloud` | クラウドのサービスに判断を委ねることの設計原則 | なし | **3.**〜**10.** | 軽い編集。**1.** の時点依存のモデル名を設計原則と分け、**11.** のつながりを補う |
| `ai-choice` | 継続利用のシステムでのモデル選択、推論量の調整と使い分けの費用 | 単価とやり直しの回数の数値例（`ai-choice-by-task`） | **3.**〜**4.**、**9.**〜**11.** | 軽い編集。**8.** を短くし、**9.**〜**11.** を具体にする |
| `ai-choice-by-task` | 一つの仕事を完了するのに要る資源で評価する | なし | 全体 | 維持 |
| `tm-ai-inference` | スループットと応答時間の違いなど推論の最適化 | 安いモデルでやり直しが増えると費用が高くなる（`ai-choice`・`ai-choice-by-task`） | **8.**〜**11.**、**19.** | 軽い編集。**16.**〜**18.** を短くし、**19.** の定義で終える |

意図した再登場はない。不要な反復は、`tm-ai-inference` **16.**〜**18.**（`ai-choice` **7.**〜**8.** とほぼ同じ）、`ai-choice` **8.**（`ai-choice-by-task` **10.**〜**12.** の抽象的な先取り）、`ai-cloud` **3.**〜**6.**（`ai-models` **2.**〜**4.**）である。

### C15 モデルとシステムの能力

- 構成: [`ai-agent-vs-model`](ledger/03-ai-harness-and-verification.md#ai-agent-vs-model--モデルとエージェントの違い)（#200）、[`tm-ai-genai`](ledger/06-aiml-cs-security.md#tm-ai-genai--生成ai)（#202）、[`tm-ai-eval`](ledger/06-aiml-cs-security.md#tm-ai-eval--モデルの評価)（#202）
- 境界を決める文章: `ai-agent-vs-model`（#200）。モデルとシステムの区別はこの文章が担う。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `ai-agent-vs-model` | モデルとエージェント（システム）の区別、失敗の原因の切り分け | なし | **1.**〜**3.**、**11.**〜**12.** | 軽い編集（C2） |
| `tm-ai-genai` | 生成AIの概念の説明、APIで触れられるという入口、生成AIを組み込む側の具体例 | モデルとシステムの区別の一般形（`ai-agent-vs-model`） | **2.**、**7.** | 重複の調整。**4.**〜**6.** を、組み込む側の具体例として持つ形に替えるか短くする。**3.** に場面を足し、**8.** の締めを整える |
| `tm-ai-eval` | 機械学習モデルの評価 | 生成AIの評価でのモデル単体とシステムの区別（`ai-agent-vs-model`） | **3.**〜**11.** | 重複の調整（C8）。**16.**〜**18.** を短くする |

意図した再登場：モデルの能力とシステムの能力の区別は AIの扱い方と手段駆動の両方で必要になるが、手段駆動の側では生成AIを組み込む具体的な場面を伴うかぎり繰り返してよい。不要な反復は、`tm-ai-genai` **4.**〜**6.** と `tm-ai-eval` **16.**〜**18.** の、例を持たない区別の言い直しである。

### C16 機械学習を使わない選択

- 構成: [`tm-ai-ml`](ledger/06-aiml-cs-security.md#tm-ai-ml--機械学習)（#202）、[`tm-ai-applied`](ledger/06-aiml-cs-security.md#tm-ai-applied--応用領域)（#202）、[`tm-ai-eval`](ledger/06-aiml-cs-security.md#tm-ai-eval--モデルの評価)（#202）、[`tm-ai-dl`](ledger/06-aiml-cs-security.md#tm-ai-dl--深層学習)（#202）
- 境界を決める文章: `tm-ai-ml`（#202）。台帳06が担当をこの文章に置いている。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-ai-ml` | 機械学習を使わない選択と単純な方法との比較。推測する必要のないものを推測させると不確実性を持ち込むこと | なし | **11.**〜**13.**、**18.** | 軽い編集。一文段落をまとめ、**17.**・**19.** を整理する |
| `tm-ai-applied` | 問題の表現 | 使うこと自体が目的になる問題と比較対象（`tm-ai-ml`） | **2.**〜**4.** | 軽い編集。**5.** を短くし、**7.** を **2.** に戻る締めにする |
| `tm-ai-eval` | 機械学習モデルの評価 | 単純な方法との比較（`tm-ai-ml`） | **3.**〜**11.** | 重複の調整（C8）。**19.**〜**20.** を短くする |
| `tm-ai-dl` | 設計の対象が移ったという捉え方 | 単純なモデルとの比較（`tm-ai-ml`） | **6.**〜**8.** | 軽い編集。**12.**〜**15.** を短くし、**16.**〜**20.** を既存モデルの失敗条件が判断を変える場面に替える |

意図した再登場はない。不要な反復は `tm-ai-applied` **5.**、`tm-ai-eval` **19.**〜**20.**、`tm-ai-dl` **14.** で、どれも `tm-ai-ml` **11.**〜**13.** と同じ論点である。

### C17 AIの時代に分野を学ぶ意味

- 構成: [`tm-ai`](ledger/04-means-and-frontend.md#tm-ai--ai機械学習)（#199）、[`tm-cs`](ledger/04-means-and-frontend.md#tm-cs--コンピュータサイエンス)（#199）、[`tech-means`](ledger/01-start-and-tech-paths.md#tech-means--手段駆動)（#202）
- 境界を決める文章: `tm-ai` と `tm-cs`（#199）。#199 は二本を同時に改稿する（台帳04）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-ai` | 学習・推論する能力をどう作り、測り、用途に適用するか。AIそのものを扱う分野として、AI自身によって研究や開発のあり方が変わること | 有用性だけで学ぶ理由を決めないという一般の思想（`tech-means`） | **6.** の三つの問い、**8.** | 主張・構成の改稿（#199）。学ぶ意味への応答を **8.** の分野固有の形に絞る |
| `tm-cs` | 何が計算可能で、どの程度の資源を要し、何を保証できるか。限界を明らかにする学問 | 有用性だけで判断しないという一般の思想（`tech-means`） | **4.**〜**5.** | 主張・構成の改稿（#199）。学ぶ意味への応答を、限界を知ることがAIの出力の限界を知ることにつながる、といった分野固有の形に絞る |
| `tech-means` | 知らなければ問題に気づけない（手段の知識から専門性が生まれる）。役に立つかを必要以上に気にしない | なし | **4.**〜**6.**、**10.**〜**14.** | 軽い編集（C40）。**12.**〜**14.** はこの文章が持つ |

意図した再登場：「有用性だけで学ぶ理由を決めない」は `tech-means` が手段駆動の思想として述べる。各分野の導入文が学ぶ意味への不安に答えるのは #199 が残すよう求める文脈なので、分野に固有の理由を伴うかぎり繰り返してよい。不要な反復は、`tm-ai` **3.**・**8.**〜**9.** と `tm-cs` **6.**〜**8.** が分野に固有の理由を加えずに同じ思想を述べている部分である。

### C18 インフラ・バックエンド・セキュリティの導入と子

隣り合う三つの導入文と、クラウドのセキュリティ・SREの子の分担。

- 構成: [`tm-infra`](ledger/04-means-and-frontend.md#tm-infra--インフラクラウド)（#199）、[`tm-backend`](ledger/04-means-and-frontend.md#tm-backend--バックエンド)（#199）、[`tm-security`](ledger/04-means-and-frontend.md#tm-security--セキュリティ)（#199）、[`tm-in-security`](ledger/05-backend-and-infra.md#tm-in-security--クラウドセキュリティ)（#202）、[`tm-se-risk`](ledger/06-aiml-cs-security.md#tm-se-risk--リスク脅威モデリング)（#202）、[`tm-se-human-error`](ledger/06-aiml-cs-security.md#tm-se-human-error--人は間違えるもの)（#202）、[`tm-se-secure-by-default`](ledger/06-aiml-cs-security.md#tm-se-secure-by-default--安全を利用者任せにしない)（#202）、[`tm-in-sre`](ledger/05-backend-and-infra.md#tm-in-sre--sre)（#202）
- 境界を決める文章: `tm-infra`・`tm-backend`・`tm-security`（#199）。#199 が三本の分担を同時に確定する。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-infra` | 変更や障害の中でサービスを安全に届け続ける。責任境界と設定。運用・観測・復旧を問いとして示す | 脅威の想定（`tm-security`）、正しい状態の維持（`tm-backend`）、復旧や障害の局所化の具体（設計思想の子と `tm-in-sre`） | **3.**〜**5.**、**7.** の論点 | 主張・構成の改稿（#199）。**4.** の責任境界を中心に、一つの障害の場面から構成し直す |
| `tm-backend` | 並行処理や失敗の中で業務のルールと正しい状態を維持する | 障害時の継続（`tm-infra`） | **4.** の在庫の例、**5.** | 主張・構成の改稿（#199）。C19 も参照 |
| `tm-security` | 何を誰から守るか。技術・業務・人間・運用の境界で脅威を考える | 身近な設定ミスや責任共有（`tm-infra`） | **3.** の想定外の使い方という見方 | 主張・構成の改稿（#199）。守る対象と攻撃者の想定から始める |
| `tm-in-security` | クラウドのAPIと権限。最小権限を影響範囲の設計として捉えること、AIに与える操作と記録、対策ごとの守備範囲 | 責任共有モデルと身近な問題が重大な被害になること（`tm-infra`）、個人の注意力に頼らない仕組み（`tm-se-human-error`・`tm-se-secure-by-default`） | **10.**、**16.**、**18.**〜**19.** | 重複の調整。**2.**〜**4.**・**11.**〜**14.** を短くし、**21.** の定型を解消する |
| `tm-se-risk` | 何を守り、何が起こりうるかを考える三つの問いと信頼境界 | リスクの許容の一般形（`tm-security`） | **1.**〜**2.** | 軽い編集。**2.** に信頼境界を引く例を足し、**3.** を親と重ならない形にする |
| `tm-se-human-error` | 人は間違えるという前提と、利用者を責めないこと | なし | 全体 | 維持 |
| `tm-se-secure-by-default` | 安全を利用者任せにしない提供者の設計 | なし | 全体 | 維持 |
| `tm-in-sre` | SLO・エラーバジェット・ポストモーテムの概説 | 復旧・障害の局所化・切り替えの部品の具体（C35 の設計思想の子） | **10.**、**12.**〜**13.**、**19.**〜**21.** | 軽い編集（C35）。**14.**〜**15.** は `tm-infra` **5.** と重なるが、概説はこの文章が持つ |

意図した再登場：インシデントの原因やリスクの許容は三つの導入文のどれにも関わるが、#199 で、インフラは責任境界と設定、セキュリティは脅威の想定、バックエンドは正しい状態と分ける。不要な反復は、`tm-in-security` **2.**〜**4.**・**11.**〜**12.**（`tm-infra` **3.**〜**4.** とほぼ同じ）、**13.**〜**14.**（セキュリティの二本の中心の主張）、`tm-security` **3.** と **7.** の言い直し、「〜を判断することも、重要な専門性の一つです」の同じ文型（`tm-infra` **7.**、`tm-security` **6.**、[`tm-embedded`](ledger/04-means-and-frontend.md#tm-embedded--組み込みハードウェア) **6.**）、`tm-se-risk` **3.**（`tm-security` **6.**）である。

### C19 同時に更新される在庫と予約の例

同時予約の例が、バックエンドの導入と三つの子で四回出る。

- 構成: [`tm-backend`](ledger/04-means-and-frontend.md#tm-backend--バックエンド)（#199）、[`tm-be-db`](ledger/05-backend-and-infra.md#tm-be-db--データベース)（#202）、[`tm-be-rdbms`](ledger/05-backend-and-infra.md#tm-be-rdbms--rdbms)（#202）、[`tm-be-constraints`](ledger/05-backend-and-infra.md#tm-be-constraints--制約を設計する)（#202）、[`tm-be-safety-liveness`](ledger/05-backend-and-infra.md#tm-be-safety-liveness--正しく進めるか)（#202）
- 境界を決める文章: `tm-backend`（#199）。#199 は在庫の例を残し、その場面で何が起こるかを示す（#199 の要件）。子の場面はこの表のとおり #202 で合わせる。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-backend` | 在庫が一つのときに複数人が同時に購入する場面で、正しい状態を保つ問題 | 制約の名前と保証（`tm-be-constraints`）、安全性と活性（`tm-be-safety-liveness`） | **4.**〜**5.** | 主張・構成の改稿（#199） |
| `tm-be-db` | データベースの親。アクセスの違いと、それぞれ異なる設計上の問いへの回答 | 同時書き込みで何を正しいとするか（`tm-backend`）、蓄積したデータの構造を変える費用（`tm-be-rdbms`） | **1.**、**3.**、**8.** | 軽い編集。**2.** の会議室の例を短くし、**5.** を短くする |
| `tm-be-rdbms` | 制約の例、データはコードより長く残ること | なし | **2.**〜**5.**、**14.**〜**18.** | 軽い編集。**19.** の締めを **18.** に寄せる |
| `tm-be-constraints` | 制約の名前を知ることと、何を保証しているかを説明できることの区別 | なし | **2.**、**5.**、**6.**、**8.** | 軽い編集。**3.** の出典の書き分けと **7.** 末尾の一文の整理（このクラスターでは場面を変えない） |
| `tm-be-safety-liveness` | 予約を受け付けないシステムでも二重予約の防止は満たせるという、安全性と活性の違い | なし | 全体 | 維持 |

意図した再登場：`tm-be-constraints` **2.**（31人目にボタンを表示しない）と `tm-be-safety-liveness` **2.**（予約を受け付けないシステム）は同じ形の場面だが、それぞれの主張がその場面に依存し、別の判断を渡すので残す。不要な反復は、`tm-be-db` **2.** が導入の `tm-backend` と同じ問いを別の場面で述べていることと、`tm-be-db` **5.**（`tm-be-rdbms` **14.**〜**18.**）である。

### C20 結果が分からない通信

- 構成: [`tm-in-network`](ledger/05-backend-and-infra.md#tm-in-network--ネットワーク)（#202）、[`tm-be-unknown-outcome`](ledger/05-backend-and-infra.md#tm-be-unknown-outcome--失敗したとは限らない)（#202）
- 境界を決める文章: `tm-be-unknown-outcome`（#202）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-in-network` | 抽象化されていることと仕組みがなくなったことの違い、層ごとの障害と切り分け | タイムアウトと再試行（`tm-be-unknown-outcome`） | **9.**〜**13.** | 重複の調整。**5.**〜**8.** を短くし、**14.** のAIの一般論を整える |
| `tm-be-unknown-outcome` | 再試行する危険としない危険、「同じパラメータ」と「同じ操作」の区別 | なし | 全体 | 維持（保護） |

意図した再登場はない。不要な反復は `tm-in-network` **5.**〜**8.** である。

### C21 観測

- 構成: [`tm-in-o11y`](ledger/05-backend-and-infra.md#tm-in-o11y--オブザーバビリティ)（#202）、[`tm-be-observability`](ledger/05-backend-and-infra.md#tm-be-observability--ログで何が分かる)（#202）
- 境界を決める文章: `tm-be-observability`（#202）。具体例と出典を持つこちらを担当として残す（台帳05）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-in-o11y` | 基本の三つの情報の役割分担、内部状態の監視と利用者が経験している問題の理解の違い | 未知の問いを立てる能力と記録の設計、集めすぎの費用（`tm-be-observability`） | **5.**〜**7.**、**12.**〜**13.** | 重複の調整。**8.**〜**11.**・**14.**〜**17.** を短くし、利用者から見た監視を中心にする |
| `tm-be-observability` | 少数の区分に集計しない記録で条件を調べられること、実装者の責任 | なし | 全体 | 維持 |

意図した再登場はない。不要な反復は `tm-in-o11y` **8.**〜**11.**・**14.**〜**17.** で、`tm-be-observability` **4.**〜**8.** と同じ論点を同じ順序で例なしに繰り返している。

### C22 クラウドを使う理由

- 構成: [`tm-in-cloud`](ledger/05-backend-and-infra.md#tm-in-cloud--クラウドサービス)（#202）、[`tm-in-cloud-reasons`](ledger/05-backend-and-infra.md#tm-in-cloud-reasons--クラウドに残る理由)（#202）
- 境界を決める文章: `tm-in-cloud-reasons`（#202）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-in-cloud` | クラウドの基本的な仕組みと、事業やものづくりの進め方の変化 | 時間による理由の変化と費用の評価（`tm-in-cloud-reasons`） | **4.**、**7.** | 重複の調整。**2.**〜**6.** を短くし、[`tm-in-components`](ledger/05-backend-and-infra.md#tm-in-components--クラウドの構成要素)・[`tm-in-hosting`](ledger/05-backend-and-infra.md#tm-in-hosting--ホスティングbaas) と重ならない具体例を足す |
| `tm-in-cloud-reasons` | 37signals の事例を成立条件と切り離して紹介し、一件あたりの費用で効率を確かめさせる | なし | 全体 | 維持 |

意図した再登場はない。不要な反復は `tm-in-cloud` **2.**〜**6.** である。

### C23 分析向けデータベース・指標・データ基盤

- 構成: [`tm-be-db-analytics`](ledger/05-backend-and-infra.md#tm-be-db-analytics--分析向けデータベース)（#202）、[`tm-de-semantic-metrics`](ledger/07-data-mobile-game.md#tm-de-semantic-metrics--指標に共通の意味を)（#202）、[`tm-de-platform`](ledger/07-data-mobile-game.md#tm-de-platform--データ基盤)（#202）、[`tm-de-open-formats`](ledger/07-data-mobile-game.md#tm-de-open-formats--オープン形式の限界)（#202）
- 境界を決める文章: `tm-de-semantic-metrics`（#202）。指標の意味はこの文章に任せる（台帳05・07）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-be-db-analytics` | 保存方法と利用方法の関係（行と列、分析用DBを入れて生まれる問題） | 指標の定義と、SQLを作れても何を集計するかは残ること（`tm-de-semantic-metrics`） | **6.**〜**8.**、**11.**〜**15.** | 重複の調整。**16.**〜**21.** を短くし、**22.** の締めを整える |
| `tm-de-semantic-metrics` | 指標の意味を集計の性質として定義する | なし | 全体 | 維持 |
| `tm-de-platform` | ウェアハウス・レイク・レイクハウスの選び方を、問い合わせ・鮮度・費用から決めること | 取引の記録と履歴の分析の違い（`tm-be-db-analytics`）、保存形式とメタデータ（`tm-de-open-formats`・[`tm-de-scale-of-compute`](ledger/07-data-mobile-game.md#tm-de-scale-of-compute--本当に分散が必要か)） | **3.** | 重複の調整。#202 が例に挙げるECサイトの取引の記録と購買履歴の集計の違いから、アクセスパターン・鮮度・費用・運用の判断に進む構成にする |
| `tm-de-open-formats` | 読み取れるファイルがあることと、整合した状態のテーブルを読み取れることの違い | なし | 全体 | 維持 |

意図した再登場：取引の記録と分析の違いは `tm-be-db-analytics` が詳しく述べ、`tm-de-platform` は基盤の選び方の出発点として触れてよい。不要な反復は `tm-be-db-analytics` **16.**〜**21.**、`tm-de-platform` **1.**・**2.** である。

### C24 データベースを足す運用負担

- 構成: [`tm-be-nosql`](ledger/05-backend-and-infra.md#tm-be-nosql--nosql)（#202）、[`tm-be-db-analytics`](ledger/05-backend-and-infra.md#tm-be-db-analytics--分析向けデータベース)（#202）、[`tm-be-db-search`](ledger/05-backend-and-infra.md#tm-be-db-search--検索ベクトルデータベース)（#202）
- 境界を決める文章: `tm-be-db-analytics`（#202）。分析用DBを入れることで生まれる問題（**11.**〜**15.**）をこの文章の担当として残す（台帳05）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-be-nosql` | 利点と代償、DBが保証していた性質をアプリケーションで保証する必要 | DBを足すほど運用が増えること（`tm-be-db-analytics`） | **7.**〜**9.**、**12.**〜**13.** | 軽い編集。**14.** に条件を示す例を一つ足し、**17.**〜**20.** を短くし、**21.** の締めを整える |
| `tm-be-db-analytics` | 分析用DBを入れることで生まれる問題 | なし | **11.**〜**15.** | 重複の調整（C23） |
| `tm-be-db-search` | 検索と生成を分けた評価、権限のない情報がAIへの入力に混ざる問題、専用DBを入れない判断 | なし | 全体 | 維持。**19.**〜**22.** は専用DBを入れない判断の具体として残す |

意図した再登場：`tm-be-db-search` **19.**〜**22.** は検索に固有の判断を伴うので残す。不要な反復は `tm-be-nosql` **17.**〜**20.** である。

### C25 ベンチマークとWebフレームワークの論点

- 構成: [`tm-be-performance`](ledger/05-backend-and-infra.md#tm-be-performance--速さは条件次第)（#202）、[`tm-be-js-runtime`](ledger/05-backend-and-infra.md#tm-be-js-runtime--javascriptランタイム)（#202）、[`tm-be-web-framework`](ledger/05-backend-and-infra.md#tm-be-web-framework--webフレームワークhttpライブラリ)（#202）、[`tm-be-lang`](ledger/05-backend-and-infra.md#tm-be-lang--プログラミング言語)（#202）、[`tm-be-layers-dip`](ledger/05-backend-and-infra.md#tm-be-layers-dip--レイヤーと依存性逆転)（#202）
- 境界を決める文章: `tm-be-performance`（#202）。ベンチマークの読み方はこの文章が最も具体的で、担当として残す（台帳05）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-be-performance` | 速さは条件次第。ベンチマークの読み方と待ち行列 | なし | 全体 | 維持 |
| `tm-be-js-runtime` | 言語と実行環境の区別、ランタイムが解決する問題との一致 | ベンチマークへの注意（`tm-be-performance`） | **2.**〜**3.**、**6.**〜**7.**、**15.** | 軽い編集。**11.**〜**14.** を短くし、**8.**・**10.** に具体例を入れ、**17.**〜**18.** を整える |
| `tm-be-web-framework` | 規約と自由、フレームワークが設計を制約する価値と制約しない責任、保証の区別 | ベンチマーク（`tm-be-performance`）、自作の経験（`tm-be-lang`）、層の名前と責務（`tm-be-layers-dip`） | **3.**〜**14.** | 重複の調整。**16.**・**18.**〜**24.** を任せ、規律と保証の区別に絞る |
| `tm-be-lang` | 言語を比べる観点、フレームワークの裏側を知るための自作 | なし | **2.**〜**4.** | 軽い編集。**2.** に観点で選択が変わる例を足す |
| `tm-be-layers-dip` | 層と依存性逆転 | なし | 全体 | 維持 |

意図した再登場はない。不要な反復は `tm-be-js-runtime` **11.**〜**14.** と `tm-be-web-framework` **18.**〜**21.**（ベンチマーク）、**22.**〜**24.**（`tm-be-lang` **3.**〜**4.**）、**16.**（`tm-be-layers-dip`）である。

### C26 バックエンドの設計の留保

- 構成: [`tm-be-architecture`](ledger/05-backend-and-infra.md#tm-be-architecture--バックエンドアーキテクチャ)（#202）、[`tm-be-ddd`](ledger/05-backend-and-infra.md#tm-be-ddd--ドメイン駆動設計ddd)（#202）、[`tm-be-monolith-distributed`](ledger/05-backend-and-infra.md#tm-be-monolith-distributed--モノリスと分散)（#202）
- 境界を決める文章: `tm-be-architecture`（#202）。親が一度だけ留保を述べる。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-be-architecture` | アーキテクチャの親。単純なものに複雑な設計は要らないという留保 | なし | 前半の具体例、**17.** の著者の断り | 軽い編集。**13.**〜**16.** を具体例のある判断にまとめる |
| `tm-be-ddd` | 考え方としてのDDD | 設計の一般的な留保（`tm-be-architecture`） | **3.**、**6.** | 軽い編集。**13.**〜**17.** の否定の連続と **20.**〜**21.** を整え、**22.** の呼び方を揃える |
| `tm-be-monolith-distributed` | 分けることで生まれる問題 | 設計の一般的な留保（`tm-be-architecture`） | **10.** の論点 | 軽い編集。注文と在庫を別のサービスにする、といった場面を一つ置き、**17.**〜**18.** を短くする |

意図した再登場はない。不要な反復は `tm-be-ddd` **15.**〜**16.** と `tm-be-monolith-distributed` **17.**〜**18.** で、`tm-be-architecture` **13.**〜**16.** と同じ留保である。

### C27 ラベルと仕組み

- 構成: [`tm-fe-mechanism`](ledger/04-means-and-frontend.md#tm-fe-mechanism--ラベルよりも仕組みを見る)（#202）、[`tm-fe-inside`](ledger/04-means-and-frontend.md#tm-fe-inside--技術の中身を見る)（#202）、[`tm-fe-ui`](ledger/04-means-and-frontend.md#tm-fe-ui--uiライブラリフレームワーク)（#202）
- 境界を決める文章: `tm-fe-mechanism`（#202）。基準を示す側として残す（台帳04）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-fe-mechanism` | 保証の深さの三段階（表現できない／実行時に保証／開発者が維持） | なし | 全体（**5.**、**8.**、**12.**） | 維持 |
| `tm-fe-inside` | 宣伝の言葉と計測の条件、技術の流行が大きく見える理由 | ラベルと実際の性質は別という一般形（`tm-fe-mechanism`）、互換性（`tm-fe-ui`） | **5.**、**13.** | 重複の調整。**1.**〜**10.** を計測の条件に絞り、**15.**〜**17.** の格言の連続を整える |
| `tm-fe-ui` | UIライブラリごとの状態と画面の考え方、コンポーネントを設計の境界として見ること | 実行モデルが同じとは限らないこと（`tm-fe-mechanism`） | **2.**、**4.**、**6.** | 軽い編集。**2.** の問いの一つにライブラリ間で答えが分かれる例を足す |

意図した再登場：「名称から性質は分からない」は `tm-fe-mechanism` が基準として述べ、ほかの文章は具体的な技術の比較で使うかぎり繰り返してよい。不要な反復は `tm-fe-inside` **1.**〜**10.** と `tm-fe-ui` **5.** である。

### C28 更新の予測と規律

- 構成: [`tm-fe-predict`](ledger/04-means-and-frontend.md#tm-fe-predict--更新を予測できるか)（#202）、[`tm-fe-reactive`](ledger/04-means-and-frontend.md#tm-fe-reactive--リアクティブでなくてもいい)（#202）、[`tm-fe-mechanism`](ledger/04-means-and-frontend.md#tm-fe-mechanism--ラベルよりも仕組みを見る)（#202）、[`tm-fe-a11y-structure`](ledger/04-means-and-frontend.md#tm-fe-a11y-structure--アクセシビリティを構造で担保する)（#202）
- 境界を決める文章: `tm-fe-predict`（#202）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-fe-predict` | 局所推論と逸脱の可視化（`any` の例） | 自動と明示の比較と責任の置き場所（`tm-fe-reactive`）、名称から判断できないこと（`tm-fe-mechanism`）、規律に頼らない仕組み（`tm-fe-a11y-structure`） | **4.**〜**8.**、**10.**〜**13.** | 重複の調整。**2.**〜**3.**・**7.**・**14.**〜**16.** を短くする |
| `tm-fe-reactive` | 更新の責任をどこに置くか | 局所推論（`tm-fe-predict`） | **10.**、**12.** | 軽い編集。**13.**〜**16.** を整え、**12.** か **10.** で終える（C29） |
| `tm-fe-mechanism` | 保証の深さ | なし | C27 と同じ | 維持 |
| `tm-fe-a11y-structure` | アクセシビリティを構造で担保する手段と、その境界の外の確認 | なし | 全体 | 維持 |

意図した再登場：「品質を個人の規律に頼らない」は `tm-fe-a11y-structure` がアクセシビリティの手段と境界まで示して述べ、[`ai-shortest-path`](ledger/03-ai-harness-and-verification.md#ai-shortest-path--最短経路を正しい経路にする) の論点の再登場としても新しい適用先を渡している。不要な反復は `tm-fe-predict` **2.**〜**3.**（`tm-fe-reactive` **9.**〜**10.**）、**7.**（`tm-fe-mechanism` **11.**）、**14.**〜**15.**（`tm-fe-a11y-structure` **1.**）である。

### C29 抽象化を除いても残る問題

- 構成: [`tm-fe-hypermedia`](ledger/04-means-and-frontend.md#tm-fe-hypermedia--htmlハイパーメディア中心の開発)（#202）、[`tm-fe-reactive`](ledger/04-means-and-frontend.md#tm-fe-reactive--リアクティブでなくてもいい)（#202）、[`tm-fe-selection`](ledger/04-means-and-frontend.md#tm-fe-selection--技術選定を目的にしない)（#202）
- 境界を決める文章: `tm-fe-hypermedia`（#202）。この結論は **19.** がこの文章の中心の主張である。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-fe-hypermedia` | Webの成り立ちと、抽象化を除いてもそれが解決していた問題は残ること | なし | **3.**〜**5.**、**19.**〜**20.** | 軽い編集。**11.**〜**18.** を **17.** の例を軸に縮め、**19.** を前に出す |
| `tm-fe-reactive` | 更新の責任の置き場所 | 抽象化を除いても問題は残るという結論（`tm-fe-hypermedia`） | **10.**、**12.** | 軽い編集。**16.** で終えない |
| `tm-fe-selection` | 技術選定を目的にしないこと、移行費用の内訳 | なし | **7.**、**12.**、**14.**〜**15.** | 軽い編集。**6.** に具体的な制約を一つ加えて **8.** の問いを具体にし、**9.**〜**11.** を縮める |

意図した再登場：`tm-fe-selection` **8.** は移行の判断の問いとして同じ考えを使っており、**6.** の例が具体になれば別の判断を渡す。不要な反復は `tm-fe-reactive` **16.** である。

### C30 設計とアーキテクチャ

- 構成: [`tech-common`](ledger/01-start-and-tech-paths.md#tech-common--共通技術)（#202）、[`tc-design`](ledger/01-start-and-tech-paths.md#tc-design--ソフトウェア設計)（#202）、[`tc-placement-dependency-behavior`](ledger/01-start-and-tech-paths.md#tc-placement-dependency-behavior--配置依存関係振る舞い)（#202）、[`tm-fe-architecture`](ledger/04-means-and-frontend.md#tm-fe-architecture--フロントエンドアーキテクチャ)（#202）、[`tm-fe-fvsa`](ledger/04-means-and-frontend.md#tm-fe-fvsa--functional-vertical-slice-architecture)（#202）
- 境界を決める文章: `tc-placement-dependency-behavior`（#202）。配置・依存・振る舞いの区別そのものはこの文章が担う。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tech-common` | 共通技術の入口 | 作ることと作り続けられる状態を作ることの区別（`tc-design`） | 入口としての位置づけ | 軽い編集。**3.** を子と重ならない形にし、**5.**・**8.** を整える |
| `tc-design` | 設計の費用と、AIにとっての依存関係の明確さ | なし | 全体 | 維持 |
| `tc-placement-dependency-behavior` | 三つの観点の独立 | なし | 全体 | 維持 |
| `tm-fe-architecture` | フロントエンドのフレームワークがアーキテクチャに与える影響 | 配置と依存の区別、水平と垂直の組み合わせ（`tc-placement-dependency-behavior`・`tc-design`）、具体的な組み合わせ（`tm-fe-fvsa`） | **5.**、**13.**〜**16.** | 重複の調整。**8.**〜**12.** を短くし、**13.**〜**16.** にどのフレームワークのどの仕組みかの例を足し、**17.**〜**19.** を整える |
| `tm-fe-fvsa` | 著者自身の設計の三原則と当て方 | 観点の独立（`tc-placement-dependency-behavior`） | **6.**〜**9.**、**16.** | 軽い編集。**10.**〜**11.** を短くし、**18.**〜**20.** の言い直しを一つにする |

意図した再登場はない。不要な反復は `tech-common` **3.**（`tc-design` **1.**）、`tm-fe-architecture` **8.**〜**12.**、`tm-fe-fvsa` **10.**〜**11.**（`tc-placement-dependency-behavior` **17.**）である。

### C31 アクセシビリティ

- 構成: [`tm-frontend`](ledger/04-means-and-frontend.md#tm-frontend--フロントエンド)（#199）、[`tm-fe-a11y`](ledger/04-means-and-frontend.md#tm-fe-a11y--webアクセシビリティ)（#202）、[`tm-ux-a11y`](ledger/08-embedded-uiux.md#tm-ux-a11y--アクセシビリティとインクルーシブデザイン)（#202）
- 境界を決める文章: `tm-frontend`（#199）。#199 は、AIで実装が容易になるほど良い実装を知る価値が生まれるという段落（**6.**）を、フロントエンドに固有の形で持つかどうかを決める。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-frontend` | 制御できない多様な環境で体験を届ける。職種と技術領域の区別。AIの時代の実装の価値 | アクセシビリティの品質としての扱い（`tm-fe-a11y`） | **1.**、**4.**、**7.** | 主張・構成の改稿（#199） |
| `tm-fe-a11y` | 機能があることと利用できることの違い、余裕があるときの善意ではないこと | AIの時代の実装の価値の一般形（`tm-frontend`）、当事者の参加（`tm-ux-a11y`） | **2.**〜**3.** | 軽い編集。**4.** を除くか、AIが生成した画面で起こりやすい問題に置き換える |
| `tm-ux-a11y` | 能力ではなく関係の問題として見ること、当事者の評価と意思決定への参加 | 機能があることと利用できることの違い（`tm-fe-a11y`） | **1.**〜**3.** | 軽い編集。当事者が評価に加わって初めて見つかった問題の例を一つ置き、**4.** の締めを整える |

意図した再登場はない。不要な反復は `tm-fe-a11y` **4.**（`tm-frontend` **6.** とほぼ同じ）である。

### C32 UI/UXの導入と子

- 構成: [`tm-uiux`](ledger/04-means-and-frontend.md#tm-uiux--uiux)（#199）、[`tm-ux-design-system`](ledger/08-embedded-uiux.md#tm-ux-design-system--デザインシステム)（#202）、[`tm-ux-research`](ledger/08-embedded-uiux.md#tm-ux-research--ユーザーリサーチ評価)（#202）、[`tm-ux-ui`](ledger/08-embedded-uiux.md#tm-ux-ui--uiデザイン)（#202）、[`tm-ux-design-output`](ledger/08-embedded-uiux.md#tm-ux-design-output--デザインは出力ではない)（#202）、[`tm-ux-service`](ledger/08-embedded-uiux.md#tm-ux-service--画面の外まで設計する)（#202）
- 境界を決める文章: `tm-uiux`（#199）。#199 は観察を中心に据え、デザインシステムとリサーチの詳細は子に任せる。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-uiux` | 利用者の認知と行動を観察し、目的の達成を支える | トーン＆マナーの共通化（`tm-ux-design-system`）、直感と調査（`tm-ux-research`） | **4.** のモーダルの例、**5.** | 主張・構成の改稿（#199）。**5.** を中心に観察の論点を加える |
| `tm-ux-design-system` | UIの意味の共通化と運用 | なし | 全体 | 維持 |
| `tm-ux-research` | 調査の判断基準 | なし | **3.** の判断基準 | 軽い編集。**3.** 末尾のアクセシビリティ評価の一文を整える |
| `tm-ux-ui` | UIの導入 | なし | 全体 | 維持 |
| `tm-ux-design-output` | 成果物とデザインの区別、進捗画面の例 | AIが画面を作れることとの区別（`tm-ux-ui`） | **3.** | 軽い編集。**7.** 二文目を明確にし、**4.** を本題に結びつけ、**8.** を `tm-ux-service` **7.** と違う形にする |
| `tm-ux-service` | サービスの設計 | なし | 全体 | 維持 |

意図した再登場はない。不要な反復は `tm-uiux` **2.**・**3.**（子の主題の先取り）と `tm-ux-design-output` **8.**（`tm-ux-service` **7.** と同じ形の締め）である。

### C33 ゲームの導入と子

- 構成: [`tm-game`](ledger/04-means-and-frontend.md#tm-game--ゲームグラフィックス)（#199）、[`tm-ga-engine`](ledger/07-data-mobile-game.md#tm-ga-engine--ゲームエンジンフレームワーク)（#202）、[`tm-ga-design`](ledger/07-data-mobile-game.md#tm-ga-design--ゲームの設計と実行)（#202）、[`tm-ga-lang`](ledger/07-data-mobile-game.md#tm-ga-lang--プログラミング言語)（#202）
- 境界を決める文章: `tm-game`（#199）。#199 はルール・時間・表現から体験を作るという入口に絞る。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-game` | ルール・時間・表現から人の体験や感情を作る。楽しさそのものの価値 | ゲームループとフレーム依存の具体（`tm-ga-design`）、エンジンに任せる判断（`tm-ga-engine`） | **4.** | 主張・構成の改稿（#199）。**5.** の有用性の段落で **4.** を打ち消さない |
| `tm-ga-engine` | 何をエンジンに任せ、何を自分で扱うか。エンジンを使わずに作る提案 | 技術的に高度でも面白いとは限らない（`tm-game`・`tm-ga-design`） | **4.**、**7.** | 主張・構成の改稿。**7.** の判断を中心に、任せた部分と自分で扱った部分の例を置く |
| `tm-ga-design` | ゲームの設計と実行、フレーム依存の例、どの課題を解くかを判断する能力 | なし | 全体 | 維持 |
| `tm-ga-lang` | 16.7ミリ秒の予算 | フレームレートに依存しない処理（`tm-ga-design`）、エンジンを使わずに作る提案（`tm-ga-engine`） | **2.**〜**4.** | 軽い編集。**5.**・**6.** を短くする |

意図した再登場：`tm-ga-design` **3.** の「簡単なルールでも面白いゲームは成立する」は判断の能力という結論の前提として使われているので残す。不要な反復は `tm-ga-engine` **5.**〜**6.** と `tm-ga-lang` **5.**・**6.** である。

### C34 データ品質とAI

- 構成: [`tm-data`](ledger/04-means-and-frontend.md#tm-data--データエンジニアリング)（#199）、[`tm-de-quality`](ledger/07-data-mobile-game.md#tm-de-quality--データ品質ガバナンス)（#202）
- 境界を決める文章: `tm-data`（#199）。#199 は「AIや分析の前提には信頼できるデータが要る」を **2.**・**4.**・**9.** から一か所にまとめる。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-data` | 現実の出来事を信頼できる情報として扱う。売上と注文日時の例。AIの前提としてのデータ | なし | **6.**〜**7.** | 軽い編集（#199） |
| `tm-de-quality` | 欠損値の二つの意味、利用しないことを決める能力 | AIはない情報を事実に変えられないという一般形（`tm-data`） | **1.**〜**2.** | 軽い編集。**3.** を除くか、AIの分析で欠損値の意味が取り違えられる場面として **1.** に結びつける |

意図した再登場はない。不要な反復は `tm-de-quality` **3.** と、`tm-data` の中の **2.**・**4.**・**9.** の三回の言い直しである。

### C35 技術ノードと設計思想の文章

技術ノードの導入として書かれた文章が、後から追加された設計思想の文章（#156〜#186）の論点を短い一般論で先取りしている組。どの組も、設計思想の文章を担当として残し、技術ノードの側を短くする。

- 構成: [`tm-mo-device-lifecycle`](ledger/07-data-mobile-game.md#tm-mo-device-lifecycle--デバイスapiライフサイクル)（#202）、[`tm-mo-local-data`](ledger/07-data-mobile-game.md#tm-mo-local-data--データは誰のもの)（#202）、[`tm-de-pipeline`](ledger/07-data-mobile-game.md#tm-de-pipeline--データパイプライン)（#202）、[`tm-de-delivering-data`](ledger/07-data-mobile-game.md#tm-de-delivering-data--データが届くまで)（#202）、[`tm-in-cicd`](ledger/05-backend-and-infra.md#tm-in-cicd--cicd)（#202）、[`tm-in-fail-small`](ledger/05-backend-and-infra.md#tm-in-fail-small--小さく失敗する)（#202）、[`tm-in-sre`](ledger/05-backend-and-infra.md#tm-in-sre--sre)（#202）、[`tm-in-components`](ledger/05-backend-and-infra.md#tm-in-components--クラウドの構成要素)（#202）、[`tm-in-hosting`](ledger/05-backend-and-infra.md#tm-in-hosting--ホスティングbaas)（#202）、[`tm-ai-mlops`](ledger/06-aiml-cs-security.md#tm-ai-mlops--mlops)（#202）、[`tm-ai-predict-vs-change`](ledger/06-aiml-cs-security.md#tm-ai-predict-vs-change--予測と介入)（#202）、[`tm-ai-framework`](ledger/06-aiml-cs-security.md#tm-ai-framework--学習フレームワーク)（#202）、[`tm-ai-compute-cost`](ledger/06-aiml-cs-security.md#tm-ai-compute-cost--演算だけが計算ではない)（#202）、[`tm-ai-math`](ledger/06-aiml-cs-security.md#tm-ai-math--数学的基礎)（#202）、[`tm-cs-algo-ds`](ledger/06-aiml-cs-security.md#tm-cs-algo-ds--アルゴリズムデータ構造)（#202）、[`tm-cs-meaning-of-optimal`](ledger/06-aiml-cs-security.md#tm-cs-meaning-of-optimal--何について最適か)（#202）、[`tm-cs-theory`](ledger/06-aiml-cs-security.md#tm-cs-theory--計算の原理)（#202）、[`tm-cs-limits-of-computation`](ledger/06-aiml-cs-security.md#tm-cs-limits-of-computation--計算の限界を探る)（#202）
- 境界を決める文章: 各組の設計思想の文章（#202）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `tm-mo-device-lifecycle` | 機能にアクセスできることといつでも使えることの違い、三つのデータの寿命 | オフライン同期で何を正とするか（`tm-mo-local-data`） | **2.**〜**3.** | 軽い編集。**4.** を短くし、**7.** を **3.** に結びつける |
| `tm-mo-local-data` | キャッシュとデータの所有の違い | なし | 全体 | 維持 |
| `tm-de-pipeline` | 処理を継続して成立させること | どのデータをどの時点のものとして届けるか（`tm-de-delivering-data`） | **2.** | 軽い編集。**2.** に再実行で売上が二倍になる、といった場面を一つ加え、**3.** を短くする |
| `tm-de-delivering-data` | 実行した単位と利用できるようにした単位のずれ | なし | 全体 | 維持 |
| `tm-in-cicd` | AIの段落を具体的な判断に着地させるCI/CD | 安全なデプロイ（`tm-in-fail-small`） | **15.**、**20.** | 軽い編集。**16.**〜**18.** を短くし、**21.** を整える |
| `tm-in-fail-small` | 障害を小さく抑える段階的な配布と自動中断 | なし | 全体 | 維持 |
| `tm-in-sre` | SREの概説 | 復旧と信頼性、切り替えの部品、障害の局所化（[`tm-in-recovery-reliability`](ledger/05-backend-and-infra.md#tm-in-recovery-reliability--復旧で終わらない)・[`tm-in-fewer-failover-parts`](ledger/05-backend-and-infra.md#tm-in-fewer-failover-parts--障害時に仕事を増やさない)・`tm-in-fail-small`） | **10.**、**12.**〜**13.**、**19.**〜**21.** | 軽い編集。**16.**〜**17.** を短くし、**25.**〜**26.** を一つにする |
| `tm-in-components` | 管理を委ねることと依存しなくなることの違い | 外部障害・重複配信・費用（`tm-in-hosting`） | **13.** の論点 | 軽い編集。**13.** を前の段落につなぎ、**14.**〜**15.** を短くする |
| `tm-in-hosting` | ホスティングの選択 | なし | 全体 | 維持 |
| `tm-ai-mlops` | 機械学習システムの運用に固有の判断 | 推薦のフィードバックループ（`tm-ai-predict-vs-change`）、データの変化（[`tm-ai-ml`](ledger/06-aiml-cs-security.md#tm-ai-ml--機械学習)） | **9.**、**13.**、**20.**〜**21.**、**23.**〜**24.** | 軽い編集。一文段落をまとめ、**16.**〜**18.** を短くし、**24.** で終える |
| `tm-ai-predict-vs-change` | 予測と介入、モデルが現実を変えること | なし | 全体 | 維持 |
| `tm-ai-framework` | フレームワークの導入 | 計算の費用の具体（`tm-ai-compute-cost`） | **6.** 以外 | 軽い編集。**4.** を短くし、**6.** を判断の基準が残る締めにする |
| `tm-ai-compute-cost` | GPUが速くても同じ割合で速くならないこと | なし | 全体 | 維持 |
| `tm-ai-math` | 実装できることと説明できることの違い | 評価指標の具体（C8 の [`tm-ai-eval`](ledger/06-aiml-cs-security.md#tm-ai-eval--モデルの評価)） | **5.** 後半 | 軽い編集。**4.** を短くし、**5.** の呼びかけを整える |
| `tm-cs-algo-ds` | アルゴリズムと効率 | 効率の定義（`tm-cs-meaning-of-optimal`） | **2.** | 軽い編集。**3.** に判断の例を置くか短くし、**4.** を **2.** に戻す |
| `tm-cs-meaning-of-optimal` | 最適の意味 | なし | 全体 | 維持 |
| `tm-cs-theory` | 計算理論の区別 | 限界の区別の事例（`tm-cs-limits-of-computation`） | **2.** | 軽い編集。**3.** の両論を整え、**4.** を **2.** に戻す |
| `tm-cs-limits-of-computation` | 計算の限界と研究の事例 | なし | 全体 | 維持 |

意図した再登場：技術ノードが設計思想の文章と同じ領域を扱うこと自体は配置どおりで、導入として一文で触れることは繰り返してよい。不要な反復は、技術ノードの側で例を持たずに同じ論点を述べている段落（表の処置案に挙げた段落）である。

### C36 自分を守る

#198 の候補にあった [`lf-family-and-independence`](ledger/11-life.md#lf-family-and-independence--家族との距離経済的な自立) は、[`lf-protect-self`](ledger/11-life.md#lf-protect-self--自分を守ること) とは重ならない。重なりは [`lf-livelihood`](ledger/11-life.md#lf-livelihood--生活基盤自立) **9.**〜**10.** との間にあるので C4 で扱う。

- 構成: `lf-protect-self`（#201）、[`lf-respect-not-obey`](ledger/11-life.md#lf-respect-not-obey--尊敬と服従は異なる)（#201）、[`lf-leave-unreasonable`](ledger/11-life.md#lf-leave-unreasonable--不合理な環境から離れる)（#201）、[`lf-self-and-other-blame`](ledger/11-life.md#lf-self-and-other-blame--自責と他責)（#201）、[`lf-slack`](ledger/11-life.md#lf-slack--余裕健康生活)（#201）
- 境界を決める文章: `lf-protect-self`（#201）。全員が #201 の担当。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `lf-protect-self` | 成長意欲の高い人ほど不利益を負荷と解釈すること、自分を守る文章群の入口 | 疑問を言えない人物と状況の列挙（`lf-respect-not-obey`）、構造的な問題と離れ方（`lf-leave-unreasonable`・`lf-self-and-other-blame`） | **5.**〜**7.** | 重複の調整。**2.**〜**4.**・**9.**〜**10.** を短くする |
| `lf-respect-not-obey` | 尊敬と服従の区別、尊敬される側への言及 | なし | 全体 | 維持 |
| `lf-leave-unreasonable` | 不合理な環境から離れる判断と見分け方 | なし | 全体 | 維持 |
| `lf-self-and-other-blame` | 改善の余地と原因の所在を分け、両極の仮説を手順にする | なし | 全体 | 維持 |
| `lf-slack` | 余裕を成果の報酬にしない | 環境から離れること（`lf-leave-unreasonable`） | C4 と同じ | 重複の調整（C4） |

意図した再登場：立場の差がある関係で不利益を自分の問題として引き受けないという思想は、自分を守る文章群とキャリアの [`cr-internship-and-labor`](ledger/09-career-network.md#cr-internship-and-labor--インターンシップと労働)・[`cr-choosing-environment`](ledger/09-career-network.md#cr-choosing-environment--働く環境を選ぶ) に共通するが、場面と判断基準が違うので繰り返してよい。不要な反復は `lf-protect-self` **2.**〜**4.**（`lf-respect-not-obey` **3.**〜**4.** と同じ列挙）と **9.**〜**10.**、`lf-slack` **6.** である。

### C37 焦りと努力と自己定義

- 構成: [`lf-not-someone-yet`](ledger/11-life.md#lf-not-someone-yet--何者かになろうとしすぎない)（#201）、[`te-works`](ledger/01-start-and-tech-paths.md#te-works--他者の成果に触れる)（#201）、[`lf-letting-go-effort`](ledger/11-life.md#lf-letting-go-effort--これまでの努力を手放す)（#201）、[`lf-unequal-start`](ledger/11-life.md#lf-unequal-start--成長できる環境は平等ではない)（#201）、[`life-intro`](ledger/11-life.md#life-intro--自分の人生との向き合い方)（#201）
- 境界を決める文章: `te-works`（#201）。#201 が他者の成果への劣等感と焦燥をこの文章に割り当てている。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `lf-not-someone-yet` | 承認欲求と、何者かになろうとしすぎないこと。夢と自己定義 | 同年代の成果を見て焦ること（`te-works`）、努力が無駄にならないかという問い（`lf-letting-go-effort`） | **7.**〜**15.**、**20.**〜**35.** の論点 | 重複の調整。**1.**〜**3.** を **7.** への入口として短くし、**32.**〜**33.** を短くする。三つの主題のつながりを補う |
| `te-works` | 他者の成果に触れたときの感情と、複数のロールモデル | なし | **2.**〜**5.**、**7.** | 軽い編集（C3） |
| `lf-letting-go-effort` | サンクコストと、回収されない努力があってよいこと | なし | 全体 | 維持 |
| `lf-unequal-start` | 成長できる環境が平等ではないこと | なし | 全体 | 維持（保護） |
| `life-intro` | 人生との向き合い方の入口。完了するためのものではない | 何者になるか（`lf-not-someone-yet`） | **10.** | 軽い編集。**11.**・**13.** の言い換えを整え、**4.**〜**5.** を短くする |

意図した再登場：`lf-unequal-start` **1.**〜**2.** の入りは `lf-not-someone-yet` と似るが、条件の不平等という別の主張に進むので残す。不要な反復は `lf-not-someone-yet` **1.**〜**3.**（`te-works` **2.**〜**3.**）と **32.**〜**33.** である。

### C38 学生生活の親と子

学生生活の下の親の文章が、子の論点や例を先取りしている三組。

- 構成: [`lf-campus-study`](ledger/11-life.md#lf-campus-study--学業との向き合い方)（#201）、[`lf-earning-credits`](ledger/11-life.md#lf-earning-credits--単位を取るということ)（#201）、[`lf-use-school`](ledger/11-life.md#lf-use-school--学校という環境を活用する)（#201）、[`lf-values`](ledger/11-life.md#lf-values--価値観人生観)（#201）、[`lf-campus-path`](ledger/11-life.md#lf-campus-path--進路の選択)（#201）、[`lf-going-on`](ledger/11-life.md#lf-going-on--進学するということ)（#201）、[`lf-changing-choice`](ledger/11-life.md#lf-changing-choice--選択を変えるということ)（#201）、[`lf-campus-friends`](ledger/11-life.md#lf-campus-friends--友人と居場所)（#201）、[`lf-friendships`](ledger/11-life.md#lf-friendships--友人との関わり方)（#201）、[`lf-clubs`](ledger/11-life.md#lf-clubs--サークルとの向き合い方)（#201）、[`lf-self`](ledger/11-life.md#lf-self--自己理解自己認識)（#201）
- 境界を決める文章: 各組の子（`lf-earning-credits`、`lf-going-on`、`lf-friendships`）（#201）。全員が #201 の担当。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `lf-campus-study` | 自分だけなら選ばなかった知識に出会えること | 制度の話（`lf-earning-credits`）、無価値だと感じることと価値がないことの区別（`lf-values`） | **6.**〜**8.** | 主張・構成の改稿。**9.**〜**17.** の往復を見直し、**13.**〜**14.** を子に任せる |
| `lf-earning-credits` | 単位を取ることの区別と、最小限の時間で単位を取る選択 | なし | 全体 | 維持 |
| `lf-use-school` | 学校の使い方 | 専門外の学び（`lf-campus-study`） | **18.**〜**19.** の論点 | 軽い編集。**18.**〜**19.** を具体にし、**12.**〜**17.** を短くし、**23.**〜**24.** を整える |
| `lf-values` | 価値観の変化、「べき」の列挙、楽観的虚無主義 | なし | **3.**、**4.**、**6.**、**8.** | 軽い編集。**6.** の中身と著者がとる理由を補う。**4.** はこの文章が持つ |
| `lf-campus-path` | 比較できない選択、望むことを別の理由で正当化しなくてよいこと | 機会費用（`lf-going-on`）、一度の選択がすべてを決めない（`lf-changing-choice`） | **3.**〜**5.**、**11.** | 軽い編集。**9.**・**12.**〜**17.** を短くする |
| `lf-going-on` | 進学で得られる経験とその条件 | なし | 全体 | 維持 |
| `lf-changing-choice` | 選択を変えること | なし | 全体 | 維持 |
| `lf-campus-friends` | 同質な集団の価値観、関係を分けて持つこと | 成長や刺激を求めない関係の価値（`lf-friendships`・`lf-clubs`） | **4.**〜**8.**、**12.**〜**14.** | 軽い編集。**9.**〜**11.**・**20.** を短くする |
| `lf-friendships` | 友人は能力を高めるために存在するのではないこと、劣等感、疎遠になること | なし | 全体 | 維持。**13.**〜**14.** は文脈があるので残す |
| `lf-clubs` | サークルの具体例と、何者でもない自分が誰かと過ごせる場所 | 後から専門性につながるがそのために行わない（C39 の [`lf-aimless-value`](ledger/11-life.md#lf-aimless-value--目的のない時間の価値)） | **9.**〜**12.**、**29.** | 軽い編集（C39）。**16.**〜**19.** を短くし、「一方で」の折り返しを整理する |
| `lf-self` | 優秀さを認識すること、名付けで狭い人物像に押し込めること | なし | **1.**〜**3.**、**10.** | 軽い編集。**4.**（`lf-friendships` **14.** とほぼ同じ文）は `lf-friendships` の文脈に任せ、前半と後半のつながりを補う |

意図した再登場：親が子への入口として子の主題に一文で触れることは繰り返してよい。不要な反復は、`lf-campus-study` **12.**（`lf-values` **4.**）と **13.**〜**14.**、`lf-campus-path` **9.**・**12.**〜**14.**、`lf-campus-friends` **9.**〜**11.**・**20.**、`lf-self` **4.** である。

### C39 寄り道と技術以外の経験

- 構成: [`te-beyond`](ledger/01-start-and-tech-paths.md#te-beyond--技術以外の世界に触れる)（#201）、[`lf-aimless-value`](ledger/11-life.md#lf-aimless-value--目的のない時間の価値)（#201）、[`lf-clubs`](ledger/11-life.md#lf-clubs--サークルとの向き合い方)（#201）
- 境界を決める文章: `lf-aimless-value`（#201）。寄り道を成長戦略として正当化しないと最もはっきり述べている（**19.**〜**20.**）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `te-beyond` | 技術以外の世界に触れる経験そのもの、後から意味が変わる経験、役に立たなくても楽しんだ時間 | 目的のない時間の一般形（`lf-aimless-value`） | **6.**〜**7.** | 主張・構成の改稿。**1.**・**8.**・**9.** の成長の枠を外し、主張から組み直す。#201 の読み返した本の例は方向の参考で、差し替えの強制ではない |
| `lf-aimless-value` | 目的や生産性を問わない時間 | なし | C4 と同じ | 重複の調整（C4） |
| `lf-clubs` | サークルという場所 | 後から専門性につながるがそのために行わない（`lf-aimless-value`） | C38 と同じ | 軽い編集（C38） |

意図した再登場：「役に立たなくても価値がある」は、探索駆動では技術以外の世界に触れる経験として、学生生活では目的のない時間として、別の場面と理由で述べてよい。不要な反復は `lf-clubs` **16.**〜**19.** と、現行の `te-beyond` が成長の手段として経験を正当化している枠（**1.**・**8.**・**9.**）である。

### C40 志向の見方と手段駆動

- 構成: [`expertise-intro`](ledger/01-start-and-tech-paths.md#expertise-intro--志向の見方)（#202）、[`tech-means`](ledger/01-start-and-tech-paths.md#tech-means--手段駆動)（#202）、[`tech-purpose`](ledger/01-start-and-tech-paths.md#tech-purpose--目的駆動)（#202）、[`tp-solve`](ledger/01-start-and-tech-paths.md#tp-solve--課題解決業務効率化)（#202）
- 境界を決める文章: `expertise-intro`（#202）。志向は目的駆動・手段駆動・探索駆動の三つで、[`tech-ai`](ledger/01-start-and-tech-paths.md#tech-ai--aiの扱い方)（AIの扱い方）と [`tech-common`](ledger/01-start-and-tech-paths.md#tech-common--共通技術)（共通技術）は三つの志向に横断する領域であり、志向ではない。親は三つの志向の関係と、専門性をもとに提案するには手段の知識が要るという著者の主張（**5.**）を持ち、使い道のない経験の理由（**7.**）を子に任せる。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `expertise-intro` | 三つの志向（目的駆動、手段駆動、探索駆動）の関係と、どれを起点にしても優劣はないこと。「目的から逆算」への異論。専門性をもとに物事を前に進めるには実現可能な手段を知っている必要があるという著者の主張 | 手段から目的が生まれる例と、役に立つかを気にしない理由（`tech-means`）、目的が変わってよい（`tech-purpose`） | **1.**〜**3.**、**5.** | 重複の調整。**4.**・**7.** を短くし、探索駆動の位置づけを補い、**8.** の締めを整える。**5.** は残す。`tech-ai`・`tech-common` を志向として並べない |
| `tech-means` | 知らなければ問題に気づけない。手段から目的が生まれる。役に立つかを必要以上に気にしない | なし | **4.**〜**15.** | 軽い編集。**15.** を **6.** の主張に寄せた締めにする |
| `tech-purpose` | 目的駆動の定義、例、利点、固執しなくてよい理由 | なし | **1.**〜**6.** | 軽い編集。**7.** の締めを解消する |
| `tp-solve` | 一つの作業を観察し、不便の場所を特定し、変える・変えないを決める。なくした作業が担っていた役割 | 専門性で解決方法を提案できる（`tech-means`） | **5.**〜**6.** | 主張・構成の改稿。**3.** を短くし、観察から判断に進む構成に組み直す |

意図した再登場：「手段から目的が生まれる」は `tech-means` が述べ、`tp-solve` が専門性に触れるのは課題解決の場面の前提としてなら繰り返してよい。`expertise-intro` **5.** と `tech-means` **7.** は同じ論点だが、親では三つの志向に優劣がないとする根拠として、子では手段駆動の例とともに展開されるので、意図した再登場として両方に残す。不要な反復は `expertise-intro` **4.**・**7.**（`tech-means` **7.**〜**9.**・**12.**〜**14.**）、`tech-purpose` **4.**（`expertise-intro` **4.**）、`tp-solve` **3.** である。

### C41 人とのつながりと機会

- 構成: [`network-intro`](ledger/09-career-network.md#network-intro--人とのつながり方)（#202）、[`nw-ties`](ledger/09-career-network.md#nw-ties--人とのつながり)（#202）、[`nw-opportunity`](ledger/09-career-network.md#nw-opportunity--機会の獲得創出)（#202）、[`nw-community`](ledger/09-career-network.md#nw-community--コミュニティ)（#202）、[`nw-output`](ledger/09-career-network.md#nw-output--発信アウトプット)（#202）、[`nw-give-back`](ledger/09-career-network.md#nw-give-back--他者社会への還元)（#202）
- 境界を決める文章: `network-intro`（#202）。人を手段にしないという立場を述べる親。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `network-intro` | 人との関係をキャリアや成長の手段としてだけ捉えないという著者の立場 | なし | 全体（**4.**〜**6.**） | 維持 |
| `nw-ties` | 関係の多様性と、この文章にしかない **9.**・**10.** の観察 | 機会が生まれることと目的として関わることの区別（`network-intro`） | **1.**〜**10.** | 軽い編集。**11.**〜**12.** を **10.** の論点で締め直す |
| `nw-opportunity` | 機会に適しているかを自分だけで判断せず、相手に判断してもらってよいこと | 機会を作ること（`nw-community`）、興味を伝えて生まれる機会（`nw-output`） | **5.** | 主張・構成の改稿。**5.** を中心に、具体的な場面とともに組み立て直す |
| `nw-community` | コミュニティの障壁が生まれる仕組み、作る側の視点 | なし | 全体（**11.**〜**13.**） | 維持 |
| `nw-output` | 発信への反応で起きる変化 | 初心者の発信の価値（`nw-give-back`）、知名度（C43 の [`nw-fame-vs-ability`](ledger/09-career-network.md#nw-fame-vs-ability--知名度と能力は異なる)） | **7.**〜**10.**、**15.**〜**16.** | 軽い編集。**11.**・**13.** を整理し、**7.**〜**10.** を中心に並べ直す。**14.** は [`nw-credibility`](ledger/09-career-network.md#nw-credibility--社会的信用認知) **10.** と重なるので短くする |
| `nw-give-back` | 支援の仕方の基準、感謝の形、義務にしないこと。初心者の疑問も価値のある情報であること | なし | **5.**〜**8.** | 軽い編集。**9.** と **10.** を一つにする |

意図した再登場：人を手段にしないという思想は `network-intro` が述べ、子はそれぞれの場面（関係の多様性、コミュニティ、還元）で理由を加えるかぎり繰り返してよい。初心者の経験に価値があるという考えは、`nw-give-back` **5.** が還元として、C42 の [`te-community`](ledger/01-start-and-tech-paths.md#te-community--技術コミュニティに触れる) **4.** が参加の入口として持ち、どちらも残す。不要な反復は、`nw-ties` **11.**〜**12.**（`network-intro` **4.**〜**6.**）、`nw-opportunity` **3.**・**8.**〜**9.**、`nw-output` **13.**〜**14.** である。

### C42 技術コミュニティ

- 構成: [`te-community`](ledger/01-start-and-tech-paths.md#te-community--技術コミュニティに触れる)（#201）、[`nw-community`](ledger/09-career-network.md#nw-community--コミュニティ)（#202）、[`nw-community-festival`](ledger/09-career-network.md#nw-community-festival--技術コミュニティというお祭り)（#202）
- 境界を決める文章: `te-community`（#201）。#201 は `te-community` を学び始めの段階でコミュニティに出会う入口に寄せ、知識の共有は `nw-community`、語り合うこと自体の価値は `nw-community-festival` に任せる。二本は #202 の担当で、どちらも維持なので本文は変えない。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `te-community` | 学び始めたばかりの人がコミュニティに出会う入口。分からない状態で参加すること | 知識や経験の共有、一人では得られない情報（`nw-community`）、メリットのためだけに捉えない、語り合うこと自体の価値（`nw-community-festival`） | **4.** | 重複の調整。**1.**〜**3.**・**5.**〜**6.** を短くし、探索の段階で触れることに固有の論点に寄せる |
| `nw-community` | 障壁が生まれる仕組みと作る側の視点 | なし | 全体 | 維持 |
| `nw-community-festival` | 技術コミュニティをお祭りとして楽しむという価値観 | なし | 全体 | 維持 |

意図した再登場：コミュニティを手段にしないという思想は `nw-community-festival` が述べ、`te-community` は探索の入口として一文で触れてよい。不要な反復は `te-community` **1.**〜**3.**（`nw-community` **1.**〜**3.**）と **5.**〜**6.**（`nw-community-festival` **2.**・**4.**〜**6.**）である。

### C43 信用と信頼

- 構成: [`nw-credibility`](ledger/09-career-network.md#nw-credibility--社会的信用認知)（#202）、[`nw-fame-vs-ability`](ledger/09-career-network.md#nw-fame-vs-ability--知名度と能力は異なる)（#202）、[`nw-unadorned-trust`](ledger/09-career-network.md#nw-unadorned-trust--飾らないことによって得られる信頼)（#202）、[`cw-trust`](ledger/10-intellect-collaboration.md#cw-trust--信頼責任)（#202）、[`cw-bad-news`](ledger/10-intellect-collaboration.md#cw-bad-news--悪い知らせを伝えること受け取ること)（#202）、[`cr-presenting`](ledger/09-career-network.md#cr-presenting--自己提示選考)（#202）
- 境界を決める文章: `nw-credibility`（#202）。親は認知と信用を区別する入口と、継続と休止に絞る（台帳09）。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `nw-credibility` | 能力は知られなければ機会にならないこと、認知と信用の区別、活動を休んでよいこと、信用のために自分を縛らないこと | 誠実なふるまいによる信用と演じなくてよいこと（`nw-unadorned-trust`・`cw-trust`） | **1.**〜**5.**、**8.**〜**10.** | 重複の調整。**7.**・**11.** を短くし、**12.** を **4.**〜**8.** の主張に揃えて締める |
| `nw-fame-vs-ability` | 知名度と能力の違い、学生の観測範囲、権威と主張の区別、三つの区別 | 知名度や自己提示の価値（`nw-credibility`） | **3.**〜**8.**、**12.**、**14.**〜**15.** | 軽い編集。**9.**〜**11.** を短くし、**16.**〜**17.** の言い直しを整える |
| `nw-unadorned-trust` | 飾らないことによる信頼、言い訳になる場合の線引き | なし | 全体 | 維持 |
| `cw-trust` | 他者が適切に判断できると期待してもらうという信頼の捉え方、不確実なことを不確実なまま共有する能力 | 遅延の報告の例（`cw-bad-news`）、一人で背負わないこと（[`cw-entrusted-not-alone`](ledger/10-intellect-collaboration.md#cw-entrusted-not-alone--任されることと一人で解決すること)） | **5.**、**7.** | 軽い編集。**4.** の例を子に任せ、**10.** の締めを解消する |
| `cw-bad-news` | 悪い知らせを伝える側と受け取る側 | なし | 全体（**6.**〜**8.** の遅延の例） | 維持 |
| `cr-presenting` | 選考での自己提示 | 演じなくてよいこと（`nw-unadorned-trust`） | C7 と同じ | 軽い編集（C7） |

意図した再登場：知られていることは信頼や能力を保証しないという考えは、`nw-credibility` **4.**〜**5.** が認知と信用の区別として、`nw-fame-vs-ability` **3.**〜**5.** が知名度と能力の区別として述べ、角度が違うので両方に出てよい。能力の範囲を誠実に伝えることで頼られるという考えは、人脈（`nw-unadorned-trust`）と協働（`cw-trust`）で場面が違うので両方に出てよい。不要な反復は、`nw-credibility` **7.**・**11.**、`nw-fame-vs-ability` **9.**〜**11.**、`cw-trust` **4.**（`cw-bad-news` **6.**〜**8.** と同じ場面）、`cr-presenting` **20.** である。

### C44 言語化と書くこと

- 構成: [`cw-express`](ledger/10-intellect-collaboration.md#cw-express--言語化伝達)（#202）、[`il-writing-and-thinking`](ledger/10-intellect-collaboration.md#il-writing-and-thinking--書くことと考えること)（#202）
- 境界を決める文章: `il-writing-and-thinking`（#202）。書くことで考えが形成される論点はこの文章が持つ。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `cw-express` | 相手に何が伝わったか、相手に応じた抽象度の調整 | 言語化が理解を深めること、AIで整えることと何を伝えるかを考えることの区別（`il-writing-and-thinking`） | **5.** | 重複の調整。**3.**〜**4.**・**6.** を短くし、**5.** を例で具体にし、**7.** の定型を解消する |
| `il-writing-and-thinking` | 書くことと考えること、AIが整えた文章で前提が加わり矛盾が消えていないか | なし | **3.**〜**6.**、**13.**〜**19.** | 軽い編集。**20.**〜**21.** だけを直す |

意図した再登場はない。不要な反復は `cw-express` **3.**〜**4.**・**6.** である。

### C45 若手の育成機会

「若手に容易な仕事を任せて育てる構造をAIが変える」が三本にある。三本は同じ構造の変化を、学習者、企業、長期的な生産性という別の観点から扱っており、それぞれの観点の判断を単独で読むには構造の説明が前提として要る。このクラスターでは本文を短くしない（レビューで方針を修正した）。

- 構成: [`ai-keeping-growth`](ledger/02-ai-practice.md#ai-keeping-growth--能力獲得の機会を失わない)（#200）、[`cr-market`](ledger/09-career-network.md#cr-market--労働市場採用の仕組み)（#202）、[`cr-whose-productivity`](ledger/09-career-network.md#cr-whose-productivity--誰のいつの生産性なのか)（#202）
- 境界を決める文章: `ai-keeping-growth`（#200）。学習者の能力獲得の観点を持ち、#200 では維持なので本文は変えない。ほかの二本は #202 で、構造の説明を残したまま、それぞれの観点の判断へつなげる。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `ai-keeping-growth` | 学習者の観点：簡単な仕事がなくなっても、その仕事で得ていた能力（設計の判断、コードを評価する経験）はどこで得るのか | 企業の育成の負担（`cr-market`）、将来の生産能力（`cr-whose-productivity`） | 全体（**4.**〜**8.**） | 維持 |
| `cr-market` | 企業の観点：採用は育成への投資であり、AIが若手の仕事を代替するなら、企業が育成のために何を負担し、将来どのような人材を必要とするのか | 学習者の能力獲得の問い（`ai-keeping-growth`） | **3.**〜**5.** | このクラスターでは変えない。**4.** は **5.** の企業の側の問いの前提として残す。重複の調整は C7（採用経路）の分だけ |
| `cr-whose-productivity` | 長期的な生産性の観点：目の前の開発効率と将来の生産能力という期間の違い | 学習者の能力獲得の問い（`ai-keeping-growth`） | **12.**〜**13.** | このクラスターでは変えない。**12.** は **13.** の期間の軸の前提として残す |

意図した再登場：三本が同じ構造の変化を説明すること。各文章が単独で読める前提であり、そこから学習者、企業、生産性の期間という異なる判断が導かれるので、反復にはあたらない。不要な反復は、この三本の間にはない。改稿のときは、構造の説明がそれぞれの観点の問い（`ai-keeping-growth` **6.**〜**8.**、`cr-market` **5.**、`cr-whose-productivity` **13.**）につながっていることを保つ。

### C46 生産性と報酬・価値

「生産性の向上は報酬や価値の増加を意味しない」が、AIの扱い方とキャリアの五本に出る。

- 構成: [`ai-productivity-vs-value`](ledger/02-ai-practice.md#ai-productivity-vs-value--生産性と価値は異なる)（#200）、[`ai-making`](ledger/02-ai-practice.md#ai-making--ai時代のものづくり)（#200）、[`cr-what-pay-is-for`](ledger/09-career-network.md#cr-what-pay-is-for--給与は何に対して支払われるのか)（#202）、[`cr-company`](ledger/09-career-network.md#cr-company--企業組織理解)（#202）、[`cr-market`](ledger/09-career-network.md#cr-market--労働市場採用の仕組み)（#202）、[`cr-longterm`](ledger/09-career-network.md#cr-longterm--長期的なキャリア形成)（#202）、[`cr-whose-productivity`](ledger/09-career-network.md#cr-whose-productivity--誰のいつの生産性なのか)（#202）
- 境界を決める文章: `ai-productivity-vs-value`（#200）。生産性と価値の区別はこの文章が持ち、報酬の決まり方は `cr-what-pay-is-for` が持つ。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `ai-productivity-vs-value` | 生産性と価値の区別、希少性、利用者が買っているもの | なし | 全体 | 維持 |
| `ai-making` | 作る喜び | 希少性の話（`ai-productivity-vs-value`） | C10 と同じ | 軽い編集（C10）。**4.**〜**6.** を短くする |
| `cr-what-pay-is-for` | 給与は労働に付けられた価格であること | なし | 全体 | 維持 |
| `cr-company` | 組織内の役割分担と意思決定、企業を見る観点 | 生産性の向上は報酬を意味しない（`cr-what-pay-is-for`・`ai-productivity-vs-value`） | **3.**〜**5.**、**11.**〜**12.** | 軽い編集。**9.**〜**10.** を短くし、**7.**〜**8.** を組織の構造に絞る |
| `cr-market` | 十人分の価値を一人で生む例と、それぞれ異なる問いの区別、労働供給 | なし | **9.**〜**11.**、**13.** | 重複の調整（C7）。**9.** は市場の問いとしてこの文章に残す |
| `cr-longterm` | 環境に依存する能力の区別と、長期の言い切り | 人間にしかできないことと対価（`cr-market`）、成果が一般的になること（`ai-productivity-vs-value`） | **3.**〜**5.**、**12.**〜**14.** | 軽い編集。**6.**〜**11.** を **12.** へつながる最小限にする |
| `cr-whose-productivity` | 範囲と期間の明示 | 生産性と価値の区別（`ai-productivity-vs-value`） | C8 と同じ | 軽い編集。**18.**〜**19.** を短くする |

意図した再登場：`cr-market` **9.**〜**11.** は需要の構造という市場の問いとして同じ区別を使っており、残す。不要な反復は `cr-company` **9.**〜**10.**、`cr-longterm` **8.**・**11.**、`cr-whose-productivity` **18.**〜**19.**、`ai-making` **4.**〜**6.** である。

### C47 就職はマッチング

- 構成: [`career-intro`](ledger/09-career-network.md#career-intro--社会との接続の仕方)（#202）、[`cr-strategy`](ledger/09-career-network.md#cr-strategy--就職活動の戦略)（#202）、[`cr-presenting`](ledger/09-career-network.md#cr-presenting--自己提示選考)（#202）、[`cr-desire-and-org`](ledger/09-career-network.md#cr-desire-and-org--自分の欲求と組織の目的)（#202）、[`cr-choice`](ledger/09-career-network.md#cr-choice--キャリア選択)（#202）
- 境界を決める文章: `career-intro`（#202）。マッチングという見方を領域の前提として述べる親。

| ID | この文章が担当する論点 | 他に任せる論点（任せ先ID） | 残す内容（段落番号） | 処置案 |
| --- | --- | --- | --- | --- |
| `career-intro` | 能力の高い順に採用されるわけではないこと、就職はマッチングであること | なし | 全体 | 維持 |
| `cr-strategy` | 現在地に応じた進め方 | マッチングの言い直し（`career-intro`） | C7 と同じ | 重複の調整（C7） |
| `cr-presenting` | 選考での自己提示 | マッチングの言い直し（`career-intro`） | C7 と同じ | 軽い編集（C7）。**21.** を置き換える |
| `cr-desire-and-org` | 後付けの理由との区別と自己点検の問い | なし | 全体 | 維持。**17.** を残すかを結論の担当を決める際に確かめる（台帳09） |
| `cr-choice` | 選び直せるか、比較の観点 | 他者に合理的なものが自分にも合理的とは限らない（`cr-strategy` の文と同じ） | **4.**、**7.**〜**11.** | 軽い編集。**1.** の書き出しと **12.**〜**14.** の締めを整え、比較の基準で締める |

意図した再登場：マッチングという見方は `career-intro` が述べ、`cr-desire-and-org` **14.**〜**17.** は親子で共有する思想の再登場の範囲にある（台帳09）。不要な反復は `cr-strategy` **12.**〜**16.**、`cr-presenting` **21.**、`cr-choice` **14.** の同じ結論の締めである。

### クラスターにしなかった候補

- [`il-humanities`](ledger/10-intellect-collaboration.md#il-humanities--人文科学社会科学)・[`il-science`](ledger/10-intellect-collaboration.md#il-science--自然科学)・[`il-arts`](ledger/10-intellect-collaboration.md#il-arts--芸術文化)：三本が同じ順序と言い回しの型を持つが、扱う学問が違い、論点の重複ではない。#202 で各本に学問の見方を体験できる例を一つ置く（台帳10）。
- [`tm-mo-local-data`](ledger/07-data-mobile-game.md#tm-mo-local-data--データは誰のもの) と [`tm-ga-end-of-service`](ledger/07-data-mobile-game.md#tm-ga-end-of-service--運営終了のその先)、[`tm-de-open-formats`](ledger/07-data-mobile-game.md#tm-de-open-formats--オープン形式の限界) **6.** と `tm-mo-local-data` **6.**：問いを共有するが別の理由を渡す、意図した再登場（台帳07）。
- [`tm-ai-abstain`](ledger/06-aiml-cs-security.md#tm-ai-abstain--答えない能力)・[`tm-ai-what-changed`](ledger/06-aiml-cs-security.md#tm-ai-what-changed--学習で何が変わる)・[`tm-ai-research`](ledger/06-aiml-cs-security.md#tm-ai-research--実験から何を知るか)・[`tm-ai-skill-acquisition`](ledger/06-aiml-cs-security.md#tm-ai-skill-acquisition--学び方を学べるか) と評価、[`tm-se-silent-alerts`](ledger/06-aiml-cs-security.md#tm-se-silent-alerts--沈黙は安全ではない) **5.**・[`tm-se-vuln`](ledger/06-aiml-cs-security.md#tm-se-vuln--脆弱性診断管理) **1.**・[`tm-se-patch-delivery`](ledger/06-aiml-cs-security.md#tm-se-patch-delivery--修正を届けるまで) **8.**・[`tm-ai-applied`](ledger/06-aiml-cs-security.md#tm-ai-applied--応用領域) **3.** と指標：各分野の場面で新しい判断を渡しており、C8 に入れない（台帳06）。
- [`ai-incident-feedback`](ledger/02-ai-practice.md#ai-incident-feedback--インシデントを開発基盤に還元する) と [`ai-environment-over-prompt`](ledger/03-ai-harness-and-verification.md#ai-environment-over-prompt--プロンプトよりも環境を整える)：論理は近いが、事後の振り返りと評価ケース化という別の判断を渡す（台帳02）。
- 各技術ノードの「AIによって〜が容易になっても〜は残る」の段落：同じ形の文型で、特定の文章同士の論点の重複ではない。#202 の各文章の軽い編集で、残るものを具体にするか短くする（台帳05〜08）。
- [`cr-being-evaluated`](ledger/09-career-network.md#cr-being-evaluated--企業から評価されるということ) **11.** と [`cw-work-between-roles`](ledger/10-intellect-collaboration.md#cw-work-between-roles--役割の境界に落ちる仕事) **11.**：近い題材だが、台帳10は分担の対象にしていない。

## 構成と読書体験の反復

判断（内容の評価）とは別に、全 360 本の書き出し、展開、締めの形を台帳の「構成と読書体験」に記録した（レビューで追加した軸）。判定は「型が主」163 本、「一部に型」146 本、「固有」51 本である。判定の数え方と各台帳の型の詳細は、各台帳の「構成と読書体験の反復」の節にある。ここでは、台帳をまたいで同じ形が続く系列と、改稿の段階での扱いを決める。

### 専門家の発信をもとにした設計思想の系列（#156〜#186）

内容はほとんどが維持だが、系列として続けて読むと同じ順序に読める。

| 系列 | 台帳 | 共通の順序 | 型から外れている文章 |
| --- | --- | --- | --- |
| バックエンド・インフラ（#156・#157）14 本 | [05](ledger/05-backend-and-infra.md) | 通説と「しかし」、学生の場面、発信者の主張、「もちろん／ただし」の留保と AI の段落、「X とは〜である」の締め（9 本が全体をたどる） | `tm-be-unknown-outcome`、`tm-be-error-handling`、`tm-in-cloud-reasons`、`tm-in-fewer-failover-parts`、`tm-in-fail-small` |
| AI・機械学習、CS、セキュリティ（#158〜#160）21 本 | [06](ledger/06-aiml-cs-security.md) | 素朴な期待への問い、研究者の主張、終わり近くの「ただし／もちろん」、「X を学ぶ価値は A だけでなく B にもある」の締め（15 本が全体をたどる。段落数も 8〜9 でそろう） | 6 本が一部だけ |
| データ、モバイル、ゲーム（#161・#167・#169） | [07](ledger/07-data-mobile-game.md) | 前提を置き「しかし」で区別、発信者の紹介と事例、「例えば」、論点の追加、留保、区別を言い直す締め（15 本が型が主） | `tm-ga-design`、`tm-ga-network` |
| 組み込み、UI/UX（#171・#186）16 本 | [08](ledger/08-embedded-uiux.md) | 一般論からの区別、発信者の紹介、「例えば」の学生の規模の例、論点の追加、「…必要はない」の留保、専門性を言い直す「…のです」の締め（15 本） | `tm-em-datasheet` |

四つの系列は、発信者を紹介してから学生の規模の例を置き、留保を挟んで専門性を言い直して締める骨組みが共通している。違いは、例の位置、留保の言い方、締めの言い方だけである。系列の中で形を変えるときは、全部をそろえて変えるのではなく、材料に合わせて書き出しか締めのどちらかを変える文章を選ぶ。型から外れている文章は、系列の中で形の違う例として残す。

### そのほかの系列

- **技術分野の導入文**（#199、台帳 [04](ledger/04-means-and-frontend.md)）：定義、「容易になった／まだ必要か」、「しかし」、領域の目録、「学ぶことは…でもある」、「ぜひ興味を持ってほしい」。11 本のうち 8 本が全体をたどり、分野に固有の問いで始まる導入文はない。#199 の改稿の主題そのものである。
- **三つの志向と共通技術の導入文、探索駆動の短い子、目的駆動の活動**（台帳 [01](ledger/01-start-and-tech-paths.md)）：導入文は定義、例、許容、「特に学生のうちは」、励まし。探索駆動の子は一般論、「しかし」、許容、呼びかけ。目的駆動の子 7 本はすべて呼びかけか願いで終わる。
- **AI の扱い方**（台帳 [02](ledger/02-ai-practice.md)・[03](ledger/03-ai-harness-and-verification.md)）：`tech-ai` 直下の親の文章 5 本が、通説、「しかし」、例と一覧、「すべてに必要なわけではない」、「A ではなく B」の締めの連作になっている。台帳 03 では 19 本のうち 17 本が「A ではなく B」の格言で終わり、ハーネスの兄弟は続けて読むと同じ順序に読める。
- **キャリア**（台帳 [09](ledger/09-career-network.md)）：就職活動の文章は、結論の中身だけでなく、自分の基準、「〜必要はありません」、「合理的とは限らない」、共通の結論、願いという締めの運びも共通する。
- **教養・協働**（台帳 [10](ledger/10-intellect-collaboration.md)）：学問の三本（`il-humanities`・`il-science`・`il-arts`）、直下の 6 本（定義、注意、範囲の否定、励まし）、子の 7 本（通念、「しかし」、「例えば」、留保、「重要なのは」、「〜と思います」）。
- **人生経験・自己形成**（台帳 [11](ledger/11-life.md)）：44 本のうち 23 本が「X は A ではなく B」か「…であると同時に…」で締める。学生生活の「人生それ自体」の繰り返しはこの一部である。余韻で終わることや行動指針がないことは、この領域では型として数えていない。

### 改稿の段階での扱い

- 形を変えるかどうかは、その文章を担当する段階で決める。判断が改稿や軽い編集の文章は、内容を直すときに形も変える。
- 判断が維持で「型が主」の文章は、内容を変えずに書き出しか締めだけを変えることがありうる。その場合も改稿後の全文と理由を Draft PR に示し、オーナーの確認を経る。系列の全部を変える必要はなく、各台帳の「構成と読書体験の反復」の節が挙げる、先に形を変える文章から選ぶ。
- 形を変えるときも、発信者の主張、主張が成り立つ条件、学生向けの具体例、良い対比は残す。形の画一さを理由に留保を削らない。
- 文章の役割ごとに形の評価が違う。自己形成、学生生活、著者の思想の文章で、余韻や開いた終わり方を型として直さない。

## 共有する思想（再登場してよいもの）

次の思想はロードマップ全体に通底するもので、繰り返し出てよい。それぞれ、述べる親の文章を決めた。子の文章は、自分の場面に固有の理由か判断を加えるかぎりその思想を使ってよく、理由や判断を加えずに同じ結論を述べる段落は不要な反復として短くする。

各クラスターの処置案で「短くする」「任せる」と書いた段落でも、次の三つは残す（レビューで明記した）。

- その文章を単独で読むために必要な前提。リンク先を読まなければ分からない文章にしない。
- 異なる知見を導くための共通の説明。同じ説明から文章ごとに別の判断が導かれるときは、説明が重なっていても反復として扱わない。C45 の育成の構造の説明がこれにあたる。
- 下の表の、ロードマップ全体に通底する思想の再登場。

改稿する段階で、処置案のとおりに短くすると上の三つのどれかが失われると分かったときは、処置案より三つを優先し、その判断を Draft PR に書く。

| 思想 | 述べる文章 | 再登場の例 |
| --- | --- | --- |
| ロードマップは義務ではなく、効率と発見は別のもの（自由な学び） | [`start`](ledger/01-start-and-tech-paths.md#start--はじめに) | 探索駆動、学生生活の文章 |
| 有用性だけで学ぶ理由を決めない | [`tech-means`](ledger/01-start-and-tech-paths.md#tech-means--手段駆動) | [`tm-ai`](ledger/04-means-and-frontend.md#tm-ai--ai機械学習)・[`tm-cs`](ledger/04-means-and-frontend.md#tm-cs--コンピュータサイエンス) の分野固有の形（C17） |
| 手段を目的にしない（技術選定や移行を目的にしない） | [`tm-fe-selection`](ledger/04-means-and-frontend.md#tm-fe-selection--技術選定を目的にしない)、データ基盤では [`tm-de-platform`](ledger/07-data-mobile-game.md#tm-de-platform--データ基盤) **3.** | 技術ノードの選定の段落 |
| 人を手段にしない | [`network-intro`](ledger/09-career-network.md#network-intro--人とのつながり方) | [`nw-ties`](ledger/09-career-network.md#nw-ties--人とのつながり)、[`nw-community-festival`](ledger/09-career-network.md#nw-community-festival--技術コミュニティというお祭り)、[`lf-friendships`](ledger/11-life.md#lf-friendships--友人との関わり方) |
| 経験を成長や成果に還元しない（寄り道を成長戦略にしない） | [`lf-aimless-value`](ledger/11-life.md#lf-aimless-value--目的のない時間の価値) | [`te-beyond`](ledger/01-start-and-tech-paths.md#te-beyond--技術以外の世界に触れる)、[`lf-clubs`](ledger/11-life.md#lf-clubs--サークルとの向き合い方)、[`lf-letting-go-effort`](ledger/11-life.md#lf-letting-go-effort--これまでの努力を手放す) |
| 学生生活を将来にも現在にも還元しない | [`lf-campus`](ledger/11-life.md#lf-campus--学生生活青春) | [`lf-campus-time`](ledger/11-life.md#lf-campus-time--学生という時間)、[`lf-geek-and-youth`](ledger/11-life.md#lf-geek-and-youth--ギークであれ青春を楽しめ) |
| 生活や余裕を成果の報酬にしない | [`lf-slack`](ledger/11-life.md#lf-slack--余裕健康生活) | [`lf-livelihood`](ledger/11-life.md#lf-livelihood--生活基盤自立)、[`lf-sustaining-life`](ledger/11-life.md#lf-sustaining-life--生活を成立させるということ) |
| 立場の差による不利益を自分の問題として引き受けない | [`lf-protect-self`](ledger/11-life.md#lf-protect-self--自分を守ること) | [`lf-respect-not-obey`](ledger/11-life.md#lf-respect-not-obey--尊敬と服従は異なる)、[`cr-internship-and-labor`](ledger/09-career-network.md#cr-internship-and-labor--インターンシップと労働)、[`cr-choosing-environment`](ledger/09-career-network.md#cr-choosing-environment--働く環境を選ぶ) **14.**〜**16.** |
| 評価は人間としての価値ではない | [`cr-what-pay-is-for`](ledger/09-career-network.md#cr-what-pay-is-for--給与は何に対して支払われるのか) | [`cr-strategy`](ledger/09-career-network.md#cr-strategy--就職活動の戦略)、[`cr-being-evaluated`](ledger/09-career-network.md#cr-being-evaluated--企業から評価されるということ) |
| 就職はマッチング | [`career-intro`](ledger/09-career-network.md#career-intro--社会との接続の仕方) | [`cr-desire-and-org`](ledger/09-career-network.md#cr-desire-and-org--自分の欲求と組織の目的) |
| 指示を足すより環境を変える | [`ai-harness`](ledger/02-ai-practice.md#ai-harness--ハーネスエンジニアリング) | C1 の子、[`tm-fe-a11y-structure`](ledger/04-means-and-frontend.md#tm-fe-a11y-structure--アクセシビリティを構造で担保する) |
| 品質を個人の規律に頼らない | [`ai-shortest-path`](ledger/03-ai-harness-and-verification.md#ai-shortest-path--最短経路を正しい経路にする) | `tm-fe-a11y-structure`、[`tm-se-human-error`](ledger/06-aiml-cs-security.md#tm-se-human-error--人は間違えるもの) |
| 指標は求める性質そのものではない | [`il-quant`](ledger/10-intellect-collaboration.md#il-quant--定量的思考) | C8 の各文章 |
| 成果と能力を切り離して考える | [`ai-keeping-growth`](ledger/02-ai-practice.md#ai-keeping-growth--能力獲得の機会を失わない) | [`ai-amplifier`](ledger/02-ai-practice.md#ai-amplifier--aiは増幅器なのか)、[`ai-stance`](ledger/02-ai-practice.md#ai-stance--aiとの向き合い方) |
| 環境が能力を左右する | `ai-harness` | [`ai-agents`](ledger/02-ai-practice.md#ai-agents--エージェント開発環境)、[`ai-agent-vs-model`](ledger/03-ai-harness-and-verification.md#ai-agent-vs-model--モデルとエージェントの違い) |

## 段階ごとの対象と優先度

各段階で改稿する ID を、判断の区分ごとに優先度の高い順に挙げた。理由は台帳の課題と各台帳の「優先して手を入れる文章」に基づく。維持の文章は、その段階で維持の理由を確かめ直す対象である。

### #199：技術分野の導入文（11本）

主張・構成の改稿（9本）

1. [`tm-game`](ledger/04-means-and-frontend.md#tm-game--ゲームグラフィックス)：中心の問いのうちルールと時間が本文になく、**4.** の楽しさの価値を **5.** の有用性の段落が打ち消している（C33）。
2. [`tm-security`](ledger/04-means-and-frontend.md#tm-security--セキュリティ)：具体例がなく「何を誰から守るか」が出てこない。[`tm-infra`](ledger/04-means-and-frontend.md#tm-infra--インフラクラウド) との分担を先に決める（C18）。
3. [`tm-mobile`](ledger/04-means-and-frontend.md#tm-mobile--モバイルデスクトップ)：全段落が型か目録で、権限・ライフサイクル・利用環境が出てこない。**6.** の一般論は子に任せる（C9）。
4. [`tm-ai`](ledger/04-means-and-frontend.md#tm-ai--ai機械学習)：本文の大半が学ぶ動機への応答で、分野の問いは **6.** だけにある。[`tm-cs`](ledger/04-means-and-frontend.md#tm-cs--コンピュータサイエンス) と同時に改稿する（C17）。
5. `tm-cs`：同上。分野の問いは **5.** だけにある（C17）。
6. [`tm-frontend`](ledger/04-means-and-frontend.md#tm-frontend--フロントエンド)：材料（**1.**、**4.**、**7.**）はそろっているが型の中に置かれている。著者の専門の分野として著者の立場から書ける（C31）。
7. `tm-infra`：主張と例はあり、型を外して一つの障害の場面から始める構成の変更で足りる（C18）。
8. [`tm-backend`](ledger/04-means-and-frontend.md#tm-backend--バックエンド)：在庫の例と中心の問いはあり、**4.** の場面で何が起こるかを示す構成に変える（C18・C19）。
9. [`tm-uiux`](ledger/04-means-and-frontend.md#tm-uiux--uiux)：型はないが中心の問いがない。**5.** を中心に観察の論点を加える（C32）。

軽い編集（2本）

10. [`tm-data`](ledger/04-means-and-frontend.md#tm-data--データエンジニアリング)：分野固有の主張と例がもっともそろっている。**2.**・**4.**・**9.** の重複を一つにし、**8.**・**10.** の定型を外す（C34）。
11. [`tm-embedded`](ledger/04-means-and-frontend.md#tm-embedded--組み込みハードウェア)：**5.** に一つの場面がなく、タイミングと寸法が出てこない。**7.**〜**10.** の広がりと締めを整える。**2.**〜**6.** の自動化と実機の差は残す。

#199 で確定する境界：C9（`tm-mobile`）、C17、C18、C19、C31、C32、C33、C34。11本の導入文同士では、障害時の継続を `tm-infra`、正しい状態の維持を `tm-backend`、脅威の想定を `tm-security` が持つ。フロントエンド以外の導入文を著者自身の専門として語らない。

維持：0本。

### #200：AIの扱い方（52本）

重複の調整候補（6本）

1. [`ai-environment-over-prompt`](ledger/03-ai-harness-and-verification.md#ai-environment-over-prompt--プロンプトよりも環境を整える)：導入、対比、画面の例が兄弟と重なる。**11.**〜**16.** を中心にする分担を先に決める（C1）。
2. [`ai-learning`](ledger/02-ai-practice.md#ai-learning--aiを用いた学習)：子と [`ai-stance`](ledger/02-ai-practice.md#ai-stance--aiとの向き合い方) の論点を同じ重さで並べている。**12.**〜**16.** と **25.** を中心にする（C10）。
3. [`ai-agents`](ledger/02-ai-practice.md#ai-agents--エージェント開発環境)：「委ねるには環境が重要」を [`ai-harness`](ledger/02-ai-practice.md#ai-harness--ハーネスエンジニアリング) と並べて繰り返している。**3.**〜**5.**・**11.** に寄せる（C11）。
4. [`ai-constraints-vs-steps`](ledger/03-ai-harness-and-verification.md#ai-constraints-vs-steps--制約と手順は異なる)：**8.**〜**11.** が兄弟の理由の繰り返し。**13.**〜**19.** に寄せる（C1）。
5. [`ai-human-bottleneck`](ledger/02-ai-practice.md#ai-human-bottleneck--人間をボトルネックにしない)：兄弟と [`ai-bottleneck`](ledger/03-ai-harness-and-verification.md#ai-bottleneck--ボトルネックはどこにあるのか) に論点が分散して重なる。**12.**〜**13.**・**18.** を残す（C12）。
6. [`ai-question-metrics`](ledger/03-ai-harness-and-verification.md#ai-question-metrics--評価指標そのものを疑う)：エージェントに固有の部分と一般の指標論が混ざっている。C8 の境界をこの段階で確定する（C8）。

軽い編集（16本）

7. [`ai-software-factory`](ledger/02-ai-practice.md#ai-software-factory--ソフトウェアファクトリーという言葉)：Lauren Tan の発言の時期と媒体が本文になく、本人の主張と著者の解釈の境目が読み取れない。出典の明記と書き分けに限って直す。
8. [`ai-self-verification`](ledger/03-ai-harness-and-verification.md#ai-self-verification--aiが自身の成果を検証できるか)：固有の **13.**〜**15.** が薄い（C2）。
9. [`ai-verification-not-self-report`](ledger/03-ai-harness-and-verification.md#ai-verification-not-self-report--検証は自己申告ではない)：**17.**〜**19.** を独立性の文章と分け合っている（C2）。
10. `ai-stance`：親として子の論点を先取りし、**16.**〜**17.** が両論併記（C10）。
11. [`ai-making`](ledger/02-ai-practice.md#ai-making--ai時代のものづくり)：**16.**〜**17.** の運動が名前だけで、**18.**〜**21.** が両論の流れ（C10・C46）。
12. [`ai-delegating-responsibility`](ledger/02-ai-practice.md#ai-delegating-responsibility--仕事を委ねることと責任を委ねること)：**24.**〜**27.** の否定の対句（C13）。
13. [`ai-code-for-whom`](ledger/02-ai-practice.md#ai-code-for-whom--人間のためのコードaiのためのコード)：**9.** の理由がつながらず、**20.**〜**21.** が両論併記。
14. [`ai-coding-agent`](ledger/03-ai-harness-and-verification.md#ai-coding-agent--コーディングエージェント)：**6.**〜**11.** が判断を示さないまま終わり、**1.** の製品名が時点に依存する。
15. [`ai-agent-vs-model`](ledger/03-ai-harness-and-verification.md#ai-agent-vs-model--モデルとエージェントの違い)：**4.**〜**7.**・**8.**〜**10.** が兄弟と重なり、**14.** に例がない（C2・C11・C15）。
16. [`ai-goal-over-steps`](ledger/03-ai-harness-and-verification.md#ai-goal-over-steps--手順ではなく目的を伝える)：**17.** を任せ、**19.**〜**20.** を **18.** で締め直す（C1）。
17. [`ai-verification-as-platform`](ledger/03-ai-harness-and-verification.md#ai-verification-as-platform--検証機構は開発基盤である)：用語の初出と締めの重なり（C2・C12）。
18. [`ai-models`](ledger/02-ai-practice.md#ai-models--aiモデル利用環境)：**6.** の各要素と子の対応、**9.** の具体化（C11・C14）。
19. [`ai-cloud`](ledger/02-ai-practice.md#ai-cloud--クラウドモデル)：**1.** の時点依存の情報と設計原則の区別、**3.**〜**6.** の重なり（C14）。
20. [`ai-choice`](ledger/02-ai-practice.md#ai-choice--モデルの選択)：**8.** を子に任せ、**9.**〜**11.** を具体にする（C14）。
21. [`ai-context`](ledger/02-ai-practice.md#ai-context--タスクコンテキスト設計)：**10.** の唯一の例がファイルの置き方で、時点依存の情報と原則が区別されていない。**7.**〜**8.** に場面がない。
22. [`ai-safety`](ledger/02-ai-practice.md#ai-safety--aiの安全性責任)：**24.**〜**26.** が一般論で、**18.**〜**20.** が `ai-delegating-responsibility` と重なる（C13）。

#200 で確定する境界：C1、C2、C8（`ai-question-metrics`）、C10、C11、C12、C13、C14（`ai-choice`）、C15（`ai-agent-vs-model`）、C45（[`ai-keeping-growth`](ledger/02-ai-practice.md#ai-keeping-growth--能力獲得の機会を失わない)）、C46（[`ai-productivity-vs-value`](ledger/02-ai-practice.md#ai-productivity-vs-value--生産性と価値は異なる)）。C8・C14・C15・C45・C46 は #202 の文章が境界に合わせるので、#200 の Draft PR にこの計画の該当する表を確定版として添える。

維持（30本）：[`tech-ai`](ledger/01-start-and-tech-paths.md#tech-ai--aiの扱い方)、[`ai-local`](ledger/02-ai-practice.md#ai-local--ローカル推論)、[`ai-api`](ledger/02-ai-practice.md#ai-api--apiモデル提供基盤)、[`ai-choice-by-task`](ledger/02-ai-practice.md#ai-choice-by-task--モデルをタスク単位で評価する)、`ai-harness`、[`ai-verification`](ledger/02-ai-practice.md#ai-verification--verification成果物の検証)、[`ai-evals`](ledger/02-ai-practice.md#ai-evals--evalsエージェントの評価)、[`ai-orchestration`](ledger/02-ai-practice.md#ai-orchestration--オーケストレーション並列化)、[`ai-process`](ledger/02-ai-practice.md#ai-process--ai時代の開発プロセス)、[`ai-risk-based-review`](ledger/02-ai-practice.md#ai-risk-based-review--リスクベースのレビュー)、[`ai-incident-feedback`](ledger/02-ai-practice.md#ai-incident-feedback--インシデントを開発基盤に還元する)、[`ai-automation`](ledger/02-ai-practice.md#ai-automation--aiによる自動化)、[`ai-answer-vs-understanding`](ledger/02-ai-practice.md#ai-answer-vs-understanding--答えを得ることと理解すること)、`ai-keeping-growth`、[`ai-affirmation-friction`](ledger/02-ai-practice.md#ai-affirmation-friction--aiによる肯定と思考の摩擦)、[`ai-amplifier`](ledger/02-ai-practice.md#ai-amplifier--aiは増幅器なのか)、[`ai-code-as-memory`](ledger/02-ai-practice.md#ai-code-as-memory--コードそのものがメモリである)、[`ai-implementation-vs-understanding`](ledger/02-ai-practice.md#ai-implementation-vs-understanding--実装コストと理解コスト)、`ai-productivity-vs-value`、[`ai-love-programming`](ledger/02-ai-practice.md#ai-love-programming--プログラミングの何を愛しているのか)、[`ai-ide`](ledger/03-ai-harness-and-verification.md#ai-ide--ai統合開発環境)、[`ai-done-criteria`](ledger/03-ai-harness-and-verification.md#ai-done-criteria--完了条件を定義する)、[`ai-adr`](ledger/03-ai-harness-and-verification.md#ai-adr--adrは何を残すためのものか)、[`ai-shortest-path`](ledger/03-ai-harness-and-verification.md#ai-shortest-path--最短経路を正しい経路にする)、[`ai-fewer-constraints`](ledger/03-ai-harness-and-verification.md#ai-fewer-constraints--制約を増やしすぎない)、[`ai-hard-soft-constraints`](ledger/03-ai-harness-and-verification.md#ai-hard-soft-constraints--hard-constraintssoft-constraints)、[`ai-verification-independence`](ledger/03-ai-harness-and-verification.md#ai-verification-independence--検証機構の独立性)、[`ai-verification-vs-evaluation`](ledger/03-ai-harness-and-verification.md#ai-verification-vs-evaluation--検証と評価は異なる)、[`ai-parallel-after-trust`](ledger/03-ai-harness-and-verification.md#ai-parallel-after-trust--信頼できるようになってから並列化する)、`ai-bottleneck`

### #201：探索駆動・自己形成（56本）

主張・構成の改稿（2本）

1. [`te-beyond`](ledger/01-start-and-tech-paths.md#te-beyond--技術以外の世界に触れる)：**1.**・**8.**・**9.** が技術以外の経験を成長の手段として正当化しており、#201 が避けるよう求める形に当たる。「役に立たなくても楽しむこと」も本文にない（C3・C39）。
2. [`lf-campus-study`](ledger/11-life.md#lf-campus-study--学業との向き合い方)：固有の **8.** が後半の往復で一般論に置き換わり、子の論点を先取りしている（C38）。

重複の調整候補（12本）

3. [`tech-explore`](ledger/01-start-and-tech-paths.md#tech-explore--探索駆動)：子の結論を先に述べている。**6.** を中心に姿勢全般に絞る（C3）。
4. [`te-world`](ledger/01-start-and-tech-paths.md#te-world--技術の世界を知る)：固有なのは **2.**〜**4.** だけ（C3）。
5. [`te-touch`](ledger/01-start-and-tech-paths.md#te-touch--技術に触れてみる)：固有なのは **1.**〜**2.** だけ（C3）。
6. [`te-interest`](ledger/01-start-and-tech-paths.md#te-interest--自分の興味関心を知る)：一般論の連続で、形成の過程は子が言い切っている（C3）。
7. [`lf-not-someone-yet`](ledger/11-life.md#lf-not-someone-yet--何者かになろうとしすぎない)：35段落で三つの主題が続き、冒頭の焦りが [`te-works`](ledger/01-start-and-tech-paths.md#te-works--他者の成果に触れる) と重なる（C37）。
8. [`lf-campus`](ledger/11-life.md#lf-campus--学生生活青春)：同じ結論の反復。このクラスターで結論を述べる文章として残す（C4）。
9. [`lf-campus-time`](ledger/11-life.md#lf-campus-time--学生という時間)：**6.** の論点で締め直す（C4）。
10. [`lf-aimless-value`](ledger/11-life.md#lf-aimless-value--目的のない時間の価値)：休息と締めを分け合う（C4・C39）。
11. [`lf-sustaining-life`](ledger/11-life.md#lf-sustaining-life--生活を成立させるということ)：**10.**〜**14.** を中心に組み直す（C4）。
12. [`lf-slack`](ledger/11-life.md#lf-slack--余裕健康生活)：**8.** を中心に組み直す（C4・C36）。
13. [`lf-protect-self`](ledger/11-life.md#lf-protect-self--自分を守ること)：子と同じ列挙。親が **5.**〜**7.** を担う（C36）。
14. [`te-community`](ledger/01-start-and-tech-paths.md#te-community--技術コミュニティに触れる)：固有の判断は **4.** だけ。C42 の境界をこの段階で確定する（C42）。

軽い編集（15本）

15. [`lf-time`](ledger/11-life.md#lf-time--時間挑戦失敗)：二つの主題が「一方で」だけでつながる。前半を削らず、つながりを一、二文補う。
16. [`lf-self`](ledger/11-life.md#lf-self--自己理解自己認識)：前半と後半のつながりを明示し、**11.** を具体的な文で締める（C38）。
17. [`lf-happiness`](ledger/11-life.md#lf-happiness--不安期待幸福)：**5.** を具体にし、**12.** を整える（C4）。
18. [`te-start`](ledger/01-start-and-tech-paths.md#te-start--勉強の始め方)：類型の列挙を短くする（C3）。
19. `te-works`：**8.** の締めを整える（C3・C37）。
20. [`life-intro`](ledger/11-life.md#life-intro--自分の人生との向き合い方)：**11.**・**13.** の言い換えと定型の締め（C37）。
21. [`lf-values`](ledger/11-life.md#lf-values--価値観人生観)：**6.** の楽観的虚無主義の中身と理由を補う（C38）。
22. [`lf-livelihood`](ledger/11-life.md#lf-livelihood--生活基盤自立)：**9.**〜**10.** を子に任せ、**15.** を除き、**16.** を整える（C4）。
23. [`lf-campus-path`](ledger/11-life.md#lf-campus-path--進路の選択)：機会費用の重なりを短くする（C38）。
24. [`lf-campus-friends`](ledger/11-life.md#lf-campus-friends--友人と居場所)：子の結論の先取りを短くする（C38）。
25. [`lf-clubs`](ledger/11-life.md#lf-clubs--サークルとの向き合い方)：**16.**〜**19.** を短くし、折り返しを整理する（C38・C39）。
26. [`lf-tech-and-academic`](ledger/11-life.md#lf-tech-and-academic--テックとアカデミック)：**3.** と **21.**〜**22.** の両論併記が具体的な論点より弱い言葉で終わる。
27. [`lf-use-school`](ledger/11-life.md#lf-use-school--学校という環境を活用する)：**18.**〜**19.** に具体例がなく、**12.**〜**17.** が親と重なる（C38）。
28. [`lf-degree-vs-ability`](ledger/11-life.md#lf-degree-vs-ability--学歴と能力は異なる)：同じ形の両論併記が三回あり、**15.** の独自の論点が埋もれる。
29. [`lf-drinks-and-meals`](ledger/11-life.md#lf-drinks-and-meals--飲みニケーションと飯コミュニケーション)：**22.**〜**26.** が **2.**〜**3.** を繰り返す。編集は重複の整理だけにとどめる。

#201 で確定する境界：C3、C4、C36、C37、C38、C39、C42（`te-community`）。学ぶ、遊ぶ、休む、友人と過ごすことを技術力や成果の課題に変えず、価値観の文章に行動指針を足さない（#201）。

維持（27本）：[`te-start-improving`](ledger/01-start-and-tech-paths.md#te-start-improving--上達するということ)、[`te-start-being-bad`](ledger/01-start-and-tech-paths.md#te-start-being-bad--下手である時間)、[`te-start-unlearning`](ledger/01-start-and-tech-paths.md#te-start-unlearning--学び捨てるということ)、[`te-interest-ride`](ledger/01-start-and-tech-paths.md#te-interest-ride--他者の興味に便乗する)、[`lf-self-and-other-blame`](ledger/11-life.md#lf-self-and-other-blame--自責と他責)、[`lf-emotion`](ledger/11-life.md#lf-emotion--感情内面との向き合い方)、[`lf-others`](ledger/11-life.md#lf-others--他者との距離敬意)、[`lf-beyond-current-ability`](ledger/11-life.md#lf-beyond-current-ability--現在の能力を超えた挑戦)、[`lf-play`](ledger/11-life.md#lf-play--好奇心遊び)、[`lf-study-balance`](ledger/11-life.md#lf-study-balance--学業と技術活動の両立)、[`lf-earning-credits`](ledger/11-life.md#lf-earning-credits--単位を取るということ)、[`lf-going-on`](ledger/11-life.md#lf-going-on--進学するということ)、[`lf-research-vs-dev`](ledger/11-life.md#lf-research-vs-dev--研究と開発の違い)、[`lf-friendships`](ledger/11-life.md#lf-friendships--友人との関わり方)、[`lf-hard-to-talk`](ledger/11-life.md#lf-hard-to-talk--コミュニケーションが苦手なとき)、[`lf-geek-and-youth`](ledger/11-life.md#lf-geek-and-youth--ギークであれ青春を楽しめ)、[`lf-money-and-freedom`](ledger/11-life.md#lf-money-and-freedom--お金と自由の関係)、[`lf-family-and-independence`](ledger/11-life.md#lf-family-and-independence--家族との距離経済的な自立)、[`lf-unequal-start`](ledger/11-life.md#lf-unequal-start--成長できる環境は平等ではない)、[`lf-changing-choice`](ledger/11-life.md#lf-changing-choice--選択を変えるということ)、[`lf-losing-interest`](ledger/11-life.md#lf-losing-interest--好きだったものを好きでなくなる)、[`lf-not-suited`](ledger/11-life.md#lf-not-suited--向いていないという感覚)、[`lf-letting-go-effort`](ledger/11-life.md#lf-letting-go-effort--これまでの努力を手放す)、[`lf-not-becoming-engineer`](ledger/11-life.md#lf-not-becoming-engineer--エンジニアにならなくてもいい)、[`lf-respect-not-obey`](ledger/11-life.md#lf-respect-not-obey--尊敬と服従は異なる)、[`lf-leave-unreasonable`](ledger/11-life.md#lf-leave-unreasonable--不合理な環境から離れる)、[`lf-not-exploited`](ledger/11-life.md#lf-not-exploited--善意を搾取されない)

### #202：残りの領域（241本）

改稿する102本（主張・構成の改稿7本、重複の調整候補23本、軽い編集72本）を領域ごとに挙げる。領域をまたぐクラスターは先に扱い、境界がすでに前の段階で確定している文章（C8・C9・C14・C15・C17〜C19・C31〜C34・C42・C45・C46 のメンバー）は、確定した境界に合わせる。

#### 手段駆動の各分野

フロントエンド

1. [`tm-fe-inside`](ledger/04-means-and-frontend.md#tm-fe-inside--技術の中身を見る)（重複の調整候補）：前半が [`tm-fe-mechanism`](ledger/04-means-and-frontend.md#tm-fe-mechanism--ラベルよりも仕組みを見る) と同じ論点で、後半が別の主張（C27）。
2. [`tm-fe-predict`](ledger/04-means-and-frontend.md#tm-fe-predict--更新を予測できるか)（重複の調整候補）：三つの論点があり、前後が兄弟と重なる（C28）。
3. [`tm-fe-architecture`](ledger/04-means-and-frontend.md#tm-fe-architecture--フロントエンドアーキテクチャ)（重複の調整候補）：配置と依存の区別が共通技術と同じで、フロントエンドに固有の例がない（C30）。
4. [`tm-fe-reactive`](ledger/04-means-and-frontend.md#tm-fe-reactive--リアクティブでなくてもいい)（軽い編集）：**13.**〜**16.** の格言の連続（C28・C29）。
5. [`tm-fe-hypermedia`](ledger/04-means-and-frontend.md#tm-fe-hypermedia--htmlハイパーメディア中心の開発)（軽い編集）：**11.**〜**18.** の往復と、**19.** の主張が終盤まで出ない（C29）。
6. [`tm-fe-selection`](ledger/04-means-and-frontend.md#tm-fe-selection--技術選定を目的にしない)（軽い編集）：**6.** の例に制約がなく、**9.**〜**11.** が型に寄る（C29）。
7. [`tm-fe-fvsa`](ledger/04-means-and-frontend.md#tm-fe-fvsa--functional-vertical-slice-architecture)（軽い編集）：**18.**〜**20.** の言い直し。**16.** は残す（C30）。
8. [`tm-fe-ui`](ledger/04-means-and-frontend.md#tm-fe-ui--uiライブラリフレームワーク)（軽い編集）：**2.** の問いに例がない（C27）。
9. [`tm-fe-a11y`](ledger/04-means-and-frontend.md#tm-fe-a11y--webアクセシビリティ)（軽い編集）：**4.** が [`tm-frontend`](ledger/04-means-and-frontend.md#tm-frontend--フロントエンド) **6.** の繰り返し（C31）。

維持（10本）：[`tm-fe-webapp`](ledger/04-means-and-frontend.md#tm-fe-webapp--webアプリケーションフレームワーク)、[`tm-fe-web-standards`](ledger/04-means-and-frontend.md#tm-fe-web-standards--web標準)、[`tm-fe-a11y-wcag`](ledger/04-means-and-frontend.md#tm-fe-a11y-wcag--wcagと適合性)、[`tm-fe-a11y-semantics`](ledger/04-means-and-frontend.md#tm-fe-a11y-semantics--セマンティクスとwai-aria)、[`tm-fe-a11y-tree`](ledger/04-means-and-frontend.md#tm-fe-a11y-tree--アクセシビリティツリー)、[`tm-fe-a11y-testing`](ledger/04-means-and-frontend.md#tm-fe-a11y-testing--アクセシビリティの検証)、[`tm-fe-a11y-structure`](ledger/04-means-and-frontend.md#tm-fe-a11y-structure--アクセシビリティを構造で担保する)、`tm-fe-mechanism`、[`tm-fe-declarative`](ledger/04-means-and-frontend.md#tm-fe-declarative--宣言は願望である)、[`tm-fe-sharing`](ledger/04-means-and-frontend.md#tm-fe-sharing--共通化の罠)

バックエンド

1. [`tm-be-web-framework`](ledger/05-backend-and-infra.md#tm-be-web-framework--webフレームワークhttpライブラリ)（重複の調整候補）：六つの論点で中心が分散（C25）。
2. [`tm-be-db-analytics`](ledger/05-backend-and-infra.md#tm-be-db-analytics--分析向けデータベース)（重複の調整候補）：指標の定義が [`tm-de-semantic-metrics`](ledger/07-data-mobile-game.md#tm-de-semantic-metrics--指標に共通の意味を) とほぼ同じ例（C23・C24）。
3. [`tm-be-monolith-distributed`](ledger/05-backend-and-infra.md#tm-be-monolith-distributed--モノリスと分散)（軽い編集）：具体例が一つもない（C26）。
4. [`tm-be-ddd`](ledger/05-backend-and-infra.md#tm-be-ddd--ドメイン駆動設計ddd)（軽い編集）：否定の連続と型の後半（C26）。
5. [`tm-be-constraints`](ledger/05-backend-and-infra.md#tm-be-constraints--制約を設計する)（軽い編集）：曽根壮大さんの発表の要約と著者の整理の書き分け（C19）。
6. [`tm-be-db`](ledger/05-backend-and-infra.md#tm-be-db--データベース)（軽い編集）：同時予約の例と **5.** の重なり（C19）。
7. [`tm-be-rdbms`](ledger/05-backend-and-infra.md#tm-be-rdbms--rdbms)（軽い編集）：親と重なる **14.**〜**17.** と **19.** の締め（C19）。
8. [`tm-be-nosql`](ledger/05-backend-and-infra.md#tm-be-nosql--nosql)（軽い編集）：**14.** に条件がなく、運用負担が三本で繰り返される（C24）。
9. [`tm-be-js-runtime`](ledger/05-backend-and-infra.md#tm-be-js-runtime--javascriptランタイム)（軽い編集）：ベンチマークの重なりとAIの一般論（C25）。
10. [`tm-be-lang`](ledger/05-backend-and-infra.md#tm-be-lang--プログラミング言語)（軽い編集）：観点で選択が変わる例がない（C25）。
11. [`tm-be-architecture`](ledger/05-backend-and-infra.md#tm-be-architecture--バックエンドアーキテクチャ)（軽い編集）：**13.**〜**16.** の両側を並べる一般論（C26）。

維持（10本）：[`tm-be-db-timeseries`](ledger/05-backend-and-infra.md#tm-be-db-timeseries--時系列データベース)、[`tm-be-db-search`](ledger/05-backend-and-infra.md#tm-be-db-search--検索ベクトルデータベース)、[`tm-be-layers-dip`](ledger/05-backend-and-infra.md#tm-be-layers-dip--レイヤーと依存性逆転)、[`tm-be-consistency-cost`](ledger/05-backend-and-infra.md#tm-be-consistency-cost--整合性の代償)、[`tm-be-unknown-outcome`](ledger/05-backend-and-infra.md#tm-be-unknown-outcome--失敗したとは限らない)、[`tm-be-error-handling`](ledger/05-backend-and-infra.md#tm-be-error-handling--エラー処理は大局で考える)、[`tm-be-safety-liveness`](ledger/05-backend-and-infra.md#tm-be-safety-liveness--正しく進めるか)、[`tm-be-performance`](ledger/05-backend-and-infra.md#tm-be-performance--速さは条件次第)、[`tm-be-api-contract`](ledger/05-backend-and-infra.md#tm-be-api-contract--apiは約束である)、[`tm-be-observability`](ledger/05-backend-and-infra.md#tm-be-observability--ログで何が分かる)

インフラ・クラウド

1. [`tm-in-o11y`](ledger/05-backend-and-infra.md#tm-in-o11y--オブザーバビリティ)（重複の調整候補）：`tm-be-observability` と同じ順序で重なり、具体例がない（C21）。
2. [`tm-in-security`](ledger/05-backend-and-infra.md#tm-in-security--クラウドセキュリティ)（重複の調整候補）：親とセキュリティの二本と重なる。クラウドのAPIと権限に絞る（C18）。
3. [`tm-in-cloud`](ledger/05-backend-and-infra.md#tm-in-cloud--クラウドサービス)（重複の調整候補）：[`tm-in-cloud-reasons`](ledger/05-backend-and-infra.md#tm-in-cloud-reasons--クラウドに残る理由) が同じ論点を具体例つきで扱う（C22）。
4. [`tm-in-network`](ledger/05-backend-and-infra.md#tm-in-network--ネットワーク)（重複の調整候補）：中心の例が `tm-be-unknown-outcome` と同じ（C20）。
5. [`tm-in-virtualization`](ledger/05-backend-and-infra.md#tm-in-virtualization--仮想化コンテナ)（軽い編集）：否定が続き、場面がない。
6. [`tm-in-sre`](ledger/05-backend-and-infra.md#tm-in-sre--sre)（軽い編集）：設計思想の文章と重なる部分と締め（C18・C35）。
7. [`tm-in-cicd`](ledger/05-backend-and-infra.md#tm-in-cicd--cicd)（軽い編集）：**16.**〜**18.** と **21.**（C35）。
8. [`tm-in-components`](ledger/05-backend-and-infra.md#tm-in-components--クラウドの構成要素)（軽い編集）：**13.** のつながりと **14.**〜**15.** の重なり（C35）。

維持（8本）：[`tm-in-hosting`](ledger/05-backend-and-infra.md#tm-in-hosting--ホスティングbaas)、[`tm-in-iac`](ledger/05-backend-and-infra.md#tm-in-iac--infrastructure-as-code)、`tm-in-cloud-reasons`、[`tm-in-fewer-failover-parts`](ledger/05-backend-and-infra.md#tm-in-fewer-failover-parts--障害時に仕事を増やさない)、[`tm-in-fail-small`](ledger/05-backend-and-infra.md#tm-in-fail-small--小さく失敗する)、[`tm-in-recovery-reliability`](ledger/05-backend-and-infra.md#tm-in-recovery-reliability--復旧で終わらない)、[`tm-in-ownership`](ledger/05-backend-and-infra.md#tm-in-ownership--運用は他人事ではない)、[`tm-in-platform-users`](ledger/05-backend-and-infra.md#tm-in-platform-users--開発者も利用者である)

AI・機械学習

1. [`tm-ai-eval`](ledger/06-aiml-cs-security.md#tm-ai-eval--モデルの評価)（重複の調整候補）：C8 の境界に合わせて **15.**〜**21.** を直す（C8・C15・C16）。
2. [`tm-ai-genai`](ledger/06-aiml-cs-security.md#tm-ai-genai--生成ai)（重複の調整候補）：中心の論点が [`ai-agent-vs-model`](ledger/03-ai-harness-and-verification.md#ai-agent-vs-model--モデルとエージェントの違い) と重なり、具体例がない（C15）。
3. [`tm-ai-dl`](ledger/06-aiml-cs-security.md#tm-ai-dl--深層学習)（軽い編集）：**16.**〜**20.** が型どおりの防衛論（C16）。
4. [`tm-ai-ml`](ledger/06-aiml-cs-security.md#tm-ai-ml--機械学習)（軽い編集）：使わない選択の担当として残し、一文段落をまとめる（C16）。
5. [`tm-ai-inference`](ledger/06-aiml-cs-security.md#tm-ai-inference--推論の最適化)（軽い編集）：**16.**〜**18.** が [`ai-choice`](ledger/02-ai-practice.md#ai-choice--モデルの選択) とほぼ同じ（C14）。
6. [`tm-ai-mlops`](ledger/06-aiml-cs-security.md#tm-ai-mlops--mlops)（軽い編集）：25段落と長く、フィードバックループを任せる（C35）。
7. [`tm-ai-applied`](ledger/06-aiml-cs-security.md#tm-ai-applied--応用領域)（軽い編集）：**5.** と **7.** の締め（C16）。
8. [`tm-ai-math`](ledger/06-aiml-cs-security.md#tm-ai-math--数学的基礎)（軽い編集）：**4.** と **5.** の呼びかけ（C35）。
9. [`tm-ai-framework`](ledger/06-aiml-cs-security.md#tm-ai-framework--学習フレームワーク)（軽い編集）：**4.** と **6.** の締め（C35）。

維持（7本）：[`tm-ai-training-design`](ledger/06-aiml-cs-security.md#tm-ai-training-design--何を学ばせるか)、[`tm-ai-what-changed`](ledger/06-aiml-cs-security.md#tm-ai-what-changed--学習で何が変わる)、[`tm-ai-abstain`](ledger/06-aiml-cs-security.md#tm-ai-abstain--答えない能力)、[`tm-ai-predict-vs-change`](ledger/06-aiml-cs-security.md#tm-ai-predict-vs-change--予測と介入)、[`tm-ai-skill-acquisition`](ledger/06-aiml-cs-security.md#tm-ai-skill-acquisition--学び方を学べるか)、[`tm-ai-compute-cost`](ledger/06-aiml-cs-security.md#tm-ai-compute-cost--演算だけが計算ではない)、[`tm-ai-research`](ledger/06-aiml-cs-security.md#tm-ai-research--実験から何を知るか)

コンピュータサイエンス

1. [`tm-cs-algo-ds`](ledger/06-aiml-cs-security.md#tm-cs-algo-ds--アルゴリズムデータ構造)（軽い編集）：**3.** の一般論と **4.** の締め（C35）。
2. [`tm-cs-theory`](ledger/06-aiml-cs-security.md#tm-cs-theory--計算の原理)（軽い編集）：**3.** の両論と **4.** の締め（C35）。

維持（7本）：[`tm-cs-limits-of-computation`](ledger/06-aiml-cs-security.md#tm-cs-limits-of-computation--計算の限界を探る)、[`tm-cs-meaning-of-optimal`](ledger/06-aiml-cs-security.md#tm-cs-meaning-of-optimal--何について最適か)、[`tm-cs-language-machine`](ledger/06-aiml-cs-security.md#tm-cs-language-machine--言語が定める約束)、[`tm-cs-numerical-computing`](ledger/06-aiml-cs-security.md#tm-cs-numerical-computing--有限精度の世界)、[`tm-cs-information-discard`](ledger/06-aiml-cs-security.md#tm-cs-information-discard--何を捨てられるか)、[`tm-cs-prove-without-revealing`](ledger/06-aiml-cs-security.md#tm-cs-prove-without-revealing--秘密のまま証明する)、[`tm-cs-programming-for-whom`](ledger/06-aiml-cs-security.md#tm-cs-programming-for-whom--誰のためのプログラミング)

セキュリティ

1. [`tm-se-risk`](ledger/06-aiml-cs-security.md#tm-se-risk--リスク脅威モデリング)（軽い編集）：信頼境界の場面がなく、**3.** が親と同じ文（C18）。

維持（11本）：[`tm-se-web`](ledger/06-aiml-cs-security.md#tm-se-web--webアプリケーションセキュリティ)、[`tm-se-crypto`](ledger/06-aiml-cs-security.md#tm-se-crypto--暗号技術)、[`tm-se-vuln`](ledger/06-aiml-cs-security.md#tm-se-vuln--脆弱性診断管理)、[`tm-se-supply`](ledger/06-aiml-cs-security.md#tm-se-supply--ソフトウェアサプライチェーン)、[`tm-se-secure-by-default`](ledger/06-aiml-cs-security.md#tm-se-secure-by-default--安全を利用者任せにしない)、[`tm-se-vulnerability-classes`](ledger/06-aiml-cs-security.md#tm-se-vulnerability-classes--脆弱性を根から減らす)、[`tm-se-human-error`](ledger/06-aiml-cs-security.md#tm-se-human-error--人は間違えるもの)、[`tm-se-whom-encryption-protects`](ledger/06-aiml-cs-security.md#tm-se-whom-encryption-protects--誰を信頼するのか)、[`tm-se-patch-delivery`](ledger/06-aiml-cs-security.md#tm-se-patch-delivery--修正を届けるまで)、[`tm-se-after-easy-discovery`](ledger/06-aiml-cs-security.md#tm-se-after-easy-discovery--脆弱性発見のその先)、[`tm-se-silent-alerts`](ledger/06-aiml-cs-security.md#tm-se-silent-alerts--沈黙は安全ではない)

データエンジニアリング

1. [`tm-de-platform`](ledger/07-data-mobile-game.md#tm-de-platform--データ基盤)（重複の調整候補）：**1.**・**2.** が兄弟と重なる。#202 の例に沿って基盤の選び方に絞る（C23）。
2. [`tm-de-data-contracts`](ledger/07-data-mobile-game.md#tm-de-data-contracts--データ契約の限界)（軽い編集）：発信者が Gable の創業者であることが本文にない。**2.** に一文足せば足りる。
3. [`tm-de-quality`](ledger/07-data-mobile-game.md#tm-de-quality--データ品質ガバナンス)（軽い編集）：**3.** が親と同じ内容（C34）。
4. [`tm-de-pipeline`](ledger/07-data-mobile-game.md#tm-de-pipeline--データパイプライン)（軽い編集）：**2.** に場面がない（C35）。

維持（7本）：[`tm-de-batch-stream`](ledger/07-data-mobile-game.md#tm-de-batch-stream--バッチストリーム処理)、[`tm-de-modeling-with-ai`](ledger/07-data-mobile-game.md#tm-de-modeling-with-ai--データモデリングは要るのか)、[`tm-de-scale-of-compute`](ledger/07-data-mobile-game.md#tm-de-scale-of-compute--本当に分散が必要か)、[`tm-de-delivering-data`](ledger/07-data-mobile-game.md#tm-de-delivering-data--データが届くまで)、[`tm-de-bitemporal`](ledger/07-data-mobile-game.md#tm-de-bitemporal--いつの事実か)、[`tm-de-open-formats`](ledger/07-data-mobile-game.md#tm-de-open-formats--オープン形式の限界)、`tm-de-semantic-metrics`

モバイル・デスクトップ

1. [`tm-mo-cross`](ledger/07-data-mobile-game.md#tm-mo-cross--クロスプラットフォーム)（重複の調整候補）：**3.**〜**4.** の共有範囲の判断を任せ、**2.** を中心にする（C9）。
2. [`tm-mo-device-lifecycle`](ledger/07-data-mobile-game.md#tm-mo-device-lifecycle--デバイスapiライフサイクル)（軽い編集）：**4.** の同期を任せる（C35）。
3. [`tm-mo-distribution`](ledger/07-data-mobile-game.md#tm-mo-distribution--アプリケーション配信)（軽い編集）：**7.** のAIの段落が具体的な互換性の話とつながらない。
4. [`tm-mo-ios`](ledger/07-data-mobile-game.md#tm-mo-ios--ios)（軽い編集）：**4.**・**5.** に場面がなく、**6.** が主張を言い切らない。
5. [`tm-mo-android`](ledger/07-data-mobile-game.md#tm-mo-android--android)（軽い編集）：折りたたみ端末の具体例がなく、**5.** がつながらない。
6. [`tm-mo-desktop`](ledger/07-data-mobile-game.md#tm-mo-desktop--デスクトップ)（軽い編集）：**5.** の一般論。

維持（7本）：[`tm-mo-why-share-code`](ledger/07-data-mobile-game.md#tm-mo-why-share-code--共通化の前提は変わる)、[`tm-mo-async-concurrency`](ledger/07-data-mobile-game.md#tm-mo-async-concurrency--非同期と並行は別物)、[`tm-mo-critical-path`](ledger/07-data-mobile-game.md#tm-mo-critical-path--利用者の経路を速くする)、[`tm-mo-local-data`](ledger/07-data-mobile-game.md#tm-mo-local-data--データは誰のもの)、[`tm-mo-native-behavior`](ledger/07-data-mobile-game.md#tm-mo-native-behavior--ネイティブらしさとは)、[`tm-mo-ffi-boundaries`](ledger/07-data-mobile-game.md#tm-mo-ffi-boundaries--osと協調する)、[`tm-mo-less-rendering`](ledger/07-data-mobile-game.md#tm-mo-less-rendering--描画しないという最適化)

ゲーム・グラフィックス

1. [`tm-ga-engine`](ledger/07-data-mobile-game.md#tm-ga-engine--ゲームエンジンフレームワーク)（主張・構成の改稿）：論点が六つに分かれ、具体例がなく、締めが二か所で定型（C33）。
2. [`tm-ga-lang`](ledger/07-data-mobile-game.md#tm-ga-lang--プログラミング言語)（軽い編集）：**5.**・**6.** が兄弟と重なる（C33）。
3. [`tm-ga-procedural`](ledger/07-data-mobile-game.md#tm-ga-procedural--生成で世界を描く)（軽い編集）：**2.** 後半が出典の一覧になっている。
4. [`tm-ga-cg`](ledger/07-data-mobile-game.md#tm-ga-cg--コンピュータグラフィックス)（軽い編集）：近似と知覚に技法の例がない。
5. [`tm-ga-api`](ledger/07-data-mobile-game.md#tm-ga-api--グラフィックスapi)（軽い編集）：**3.** に具体例がなく、**6.** が一般的な締め。

維持（10本）：[`tm-ga-design`](ledger/07-data-mobile-game.md#tm-ga-design--ゲームの設計と実行)、[`tm-ga-network`](ledger/07-data-mobile-game.md#tm-ga-network--リアルタイム通信)、[`tm-ga-assets`](ledger/07-data-mobile-game.md#tm-ga-assets--アセット制作)、[`tm-ga-meaningful-choice`](ledger/07-data-mobile-game.md#tm-ga-meaningful-choice--選ぶ意味を作る)、[`tm-ga-balance`](ledger/07-data-mobile-game.md#tm-ga-balance--勝率だけでは測れない)、[`tm-ga-frame-timing`](ledger/07-data-mobile-game.md#tm-ga-frame-timing--平均fpsの罠)、[`tm-ga-netcode-fairness`](ledger/07-data-mobile-game.md#tm-ga-netcode-fairness--通信と公平性)、[`tm-ga-dev-tools`](ledger/07-data-mobile-game.md#tm-ga-dev-tools--制作環境もゲームの一部)、[`tm-ga-accessibility`](ledger/07-data-mobile-game.md#tm-ga-accessibility--何を難しくするのか)、[`tm-ga-end-of-service`](ledger/07-data-mobile-game.md#tm-ga-end-of-service--運営終了のその先)

組み込み・ハードウェア

1. [`tm-em-lang`](ledger/08-embedded-uiux.md#tm-em-lang--プログラミング言語)（軽い編集）：**6.** の勧めの締め。
2. [`tm-em-fpga-design`](ledger/08-embedded-uiux.md#tm-em-fpga-design--fpgaデジタル設計)（軽い編集）：**3.** 末尾の定型の締め。

維持（13本）：[`tm-em-mcu`](ledger/08-embedded-uiux.md#tm-em-mcu--マイクロコントローラ)、[`tm-em-circuits`](ledger/08-embedded-uiux.md#tm-em-circuits--電子回路計測)、[`tm-em-firmware-rtos`](ledger/08-embedded-uiux.md#tm-em-firmware-rtos--ファームウェアrtos)、[`tm-em-protocol`](ledger/08-embedded-uiux.md#tm-em-protocol--通信プロトコル)、[`tm-em-pcb-manufacturing`](ledger/08-embedded-uiux.md#tm-em-pcb-manufacturing--pcb設計製造)、[`tm-em-design-automation`](ledger/08-embedded-uiux.md#tm-em-design-automation--自動配線は設計の一部)、[`tm-em-datasheet`](ledger/08-embedded-uiux.md#tm-em-datasheet--データシートの外側)、[`tm-em-measurement`](ledger/08-embedded-uiux.md#tm-em-measurement--測定を疑う)、[`tm-em-timing`](ledger/08-embedded-uiux.md#tm-em-timing--時間も仕様である)、[`tm-em-battery-life`](ledger/08-embedded-uiux.md#tm-em-battery-life--電池の寿命を設計する)、[`tm-em-hardware-in-loop`](ledger/08-embedded-uiux.md#tm-em-hardware-in-loop--実機で確かめるべきこと)、[`tm-em-safe-updates`](ledger/08-embedded-uiux.md#tm-em-safe-updates--更新に失敗しても)、[`tm-em-manufacturing`](ledger/08-embedded-uiux.md#tm-em-manufacturing--試作と量産の壁)

UI/UX

1. [`tm-ux-metrics`](ledger/08-embedded-uiux.md#tm-ux-metrics--指標は体験ではない)（重複の調整候補）：C8 で利用者行動の観察を担う。**1.**・**7.** を絞り、**3.** の例を替える。**2.**・**4.**〜**6.** は移したり削ったりしない（C8）。
2. [`tm-ux-design-output`](ledger/08-embedded-uiux.md#tm-ux-design-output--デザインは出力ではない)（軽い編集）：**7.** 二文目が曖昧で、**8.** が [`tm-ux-service`](ledger/08-embedded-uiux.md#tm-ux-service--画面の外まで設計する) と同じ形（C32）。
3. [`tm-ux-a11y`](ledger/08-embedded-uiux.md#tm-ux-a11y--アクセシビリティとインクルーシブデザイン)（軽い編集）：当事者の参加に例がない（C31）。
4. [`tm-ux-research`](ledger/08-embedded-uiux.md#tm-ux-research--ユーザーリサーチ評価)（軽い編集）：**3.** 末尾の一文（C32）。

維持（8本）：[`tm-ux-ui`](ledger/08-embedded-uiux.md#tm-ux-ui--uiデザイン)、[`tm-ux-design-system`](ledger/08-embedded-uiux.md#tm-ux-design-system--デザインシステム)、[`tm-ux-friction`](ledger/08-embedded-uiux.md#tm-ux-friction--摩擦にも意味がある)、[`tm-ux-motion`](ledger/08-embedded-uiux.md#tm-ux-motion--動きで変化を伝える)、[`tm-ux-context`](ledger/08-embedded-uiux.md#tm-ux-context--情報に文脈を与える)、[`tm-ux-synthetic-users`](ledger/08-embedded-uiux.md#tm-ux-synthetic-users--aiは利用者になれるか)、`tm-ux-service`、[`tm-ux-agency`](ledger/08-embedded-uiux.md#tm-ux-agency--主導権は誰にある)

続けて読むと同じ締め（「〜を理解することにも、〜の専門性がある」）が繰り返される設計思想の文章（`tm-mo-critical-path` **8.**、`tm-mo-native-behavior` **7.**、`tm-de-bitemporal` **8.**、`tm-de-semantic-metrics` **8.**、`tm-ga-dev-tools` **7.** など）は、台帳07が個別の課題にしていないので維持のままにし、#202 の読み合わせで見直す候補として残す。

#### 共通技術

1. [`tech-common`](ledger/01-start-and-tech-paths.md#tech-common--共通技術)（軽い編集）：**3.** が [`tc-design`](ledger/01-start-and-tech-paths.md#tc-design--ソフトウェア設計) **1.** と同じ文で始まり、**5.**・**8.** が一般論と定型（C30）。

維持（6本）：`tc-design`、[`tc-no-silver-bullet`](ledger/01-start-and-tech-paths.md#tc-no-silver-bullet--銀の弾丸はない)、[`tc-placement-dependency-behavior`](ledger/01-start-and-tech-paths.md#tc-placement-dependency-behavior--配置依存関係振る舞い)、[`tc-tdd`](ledger/01-start-and-tech-paths.md#tc-tdd--テスト駆動開発tdd)、[`tc-formal`](ledger/01-start-and-tech-paths.md#tc-formal--形式手法)、[`tc-formal-what-proved`](ledger/01-start-and-tech-paths.md#tc-formal-what-proved--何を証明したのか)

#### 目的駆動

1. [`tp-solve`](ledger/01-start-and-tech-paths.md#tp-solve--課題解決業務効率化)（主張・構成の改稿）：観察から判断に進む流れがなく、変えない判断に根拠がない（C40）。
2. [`tp-contest`](ledger/01-start-and-tech-paths.md#tp-contest--技術競技コンテスト)（主張・構成の改稿）：反復練習できる能力、比較可能な課題、競技性の影響が扱われていない。
3. [`tp-team`](ledger/01-start-and-tech-paths.md#tp-team--チーム開発)（重複の調整候補）：**3.**〜**4.** が [`cw-team`](ledger/10-intellect-collaboration.md#cw-team--協働チームワーク) と同じ。共同制作に固有の制約に寄せる（C6）。
4. [`tech-purpose`](ledger/01-start-and-tech-paths.md#tech-purpose--目的駆動)（軽い編集）：**7.** の定型の締め（C40）。

維持（6本）：[`tp-product`](ledger/01-start-and-tech-paths.md#tp-product--個人開発プロダクト開発)、[`tp-team-waterfall-agile`](ledger/01-start-and-tech-paths.md#tp-team-waterfall-agile--ウォーターフォールとアジャイル)、[`tp-team-scrum`](ledger/01-start-and-tech-paths.md#tp-team-scrum--スクラム)、[`tp-hackathon`](ledger/01-start-and-tech-paths.md#tp-hackathon--ハッカソン)、[`tp-oss`](ledger/01-start-and-tech-paths.md#tp-oss--oss開発貢献)、[`tp-research`](ledger/01-start-and-tech-paths.md#tp-research--研究技術検証)

#### 対人・協働

1. [`cw-right-vs-moving`](ledger/10-intellect-collaboration.md#cw-right-vs-moving--正しさと人を動かすこと)（重複の調整候補）：例の場面と論点を兄弟と共有している。この文章の分担を先に決める（C5）。
2. `cw-team`（重複の調整候補）：**3.**〜**4.** が `tp-team` と同じ（C6）。
3. [`cw-express`](ledger/10-intellect-collaboration.md#cw-express--言語化伝達)（重複の調整候補）：[`il-writing-and-thinking`](ledger/10-intellect-collaboration.md#il-writing-and-thinking--書くことと考えること) の主張を短くしたもの（C44）。
4. [`cw-point-to-proposal`](ledger/10-intellect-collaboration.md#cw-point-to-proposal--指摘から提案へ)（軽い編集）：例を提案まで続ける（C5）。
5. [`cw-why-opinions-differ`](ledger/10-intellect-collaboration.md#cw-why-opinions-differ--意見が異なる理由)（軽い編集）：**15.**〜**18.** が親の結論の繰り返し（C5）。
6. [`cw-trust`](ledger/10-intellect-collaboration.md#cw-trust--信頼責任)（軽い編集）：**4.** の例を子に任せ、**10.** を解消する（C43）。
7. [`collaboration-intro`](ledger/10-intellect-collaboration.md#collaboration-intro--他者との向き合い方)（軽い編集）：**10.** の締め（C6）。
8. [`cw-feedback`](ledger/10-intellect-collaboration.md#cw-feedback--フィードバック)（軽い編集）：22段落で焦点が散り、**22.** が定型。
9. [`cw-lead`](ledger/10-intellect-collaboration.md#cw-lead--リーダーシップフォロワーシップ)（軽い編集）：一般論で場面がなく、**4.** が重なる（C6）。

維持（8本）：[`cw-understand`](ledger/10-intellect-collaboration.md#cw-understand--相互理解)、[`cw-attitude-vs-ability`](ledger/10-intellect-collaboration.md#cw-attitude-vs-ability--態度と能力)、[`cw-listen-to-expertise`](ledger/10-intellect-collaboration.md#cw-listen-to-expertise--専門性に耳を傾ける)、[`cw-entrusted-not-alone`](ledger/10-intellect-collaboration.md#cw-entrusted-not-alone--任されることと一人で解決すること)、[`cw-work-between-roles`](ledger/10-intellect-collaboration.md#cw-work-between-roles--役割の境界に落ちる仕事)、[`cw-align-expectations`](ledger/10-intellect-collaboration.md#cw-align-expectations--期待される役割をすり合わせる)、[`cw-discuss`](ledger/10-intellect-collaboration.md#cw-discuss--議論合意形成)、[`cw-bad-news`](ledger/10-intellect-collaboration.md#cw-bad-news--悪い知らせを伝えること受け取ること)

#### 教養・知的能力

1. [`il-humanities`](ledger/10-intellect-collaboration.md#il-humanities--人文科学社会科学)（主張・構成の改稿）：三本が同じ型で、学問の見方を体験できる例がない。経済学のインセンティブや歴史の経緯などの例を一つ中心に置く。
2. [`il-science`](ledger/10-intellect-collaboration.md#il-science--自然科学)（主張・構成の改稿）：同上。仮説と検証、理論の更新の例を中心に置く。
3. [`il-arts`](ledger/10-intellect-collaboration.md#il-arts--芸術文化)（主張・構成の改稿）：同上。作品の見え方の変化の例を中心に置く。
4. [`il-quant`](ledger/10-intellect-collaboration.md#il-quant--定量的思考)（重複の調整候補）：評価のクラスターで、ほかの三つの文章と同じ例と理由を使っている（C8）。
5. `il-writing-and-thinking`（軽い編集）：**20.**〜**21.** だけを直す（C44）。
6. [`intellect-intro`](ledger/10-intellect-collaboration.md#intellect-intro--世界の捉え方)（軽い編集）：**11.** の締めと、**3.** が [`il-ethics`](ledger/10-intellect-collaboration.md#il-ethics--倫理価値判断) **1.** と同じ。
7. [`il-logic`](ledger/10-intellect-collaboration.md#il-logic--論理的思考推論)（軽い編集）：具体例がなく型に近い。
8. [`il-info`](ledger/10-intellect-collaboration.md#il-info--情報リテラシー)（軽い編集）：具体例がなく型に近い。
9. [`il-language`](ledger/10-intellect-collaboration.md#il-language--言語読解)（軽い編集）：「例えば」の後に具体的な言葉がない。
10. `il-ethics`（軽い編集）：**5.** に技術の場面がなく、**8.**〜**9.** の締めが二つ続く。

維持（6本）：[`il-similar-vs-same`](ledger/10-intellect-collaboration.md#il-similar-vs-same--似ていることと同じであること)、[`il-structural-problems`](ledger/10-intellect-collaboration.md#il-structural-problems--構造によって生まれる問題)、[`il-inquiry`](ledger/10-intellect-collaboration.md#il-inquiry--問い探究)、[`il-accumulated-thinking`](ledger/10-intellect-collaboration.md#il-accumulated-thinking--思考の蓄積)、[`il-acquiring-questions`](ledger/10-intellect-collaboration.md#il-acquiring-questions--問いを獲得するということ)、[`il-lost-in-summary`](ledger/10-intellect-collaboration.md#il-lost-in-summary--要約することで失われるもの)

#### キャリア・社会理解

1. [`cr-market`](ledger/09-career-network.md#cr-market--労働市場採用の仕組み)（重複の調整候補）：採用経路の説明が `cr-strategy` と重なっている（C7・C46）。育成機会の減少（**4.**〜**5.**）は企業の観点として残す（C45）。
2. [`cr-strategy`](ledger/09-career-network.md#cr-strategy--就職活動の戦略)（重複の調整候補）：採用経路を分け合い、**12.**〜**16.** が同じ結論を繰り返す（C7・C47）。
3. [`cr-whose-productivity`](ledger/09-career-network.md#cr-whose-productivity--誰のいつの生産性なのか)（軽い編集）：**18.**〜**19.** を短くする（C8・C46）。**12.**〜**13.** は長期的な生産性の観点として残す（C45）。
4. [`cr-company`](ledger/09-career-network.md#cr-company--企業組織理解)（軽い編集）：**9.**〜**10.** を任せる（C46）。
5. [`cr-longterm`](ledger/09-career-network.md#cr-longterm--長期的なキャリア形成)（軽い編集）：**6.**〜**11.** を最小限にする（C46）。
6. [`cr-being-evaluated`](ledger/09-career-network.md#cr-being-evaluated--企業から評価されるということ)（軽い編集）：**18.**〜**20.** を `cw-align-expectations` と分担する（C7・C8）。
7. [`cr-presenting`](ledger/09-career-network.md#cr-presenting--自己提示選考)（軽い編集）：**14.**〜**17.** をまとめ、締めを置き換える（C7・C43・C47）。
8. [`cr-choice`](ledger/09-career-network.md#cr-choice--キャリア選択)（軽い編集）：**1.** と **12.**〜**14.**（C47）。
9. [`cr-choosing-environment`](ledger/09-career-network.md#cr-choosing-environment--働く環境を選ぶ)（軽い編集）：**17.**〜**18.** を具体にするか削り、**1.**〜**8.** を短くつなぐ。

維持（10本）：[`career-intro`](ledger/09-career-network.md#career-intro--社会との接続の仕方)、[`cr-industry`](ledger/09-career-network.md#cr-industry--産業業界理解)、[`cr-beyond-expertise`](ledger/09-career-network.md#cr-beyond-expertise--専門性の向こう側)、[`cr-working`](ledger/09-career-network.md#cr-working--働くということ)、[`cr-work-vs-personal-dev`](ledger/09-career-network.md#cr-work-vs-personal-dev--仕事と個人開発は異なる)、[`cr-loving-work`](ledger/09-career-network.md#cr-loving-work--好きなことを仕事にするということ)、[`cr-what-pay-is-for`](ledger/09-career-network.md#cr-what-pay-is-for--給与は何に対して支払われるのか)、[`cr-internship-and-labor`](ledger/09-career-network.md#cr-internship-and-labor--インターンシップと労働)、[`cr-desire-and-org`](ledger/09-career-network.md#cr-desire-and-org--自分の欲求と組織の目的)、[`cr-work-society`](ledger/09-career-network.md#cr-work-society--働くことと社会)

#### 人脈・社会的資産

1. [`nw-opportunity`](ledger/09-career-network.md#nw-opportunity--機会の獲得創出)（主張・構成の改稿）：固有の **5.** が一文で通り過ぎられ、残りは兄弟と同じ内容と型の留保（C41）。
2. [`nw-credibility`](ledger/09-career-network.md#nw-credibility--社会的信用認知)（重複の調整候補）：ほぼすべての段落が子か `cw-trust` と重なり、**12.** の締めが主張と逆向き（C7・C43）。
3. [`nw-ties`](ledger/09-career-network.md#nw-ties--人とのつながり)（軽い編集）：**11.**〜**12.** が親の言い直し（C41）。
4. [`nw-output`](ledger/09-career-network.md#nw-output--発信アウトプット)（軽い編集）：論点が並び **8.**〜**9.** が埋もれる（C41）。
5. [`nw-fame-vs-ability`](ledger/09-career-network.md#nw-fame-vs-ability--知名度と能力は異なる)（軽い編集）：**9.**〜**11.** と **16.**〜**17.**（C43）。
6. [`nw-give-back`](ledger/09-career-network.md#nw-give-back--他者社会への還元)（軽い編集）：**9.** と **10.** の重複（C41）。

維持（4本）：[`network-intro`](ledger/09-career-network.md#network-intro--人とのつながり方)、[`nw-community`](ledger/09-career-network.md#nw-community--コミュニティ)、[`nw-community-festival`](ledger/09-career-network.md#nw-community-festival--技術コミュニティというお祭り)、[`nw-unadorned-trust`](ledger/09-career-network.md#nw-unadorned-trust--飾らないことによって得られる信頼)

#### その他（全体の入口と志向の見方）

1. [`expertise-intro`](ledger/01-start-and-tech-paths.md#expertise-intro--志向の見方)（重複の調整候補）：[`tech-means`](ledger/01-start-and-tech-paths.md#tech-means--手段駆動) と同じ理由（**4.**・**7.**）を先に述べ、三つの志向のうち探索駆動の位置づけが一言しかない（C40）。**5.** の著者の主張は残す。
2. `tech-means`（軽い編集）：結論が親と同じ循環の記述で終わる（C17・C40）。

維持（1本）：[`start`](ledger/01-start-and-tech-paths.md#start--はじめに)

## 保護する文章

オーナーが名前を挙げた8本は、タイトルを [status.md](status.md) で確かめた。どれも判断は維持で、改稿しない。

| タイトル | ID | 段階 | 残す理由と箇所 |
| --- | --- | --- | --- |
| 共通化の罠 | [`tm-fe-sharing`](ledger/04-means-and-frontend.md#tm-fe-sharing--共通化の罠) | #202 | **2.** の対比、**4.**〜**5.** の経過、**6.** の捉え直し、**13.** の判断基準。**11.** の留保は判断の時期を示す。C9 の文章と統合や言い直しで近づけない |
| 失敗したとは限らない | [`tm-be-unknown-outcome`](ledger/05-backend-and-infra.md#tm-be-unknown-outcome--失敗したとは限らない) | #202 | **3.** の再試行する危険としない危険、**6.** の「同じ商品を二回注文したい利用者もいます」、**7.**〜**8.** の冪等性キーの適用範囲 |
| 最短経路を正しい経路にする | [`ai-shortest-path`](ledger/03-ai-harness-and-verification.md#ai-shortest-path--最短経路を正しい経路にする) | #200 | **2.**〜**7.** の認可の例（#200 が保持を求める）、**10.**〜**14.** の留保と `any` による逸脱の明示 |
| 検証機構の独立性 | [`ai-verification-independence`](ledger/03-ai-harness-and-verification.md#ai-verification-independence--検証機構の独立性) | #200 | **8.**〜**9.** のテストの期待値の書き換え（#200 が保持を求める）、**10.**〜**12.**、**15.**〜**17.** |
| 要約することで失われるもの | [`il-lost-in-summary`](ledger/10-intellect-collaboration.md#il-lost-in-summary--要約することで失われるもの) | #202 | **9.**〜**11.** の理由、**15.**〜**16.** の範囲 |
| ウォーターフォールとアジャイル | [`tp-team-waterfall-agile`](ledger/01-start-and-tech-paths.md#tp-team-waterfall-agile--ウォーターフォールとアジャイル) | #202 | Royce の論文で通説を崩し、Dave Thomas と Martin Fowler の批判を経て **25.** に至る構成、**19.** の「小さく作ることと、小さな視野でものを作ることは異なります」 |
| 成長できる環境は平等ではない | [`lf-unequal-start`](ledger/11-life.md#lf-unequal-start--成長できる環境は平等ではない) | #201 | 交通費の例（**9.**〜**10.**）、**13.** と **20.** の区別、**18.**〜**19.** の留保 |
| エンジニアにならなくてもいい | [`lf-not-becoming-engineer`](ledger/11-life.md#lf-not-becoming-engineer--エンジニアにならなくてもいい) | #201 | ロードマップ自身の前提を著者の立場から問い直す主張。[`cr-choice`](ledger/09-career-network.md#cr-choice--キャリア選択) の改稿で取り込んだり弱めたりしない |

台帳が保護を求めた文章と文は次のとおり。

- AIの扱い方：[`ai-software-factory`](ledger/02-ai-practice.md#ai-software-factory--ソフトウェアファクトリーという言葉)（名称への批判、別の比喩、マーケティング用語化の指摘、**26.**〜**28.** の設計判断。#200 は出典の書き分けに限って直す）、[`ai-adr`](ledger/03-ai-harness-and-verification.md#ai-adr--adrは何を残すためのものか)（**19.** の事後的な正当化、**33.**）、[`ai-keeping-growth`](ledger/02-ai-practice.md#ai-keeping-growth--能力獲得の機会を失わない) **17.**〜**18.**、[`ai-verification`](ledger/02-ai-practice.md#ai-verification--verification成果物の検証)・[`ai-evals`](ledger/02-ai-practice.md#ai-evals--evalsエージェントの評価)・[`ai-harness`](ledger/02-ai-practice.md#ai-harness--ハーネスエンジニアリング)、[`ai-process`](ledger/02-ai-practice.md#ai-process--ai時代の開発プロセス)・[`ai-risk-based-review`](ledger/02-ai-practice.md#ai-risk-based-review--リスクベースのレビュー)・[`ai-incident-feedback`](ledger/02-ai-practice.md#ai-incident-feedback--インシデントを開発基盤に還元する)、[`ai-amplifier`](ledger/02-ai-practice.md#ai-amplifier--aiは増幅器なのか)・[`ai-productivity-vs-value`](ledger/02-ai-practice.md#ai-productivity-vs-value--生産性と価値は異なる)・[`ai-implementation-vs-understanding`](ledger/02-ai-practice.md#ai-implementation-vs-understanding--実装コストと理解コスト)、[`ai-fewer-constraints`](ledger/03-ai-harness-and-verification.md#ai-fewer-constraints--制約を増やしすぎない) **14.**〜**15.**・[`ai-hard-soft-constraints`](ledger/03-ai-harness-and-verification.md#ai-hard-soft-constraints--hard-constraintssoft-constraints) **10.**〜**15.**、[`ai-done-criteria`](ledger/03-ai-harness-and-verification.md#ai-done-criteria--完了条件を定義する)・[`ai-bottleneck`](ledger/03-ai-harness-and-verification.md#ai-bottleneck--ボトルネックはどこにあるのか)・[`ai-parallel-after-trust`](ledger/03-ai-harness-and-verification.md#ai-parallel-after-trust--信頼できるようになってから並列化する)。
- 目的駆動と共通技術：[`tp-team-scrum`](ledger/01-start-and-tech-paths.md#tp-team-scrum--スクラム) **9.**・**12.**・**17.**、[`tp-product`](ledger/01-start-and-tech-paths.md#tp-product--個人開発プロダクト開発)・[`tp-hackathon`](ledger/01-start-and-tech-paths.md#tp-hackathon--ハッカソン)（**3.** の「技術者が参加する競技である以上」を中立化しない）、[`tc-formal`](ledger/01-start-and-tech-paths.md#tc-formal--形式手法)・[`tc-formal-what-proved`](ledger/01-start-and-tech-paths.md#tc-formal-what-proved--何を証明したのか)（**30.**・**37.**）、[`start`](ledger/01-start-and-tech-paths.md#start--はじめに) **6.**〜**10.**。
- 探索駆動：[`te-start-improving`](ledger/01-start-and-tech-paths.md#te-start-improving--上達するということ)・[`te-start-being-bad`](ledger/01-start-and-tech-paths.md#te-start-being-bad--下手である時間)・[`te-start-unlearning`](ledger/01-start-and-tech-paths.md#te-start-unlearning--学び捨てるということ)・[`te-interest-ride`](ledger/01-start-and-tech-paths.md#te-interest-ride--他者の興味に便乗する)、[`te-beyond`](ledger/01-start-and-tech-paths.md#te-beyond--技術以外の世界に触れる) **6.**〜**7.**。
- フロントエンド：[`tm-fe-declarative`](ledger/04-means-and-frontend.md#tm-fe-declarative--宣言は願望である)、[`tm-fe-mechanism`](ledger/04-means-and-frontend.md#tm-fe-mechanism--ラベルよりも仕組みを見る)、[`tm-fe-web-standards`](ledger/04-means-and-frontend.md#tm-fe-web-standards--web標準)、[`tm-fe-webapp`](ledger/04-means-and-frontend.md#tm-fe-webapp--webアプリケーションフレームワーク)、アクセシビリティの子5本（[`tm-fe-a11y-wcag`](ledger/04-means-and-frontend.md#tm-fe-a11y-wcag--wcagと適合性)、[`tm-fe-a11y-semantics`](ledger/04-means-and-frontend.md#tm-fe-a11y-semantics--セマンティクスとwai-aria)、[`tm-fe-a11y-tree`](ledger/04-means-and-frontend.md#tm-fe-a11y-tree--アクセシビリティツリー)、[`tm-fe-a11y-testing`](ledger/04-means-and-frontend.md#tm-fe-a11y-testing--アクセシビリティの検証)、[`tm-fe-a11y-structure`](ledger/04-means-and-frontend.md#tm-fe-a11y-structure--アクセシビリティを構造で担保する)）、[`tm-fe-fvsa`](ledger/04-means-and-frontend.md#tm-fe-fvsa--functional-vertical-slice-architecture) **16.**。導入文の改稿でも残す例：[`tm-frontend`](ledger/04-means-and-frontend.md#tm-frontend--フロントエンド) **7.**、[`tm-game`](ledger/04-means-and-frontend.md#tm-game--ゲームグラフィックス) **4.**、[`tm-uiux`](ledger/04-means-and-frontend.md#tm-uiux--uiux) **4.**、[`tm-embedded`](ledger/04-means-and-frontend.md#tm-embedded--組み込みハードウェア) **2.**〜**6.**、[`tm-data`](ledger/04-means-and-frontend.md#tm-data--データエンジニアリング) **6.**、[`tm-backend`](ledger/04-means-and-frontend.md#tm-backend--バックエンド) **4.**。
- バックエンドとインフラ：設計思想の13本（[`tm-be-consistency-cost`](ledger/05-backend-and-infra.md#tm-be-consistency-cost--整合性の代償)、`tm-be-unknown-outcome`、[`tm-be-error-handling`](ledger/05-backend-and-infra.md#tm-be-error-handling--エラー処理は大局で考える)、[`tm-be-safety-liveness`](ledger/05-backend-and-infra.md#tm-be-safety-liveness--正しく進めるか)、[`tm-be-performance`](ledger/05-backend-and-infra.md#tm-be-performance--速さは条件次第)、[`tm-be-api-contract`](ledger/05-backend-and-infra.md#tm-be-api-contract--apiは約束である)、[`tm-be-observability`](ledger/05-backend-and-infra.md#tm-be-observability--ログで何が分かる)、[`tm-in-cloud-reasons`](ledger/05-backend-and-infra.md#tm-in-cloud-reasons--クラウドに残る理由)、[`tm-in-fewer-failover-parts`](ledger/05-backend-and-infra.md#tm-in-fewer-failover-parts--障害時に仕事を増やさない)、[`tm-in-fail-small`](ledger/05-backend-and-infra.md#tm-in-fail-small--小さく失敗する)、[`tm-in-recovery-reliability`](ledger/05-backend-and-infra.md#tm-in-recovery-reliability--復旧で終わらない)、[`tm-in-ownership`](ledger/05-backend-and-infra.md#tm-in-ownership--運用は他人事ではない)、[`tm-in-platform-users`](ledger/05-backend-and-infra.md#tm-in-platform-users--開発者も利用者である)）、`tm-in-ownership` **6.**、[`tm-be-architecture`](ledger/05-backend-and-infra.md#tm-be-architecture--バックエンドアーキテクチャ) **17.** の著者の断り、[`tm-be-db-timeseries`](ledger/05-backend-and-infra.md#tm-be-db-timeseries--時系列データベース)・[`tm-be-db-search`](ledger/05-backend-and-infra.md#tm-be-db-search--検索ベクトルデータベース)・[`tm-be-layers-dip`](ledger/05-backend-and-infra.md#tm-be-layers-dip--レイヤーと依存性逆転)・[`tm-in-hosting`](ledger/05-backend-and-infra.md#tm-in-hosting--ホスティングbaas)・[`tm-in-iac`](ledger/05-backend-and-infra.md#tm-in-iac--infrastructure-as-code)。
- AI・機械学習、CS、セキュリティ：設計思想の21本すべて。特に [`tm-ai-what-changed`](ledger/06-aiml-cs-security.md#tm-ai-what-changed--学習で何が変わる) **6.**、[`tm-cs-limits-of-computation`](ledger/06-aiml-cs-security.md#tm-cs-limits-of-computation--計算の限界を探る) **5.**・**8.**、[`tm-cs-meaning-of-optimal`](ledger/06-aiml-cs-security.md#tm-cs-meaning-of-optimal--何について最適か) **7.**、[`tm-se-vulnerability-classes`](ledger/06-aiml-cs-security.md#tm-se-vulnerability-classes--脆弱性を根から減らす) **5.**〜**6.**、[`tm-se-whom-encryption-protects`](ledger/06-aiml-cs-security.md#tm-se-whom-encryption-protects--誰を信頼するのか) **7.**、[`tm-se-human-error`](ledger/06-aiml-cs-security.md#tm-se-human-error--人は間違えるもの) **8.**、[`tm-cs-programming-for-whom`](ledger/06-aiml-cs-security.md#tm-cs-programming-for-whom--誰のためのプログラミング) **8.**。[`tm-ai-ml`](ledger/06-aiml-cs-security.md#tm-ai-ml--機械学習) **13.**、[`tm-ai-dl`](ledger/06-aiml-cs-security.md#tm-ai-dl--深層学習) **8.**。導入のうち [`tm-se-web`](ledger/06-aiml-cs-security.md#tm-se-web--webアプリケーションセキュリティ)、[`tm-se-vuln`](ledger/06-aiml-cs-security.md#tm-se-vuln--脆弱性診断管理)、[`tm-se-supply`](ledger/06-aiml-cs-security.md#tm-se-supply--ソフトウェアサプライチェーン)、[`tm-se-crypto`](ledger/06-aiml-cs-security.md#tm-se-crypto--暗号技術)。
- データ、モバイル、ゲーム：設計思想の維持の20本。[`tm-ga-balance`](ledger/07-data-mobile-game.md#tm-ga-balance--勝率だけでは測れない) **6.**、[`tm-ga-accessibility`](ledger/07-data-mobile-game.md#tm-ga-accessibility--何を難しくするのか) **7.**、[`tm-ga-end-of-service`](ledger/07-data-mobile-game.md#tm-ga-end-of-service--運営終了のその先) **8.**、[`tm-mo-why-share-code`](ledger/07-data-mobile-game.md#tm-mo-why-share-code--共通化の前提は変わる) **7.**。導入のうち [`tm-ga-design`](ledger/07-data-mobile-game.md#tm-ga-design--ゲームの設計と実行)、[`tm-ga-network`](ledger/07-data-mobile-game.md#tm-ga-network--リアルタイム通信)、[`tm-ga-assets`](ledger/07-data-mobile-game.md#tm-ga-assets--アセット制作)、[`tm-de-batch-stream`](ledger/07-data-mobile-game.md#tm-de-batch-stream--バッチストリーム処理)。
- 組み込みとUI/UX：[`tm-ux-friction`](ledger/08-embedded-uiux.md#tm-ux-friction--摩擦にも意味がある)、[`tm-ux-synthetic-users`](ledger/08-embedded-uiux.md#tm-ux-synthetic-users--aiは利用者になれるか)・[`tm-ux-context`](ledger/08-embedded-uiux.md#tm-ux-context--情報に文脈を与える)・[`tm-ux-motion`](ledger/08-embedded-uiux.md#tm-ux-motion--動きで変化を伝える)・[`tm-ux-agency`](ledger/08-embedded-uiux.md#tm-ux-agency--主導権は誰にある)、[`tm-em-design-automation`](ledger/08-embedded-uiux.md#tm-em-design-automation--自動配線は設計の一部)・[`tm-em-datasheet`](ledger/08-embedded-uiux.md#tm-em-datasheet--データシートの外側)・[`tm-em-measurement`](ledger/08-embedded-uiux.md#tm-em-measurement--測定を疑う)・[`tm-em-timing`](ledger/08-embedded-uiux.md#tm-em-timing--時間も仕様である)・[`tm-em-safe-updates`](ledger/08-embedded-uiux.md#tm-em-safe-updates--更新に失敗しても)・[`tm-em-manufacturing`](ledger/08-embedded-uiux.md#tm-em-manufacturing--試作と量産の壁)、[`tm-ux-metrics`](ledger/08-embedded-uiux.md#tm-ux-metrics--指標は体験ではない) の **2.**・**4.**〜**6.**。
- キャリアと人脈：[`cr-what-pay-is-for`](ledger/09-career-network.md#cr-what-pay-is-for--給与は何に対して支払われるのか)、[`cr-internship-and-labor`](ledger/09-career-network.md#cr-internship-and-labor--インターンシップと労働)・[`cr-choosing-environment`](ledger/09-career-network.md#cr-choosing-environment--働く環境を選ぶ) **14.**〜**16.**、[`cr-loving-work`](ledger/09-career-network.md#cr-loving-work--好きなことを仕事にするということ)・[`cr-working`](ledger/09-career-network.md#cr-working--働くということ) **14.**〜**18.**・[`nw-community-festival`](ledger/09-career-network.md#nw-community-festival--技術コミュニティというお祭り)・[`network-intro`](ledger/09-career-network.md#network-intro--人とのつながり方)、[`cr-work-society`](ledger/09-career-network.md#cr-work-society--働くことと社会)（**9.**）、[`cr-presenting`](ledger/09-career-network.md#cr-presenting--自己提示選考) **11.**〜**13.**。
- 教養と対人・協働：[`il-acquiring-questions`](ledger/10-intellect-collaboration.md#il-acquiring-questions--問いを獲得するということ)、[`il-writing-and-thinking`](ledger/10-intellect-collaboration.md#il-writing-and-thinking--書くことと考えること) **16.**（**20.**〜**21.** のほかに手を入れない）、[`cw-work-between-roles`](ledger/10-intellect-collaboration.md#cw-work-between-roles--役割の境界に落ちる仕事)・[`cw-bad-news`](ledger/10-intellect-collaboration.md#cw-bad-news--悪い知らせを伝えること受け取ること)、[`cw-listen-to-expertise`](ledger/10-intellect-collaboration.md#cw-listen-to-expertise--専門性に耳を傾ける)・[`cw-attitude-vs-ability`](ledger/10-intellect-collaboration.md#cw-attitude-vs-ability--態度と能力)・[`il-structural-problems`](ledger/10-intellect-collaboration.md#il-structural-problems--構造によって生まれる問題)・[`il-similar-vs-same`](ledger/10-intellect-collaboration.md#il-similar-vs-same--似ていることと同じであること)。
- 人生経験・自己形成：[`lf-self-and-other-blame`](ledger/11-life.md#lf-self-and-other-blame--自責と他責)、[`lf-leave-unreasonable`](ledger/11-life.md#lf-leave-unreasonable--不合理な環境から離れる)、[`lf-not-exploited`](ledger/11-life.md#lf-not-exploited--善意を搾取されない)、[`lf-respect-not-obey`](ledger/11-life.md#lf-respect-not-obey--尊敬と服従は異なる)、[`lf-emotion`](ledger/11-life.md#lf-emotion--感情内面との向き合い方)、[`lf-others`](ledger/11-life.md#lf-others--他者との距離敬意)、[`lf-play`](ledger/11-life.md#lf-play--好奇心遊び)、[`lf-letting-go-effort`](ledger/11-life.md#lf-letting-go-effort--これまでの努力を手放す)、[`lf-geek-and-youth`](ledger/11-life.md#lf-geek-and-youth--ギークであれ青春を楽しめ)、[`lf-drinks-and-meals`](ledger/11-life.md#lf-drinks-and-meals--飲みニケーションと飯コミュニケーション)（編集は重複の整理だけ）、[`lf-not-someone-yet`](ledger/11-life.md#lf-not-someone-yet--何者かになろうとしすぎない) **7.**〜**15.**、[`lf-campus-time`](ledger/11-life.md#lf-campus-time--学生という時間) **14.**〜**18.**。

## 出典の確認

台帳の「出典確認」が「不要」でない30本。確認の進み具合と、本人の発言、著者の解釈、独自の考察、学生向けの具体例の段落の区別は、本文の判断とは別に [sources.md](sources.md) で管理する（レビューで分けた）。確認できない出典や発言は推測で補わない。下の表の「段階」は、確認の結果を本文に反映する段階である。台帳02・03・04が挙げた時点依存の製品情報（[`ai-cloud`](ledger/02-ai-practice.md#ai-cloud--クラウドモデル) **1.**・**5.**、[`ai-context`](ledger/02-ai-practice.md#ai-context--タスクコンテキスト設計) **10.**〜**11.**、[`ai-api`](ledger/02-ai-practice.md#ai-api--apiモデル提供基盤) **9.**、[`ai-coding-agent`](ledger/03-ai-harness-and-verification.md#ai-coding-agent--コーディングエージェント) **1.**、[`ai-ide`](ledger/03-ai-harness-and-verification.md#ai-ide--ai統合開発環境) **2.**、[`ai-adr`](ledger/03-ai-harness-and-verification.md#ai-adr--adrは何を残すためのものか) **43.**、[`ai-verification-as-platform`](ledger/03-ai-harness-and-verification.md#ai-verification-as-platform--検証機構は開発基盤である) **9.**〜**10.**、[`tm-fe-a11y-wcag`](ledger/04-means-and-frontend.md#tm-fe-a11y-wcag--wcagと適合性) **5.**、[`tm-fe-reactive`](ledger/04-means-and-frontend.md#tm-fe-reactive--リアクティブでなくてもいい) **5.**、[`tm-fe-inside`](ledger/04-means-and-frontend.md#tm-fe-inside--技術の中身を見る) **6.**、[`tm-fe-web-standards`](ledger/04-means-and-frontend.md#tm-fe-web-standards--web標準) **2.**〜**3.**）は、出典確認の欄ではなく本文の照合の対象なので表に含めない。

| ID | 確かめる対象 | 段階 |
| --- | --- | --- |
| [`ai-software-factory`](ledger/02-ai-practice.md#ai-software-factory--ソフトウェアファクトリーという言葉) | Lauren Tan の発言（**7.**・**8.**・**21.**）の時期と媒体、人名の綴り（#200 は「Laulentan」と表記）、**9.**〜**15.**・**26.**〜**28.** が本人の主張か著者の解釈か | #200 |
| [`tp-team-waterfall-agile`](ledger/01-start-and-tech-paths.md#tp-team-waterfall-agile--ウォーターフォールとアジャイル) | Winston Royce（1970年の論文、**4.**）、Dave Thomas（2014年「Agile is Dead (Long Live Agility)」、**11.**）、Martin Fowler（2018年、**12.** の媒体と「Agile Industrial Complex」の初出）、アジャイルソフトウェア開発宣言（**6.**） | #202 |
| [`tp-team-scrum`](ledger/01-start-and-tech-paths.md#tp-team-scrum--スクラム) | Ron Jeffries（2018年「Developers Should Abandon Agile」、**10.**、Dark Scrum の初出時期）、**4.**・**13.** が基づくスクラムガイドの版 | #202 |
| [`tc-no-silver-bullet`](ledger/01-start-and-tech-paths.md#tc-no-silver-bullet--銀の弾丸はない) | Fred Brooks の「No Silver Bullet」が1986年の IFIP 会議論文と1987年の IEEE Computer 掲載のどちらか、**3.** の本質と偶発の原文の用語 | #202 |
| [`tc-formal`](ledger/01-start-and-tech-paths.md#tc-formal--形式手法) | AWS の利用時期（**9.**、Newcombe らの報告）、De Millo・Lipton・Perlis（1979年、**15.**）、Hoare（1996年、**17.**）、**18.** の Lamport らの反論の時期と媒体 | #202 |
| [`tc-formal-what-proved`](ledger/01-start-and-tech-paths.md#tc-formal-what-proved--何を証明したのか) | seL4 の証明の前提（**12.**、公式資料）、**26.** の自然言語から Lean の命題への自動形式化の研究名・著者・時期 | #202 |
| [`tm-be-constraints`](ledger/05-backend-and-infra.md#tm-be-constraints--制約を設計する) | 曽根壮大（2026年、Speaker Deck「制約を設計する - 非決定性との境界線」）の論点と、**4.**〜**9.** の著者の整理の書き分け | #202 |
| [`tm-be-error-handling`](ledger/05-backend-and-infra.md#tm-be-error-handling--エラー処理は大局で考える) | Marc Brooker（2025-11-20）の執筆の経緯（**3.**）と三つの観点 | #202 |
| [`tm-be-safety-liveness`](ledger/05-backend-and-infra.md#tm-be-safety-liveness--正しく進めるか) | Marc Brooker（2026-11-30、2026-12-08）の「見つかった問題の大半は活性に関するもの」（**4.**）と分散ロックの題材 | #202 |
| [`tm-be-api-contract`](ledger/05-backend-and-infra.md#tm-be-api-contract--apiは約束である) | Phil Sturgeon（2026-10-19）、**4.** 末尾の一文が本人の主張か著者の補足か | #202 |
| [`tm-be-observability`](ledger/05-backend-and-infra.md#tm-be-observability--ログで何が分かる) | Charity Majors（2026-07-08）、三つの情報の分断が本人の主張としてどこまで書かれているか（**3.**） | #202 |
| [`tm-in-cloud-reasons`](ledger/05-backend-and-infra.md#tm-in-cloud-reasons--クラウドに残る理由) | DHH（2025-03-26 と2023年の FAQ）、**3.**・**4.** がどちらの資料に基づくかの書き分け | #202 |
| [`tm-in-fewer-failover-parts`](ledger/05-backend-and-infra.md#tm-in-fewer-failover-parts--障害時に仕事を増やさない) | Becky Weiss・Mike Furr（2019年）と AWS の2025年10月の障害報告、**3.** の要約と **4.** の50%の例 | #202 |
| [`tm-in-fail-small`](ledger/05-backend-and-infra.md#tm-in-fail-small--小さく失敗する) | Dane Knecht（2025-12-05）と Jeremy Hartman（2026-05-01）、**2.** の肩書きと、どちらの報告の取り組みか | #202 |
| [`tm-in-recovery-reliability`](ledger/05-backend-and-infra.md#tm-in-recovery-reliability--復旧で終わらない) | foostan（2026-07-09）、**2.** のメルペイの事例の範囲と **6.** の内容 | #202 |
| [`tm-in-ownership`](ledger/05-backend-and-infra.md#tm-in-ownership--運用は他人事ではない) | joe（SRE NEXT 2026、2026-07-11）、**3.**・**4.** の取り組みの内容 | #202 |
| [`tm-in-platform-users`](ledger/05-backend-and-infra.md#tm-in-platform-users--開発者も利用者である) | Abby Bangser（2025-02-03）、**6.** が原文か著者の拡張か、**5.** の Golden Path の出典 | #202 |
| [`tm-ai-predict-vs-change`](ledger/06-aiml-cs-security.md#tm-ai-predict-vs-change--予測と介入) | Lydia T. Liu ら（2025年）の共著者に Narayanan を挙げてよいか（**7.**）、Susan Athey ら（2025年、Journal of Econometrics）の結果の条件（**3.**） | #202 |
| [`tm-ai-skill-acquisition`](ledger/06-aiml-cs-security.md#tm-ai-skill-acquisition--学び方を学べるか) | François Chollet（2019年、「On the Measure of Intelligence」と見られる）の要約（**2.**）、ARC-AGI-3 の操作回数による評価（**5.**） | #202 |
| [`tm-cs-limits-of-computation`](ledger/06-aiml-cs-security.md#tm-cs-limits-of-computation--計算の限界を探る) | Ryan Williams（2025年）の「非常に意外なものだった」がどの資料の発言か（**2.**） | #202 |
| [`tm-se-after-easy-discovery`](ledger/06-aiml-cs-security.md#tm-se-after-easy-discovery--脆弱性発見のその先) | Daniel Stenberg（2026-04-22）、3月に HackerOne を再び使った経緯の出典（**4.**） | #202 |
| [`tm-ga-procedural`](ledger/07-data-mobile-game.md#tm-ga-procedural--生成で世界を描く) | Brian Bucklew（2026-04-26、RPG Site）の要約がどの発言を指すか | #202 |
| [`tm-de-data-contracts`](ledger/07-data-mobile-game.md#tm-de-data-contracts--データ契約の限界) | Chad Sanderson（2026-07-21、Gable のブログ）、製品提供者の立場の書き分けと **4.** の提案の範囲 | #202 |
| [`tm-de-delivering-data`](ledger/07-data-mobile-game.md#tm-de-delivering-data--データが届くまで) | Simon Späti（2026-05-19、Dagster のブログ）、**2.** の「2019年から」が原文にあるか、掲載先が Dagster 自身であること | #202 |
| [`tm-ux-friction`](ledger/08-embedded-uiux.md#tm-ux-friction--摩擦にも意味がある) | Harry Brignull の解約の例（**4.**）が2023年の書籍の第19章と「Hard to cancel」の解説のどちらに基づくか | #202 |
| [`tm-ux-synthetic-users`](ledger/08-embedded-uiux.md#tm-ux-synthetic-users--aiは利用者になれるか) | Rachel Banawa（2026年10月、Nielsen Norman Group）の数値（**2.**）、Microsoft Design の記事の「Joyceさん」の表記と **4.** の区別が記事の議論か著者の整理か | #202 |
| [`tm-em-design-automation`](ledger/08-embedded-uiux.md#tm-em-design-automation--自動配線は設計の一部) | Cody Stetzel（2026年4月、Quilter）、自社技術を紹介する発信であることの書き分け（**3.**） | #202 |
| [`tm-em-datasheet`](ledger/08-embedded-uiux.md#tm-em-datasheet--データシートの外側) | Eben Upton（2025年7月）と PCN 28、Erratum 9 の技術的な説明（**2.**）と PCN の記載内容（**3.**） | #202 |
| [`tm-em-hardware-in-loop`](ledger/08-embedded-uiux.md#tm-em-hardware-in-loop--実機で確かめるべきこと) | Antmicro（2026年5月）の対象の呼び方（**3.** の ChromeOS と記事名の ChromiumOS の FPMCU） | #202 |
| [`tm-em-manufacturing`](ledger/08-embedded-uiux.md#tm-em-manufacturing--試作と量産の壁) | Nirav Patel（2026年9月、Framework）の断念の理由の記述（**2.**） | #202 |

## 判断に迷った箇所

レビューで覆せるように、台帳の判断と、この計画で決めた境界のうち、別の判断もありえたものを一行ずつ挙げる。

台帳の判断

- [`lf-time`](ledger/11-life.md#lf-time--時間挑戦失敗)：軽い編集（前半と後半のつながりを補う）。代案は維持で、前半の三段落が言語化できない感情を言語化しないまま置くことを、余韻として読む判断。
- [`lf-values`](ledger/11-life.md#lf-values--価値観人生観)：軽い編集（楽観的虚無主義の中身と理由を補う）。代案は維持で、概念名だけを示す書き方を著者の選択とみる判断。補う場合は出典の確認が要る。
- [`cr-being-evaluated`](ledger/09-career-network.md#cr-being-evaluated--企業から評価されるということ)：軽い編集。代案は重複の調整候補で、**18.**〜**20.** が [`cw-align-expectations`](ledger/10-intellect-collaboration.md#cw-align-expectations--期待される役割をすり合わせる) とほぼ同じ例であり、二つのクラスターにまたがる点を重くみる判断。
- [`cr-choosing-environment`](ledger/09-career-network.md#cr-choosing-environment--働く環境を選ぶ)：軽い編集（**17.**〜**18.** を具体にするか削る）。代案は維持で、**14.**〜**16.** の著者の立場が明確であり、**17.**〜**18.** を居心地のよい環境を否定しない範囲の留保と読む判断。
- [`nw-ties`](ledger/09-career-network.md#nw-ties--人とのつながり)：軽い編集。代案は重複の調整候補で、**11.**〜**12.** が親の言い直しである点を重くみる判断。
- [`il-writing-and-thinking`](ledger/10-intellect-collaboration.md#il-writing-and-thinking--書くことと考えること)：軽い編集（**20.**〜**21.** のみ）。代案は維持で、**20.**〜**21.** を公開しない文章の価値の補足として読む判断。
- [`cw-point-to-proposal`](ledger/10-intellect-collaboration.md#cw-point-to-proposal--指摘から提案へ)：軽い編集。代案は重複の調整候補（例の場面が兄弟と同じ、**7.**・**13.**〜**14.** が三本と重なる）か、主張・構成の改稿（#202 が求める提案の後半が本文にない）。
- [`expertise-intro`](ledger/01-start-and-tech-paths.md#expertise-intro--志向の見方) と [`tech-means`](ledger/01-start-and-tech-paths.md#tech-means--手段駆動)：親は三つの志向の関係と **5.** の著者の主張を持ち、**4.**・**7.** の理由を子に任せる（レビューで「五つの志向」の解釈を修正した）。代案は、親が **4.**・**7.** の理由も持ち、子は **4.**〜**6.** の例に絞る分担。
- [`tp-solve`](ledger/01-start-and-tech-paths.md#tp-solve--課題解決業務効率化)：主張・構成の改稿。代案は軽い編集で、**5.**〜**6.** の固有の判断はあり、観察の場面を足せば足りるという判断。
- [`tm-de-delivering-data`](ledger/07-data-mobile-game.md#tm-de-delivering-data--データが届くまで)：維持のまま **2.** の「2019年から」を出典確認に回した。代案は軽い編集で、年が原文になければ削り、掲載先が Dagster 自身であることを書き足す判断。
- [`tm-ga-procedural`](ledger/07-data-mobile-game.md#tm-ga-procedural--生成で世界を描く)：軽い編集（**2.** 後半の出典の扱い）。代案は、インタビューのどの発言かを特定できれば出典の確認だけで維持とする判断。
- [`tc-formal`](ledger/01-start-and-tech-paths.md#tc-formal--形式手法) **18.**：Lamport らの反論の時期と媒体がないまま維持。代案は軽い編集で、出典を特定して時期と媒体を書き足す判断。
- [`tc-formal-what-proved`](ledger/01-start-and-tech-paths.md#tc-formal-what-proved--何を証明したのか) **26.**：自動形式化の研究名・著者・時期がないまま維持。代案は同じく軽い編集。

この計画で決めた境界（台帳が決めていなかったもの、または台帳同士で書き方が違ったもの）

- C8 の「モデル評価」：#198 の初期仮説は [`ai-question-metrics`](ledger/03-ai-harness-and-verification.md#ai-question-metrics--評価指標そのものを疑う) に割り当てていたが、本文はAIエージェントの評価を扱っている。機械学習モデルの評価は [`tm-ai-eval`](ledger/06-aiml-cs-security.md#tm-ai-eval--モデルの評価)（**3.**〜**11.**）、エージェントの評価の指標は `ai-question-metrics` に分けた（台帳06・10）。代案は、モデル評価全体を `tm-ai-eval` に寄せ、`ai-question-metrics` を指標の代理性の一般論に広げる分担。
- C8 の [`il-quant`](ledger/10-intellect-collaboration.md#il-quant--定量的思考)：台帳10は **3.** を中心にするとしているが、一般の測定の原則（**4.**〜**5.**・**7.**）を述べる場所がほかにないので、一般の形として短く残すとした。代案は **4.**〜**7.** をすべて他の文章に任せる判断。
- `ai-question-metrics` **21.**〜**23.**：台帳03の課題は [`ai-evals`](ledger/02-ai-practice.md#ai-evals--evalsエージェントの評価) **15.** と重なるとし、台帳10はこの文章に固有とする。`ai-evals` **15.** は一文の注意で、**21.**〜**23.** は偏りの具体例を持つので、台帳10に従い両方残すとした。
- C45：台帳09は育成機会の減少をどれか一本に寄せるとしていたが、レビューを受けて、学習者（`ai-keeping-growth`）、企業（`cr-market`）、長期的な生産性（`cr-whose-productivity`）の各観点に必要な説明として三本とも残すことにした。代案は、構造の説明を一本に置き、ほかの二本は観点の問いだけを述べる分担で、この場合はほかの二本が単独で読めなくなる。
- C4：同じ結論を述べる文章を [`lf-campus`](ledger/11-life.md#lf-campus--学生生活青春) **8.**（学生生活の入口）と [`lf-slack`](ledger/11-life.md#lf-slack--余裕健康生活)（生活を成果の報酬にしない）にした。代案は、結論をどの文章にも置かず、全員が固有の論点で締める判断。
- C19：[`tm-be-constraints`](ledger/05-backend-and-infra.md#tm-be-constraints--制約を設計する) と [`tm-be-safety-liveness`](ledger/05-backend-and-infra.md#tm-be-safety-liveness--正しく進めるか) の予約の場面は主張がその場面に依存するので残し、[`tm-be-db`](ledger/05-backend-and-infra.md#tm-be-db--データベース) **2.** を短くするとした。台帳05の `tm-be-db` の根拠は、場面を替えるか、ここで出す理由を残すかの二案を挙げている。
- C42：境界を決めるのは段階の規則により最も弱い [`te-community`](ledger/01-start-and-tech-paths.md#te-community--技術コミュニティに触れる)（#201）になる。[`nw-community`](ledger/09-career-network.md#nw-community--コミュニティ) と [`nw-community-festival`](ledger/09-career-network.md#nw-community-festival--技術コミュニティというお祭り) は維持なので、#201 の境界で後の段階の本文は変わらない。
- C9：[`tm-mobile`](ledger/04-means-and-frontend.md#tm-mobile--モバイルデスクトップ)（#199）を加えた。初期仮説のクラスターにはないが、**6.** が子の論点の一般形で、#199 の改稿で共有の範囲の判断を書き足さないようにするためである。
- C6：初期仮説は [`tp-team`](ledger/01-start-and-tech-paths.md#tp-team--チーム開発) を `cw-point-to-proposal`・[`cw-right-vs-moving`](ledger/10-intellect-collaboration.md#cw-right-vs-moving--正しさと人を動かすこと) と同じクラスターに置いていたが、台帳01・10とも重なりは [`cw-team`](ledger/10-intellect-collaboration.md#cw-team--協働チームワーク)・[`collaboration-intro`](ledger/10-intellect-collaboration.md#collaboration-intro--他者との向き合い方) との間にあるとしており、C5 と C6 に分けた。台帳10は [`cw-why-opinions-differ`](ledger/10-intellect-collaboration.md#cw-why-opinions-differ--意見が異なる理由) も同じ種類の例を使うと指摘しているので C5 に入れた。
- C36：#198 の候補の [`lf-family-and-independence`](ledger/11-life.md#lf-family-and-independence--家族との距離経済的な自立) は [`lf-protect-self`](ledger/11-life.md#lf-protect-self--自分を守ること) と重ならず、[`lf-livelihood`](ledger/11-life.md#lf-livelihood--生活基盤自立) **9.**〜**10.** と重なるので C4 に入れた。
