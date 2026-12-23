# 出典の確認状況

外部の発信（研究者、技術者、企業の記事や発表）に基づく 32 本について、出典を一次資料と照らした結果を管理する。本文をどう直すか（台帳の「判断」）とは別に記録しており、判断が維持の文章でも、ここで確認が終わるまでは出典を確かめたことにしない。

32 本とも照合を行った。資料を特定できない記述と、原典の本文を読めない記述は、各節の「確かめられなかった記述」に残した。照合済みが 29 本、照合済み（転載経由）が 3 本で、未確認の文章はない。照合済みの文章にも、確かめられなかった記述が残るものがあるので、使う前にその文章の節を読む。

記録は段落番号ではなく、記述（事実や主張の短い要約）ごとに書く。本文を書き直すと番号は変わるが、どの事実をどの資料で確かめたかは変わらないからだ。各節では、資料で確かめた記述と、資料にない著者の解釈・考察・例を分ける。本文の記述は #223 のあとの本文から取った。照らした日は、書いていなければ 2026-12-22 で、別の日に照らした資料にはその日付を添える。

本文は 2026-12-23 に、人の名前と記事の題名を出さず、すべて作者の主張として読める形に書き直した。どの記述がどの資料に基づくかは本文から分からなくなったので、この記録で確かめる。各節の「本人の発言」は、書き直す前の本文でその人の発言として書かれていた記述を指す。

## 確認の決まり

- 確認状況は「未確認」「照合済み」「照合済み（転載経由）」「確認できない」の四つで書く。照合済みにするときは、照らした資料（URL、日付）と、本文のどの記述が一致し、どの記述が違ったかを書き足す。
- 照合済みの文章に確かめられなかった記述が残るときは、その記述と理由を「確かめられなかった記述」に書き、確かめる方法があれば「残っていること」に書く。
- 確認できない出典や発言は、推測で補わない。日付、媒体、発言の文言が見つからないときは「確認できない」とし、本文を直す段階で、その記述を本人の発言として書かない形にするかをオーナーに確かめる。
- 本人の発言と著者の解釈の境目が本文で曖昧な記述は、一次資料で本人の主張の範囲を確かめてから、改稿する段階で書き分ける。
- 学生向けの具体例は著者が作ったもので、発信者の事例として書かない。
- 原典を直接開けず、文字起こし、転載、保存版（Internet Archive など）で照らしたものは「照合済み（転載経由）」と書き、原典を直接確認したものとは分ける。照らした経路を書き、URL が手元にないときはそのことを確認状況に書いて、URL を書き足すことを「残っていること」に入れる。原典で確かめ直したときに「照合済み」にする。
- 台帳 03 の `ai-adr` は、Michael Nygard の記事（2011年11月15日、Cognitect のブログ「Documenting Architecture Decisions」）と照合済みで、確認が要らないため、この一覧に含めない。

## 一覧

| ID | タイトル | 発信者 | 台帳 | 確認状況 |
| --- | --- | --- | --- | --- |
| [`tc-formal`](#tc-formal--形式手法) | 形式手法 | AWS | [01](ledger/01-start-and-tech-paths.md#tc-formal--形式手法) | 照合済み |
| [`tc-formal-what-proved`](#tc-formal-what-proved--何を証明したのか) | 何を証明したのか | seL4 プロジェクト | [01](ledger/01-start-and-tech-paths.md#tc-formal-what-proved--何を証明したのか) | 照合済み |
| [`tc-no-silver-bullet`](#tc-no-silver-bullet--銀の弾丸はない) | 銀の弾丸はない | Fred Brooks | [01](ledger/01-start-and-tech-paths.md#tc-no-silver-bullet--銀の弾丸はない) | 照合済み |
| [`tp-team-scrum`](#tp-team-scrum--スクラム) | スクラム | Ron Jeffries | [01](ledger/01-start-and-tech-paths.md#tp-team-scrum--スクラム) | 照合済み |
| [`tp-team-waterfall-agile`](#tp-team-waterfall-agile--ウォーターフォールとアジャイル) | ウォーターフォールとアジャイル | Winston Royce | [01](ledger/01-start-and-tech-paths.md#tp-team-waterfall-agile--ウォーターフォールとアジャイル) | 照合済み |
| [`ai-software-factory`](#ai-software-factory--ソフトウェアファクトリーという言葉) | ソフトウェアファクトリーという言葉 | Lauren Tan | [02](ledger/02-ai-practice.md#ai-software-factory--ソフトウェアファクトリーという言葉) | 照合済み（転載経由） |
| [`tm-be-api-contract`](#tm-be-api-contract--apiは約束である) | APIは約束である | Phil Sturgeon | [05](ledger/05-backend-and-infra.md#tm-be-api-contract--apiは約束である) | 照合済み |
| [`tm-be-constraints`](#tm-be-constraints--制約を設計する) | 制約を設計する | 曽根壮大 | [05](ledger/05-backend-and-infra.md#tm-be-constraints--制約を設計する) | 照合済み |
| [`tm-be-error-handling`](#tm-be-error-handling--エラー処理は大局で考える) | エラー処理は大局で考える | Marc Brooker | [05](ledger/05-backend-and-infra.md#tm-be-error-handling--エラー処理は大局で考える) | 照合済み |
| [`tm-be-observability`](#tm-be-observability--ログで何が分かる) | ログで何が分かる？ | Charity Majors | [05](ledger/05-backend-and-infra.md#tm-be-observability--ログで何が分かる) | 照合済み |
| [`tm-be-safety-liveness`](#tm-be-safety-liveness--正しく進めるか) | 正しく進めるか？ | Marc Brooker | [05](ledger/05-backend-and-infra.md#tm-be-safety-liveness--正しく進めるか) | 照合済み |
| [`tm-in-cloud-reasons`](#tm-in-cloud-reasons--クラウドに残る理由) | クラウドに残る理由 | DHH | [05](ledger/05-backend-and-infra.md#tm-in-cloud-reasons--クラウドに残る理由) | 照合済み |
| [`tm-in-fail-small`](#tm-in-fail-small--小さく失敗する) | 小さく失敗する | Dane Knecht | [05](ledger/05-backend-and-infra.md#tm-in-fail-small--小さく失敗する) | 照合済み |
| [`tm-in-fewer-failover-parts`](#tm-in-fewer-failover-parts--障害時に仕事を増やさない) | 障害時に仕事を増やさない | Becky Weiss・Mike Furr | [05](ledger/05-backend-and-infra.md#tm-in-fewer-failover-parts--障害時に仕事を増やさない) | 照合済み |
| [`tm-in-ownership`](#tm-in-ownership--運用は他人事ではない) | 運用は他人事ではない | joe | [05](ledger/05-backend-and-infra.md#tm-in-ownership--運用は他人事ではない) | 照合済み |
| [`tm-in-platform-users`](#tm-in-platform-users--開発者も利用者である) | 開発者も利用者である | Abby Bangser | [05](ledger/05-backend-and-infra.md#tm-in-platform-users--開発者も利用者である) | 照合済み |
| [`tm-in-recovery-reliability`](#tm-in-recovery-reliability--復旧で終わらない) | 復旧で終わらない | foostan | [05](ledger/05-backend-and-infra.md#tm-in-recovery-reliability--復旧で終わらない) | 照合済み |
| [`tm-ai-predict-vs-change`](#tm-ai-predict-vs-change--予測と介入) | 予測と介入 | Susan Athey・Niall Keleher・Jann Spiess | [06](ledger/06-aiml-cs-security.md#tm-ai-predict-vs-change--予測と介入) | 照合済み |
| [`tm-ai-skill-acquisition`](#tm-ai-skill-acquisition--学び方を学べるか) | 学び方を学べるか？ | François Chollet | [06](ledger/06-aiml-cs-security.md#tm-ai-skill-acquisition--学び方を学べるか) | 照合済み |
| [`tm-cs-limits-of-computation`](#tm-cs-limits-of-computation--計算の限界を探る) | 計算の限界を探る | Ryan Williams | [06](ledger/06-aiml-cs-security.md#tm-cs-limits-of-computation--計算の限界を探る) | 照合済み |
| [`tm-se-after-easy-discovery`](#tm-se-after-easy-discovery--脆弱性発見のその先) | 脆弱性発見のその先 | Daniel Stenberg | [06](ledger/06-aiml-cs-security.md#tm-se-after-easy-discovery--脆弱性発見のその先) | 照合済み |
| [`tm-de-data-contracts`](#tm-de-data-contracts--データ契約の限界) | データ契約の限界 | Chad Sanderson | [07](ledger/07-data-mobile-game.md#tm-de-data-contracts--データ契約の限界) | 照合済み |
| [`tm-de-delivering-data`](#tm-de-delivering-data--データが届くまで) | データが届くまで | Simon Späti | [07](ledger/07-data-mobile-game.md#tm-de-delivering-data--データが届くまで) | 照合済み |
| [`tm-ga-procedural`](#tm-ga-procedural--生成で世界を描く) | 生成で世界を描く | Brian Bucklew と Jason Grinblat | [07](ledger/07-data-mobile-game.md#tm-ga-procedural--生成で世界を描く) | 照合済み |
| [`tm-em-datasheet`](#tm-em-datasheet--データシートの外側) | データシートの外側 | Eben Upton | [08](ledger/08-embedded-uiux.md#tm-em-datasheet--データシートの外側) | 照合済み |
| [`tm-em-design-automation`](#tm-em-design-automation--自動配線は設計の一部) | 自動配線は設計の一部 | Cody Stetzel | [08](ledger/08-embedded-uiux.md#tm-em-design-automation--自動配線は設計の一部) | 照合済み |
| [`tm-em-hardware-in-loop`](#tm-em-hardware-in-loop--実機で確かめるべきこと) | 実機で確かめるべきこと | Christian Walter | [08](ledger/08-embedded-uiux.md#tm-em-hardware-in-loop--実機で確かめるべきこと) | 照合済み |
| [`tm-em-manufacturing`](#tm-em-manufacturing--試作と量産の壁) | 試作と量産の壁 | Nirav Patel | [08](ledger/08-embedded-uiux.md#tm-em-manufacturing--試作と量産の壁) | 照合済み（転載経由） |
| [`tm-ux-design-output`](#tm-ux-design-output--デザインは出力ではない) | デザインは出力ではない | Karri Saarinen・Brad Frost | [08](ledger/08-embedded-uiux.md#tm-ux-design-output--デザインは出力ではない) | 照合済み |
| [`tm-ux-friction`](#tm-ux-friction--摩擦にも意味がある) | 摩擦にも意味がある | Laurel Brown | [08](ledger/08-embedded-uiux.md#tm-ux-friction--摩擦にも意味がある) | 照合済み |
| [`tm-ux-metrics`](#tm-ux-metrics--指標は体験ではない) | 指標は体験ではない | Jeff Sauro・Jim Lewis・Karri Saarinen | [08](ledger/08-embedded-uiux.md#tm-ux-metrics--指標は体験ではない) | 照合済み（転載経由） |
| [`tm-ux-synthetic-users`](#tm-ux-synthetic-users--aiは利用者になれるか) | AIは利用者になれるか？ | Rachel Banawa | [08](ledger/08-embedded-uiux.md#tm-ux-synthetic-users--aiは利用者になれるか) | 照合済み |

## 各文章の照合の結果

### tc-formal — 形式手法

- 台帳: 01-start-and-tech-paths
- 確認状況: 照合済み
- 照らした資料:
  - Newcombe ら「Use of Formal Methods at Amazon Web Services」（2014-09-29 の版） https://lamport.azurewebsites.net/tla/formal-methods-amazon.pdf
  - 同じ報告の CACM 掲載版「How Amazon Web Services Uses Formal Methods」 https://cacm.acm.org/research/how-amazon-web-services-uses-formal-methods/ 。直接は 403 で開けず、Internet Archive の 2024-05-09 の保存版で読んだ（2026-12-23）
  - De Millo、Lipton、Perlis「Social Processes and Proofs of Theorems and Programs」（CACM 22(5)、1979年5月）。抄録と第1頁 https://www.cs.columbia.edu/~angelos/Misc/p271-de_millo.pdf
  - Hoare「How Did Software Get So Reliable Without Proof?」（1996年）。抄録と第1節、第2節の冒頭 https://gwern.net/doc/math/1996-hoare.pdf
  - Lamport の書簡（CACM 22(11)、1979年11月、p.624 の ACM Forum）の本文 https://lamport.azurewebsites.net/pubs/letter-to-editor.pdf （2026-12-23）と、本人の著作一覧にある解説 https://lamport.azurewebsites.net/pubs/pubs.html
- 確かめられた記述:
  - AWS は2011年から、分散システムの難しい設計上の問題に形式仕様とモデル検査を使ってきた：Newcombe らの報告の冒頭。二つの版とも「Since 2011」と書く
  - De Millo らは、数学の証明とソフトウェアの形式検証を同じように捉えることに疑問を呈した：抄録の第1文
  - De Millo らは、ソフトウェアが変化し続けることと、現実の要求を仕様にする難しさを指摘した：抄録の第2文
  - Hoare は、設計レビュー、テスト、継続的な改善、防御的な設計が信頼性を支えてきたと論じた：抄録が挙げる四つの実践
  - これらの論は形式手法に価値がないという意味ではない：Hoare の抄録の後半。Hoare 本人が、形式手法は概念の枠組みと基本的な理解を与えると書く
  - Lamport らによる反論がある：Lamport の書簡は、De Millo らの1979年の論文への反論である。Hoare の1996年の論文への反論ではない。同じ号の ACM Forum には、検証を支持する側から同じ論文に一つずつ反論する W.D. Maurer の書簡も載る
  - 形式検証と工学的実践を対立させて扱うこと自体への批判がある：Lamport の著作一覧の解説が、この書簡の論点として書く。書簡の本文は、プログラムも数学の定理と同じように正しさを示すべきだと論じており、この言い方そのものはない
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 形式手法の説明、変更可能性と証明を維持する費用、検証しやすさのための制約の損得、AI と形式手法の関係。検証しやすさのための制約への注意は、De Millo らの抄録の末尾（検証の容易さが言語設計を支配すべきではない）と同じ趣旨だが、本文は著者の考察として書いている。決済の二重防止や「注文は一度だけ処理される」は説明のための例
- 残っていること: なし

### tc-formal-what-proved — 何を証明したのか

- 台帳: 01-start-and-tech-paths
- 確認状況: 照合済み（seL4 についての記述。自動形式化の研究は、どの研究を指すかを確認できない）
- 照らした資料:
  - seL4 プロジェクト「What the Proofs Assume」（公開日の記載なし） https://sel4.systems/Verification/assumptions.html
  - Zhang ら「Beyond Compilation: Evaluating Faithful Natural-Language-to-Lean Statement Formalization」（v1 は 2026-06-30、v5 は 2026-12-04）の抄録 https://arxiv.org/abs/2606.31002 。本文が指す研究かは分からず、同じ趣旨の報告の一例として照らした
- 確かめられた記述:
  - seL4 は、証明が依存するハードウェア、初期状態、一部のコードについての前提を公開している：同ページの「Hardware」「Boot code」「Assembly」の項目
  - 自動形式化の研究で、コンパイルできることと元の文章の意味を忠実に表すことの間に隔たりが報告されている：内容は Zhang らの抄録と合う（型が通る割合が、意味が忠実な割合を上回る）
- 確かめられなかった記述:
  - 自動形式化の研究がどれを指すか：本文に研究名、著者、時期がない。同じ趣旨の報告は Zhang らのほかにもある（例: arXiv 2604.13515。検索結果の抜粋で見ただけで、開いていない）
- 著者の解釈・考察・例: 前提の公開を「信頼する対象を明確にし、範囲を縮小できる価値」と読むこと、AI が仕様・実装・証明のすべてを生成する場合の注意、法律の形式化。銀行口座の残高は説明のための例。「AIの実装を形式検証で担保すればよいという考え方」と「エンジニアの仕事が形式検証に移行するという主張」は、誰のものかが本文にないので照らす対象がない
- 残っていること: 自動形式化の研究の特定。書き直すときに Zhang らの論文を名指しすれば、確かめられる記述になる

### tc-no-silver-bullet — 銀の弾丸はない

- 台帳: 01-start-and-tech-paths
- 確認状況: 照合済み
- 照らした資料: Brooks「No Silver Bullet: Essence and Accidents of Software Engineering」（ノースカロライナ大学の技術報告 TR86-020、1986年9月） https://www.cs.unc.edu/techreports/86-020.pdf （第3.3節は 2026-12-23）。初出の IFIP Congress '86 の会議録と、1987年4月の IEEE Computer の再録は、書誌だけを検索結果で見た
- 確かめられた記述:
  - 1986年に発表した：技術報告も IFIP の会議も1986年9月
  - 一つの技術や手法で生産性や信頼性を劇的に改善する万能な解決策はない：第1節の末尾。原文は「今後10年のうちに」「一桁の改善」と期間と程度を限っている
  - 複雑性を本質的なものと偶発的なものに分ける：第2節。原文が分けているのは「困難（difficulties）」で、複雑性は本質的な困難の一つ
  - 言語の扱いづらさや開発環境の不便さは、技術で軽減できる側にある：抄録と第3.3節「Unified Programming Environments」（統合開発環境は偶発的な困難に取り組む）
  - 偶発的な側を減らしても、本質的な側は自動的には消えない：抄録（偶発的な作業をゼロにしても、それが全体の9割を超えない限り一桁の改善にならない）
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 注文システムの例、アーキテクチャへの当てはめ、AI による変化。「劇的な進歩は起こり得ないという主張として受け取る必要はない」は著者の読み方で、Brooks が否定したのは一つの技術による飛躍であり、多くの改良の積み重ねによる一桁の改善は認めている
- 残っていること: なし

### tp-team-scrum — スクラム

- 台帳: 01-start-and-tech-paths
- 確認状況: 照合済み
- 照らした資料:
  - Ron Jeffries「Developers Should Abandon Agile」（2018-05-10） https://ronjeffries.com/articles/018-01ff/abandon-1/
  - 同「Dark Scrum」（2016-09-08） https://ronjeffries.com/articles/016-09ff/defense/
  - 同「Biographical Notes」（ページの日付は 2004-12-07。2015年の著書に触れており、その後も更新されている） https://ronjeffries.com/xprog/articles/bio/ （2026-12-23）
  - Schwaber、Sutherland「スクラムガイド」2020年版（2020年11月） https://scrumguides.org/scrum-guide.html （各イベントの節は 2026-12-23）
  - アジャイルソフトウェア開発宣言（2001年） https://agilemanifesto.org/
- 確かめられた記述:
  - スクラムは、複雑な問題に対して価値を生み出すためのフレームワークである：スクラムガイド「Scrum Definition」
  - 一定期間のスプリントを繰り返し、計画、開発、成果の確認、進め方の改善を行う：同「The Sprint」と各イベントの節（スプリントは1か月以内の固定の長さ）
  - プロダクトオーナー、開発者、スクラムマスターの責任：同「Scrum Team」。責任の文言から、本文が基づく版は2020年版と分かる。2020年版は「役割（roles）」ではなく「責任（accountabilities）」と呼ぶ
  - 透明性・検査・適応を基盤とする：同「Scrum Theory」
  - スクラムは意図的に不完全で、設計、テスト、技術的負債の扱いを規定しない：同「Scrum Definition」が「意図的に不完全」と書く。三つの例は著者のもの
  - Jeffries は宣言の署名者である：宣言の署名者一覧
  - Jeffries はエクストリームプログラミングの実践者である：本人の経歴。1996年に始まった最初の XP プロジェクトで現場のコーチを務め、『Extreme Programming Installed』の筆頭著者でもある
  - Jeffries は問題を Dark Scrum や Dark Agile として批判してきた：「Dark Scrum」は2016年の記事、「Dark Agile」は2018年の記事に出てくる
  - Jeffries は2018年の文章で、手法の名称ではなく、優れたソフトウェアを作る実践に目を向けるよう主張した：2018年の記事の主張
  - 会議が進捗の監視になり、スプリントが圧力の繰り返しになり、細かい管理に変わる：2016年の記事の描写と重なる
- 確かめられなかった記述:
  - 振り返りで同じ問題が何度も挙がりながら何も変わらない：2016年の記事の描写は少し違い、振り返りが責任追及の場になり、改善の提案が退けられると書く
- 著者の解釈・考察・例: スクラムへの批判をすべて誤用の問題にしないこと、技術的な能力と自律性の条件、スプリントに向かない活動、費用、AI による前提の変化、学生の開発での扱い
- 残っていること: なし

### tp-team-waterfall-agile — ウォーターフォールとアジャイル

- 台帳: 01-start-and-tech-paths
- 確認状況: 照合済み
- 照らした資料:
  - Winston Royce「Managing the Development of Large Software Systems」（1970年8月。1987年の ICSE の再録版で読んだ） https://mosaicprojects.com.au/PDF-Gen/Royce_-_Managing_the_development_of_large_software_systems.pdf
  - アジャイルソフトウェア開発宣言（2001年） https://agilemanifesto.org/
  - Dave Thomas「Agile is Dead (Long Live Agility)」（2014-03-04） https://pragdave.me/thoughts/active/2014-03-04-time-to-kill-agile.html
  - Martin Fowler「The State of Agile Software in 2018」（2018-08-25、Agile Australia 2018 の基調講演の書き起こし） https://martinfowler.com/articles/agile-aus-2018.html
  - 「Agile Industrial Complex」の来歴のページ（著者名と公開日の記載なし。Daniel Mezick のページへのリンクがある） https://newtechusa.net/aic-history/ と、そこが最初の用例とする Matthieu Cornillon の記事（2014-04-02） https://growingtruffles.wordpress.com/2014/04/02/i-didnt-say-i-was-a-good-plumber/ （どちらも 2026-12-23）
- 確かめられた記述:
  - Royce の1970年の論文は、工程を単純に順番に進める危険を指摘している：工程の図の直後の段落
  - 後の工程で初めて分かる問題と手戻りが、当初から認識されていた：同じ段落と図4（テストで初めて問題が現れ、設計や要求に戻る）
  - 宣言は、計画や文書の価値を認めながら、動作する成果物、人との協力、変化への適応をより重視する：四つの価値と末尾の文
  - Thomas は宣言の署名者で、2014年の文章で、変化への適応が売り買いできる名称に変わったことを問題視した：記事の全体。「認定」という語はなく、短期講座で職名にラベルを足せるという記述がこれに当たる
  - Fowler は2018年に、アジャイルの産業化と手法の押し付けを批判し、「Agile Industrial Complex」と呼んだ：講演の同名の節。Fowler はこの名を、現象ではなく押し付けを行う側を指して使っている。Fowler が作った語ではなく、来歴のページは2014年の Cornillon の記事と2016年10月の Joshua Kerievsky のインタビューを先行する用例に挙げる（Cornillon の記事に「Agile-industrial complex」の語があることは確かめた。インタビューは開いていない）。本文は造語とは書いていない
  - 状況に適応するための思想が、共通のプロセスを強制するために使われるようになった：Fowler の講演の、チームが自分たちのプロセスを選ぶべきだという論点と合う
- 確かめられなかった記述:
  - アジャイルの導入が目標になり、手段と目的が逆転する：Fowler の講演にも Thomas の記事にも見当たらず、著者の補足
- 著者の解釈・考察・例: 二つの手法の説明と比較、フィードバックが有効になる条件、短期の成果に偏る危険、AI による制約の変化
- 残っていること: なし

### ai-software-factory — ソフトウェアファクトリーという言葉

- 台帳: 02-ai-practice
- 確認状況: 照合済み（転載経由）。対談の動画と X の投稿の原典は直接確かめていない。#200 の改稿を担当した ChatGPT が 2026-12-22 に照らし、2026-12-23 に同じ文字起こしとミラーでもう一度照らした
- 照らした資料:
  - 対談の原典（Matt Pocock の YouTube の配信「LIVE: Poteto (creator of pstack) on shipping 1,000's of PR's a month at SpaceX」、2026-10-02 公開） https://www.youtube.com/watch?v=MN9dGgmLyso 。題と公開日だけを見た
  - 対談の文字起こし https://mwolf.dev/library/live-poteto-creator-of-pstack-on-shipping-1-000-s-of-pr-s-a-month-at-spacex/live-poteto-creator-of-pstack-on-shipping-1-000-s-of-pr-s-a-month-at-spacex
  - X の投稿の原典（2026-11-06） https://x.com/poteto/status/2118613050462728659 。開いていない
  - X の投稿のミラー https://xitter.gq/poteto/status/2118613050462728659
- 確かめられた記述:
  - 2026年10月の対談で、ソフトウェアファクトリーという名称への違和感を語った：文字起こしの 11:18 から。不正確だからではなく、工場という言葉から品質やクラフトが連想されにくいという理由も同じ
  - 代わりに Michelin Kitchen の比喩を使う：同じ箇所
  - 料理は空腹を満たすものであり、人を感動させ記憶を呼び起こすものにもなる：12:03 から
  - 一人で作ることと複数人で作ることは違い、分担、食材の管理、準備を考える必要がある：12:50 から
  - 厨房を運営する料理人と、エージェントの開発環境を設計するエンジニアを重ねる：13:30 から
  - 自分の手で作らなくなっても、成果への責任はなくならない：14:17 から（最終的な結果への責任は人間にある）。料理へのこだわりが残るという部分は著者の要約
  - 2026年11月6日の投稿で、この言葉のマーケティング用語としての側面を批判した：投稿の本文（「it's just marketing」）
  - 優れたソフトウェアエンジニアリングと、計算資源を適切な場所に使うことを重視する：投稿の本文（「investing your tokens in the right places」）
  - 機械的な処理は決定的な仕組みに移し、判断が必要な部分にモデルを使う：投稿は「決定的なほどよい」とだけ書く。判断の要る部分だけをエージェントに残すという説明は、対談の 21:20 からの箇所にある
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 「私は」と名乗る名称への疑問、クラフツマンシップを手放すこととの区別、実際の工場にも品質管理があるという留保、比喩が何を最適化させるかという問い、名称が別々の技術的な問題を一つにまとめる危険、最後の問い
- 残っていること: 対談の動画と X の投稿の原典で確かめ直すこと。確かめたら「照合済み」にする

### tm-be-api-contract — APIは約束である

- 台帳: 05-backend-and-infra
- 確認状況: 照合済み
- 照らした資料: Phil Sturgeon「Breaking Change Detection in OpenAPI」（APIs You Won't Hate、2026-10-19） https://apisyouwonthate.com/blog/breaking-change-detection-in-openapi/
- 確かめられた記述:
  - 2026年の記事で、破壊的変更を検出する重要性と方法を論じた：記事の全体
  - 現在の仕様書に合うことに加え、以前の仕様からの変更を調べる必要がある：記事の導入（契約テストは、記述とコードが同時に変わると役に立たない）
  - 破壊的変更には機械的に判定できる部分がある：「Breaking changes are in the eye of the beholder」の例（必須プロパティの追加など）
  - 差分を解析するツールを CI に組み込める：「Automating breaking change detection」の GitHub Actions と oasdiff の例
  - 破壊的変更のすべては検出できない：同じ記事の、ツールが持てない領域の知識が要る場合があるという指摘
  - 古いインターフェースを徐々に廃止する：導入近くの deprecation の説明（事前の警告と Sunset ヘッダー）。移行期間と利用状況の把握は記事にない
- 確かめられなかった記述（記事に記述がない。本文は本人の主張として書いていない）:
  - 値の範囲を狭める変更の例（記事の例は、逆の「文字列の最大長を増やす」）
  - 金額の単位、検索結果の順序、新しいステータス、列挙型への値の追加の例
  - 確率的な判定に任せる理由はないという一文の理由。記事も決定的なツールを勧めるが、理由は AI で作られたツールの放棄、責任者の不在、権限の危険である
- 著者の解釈・考察・例: 金額 amount の単位変更、モバイルアプリの旧バージョン、内部 API と公開 API の互換性の範囲、API を責任の境界と見ること
- 残っていること: なし

### tm-be-constraints — 制約を設計する

- 台帳: 05-backend-and-infra
- 確認状況: 照合済み（スライドで照らした。講演の音声は公開ページにない）
- 照らした資料: 曽根壮大「制約を設計する - 非決定性との境界線 / Designing constraints」（設計ナイト 2026 の登壇資料、2026-04-06、Speaker Deck、67 枚） https://speakerdeck.com/soudai/designing-constraints
- 確かめられた記述:
  - 2026年の発表で、題は「制約を設計する - 非決定性との境界線」：資料の題と日付
  - LLM の非決定性と、制約によって決定性を作るという観点を示した：スライド 23〜25（非決定性との境界線を作り、フォーム、API、型、データベースを境界に並べる）。#202 の改稿を担当した ChatGPT も同じ主題を確かめている
  - AI に日程を推測させて登録することと、空き状況を取得し検証する手段を与えることは、結果の信頼性が違う：スライド 31〜35 に同じ構造の例がある（会議を直接設定させる場合と、空き時間を検索させて API で検証する場合）
  - 制約は不可能な選択肢を排除するが、望ましい選択は別に判断する：スライド 40〜42（制約は間違った方向に行かせないが、ゴールには直接導かない）
  - 確かにしなければならない事実を見極める：スライド 23〜24 と 36
  - 制約を増やすこと自体を目的にして、将来の変更を妨げない：終わりのスライド（先が分からないので変更できる設計にする）と向きが合う。スライド 50〜67 は要約で確かめた
- 確かめられなかった記述（スライドに記述がない。本文は本人の主張として書いていない）:
  - 型に合うことと受け取ったデータの正しさの違い、データベースに保存できることと業務上の許可の違い
  - 同時実行と一意制約の説明
  - 例外の扱いと、規則を変更する責任者
- 著者の解釈・考察・例: 定員 30 人のイベントと予約の場面は、ロードマップの著者が作ったもの。本文は「このロードマップの予約の例で整理します」と断っており、発表者の事例としては書いていない。AI に推測させる場合との対比と、制約と望ましさの区別は、場面は著者のものだが、論点は発表と同じ
- 残っていること: 講演で口頭で補った内容は、録画がなければ確かめられない

### tm-be-error-handling — エラー処理は大局で考える

- 台帳: 05-backend-and-infra
- 確認状況: 照合済み
- 照らした資料: Marc Brooker「What Now? Handling Errors in Large Systems」（2025-11-20、Marc's Blog。日付は URL による） https://brooker.co.za/blog/2025/11/20/what-now.html
- 確かめられた記述:
  - 2025年の Cloudflare の障害を受けて書いた：記事の導入。きっかけは、11月18日の障害の事後報告書が起こした議論
  - Rust の unwrap への批判が議論になった：同じ導入。批判した人の名前は記事にもない
  - 間違った状態のまま続ける方が、停止より深刻な結果になることがある：データベースのレプリカの場面（処理できない複製を受け取ったら、状態を壊さないために止まる）
  - エラーに直面した箇所だけを見て停止か継続かを決めるのは危うい：記事の主張（システム全体の性質として決まる）
  - 共通の原因を持つか、上位の仕組みで復旧できるか、意味のある処理を続けられるか、という三つの観点：本人が挙げる三つの原則と一致する。本文の文末は著者の評価の形だが、内容は本人の主張
  - 一台だけの異常なら切り離し、全台が同じ設定を受け取ると全台が止まりうる：失敗の相関の原則と、十台のうち一台の異常の場面
  - 一件のリクエストの失敗でサービス全体を止める必要はない：一件の要求だけを失敗させる場面
  - 直前の有効な設定を使い続ける方法がある：不正な全体設定を受け取る場面
  - 復旧の仕組みは設計として用意する：結論
- 確かめられなかった記述（記事に記述がない。本文は本人の主張として書いていない）:
  - 権限情報と推薦コンテンツの例
  - 失効した権限まで古い設定のままでよいとは限らないという留保
- 著者の解釈・考察・例: 上の二つと、止まることと続けることをどちらも設計で獲得する性質と見ること
- 残っていること: なし

### tm-be-observability — ログで何が分かる？

- 台帳: 05-backend-and-infra
- 確認状況: 照合済み
- 照らした資料: Charity Majors「Have you heard? Clickhouse is winning the observability wars!」（charity.wtf、2026-07-08。10月16日の追記あり） https://charity.wtf/p/have-you-heard-clickhouse-is-winning
- 確かめられた記述:
  - 2026年の記事で、観測のためのデータ基盤の変化を取り上げた：冒頭と「Why columnar storage matters」
  - 論点は特定のデータベースの勝敗だけではない：冒頭の断りと追記。本人は「ClickHouse の記事ですらない」と、本文より強く書く
  - ログ、メトリクス、トレースを別々に扱うと、情報が分断され、重複して保存される：「Why the message isn't landing」と「The trace and wide events」。本文は著者の整理の形で書くが、内容は本人の主張
  - 多くの文脈を構造化されたイベントとして記録し、トレースと結びつける：「The trace and wide events」。高カーディナリティな属性による調査能力の説明は、記事では短い
- 確かめられなかった記述（記事に記述がない。本文は本人の主張として書いていない）:
  - 未知の異常にその場で問いを立てること
  - 個人情報、保存期間、サンプリングへの配慮
  - AI によるログの解析
- 著者の解釈・考察・例: 申し込みに失敗する利用者の例、バージョンと外部サービスの組み合わせの例。「すべてを一つの製品や形式に統一する必要はない」は著者の留保で、記事は、自分のコードのテレメトリは一つの信頼できる情報源にまとめるべきだと書いており、一部で向きが逆になる
- 残っていること: なし

### tm-be-safety-liveness — 正しく進めるか？

- 台帳: 05-backend-and-infra
- 確認状況: 照合済み
- 照らした資料:
  - Marc Brooker「A Correctness Approach for Modern Systems Software」（2026-11-30、現在の題は「Building Correct Systems Software」） https://brooker.co.za/blog/2026/11/30/correctness.html 。公開時の題は、Internet Archive の 2026-12-01 の保存版で確かめた（2026-12-23） https://web.archive.org/web/20261201190434/https://brooker.co.za/blog/2026/11/30/correctness.html
  - 同「Correct Software II: What Went Wrong」（2026-12-08） https://brooker.co.za/blog/2026/12/08/incorrectness.html
  - lease client のリポジトリの課題の一覧（2026-12-23） https://github.com/marcbrooker/lease-client/issues?q=is%3Aissue
- 確かめられた記述:
  - 2026年の「A Correctness Approach for Modern Systems Software」で開発方法を紹介した：公開時の題と一致する。題は 2026-12-01 より後に変わった
  - 分散ロックのクライアントを題材に、中核と入出力を分け、中核に形式的な検証を適用する：第一の記事の「Design」と「Direct proof」
  - 続編で、後から多数の問題が見つかったことを振り返った：37 件の課題を閉じ、少なくとも 35 件が本物の問題だった
  - 問題の大半は、活性や処理が適時に進むかに関するものだった：続編の「liveness」または「timeousness」という記述
  - 処理が想定どおりに進まない問題と、リースの引き継ぎに予想より長くかかる問題があった：続編が挙げる二つの内訳
  - 形式検証は無意味だったわけではなく、検証した中核と現実の境界に問題がある：続編の、分離は安全性には効いたが活性にはあまり効かなかったという記述
  - 問い合わせが応答を返さなければ、正しい状態遷移へ進めない：続編が原因に挙げる、リモート呼び出しのタイムアウトの欠如
- 確かめられなかった記述:
  - 停止したタスクに気づくものがなければ仕事は完了しない：続編に書かれておらず、著者の説明。課題の一覧で近いのは、更新のタスクが報告せずに止まったときの表示のずれ（#15 と #39 は `status()` が `Failed` でも `guard()` と `is_valid()` が有効のまま、#24 は終了処理の間だけ `Held` を返す）で、仕事が完了しないという問題ではない
- 著者の解釈・考察・例: Safety と Liveness の一般的な定義、大学の施設の予約の例、タイムアウトだけでは活性が保証されないこと、証明した領域の外まで信頼しないこと。遅延、喪失、順序の入れ替わりを検証に含めるという論点は、第一の記事のシミュレーションと続編の改善計画に沿う
- 残っていること: なし

### tm-in-cloud-reasons — クラウドに残る理由

- 台帳: 05-backend-and-infra
- 確認状況: 照合済み
- 照らした資料:
  - DHH「It's five grand a day to miss our S3 exit」（2025-03-26） https://world.hey.com/dhh/it-s-five-grand-a-day-to-miss-our-s3-exit-b8293563
  - 同「The Big Cloud Exit FAQ」（2023-12-19） https://world.hey.com/dhh/the-big-cloud-exit-faq-20274010
  - 37signals「Cloud Computing Isn't For Everyone」（日付の記載なし） https://basecamp.com/cloud-exit
- 確かめられた記述:
  - 37signals は、クラウドから自社保有の機器への移行を継続的に公開している：37signals のページにある、2023年から2025年までの記事の一覧
  - 2025年に、S3 からの移行について、期限の遅れで生じる費用と数年間の削減見込みを説明した：2025年の記事。約 6PB を移し、期限の 6 月 30 日を過ぎると 1 日約 5,000 ドルかかり、5 年間で約 500 万ドルの削減を見込む
  - 誰もが自前運用へ移るべきだという話ではない：2023年の FAQ と 37signals のページの題。DHH 本人の立場でもある
  - 既存の運用チームがあり、データセンターの設備は専門事業者に委ねた：2023年の FAQ（人数は変わらず、Deft に委託）。2025年の記事には書かれていないので、2025年の説明の一部のように書くと出典と合わない
  - 安定した需要と突発的な需要では条件が違う：2023年の FAQ（基本の量を買い、急増分を借りる）
  - 削減額は前提を含む見積もりである：2025年の記事（顧客のファイルの増え方で変わる）
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: クラウドの初期の価値、Unit Economics、費用の評価、技術選定の見直し。学園祭のサービスと、1,000 件 1 万円から 2,000 件 1 万 6,000 円への数値は著者の例
- 残っていること: なし

### tm-in-fail-small — 小さく失敗する

- 台帳: 05-backend-and-infra
- 確認状況: 照合済み
- 照らした資料:
  - Dane Knecht「Cloudflare outage on December 5, 2025」（2025-12-05） https://blog.cloudflare.com/5-december-2025-outage/
  - Jeremy Hartman「Code Orange: Fail Small is complete」（2026-05-01） https://blog.cloudflare.com/code-orange-fail-small-complete/
  - John Graham-Cumming「Three chapters at Cloudflare: Programmer to CTO to Board of Directors」（2025年3月） https://blog.cloudflare.com/three-chapters-at-cloudflare-programmer-to-cto-to-board-of-directors/ （2026-12-23）
- 確かめられた記述:
  - 2025年に大規模な障害が続いた：12月の報告（11月18日と12月5日）
  - Dane Knecht は CTO である：前任の CTO が書いた2025年3月の記事に、Knecht が CTO になったとある
  - 二つの報告から、変更を配布する仕組みを見直した過程が分かる：12月の報告は今後の計画、2026年の報告は実施した内容
  - 設定もコードの変更と同じように扱い、健全性を確認しながら段階的に広げ、元に戻せるようにする：12月の報告にも計画としてある（「速やかな巻き戻し」で、自動とは書いていない）
  - 生成されたデータファイルも対象にする、限られた範囲から配布する、異常時に自動で戻す：2026年の報告だけにある
  - 設定の変更も振る舞いの変更である：2026年の報告が、データファイルとグローバルな制御フラグを同じ配布手順の対象に挙げることと合う
  - 脆弱性への対処では、速く広く届ける必要がある：12月5日の障害は、React の脆弱性（CVE-2025-55182）を緩和する変更の配布中に起きた。両報告とも緊急時の経路の見直しを挙げる
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 段階的な配布が成り立つ条件、試した範囲の偏り、変更の中断・構成の復帰・業務の状態の復元の区別、AI と自動化
- 残っていること: なし

### tm-in-fewer-failover-parts — 障害時に仕事を増やさない

- 台帳: 05-backend-and-infra
- 確認状況: 照合済み
- 照らした資料:
  - Becky Weiss、Mike Furr「Static stability using Availability Zones」（2019-12-05） https://builder.aws.com/content/3K9SiqiJ369TGkkGzqPM95BuYWI/static-stability-using-availability-zones 。著者名は PDF 版の表紙で確かめた（2026-12-23） https://d1.awsstatic.com/builderslibrary/pdfs/static-stability-using-availability-zones.pdf
  - AWS「Summary of the Amazon DynamoDB Service Disruption in the Northern Virginia (US-EAST-1) Region」（2025年10月19〜20日の障害） https://aws.amazon.com/message/101925/
- 確かめられた記述:
  - コントロールプレーンとデータプレーンの区別：Static Stability の記事の EC2 の節
  - 2025年10月の障害で、DynamoDB の DNS の問題が EC2 の新規起動に波及した：障害報告の DynamoDB の節と EC2 の節
  - 稼働中のインスタンスは影響を受けず、新規起動に支障が生じ、後続のネットワークの問題が復旧を複雑にした：障害報告の EC2 の節。報告の書き方は「既に起動していたインスタンスは正常なままだった」
  - Weiss と Furr が Static Stability を説明している：PDF 版の著者は二人。現在の掲載ページの著者欄は Furr だけ
  - 障害時に追加の構成変更をなるべく必要としない考え方である：記事の定義
  - 三つの障害領域にそれぞれ全体の 50% の能力を持たせる例：記事の例と同じ構成（50% 余分に用意し、各領域を能力の 66% で動かす）
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 余裕を復旧の必須条件を外すための投資と見ること、コンテナの起動やバックアップの復元で依存が変わること、失効した権限の例、冗長化の仕組みが障害下で機能するかという問い
- 残っていること: なし

### tm-in-ownership — 運用は他人事ではない

- 台帳: 05-backend-and-infra
- 確認状況: 照合済み（スライドで照らした。口頭の補足は確かめていない）
- 照らした資料:
  - joe（クラシル、@joooee0000）「SRE依存からの脱却 運用を開発チームへ移す、フルサイクル開発体制の実践」（SRE NEXT 2026、2026-07-11、Speaker Deck） https://speakerdeck.com/joooee0000/sreyi-cun-karanotuo-que-yun-yong-wokai-fa-timuheyi-su-hurusai-kurukai-fa-ti-zhi-noshi-jian
  - SRE NEXT 2026 のスケジュールの概要（検索結果の抜粋で見た） https://sre-next.dev/2026/schedule/
- 確かめられた記述:
  - SRE への依存があった組織から、開発チームが運用を担う体制へ移行した：スライド 2〜5、10〜11。移行前は、オンコールを一人で担っていた
  - 当初は、専門家による SLO、手順、振り返りの整備が有効だった：スライド 13〜16
  - 開発チームが増えると、判断や作業が再び SRE に集まり、限界が生じた：スライド 18〜24
  - 運用能力に応じて権限や作業の範囲を段階的に扱う：スライド 37。Tier 1〜4 は個人の役割、本番の権限、半期の評価に結びつく。チームごとに変わるのは支援の深さ（スライド 37〜38）で、本文の「開発チームの運用能力に応じて」とは単位が違う
  - 信頼性の仕事の時間を組織として確保する：スライド 31（運用に 20% を目安に割くことを合意）
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 責任だけを渡すと負担の移動になるという論点は、スライドに同じ文はなく、スライド 27〜29（権限、評価、受け入れ、支援を組み合わせる）を一般化したもの。運用が開発へのフィードバックになること、生活を犠牲にする運用を美談にしないことは著者の考察
- 残っていること: なし

### tm-in-platform-users — 開発者も利用者である

- 台帳: 05-backend-and-infra
- 確認状況: 照合済み
- 照らした資料:
  - Abby Bangser「Scaling Platform Building: Balancing What is Unique to Your Org and Common Across Teams」（Syntasso、2025-02-03） https://www.syntasso.io/post/scaling-platform-building-balancing-what-is-unique-to-your-org-and-common-across-teams
  - DORA「Platform engineering」（公開日の記載なし、最終更新 2026-01-12） https://dora.dev/capabilities/platform-engineering/ （2026-12-23）
- 確かめられた記述:
  - 組織に固有の要求と、多くのチームに共通する要求を区別する：「Identify What is Unique to Your Organization and Common to Your Teams」
  - 既に提供されている汎用的な機能を再実装する必要はない：「Don't Reinvent the (Platform) Wheel」
  - 組織固有の要求を満たすには、つなぐ仕組みが要る：「Build vs Buy vs Blend」。本文の例のうち記事にあるのは安全基準だけで、開発環境の作成と通知先は記事にない
  - 後から不要になった機構や、外部のサービスで置き換えられる機能を取り除く：「Move from Minimal to the Thinnest Viable Platform」。記事は、最小で始める段階（Minimum Viable Platform）と、取り除いて薄く保つ段階（Thinnest Viable Platform）を分けている
  - 推奨される方法を選びやすくする仕組みを Golden Path と呼ぶ：DORA のページが、セルフサービスの「golden paths」として同じ意味で使う。Bangser の記事にはない
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 共通化で負担が増える場合の問い、四つの開発チームの例、例外の扱い、活動量の指標と利用者の仕事の変化の区別、AI エージェントと基盤
- 残っていること: なし

### tm-in-recovery-reliability — 復旧で終わらない

- 台帳: 05-backend-and-infra
- 確認状況: 照合済み（「月単位」だけは確認できない）
- 照らした資料: foostan「AI-native時代の信頼性を育てる、インシデント学習と改善ループの実践」（SRE NEXT 2026、発表は 2026-07-10、Speaker Deck の日付は 2026-07-09） https://speakerdeck.com/foostan/ai-nativeshi-dai-noxin-lai-xing-woyu-teru-insidentoxue-xi-togai-shan-rupunoshi-jian （SLO の記述は 2026-12-23 に全スライドで照らし直した）
- 確かめられた記述:
  - 2026年の発表で、メルペイのインシデントの分析と信頼性を高める取り組みを紹介した：スライド 12〜13、18〜28
  - SLO を見るだけでは問題が小さく見えた：スライド 19（99.99% の SLO を満たしていた）
  - 手作業の補正処理が繰り返し必要で、同様の問題が増えていた：スライド 20〜21
  - より大きな設計上の課題を扱う必要があった：スライド 22〜24（共通サービスがボトルネックになり、依存を外す必要があった）
  - 決済に求められる信頼性を見直し、共通サービスへの依存を再検討した：スライド 25〜26（ある決済機能の目標を 99.999% にした）
  - 共通化が、重要度の違うサービスを結びつける：スライド 22〜23
  - 依存を解消すると保守の負担が増え、高い目標には費用がかかる：スライド 24、26
- 確かめられなかった記述:
  - SLO が「月単位」であること：SLO の測定期間を書いたスライドはなく、参加者のレポートの検索結果でも見つからなかった。確認できない
- 著者の解釈・考察・例: 高い SLO をすべてのサービスが目指す話ではないという留保（スライド 28 の、現実的でない目標は逆効果だという注意に沿う）、繰り返す対応が日常になること、改善項目と資源の配分、AI と改善の循環。大学のイベントの案内システムは著者の例
- 残っていること: 「月単位」は、発表の録画で SLO の期間が語られていれば確かめられる。書き直すときに期間を書かなければ、残りの記述はスライドの範囲に収まる

### tm-ai-predict-vs-change — 予測と介入

- 台帳: 06-aiml-cs-security
- 確認状況: 照合済み
- 照らした資料:
  - Athey、Keleher、Spiess「Machine learning who to nudge」（Journal of Econometrics 249(1)、2025年1月）。掲載誌版は有料で、書誌だけを見た https://www.sciencedirect.com/science/article/abs/pii/S0304407624002963 。内容は arXiv 版（v2、2024-05-31）で照らした（抄録は 2026-12-22、本文の該当箇所は 2026-12-23） https://arxiv.org/abs/2310.08672
  - Liu ら「Bridging Prediction and Intervention Problems in Social Systems」（v1 は 2025-07-07、v3 は 2026-01-07。著者 35 名に Arvind Narayanan を含む） https://arxiv.org/abs/2507.05216
- 確かめられた記述:
  - 2025年に学術誌で発表された：掲載誌は Journal of Econometrics
  - Athey、Keleher、Spiess の研究である：著者はこの三名だけ。本文の「さんら」は、ほかにも著者がいるように読める
  - 大学生に学資援助の申請の更新を促す働きかけで、誰に連絡すると効果的かを調べた：抄録。5 万 3 千人以上を対象にした実地実験
  - 更新する可能性が低い学生を優先する方法と、働きかけの効果が大きい学生を優先する方法は違う：抄録。二つの方法を比べている
  - もともとの更新確率が中程度の学生を対象にした方法が有効だった：抄録と本文。「この実験の場面では」という限定がつき、本文の「特定の条件で」に当たる。更新する可能性が低い学生を対象にする方法は不利益だったとも書く。好ましい方法で学生の半数に働きかけると、全員に働きかけた場合の効果の約 75% が得られると見積もる
  - Liu と Narayanan らの2025年の共同研究で、予測の性能に加え、判断、介入、結果まで含めて捉える必要を論じた：抄録と第3節
  - 意思決定が現実を変え、次に収集されるデータへも影響する：Liu らの論文が扱う論点。決定によって結果が観測されなくなる問題（selective labels）と、予測と結果のフィードバック（performative prediction）を論じている
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 「どの範囲の人に働きかければよいかが、予測値だけで決まるとは限らない」は、論文の論点と矛盾しない著者のまとめ。クーポン、天候の予測、在庫数は著者の例。ランダムな割り当ての説明と、予測・選択・変化の区別は著者の考察
- 残っていること: なし

### tm-ai-skill-acquisition — 学び方を学べるか？

- 台帳: 06-aiml-cs-security
- 確認状況: 照合済み
- 照らした資料:
  - François Chollet「On the Measure of Intelligence」（2019-11-05） https://arxiv.org/abs/1911.01547 （抄録は 2026-12-22、本文の定義は 2026-12-23）
  - Greg Kamradt「ARC-AGI-2 A New Challenge for Frontier AI Reasoning Systems」（ARC Prize のブログ、2025-05-20） https://arcprize.org/blog/arc-agi-2-technical-report
  - ARC Prize Foundation「ARC-AGI-3: A New Challenge for Frontier Agentic Intelligence」（v1 は 2026-03-24、v2 は 2026-04-17） https://arxiv.org/abs/2603.24621
- 確かめられた記述:
  - Chollet は2019年に、個別の問題の成績に加え、知識や経験からどの程度効率よく新しい能力を獲得できるかを重視する考え方を示した：抄録と本文の定義（知能を、事前知識、経験、汎化の難しさに対する技能の獲得の効率とする）
  - ARC-AGI-2 と ARC-AGI-3 は、その問題意識を継続している：ARC-AGI-3 の報告の第1.1節
  - ARC-AGI-2 は、入出力の例から未知の変換規則を見つける問題を扱う：Kamradt の紹介
  - 当時のモデルは、記号の役割の読み取り、規則の組み合わせ、状況に応じた規則の適用に苦戦した：Kamradt の紹介が挙げる三つの課題
  - ARC-AGI-3 は、操作と観察からルールや目的を推定する形式で、目的を明示しない：抄録と第2.3節
  - ARC-AGI-3 は、この差を扱うため、人間の操作回数を基準に評価する：第2.2節と第4.1節（やみくもな試行を不利に扱うと書く）
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 既知の規則を使うことと新しい規則を見つけることを別の課題とするまとめ、操作の仕方を知ること自体が問題の一部だというまとめ、操作回数では測れない費用、適応が生じる場所の区別、用途を絞ったモデルの価値。ルールの違う新しいゲームは著者の例
- 残っていること: なし

### tm-cs-limits-of-computation — 計算の限界を探る

- 台帳: 06-aiml-cs-security
- 確認状況: 照合済み
- 照らした資料:
  - Ryan Williams「Simulating Time With Square-Root Space」（2025-02-25、STOC 2025） https://arxiv.org/abs/2502.17779
  - 本人の Mastodon の投稿（2025-02-21） https://mastodon.social/@rrwilliams/114044198670120256
  - Institute for Advanced Study の講演のページ（2025-03-10） https://www.ias.edu/video/simulating-time-square-root-space 。直接は 403 で、Internet Archive の保存版で概要だけを読んだ（2026-12-23）
- 確かめられた記述:
  - 時間 T の多テープチューリングマシンを、おおむね T の平方根に対数由来の因子を掛けた空間でシミュレートできる：論文の定理 1.1
  - それ以前は、T を対数因子で割った空間を使う約50年前の結果が知られていた：論文と講演の概要（Hopcroft、Paul、Valiant、FOCS 1975、JACM 1977）
  - 本人も結果を非常に意外だと振り返った：論文の第1章（「very surprising」）。投稿にも同じ趣旨の文がある
  - 別の問題として表現し、以前に発見された空間効率の良いアルゴリズムを適用した：抄録と第1.1節（Tree Evaluation に帰着し、Cook と Mertz のアルゴリズムを使う）
  - 定理が扱うのは特定の計算モデルの空間で、実行時間の維持は主張しない。大きな未解決問題がすべて解けたわけでもない：定理 1.1、注 1.6、抄録
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 保存する値を減らす工夫ではないという言い方、今あるプログラムのメモリを一律に減らせる話ではないという言い方（論文の主張の範囲とは合う）、時間と空間の関係、単純なモデルを使う理由、AI と計算方法の範囲
- 残っていること: なし。台帳にある「本人の研究解説」は特定できなかったが、上の論文と投稿で足りる

### tm-se-after-easy-discovery — 脆弱性発見のその先

- 台帳: 06-aiml-cs-security
- 確認状況: 照合済み
- 照らした資料（どれも Daniel Stenberg のブログ）:
  - 「The end of the curl bug-bounty」（2026-01-26） https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/
  - 「curl security moves again」（2026-02-25） https://daniel.haxx.se/blog/2026/02/25/curl-security-moves-again/ （2026-12-23）
  - 「High-Quality Chaos」（2026-04-22） https://daniel.haxx.se/blog/2026/04/22/high-quality-chaos/
  - 「"ignore the slop"」（2026-10-22） https://daniel.haxx.se/blog/2026/10/22/ignore-the-slop/
- 確かめられた記述:
  - 2026年1月に、バグバウンティの終了を発表した：1月の記事（1月31日で終了）
  - それまでに多くの報告を受け、安全性を高めた成果があった：1月の記事（2019年4月から 87 件の脆弱性を確認し、10 万ドル以上を支払った）
  - 2025年頃から、AI による質の低い報告が増えた：1月の記事。始まりは2024年後半で、2025年に加速したと書く
  - 3月に HackerOne を報告窓口として再び使うようになった：2月の記事（3月1日から。報奨金はないまま）。4月の記事の冒頭にも経緯がある
  - その後、低品質な報告は大きな問題ではなくなり、質の高い報告が以前より大量に届いた：4月の記事
  - AI が関わったことだけを理由に、実在する脆弱性を無視することは利用者の安全につながらない：10月の記事
  - 正しい報告が大量に届くと、確認、修正、配布の能力が制約になる：4月の記事の「Where does it end?」に、本人の見通しとしてある
  - 長い説明を書けることと、受け取る側がすぐ理解できることは違う：10月の記事の、先に短い要約を書いてほしいという求めと重なる。本文は本人の主張として書いていない
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 「curl で観測された変化で、他の OSS について同様に断定できない」は著者の留保。4月の記事は、本人が「unscientific」と断る聞き取りで、Apache httpd や Linux カーネルなど多くのプロジェクトが同じ傾向を認めたと書くので、原典はほかのプロジェクトにも触れている。確認の負担、報告する側の役割、報奨金の設計は著者の考察
- 残っていること: なし

### tm-de-data-contracts — データ契約の限界

- 台帳: 07-data-mobile-game
- 確認状況: 照合済み
- 照らした資料:
  - Chad Sanderson「Why You Can't Seem to Adopt Data Contracts, No Matter How Hard You Try」（Gable のブログ、2026-07-21） https://www.gable.ai/blog/why-you-cant-seem-to-adopt-data-contracts-no-matter-how-hard-you-try
  - Gable の会社紹介（日付の記載なし） https://www.gable.ai/about-gable
- 確かめられた記述:
  - 2026年7月の記事で、大規模な組織での自分の考えの変化を説明した：記事の導入
  - 重要で合意された境界を契約で守ることは支持する：「What contracts are genuinely good at」
  - 契約の適用割合を目標にせず、データの出所や生成過程を説明できることを重視する：「Contracts do not give you provenance」と「The goal was never coverage. It was trustworthy data.」
  - Sanderson は Gable の共同創業者で、Gable はコードを解析したリネージを提供する：会社紹介（共同創業者で CEO の「Chad」。姓はこのページにない）
  - 利用関係が把握されておらず、契約を作るだけでは知られていない依存関係を見つけられない：「The data that hurts you is the data nobody flagged」
  - 契約の前に合意が必要で、検証の自動化と合意の形成は別の作業である：「The barrier is organizational before it is technical」
  - コードから生成・変換・依存関係を追うリネージを重視し、その上で重要な境界を契約で守る：「What I argue for now」
- 確かめられなかった記述（記事に記述がない著者の例）:
  - 集計処理を経由して、別の製品の機械学習モデルに使われる例（記事には、悪いデータがモデルに入る話はある）
  - 発送時刻が配送予定時刻に変わる例
- 著者の解釈・考察・例: リネージも正しさを保証しないこと、利用状況によって求める保証が変わること、重要なデータと試験的な集計表の対比。契約の数で評価しないという締めは、記事の最後の論点と同じだが、本文は著者の考察として書いている
- 残っていること: なし

### tm-de-delivering-data — データが届くまで

- 台帳: 07-data-mobile-game
- 確認状況: 照合済み
- 照らした資料:
  - Simon Späti「The Dagster Almanack: From Complexity to Composability」（Dagster 公式ブログ、2026-05-19） https://dagster.io/blog/the-dagster-almanack-from-complexity-to-composability
  - 同じ記事の本人の Substack での転載（2026-05-19） https://sspaeti.substack.com/p/the-dagster-almanack-from-complexity （導入だけを 2026-12-23 に読んだ）
- 出典の立場: 製品の提供元の公式ブログに載った発信で、Späti は「Data Engineer & Technical Author」として書いている。本文は掲載先を書いている
- 確かめられた記述:
  - 2026年5月に、Dagster の公式ブログで公開した：記事の掲載先と日付
  - 処理の依存関係を管理する考え方から、データの成果物を中心に管理する考え方への変化を説明した：「Biggest Shift Early On」
  - 2019年から Dagster を利用してきた実務経験を持つ：公式ブログの記事に「since back in 2019」とあり、企業と個人の開発での利用も書く。公式ブログの記事は、2018年末に別の道具を探し、その翌年にポッドキャストで Dagster を知って使い始めたとも書くので、2019年と合う。Substack の導入だけが「Since using it in 2018」と書く
  - テーブルや機械学習モデルなどを、管理すべき対象としてコードで表す：「Shift to Data-Asset Based Orchestration」
  - 日付ごとに管理する：同じ記事のパーティションの説明
  - 成果物を中心に扱う設計では、最初に理解すべき概念が増える：「Shift to Data-Asset Based Orchestration」
- 確かめられなかった記述:
  - 上流が更新されたのに下流の集計が古いことを確かめる仕組み：公式ブログの記事は最終更新の時刻と上流・下流の依存関係を見られることを、Substack の導入は freshness のポリシーがあることを書くが、古さを確かめる仕組みの説明はない
  - DAG が不要になるわけではないこと、副作用のある仕事は当てはめない方がよいこと：記事に記述がない著者の説明
  - 規模による向き不向き：記事に記述がない著者の説明。本文では本人の説明の直後に続くので、本人の説明とも読める
- 著者の解釈・考察・例: 毎朝の分析用テーブル、売上の日次集計の例、正常と完了を利用者の視点で定義するという締め
- 残っていること: なし

### tm-ga-procedural — 生成で世界を描く

- 台帳: 07-data-mobile-game
- 確認状況: 照合済み（GDC の公式の概要で照らした。講演の動画は見ていない）
- 照らした資料:
  - GDC Vault「Math for Game Developers: End-to-End Procedural Generation in 'Caves of Qud'」（GDC 2019、Brian Bucklew、Jason Grinblat） https://www.gdcvault.com/play/1026313/Math-for-Game-Developers-End
  - 同じ講演の GDC 公式の YouTube 版の説明文（2021-06-23 公開） https://www.youtube.com/watch?v=jV-DZqdKlnE （2026-12-23）
- 確かめられた記述:
  - 『Caves of Qud』の開発者の二人が、2019年の GDC で村の生成を扱った：GDC Vault と YouTube の説明文
  - 村の歴史、文化、建築様式、住人、クエストなどを一連の仕組みとして生成する：二つの説明文。語りの伝統も挙げる
  - 地形も扱う：GDC Vault の概要が、ノイズによる地形の生成を技法の一つに挙げる
- 確かめられなかった記述:
  - 建物の生成：二つの説明文は建築様式を挙げるが、建物そのものの生成は書いていない
- 著者の解釈・考察・例: 生成の量と体験の価値の区別、島の自動生成の例、重要なアイテムが入れない場所に置かれる例、到達可能性の検証とシード、手続き型生成と生成 AI の違い
- 残っていること: 講演の動画（約 64 分）で、村の地形と建物をどう生成するかを確かめること。建物のほかは、今の本文は概要の範囲に収まっている
- 使わなくなった資料: #202 より前の本文は、2022年の Game Developer のインタビュー、2025年6月の Unity の紹介、2026年4月の RPG Site のインタビューに基づいていた。今の本文はどれも使っていない

### tm-em-datasheet — データシートの外側

- 台帳: 08-embedded-uiux
- 確認状況: 照合済み
- 照らした資料:
  - Eben Upton「RP2350 A4, RP2354, and a new Hacking Challenge」（Raspberry Pi のニュース、2025-07-29） https://www.raspberrypi.com/news/rp2350-a4-rp2354-and-a-new-hacking-challenge/
  - Raspberry Pi の PCN 28「A4 stepping」（Release 2、2025-07-29） https://pip-assets.raspberrypi.com/categories/1263-pcn/documents/RP-008771-CC-2-RP235x%20A4%20stepping%20PCN.pdf
- 確かめられた記述:
  - Upton が2025年7月に、RP2350 の A4 ステッピングを説明した：ニュース記事
  - A2 には、GPIO の入力端子が高インピーダンス状態にならない問題（Erratum 9）があった：同じ記事の冒頭
  - A4 で解消し、ほかの問題にも修正や対策があり、すべてが解消したわけではない：「What is fixed in A4?」と「What isn't fixed in A4?」
  - PCN が、変更内容、移行時期、識別方法、必要とされる SDK の条件を示す：PCN 28 の各欄。SDK は「Software/Firmware Changes Required」の欄で、Pico SDK 2.1 以降を使うよう指示する
- 確かめられなかった記述:
  - アプリケーションのコードの誤りではなく、チップの内部の問題だという対比：記事は端子の設計の誤りと書くので内容は合うが、この対比は著者のもの
- 著者の解釈・考察・例: Errata と PCN の一般的な説明、代表値と最小値・最大値の区別、回避策と恒常的な要求の区別、改訂版が混在する製品の検証の記録。センサーの電圧の例と、ある基板だけで挙動が出る例は著者のもの
- 残っていること: なし

### tm-em-design-automation — 自動配線は設計の一部

- 台帳: 08-embedded-uiux
- 確認状況: 照合済み
- 照らした資料:
  - atopile チーム「atopile can now lay out your board」（atopile のブログ、2026-10-13） https://atopile.io/blog/atopile-0-16-15
  - Cody Stetzel「PCB Applications and Constraint Literacy: Why Automated PCB Layout Has to Learn Physics First」（Quilter のブログ、2026-04-28） https://www.quilter.ai/blog/pcb-applications-automated
- 出典の立場: どちらも、自社の技術や機能を紹介する公式ブログの発信。Stetzel は Quilter と契約して寄稿する専門家で、社員とは書かれていない。本文は Quilter について掲載先と立場を書いている
- 確かめられた記述:
  - 2026年10月に atopile の開発チームが、エージェントが部品の配置と配線を行う機能を公開した：atopile の記事の冒頭
  - 決定的に操作・確認するツールと、設計を評価する仕組みを用意している：同じ記事
  - 配線幅、間隔、製造上の制約、短絡、未接続を検査でき、信号品質、インピーダンス、熱の検証は今後の課題である：同じ記事
  - Stetzel が2026年4月に、エンジニアの議論をもとに、物理的な制約を理解して探索する重要性を説明した：Quilter の記事の冒頭と「Physics in the Loop Is the Core Requirement」
  - 電源の安定のために部品を近くに置くという例：「Power Integrity Shows Why Best Practice Is Not Enough」
  - 電流の経路、層の移動、面積で、配置の意味が変わる：同じ節と「PCB Is Not Silicon」
  - ある配線のために場所を確保すると、後の配線が難しくなる：「PCB Routing Automation Is a Sequencing Problem」の、エンジニアの発言
- 確かめられなかった記述: なし
- 著者の解釈・考察・例: 「興味深い」という評価、個々の制約と制約同士の関係の対比（記事の論旨の要約で、この言い方は記事にない）、段階的な検証の合理性、設計の意図をコードで表す価値。センサーとマイコンの基板は著者の例
- 残っていること: なし

### tm-em-hardware-in-loop — 実機で確かめるべきこと

- 台帳: 08-embedded-uiux
- 確認状況: 照合済み
- 照らした資料:
  - Christian Walter「QEMU to Hardware: Our Testing Approach」（Canopy のブログ、2026-04-16） https://canopybmc.org/blog/qemu-to-hardware-testing-approach/
  - Antmicro「Improved simulation-based testing of Google's ChromiumOS FPMCU with Renode support for the RISC-V Andes D25F core and the related Egis ET171 SoC」（2026-05-05） https://antmicro.com/blog/2026/05/andes-d25f-based-egis-et171-in-renode
- 確かめられた記述:
  - Canopy の創業者 Walter が2026年4月の記事で、実機と QEMU の両方を CI に組み込んでいると説明した：記事の冒頭
  - 認証やサービスの起動の問題は、サーバーそのものを動かさずに見つけられる：QEMU の段の説明
  - センサーの認識、ファン、固有の通信は、エミュレータで同じことを確かめられるとは限らない：QEMU で確かめられないものの説明
  - 機器に依存しない部分と依存する部分を分けて検証する：同じ記事
  - 2026年5月に Antmicro が、ChromeOS の指紋認証モジュールのファームウェアについて、RISC-V ベースのマイコンと周辺機器を Renode で扱えるようにし、CI の既存のテストの対象を広げたと報告した：Antmicro の記事。記事の呼び方は「ChromiumOS FPMCU」で、ChromeOS の機器で使われるので誤りではない
- 確かめられなかった記述:
  - CPU の命令を実行できるだけでは、タイマーや割り込みを使うファームウェアを検証できないという理由：本文は Antmicro の取り組みの理由の形で書くが、記事はこの理由を述べていない。著者の説明
- 著者の解釈・考察・例: モデルとして実装する範囲で確認できる範囲が変わること、モデルと実機の差、HIL と検証設備の費用。センサーの情報を記録する装置は著者の例
- 残っていること: なし

### tm-em-manufacturing — 試作と量産の壁

- 台帳: 08-embedded-uiux
- 確認状況: 照合済み（転載経由）。Framework の報告を、コミュニティにある同じ記事で照らした。Autodesk の記事は検索結果の抜粋しか読めず、照合していない。どちらも原典のページは 403 で開けない
- 照らした資料:
  - Framework「One Key Module Developer Program Recap」（2026-09-10）。原典 https://frame.work/gb/en/blog/one-key-module-developer-program-recap 。照らしたのは、Framework のコミュニティの公式ブログ欄にある同じ記事 https://community.frame.work/t/one-key-module-developer-program-recap/84751 （2026-12-23 に読み直した）
  - tbreak の記事（この報告の一文を Nirav Patel の言葉として引く） https://tbreak.com/framework-one-key-module-programme-ended/ （2026-12-23）
  - Richard Hammerl「EVT vs. DVT vs. PVT: How to Validate Consumer Electronics Before Production」（Autodesk の Fusion ブログ、2026-12-04） https://www.autodesk.com/products/fusion-360/blog/learn-what-to-test-during-evt-dvt-and-pvt-which-results-to-document-and-how-connected-design-workflows-support-the-move-into-production/ 。Internet Archive にも保存版がない（2026-12-23）
- 確かめられた記述:
  - 2026年9月に、Framework Laptop 16 向けの One Key Module の商品化を断念したと報告した：記事の冒頭
  - 長期の試作と開発者向けのプログラムで、さまざまなキーボードが作られた：同じ記事（約 3 年）
  - 材料と組み立ての費用、歩留まりを調整しても、価格と生産規模を成立させられなかった：同じ記事の第一の理由
  - 経験のある愛好家でも安定して組み立てられないことがあった：同じ記事の第二の理由。部品が壊れやすいことも書く
- 確かめられなかった記述:
  - 壊れやすさを大きく改善する変更が、寸法の制約と相容れない：原文で寸法の制約を超えるのは、組み立てやすさを本当に改善する変更（「the changes that would truly improve design for assembly」）で、壊れやすさの改善とは書いていない
  - この報告の書き手が Nirav Patel であること：コミュニティの記事は Framework のアカウントの投稿で、名前がない。Patel の言葉として引く二次資料だけがある
  - EVT は主要な技術、DVT は製品としての要求と信頼性、PVT は製造工程での再現性を確かめる段階である：検索結果の抜粋とは合うが、記事の本文を読めない。DVT の信頼性は抜粋に出てこない
  - 試作の証拠が生産工程の証拠の代わりにならないこと、書類が目的ではないこと、名称や順序は同じでなくてよいことが、Hammerl の主張か：記事の本文を読めない。本文は著者の説明の形で書いている
- 著者の解釈・考察・例: 試作品があることと持続的に販売できることの区別、公差の積み上げ、DFM・DFA・DFT、個人の工作と修理しやすさについての範囲の限定。3D プリンタのケースは著者の例
- 残っていること: 二つの原典のページをブラウザで開き、報告の著者名、EVT・DVT・PVT の説明、Hammerl の主張の範囲を確かめること。確かめたら「照合済み」にする

### tm-ux-design-output — デザインは出力ではない

- 台帳: 08-embedded-uiux
- 確認状況: 照合済み
- 照らした資料:
  - Karri Saarinen「Output isn't design」（Linear、2026-04-17） https://linear.app/now/output-isn-t-design
  - 同「Against "Against Taste"」（2026-02-18、初出は X） https://karrisaarinen.com/posts/against-against-taste/ （確定稿の執筆を担当した ChatGPT が 2026-12-22 に確かめ、2026-12-23 に全文で照らし直した）
  - 同「Every feature should earn its place」（2026-04-12） https://karrisaarinen.com/posts/every-feature-should-earn-its-place/
  - Brad Frost「Agentic Design Systems in 2026」（2025-12-16） https://bradfrost.com/blog/post/agentic-design-systems-in-2026/
- 確かめられた記述:
  - 成果物を生成することとデザインすることを区別し、Christopher Alexander の考えに触れて、対象と文脈の関係として説明した：「Output isn't design」
  - 形にする過程で、考えが整理されていなかったことや要求の矛盾が明らかになる：同じ記事の、手を動かす中で明確さが生まれるという論旨。「要求同士の矛盾」という言い方はない
  - テイストは、完成したものを選別する能力ではなく、制約の中の経験で培われる判断である：「Against "Against Taste"」（「judgment built through experience under constraint」）
  - テイストは、何をどの基準で作るかを決める過程でも発揮される：同じ記事（制約を設け、基準を定め、作る前から方向を決める）
  - 実装が簡単になっても、機能を持ち続けることには負担が伴う：「Every feature should earn its place」
  - 試作や限られた実験では簡単に作れることに価値があり、実験することと製品に残すことは区別できる：同じ記事にある本人の主張
  - Frost は2025年12月の記事で、AI からコンポーネントを参照できるようにし、製品の制約に近い状態で試作・協働できる可能性を述べた：Frost の記事
- 確かめられなかった記述（原典に記述がない著者の解釈と例）:
  - 成果物が理解を深めるための媒介になるという言い方
  - 設定項目を一つ追加する例と、その負担
  - 案の比較や、費用のために選べなかった試行錯誤が可能になること
- 著者の解釈・考察・例: 上の三つと、学習サービスの進捗画面とランキングの例、テイストを理由に証拠を無視しないという著者の立場、AI を使って判断を育てる学び方。生成できることが追加の理由になると全体が分かりにくくなるという一文は、原典の論旨（機能の肥大化）に沿う著者の要旨
- 残っていること: なし

### tm-ux-friction — 摩擦にも意味がある

- 台帳: 08-embedded-uiux
- 確認状況: 照合済み
- 照らした資料:
  - Laurel Brown「How UXRs Can Apply Thoughtful Friction to Guide GenAI Use」（dscout の People Nerds、2025-05-27） https://www.dscout.com/people-nerds/gameplay-ux-genai-thoughtful-friction
  - Harry Brignull『Deceptive Patterns』（2023年）第19章「Obstruction」の公開版 https://deceptive.design/book/contents/chapter-19/
  - deceptive.design の解説「Hard to cancel」 https://www.deceptive.design/types/hard-to-cancel 。著者名の表示がないので、本人の主張の根拠には第19章を使う
- 確かめられた記述:
  - Brown が2025年5月の記事で、ゲームの UX の知見と生成 AI の体験設計を結び付け、摩擦の意味を述べた：記事の冒頭
  - 読むだけでなく、操作しながら覚える導入体験に価値がある：同じ記事
  - Brignull が、登録は簡単なのに解約には複雑な手続きを要求するパターンを取り上げた：第19章の「The hard to cancel deceptive pattern」
- 確かめられなかった記述（原典に記述がない著者の解釈）:
  - 開始までの時間を短縮しても、分からないままでは使い続けられないこと
  - 操作を知っている人に同じ説明を読ませる価値は薄いこと、摩擦の意味は目的と経験で変わること
  - 登録と解約の両方に利用者の意思があること、UI の知見が誘導に使われること
- 著者の解釈・考察・例: 上の三つと、取り消せるかという基準、初期値を判断する材料。文章編集サービスと学習サービスは著者の例
- 残っていること: なし

### tm-ux-metrics — 指標は体験ではない

- 台帳: 08-embedded-uiux
- 確認状況: 照合済み（転載経由）。MeasuringU の記事は直接は 403 で開けず、公開翌日の Internet Archive の保存版で全文を読んだ。Saarinen の記事は原典を直接読んだ
- 照らした資料:
  - Jeff Sauro、Jim Lewis「How to Select a UX Metric」（MeasuringU、2025-04-08）。原典 https://measuringu.com/how-to-select-a-ux-metric/ 、照らした保存版（2025-04-09） https://web.archive.org/web/20250409004343/https://measuringu.com/how-to-select-a-ux-metric/ （2026-12-23）
  - Karri Saarinen「Why is quality so rare?」（2025-05-27） https://karrisaarinen.com/posts/why-is-quality-so-rare/
- 確かめられた記述:
  - Sauro と Lewis が2025年4月の記事で、UX の指標の選び方を整理した：記事の全体（五つの手順）
  - 実際の行動の指標と、主観的な評価の指標は異なる：手順 1 の「Be Specific」（人が考え感じることを attitude、人がすることを action として分ける）
  - 対象に合った指標を選び、異なる種類の指標で補い合う：手順 1 の「Be Supplementary」（両方を測ることが重要だと書き、少なくとも一つずつ測るよう勧める）と、手順 2 の「Find a Match」
  - Saarinen が2025年5月の記事で、成長指標や A/B テストが製品全体の品質の判断の代わりになることを批判した：記事（「Experiments and A/B testing replaced judgment」）
- 確かめられなかった記述（原典に記述がない著者の説明）:
  - 行動できても心地よいとは限らず、満足していても作業を正しく完了できたとは限らないこと
  - 標準化された質問票にも測定する範囲があること
  - 指標が広く知られていることと、製品の目的に合うことは同じではないこと。記事は、目的に合う指標を探したあとで、条件が同じならよく知られた指標を選ぶよう勧めている
  - クリック率の例、局所的な改善の積み重ね、長期の信頼との違い。本文では Saarinen の批判の直後に続くので、本人の例とも読める
- 著者の解釈・考察・例: 上の四つと、集計対象の偏り、ランダム化比較実験の価値と限界、評価の設計。予約サービスと途中離脱は著者の例
- 残っていること: MeasuringU の記事を原典のページで確かめ直すこと。確かめたら「照合済み」にする

### tm-ux-synthetic-users — AIは利用者になれるか？

- 台帳: 08-embedded-uiux
- 確認状況: 照合済み
- 照らした資料:
  - Rachel Banawa「Synthetic Users vs. Human Respondents: Same Conclusion, Less Variation」（Nielsen Norman Group、2026-10-16） https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/
  - Microsoft Design「Real enough? Synthetic users, synthetic data, and the limits of simulation」（対談、2026-10-28） https://microsoft.design/articles/synthetic-users/
- 確かめられた記述:
  - Banawa が2026年10月の記事で、呼称についての以前の実際の調査と、生成された回答者による調査を比べた：記事の冒頭。質問が尋ねたのは仕事の分野の呼び名で、肩書きではない
  - 実際の回答は 604 件、疑似回答は 120 件で、UX という呼称が大きな位置を占める傾向は共通した：「The Synthetic and Human Data Converged on the Same Overall Result」
  - 異なる呼称は、実際の調査で 50 種類を超え、疑似回答で 12 種類だった：「Synthetic Respondents Used a Narrower Range of Terms: Mode Collapse」
  - 主要な呼称を選ぶ割合にも差があった：UX に関する語は、疑似回答で約 84%、人間で約 70%
  - 条件が同じではないので、差の原因を断定できない：参加者の集め方と構成、質問の示し方の違いを記事が挙げる
  - 大まかな傾向が似ていても、少数の意見の再現の証明にはならない：「Synthetic-User Research Is Still Not User Research」
  - Microsoft の Mike Brzozowski、Zack Spolar、Connor Joyce が、2026年10月の対談形式の記事で議論した：対談の参加者の紹介。Joyce は姓で、名は Connor（記事には Conor の綴りもある）
  - AI によるインタビュー、利用者のデータをもとにした疑似的なデータ、モデルが生成する人物像の三つを区別する：対談の「Two tools, often lumped together」など
  - 現実の参加者の経験と、モデルの回答は出所が違う：対談の「What only real people give you」の趣旨
- 確かめられなかった記述（原典に記述がない著者の説明）:
  - あらゆるリサーチで同じ結果になるという意味ではないという留保
  - VLM という語（対談は LLM だけに触れる）
  - 利用目的、同意、匿名化への配慮（対談が触れるのは、AI が司会することを参加者に伝えて選ばせること）
  - AI の使用だけで信頼性を判断しないこと
- 著者の解釈・考察・例: 上の四つと、もっともらしい説明と新しい事実の区別、疑似ユーザーが役立つ用途、人間の調査の限界。「大学生として、不満を教えてください」は著者の例
- 残っていること: なし

## 改稿で参照した資料

上の 32 本とは別に、改稿のときに技術的な記述や歴史の説明を資料と照らした文章を記録する。本文には参照リンクを置かないため、あとで確かめ直せるようにここに残す。

| ID | タイトル | 照らした記述 | 資料 |
| --- | --- | --- | --- |
| `ai-safety` | AIの安全性・責任 | 間接的なプロンプトインジェクションと、モデルの判断とは独立した権限管理 | OWASP「LLM01 Prompt Injection」 https://genai.owasp.org/llmrisk/llm01-prompt-injection/ 、OWASP「LLM06:2025 Excessive Agency」 https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ |
| `ai-making` | AI時代のものづくり | アーツ・アンド・クラフツ運動と、モリスの思想を分業によって制作する人間と成果物の関係が失われることへの批判として書いたこと | Victoria and Albert Museum「Arts and Crafts: an introduction」 https://www.vam.ac.uk/articles/arts-and-crafts-an-introduction |
| `tm-fe-ui` | UIライブラリ・フレームワーク | 一覧の key と要素の同一性、状態の扱い（React と Vue） | React「Rendering Lists」 https://react.dev/learn/rendering-lists 、Vue「List Rendering」 https://vuejs.org/guide/essentials/list.html |
| `tm-fe-reactive` | リアクティブでなくてもいい | Remix 3 で通常の変数に状態を持ち、`handle.update()` で更新を要求するモデル | Remix「Interactivity」 https://docs.remix.run/interactivity/ |
| `tm-fe-inside` | 技術の中身を見る | Vize でコンパイラ・Lint・型チェッカーが解析基盤を共有する設計 | Vize「Static Analysis」 https://vizejs.dev/guide/static-analysis/ |
| `tm-ai-mlops` | MLOps | データ依存やフィードバックループを含む機械学習システムの技術的負債 | 原著論文（NeurIPS 2015）の概要 https://papers.nips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html |

`ai-safety` と `ai-making` は #200 の改稿を担当した ChatGPT が照らしたもので、PR #213 のレビューで URL を受け取った（2026-12-22）。`tm-fe-ui`、`tm-fe-reactive`、`tm-fe-inside`、`tm-ai-mlops` の 4 本は #202 の改稿を担当した ChatGPT が照らしたもので、#202 の引き継ぎコメントで URL を受け取った（2026-12-22）。この 4 本は、記述が資料と一致することを確かめた範囲の記録で、資料の全体を照らしたものではない。
