import type {
  LessonLines,
  NodeMode,
  RoadmapEdge,
  RoadmapNode,
} from "./graph.ts";
import { outlineGraph } from "./outline.ts";
import { TECH_HACKATHON_OUTLINE } from "./tech-hackathon.content.ts";

const PROGRESS: NodeMode = { kind: "progress" };

const HACKATHON = outlineGraph(
  { category: "ability", id: "tech-purpose", tier: 2, track: "expertise" },
  TECH_HACKATHON_OUTLINE
);

/** What the guide says in the lessons under 目的駆動, by item id, one bubble per paragraph. */
const PURPOSE_LESSON_LINES = {
  "tp-contest": [
    "競技プログラミングでは、他の参加者と同じ問題に、同じ時間制限の中で取り組むことができます。",
    "解けなかった問題を競技の後に解き直したり、自分とは異なる解法を読んだりすると、どこで考えが止まっていたのか、どの知識があれば問題を解けたのかが分かることがあります。さらに、次の競技でも似た能力を試す機会が得られます。",
    "個人で何かを開発しているだけでは、自分の能力がどのように変化しているのかを確かめるのが難しいことがあります。競技では、一定のルールの下で課題に取り組み、結果を得て、その結果をもとに練習を重ねることができます。この反復しやすさは、競技という形式が持つ面白さの一つです。",
    "競技ごとに試される能力も違います。",
    "競技プログラミングでは、問題を計算可能な形に捉え直し、制約を満たすアルゴリズムを選び、正しく実装する能力が試されます。CTFでは、許可された競技環境の中で、仕組みを調べ、問題の手がかりを見つける能力が試されます。機械学習コンペティションでは、用意されたデータと評価方法の下で、仮説や実験を積み重ねて予測性能を改善する能力が試されます。",
    "ロボットコンテストであれば、ソフトウェアだけでなく機構や制御、実機のばらつきへの対応なども結果に関わります。どの問題を競技として成立させているのかによって、そこで深く学べることも異なります。",
    "順位やレーティングにも、競技の中では確かな意味があります。自分よりも速く問題を解いた人がいること、より良い結果を出したチームがいることは、自分がまだ知らない考え方や技術が存在することを知らせてくれます。勝ちたいという気持ちがあるからこそ、普段なら納得して終えていたところから、もう一段深く学べることもあります。",
    "ただし、その順位が何を評価しているのかは、競技のルールによって決まります。予測精度を競うのであれば、予測を継続的に提供するための運用や保守の能力まで順位に表れるわけではありません。競技で高めた能力を別の活動で発揮するには、そこで追加で求められる能力について知る必要があります。",
    "だからこそ、就職活動で評価される実績を得るためだけではなく、その競技自体の面白さや、自分自身が成長していく過程を楽しんでほしいと思います。",
    "技術を用いて競い合うことも、技術を楽しむ方法の一つです。興味を持った競技があれば、結果を気にしすぎず、まずは挑戦してみてください。",
  ],
  "tp-oss": [
    "私たちが普段利用しているソフトウェアの多くは、オープンソースソフトウェア（OSS）によって支えられています。",
    "OSSへの貢献は、自身が利用している技術をより良いものにするだけでなく、他者が構築したソフトウェアの設計や思想、開発プロセスに触れる機会でもあります。",
    "自分が一から作ったソフトウェアとは異なり、既存のソフトウェアには、これまでの開発の経緯や設計上の制約、それを利用しているユーザーが存在します。変更を加える際には、自分が実現したいことだけでなく、その変更が他者に与える影響についても考える必要があります。",
    "また、OSSへの貢献は、必ずしもコードを書くことに限りません。不具合の報告、再現手順の整理、ドキュメントの改善、翻訳、利用者への支援なども、価値のある貢献です。",
    "特に、AIによってコードの生成が容易になる中で、Pull Requestを作成すること自体を目的にしないでほしいと思います。既存のプロジェクトが何を必要としているのかを理解し、開発者や利用者にとって本当に意味のある変更を行うことが大切です。",
    "コードを生成する費用が下がったとしても、その変更を理解し、問題がないかを確認し、将来にわたって維持する費用まで同じように下がるとは限りません。特にOSSでは、提案する人と、その提案を確認する人が引き受ける負担が異なります。善意で行った変更であっても、プロジェクトの方針と合っていなかったり、既に議論されていた問題だったりすれば、メンテナーの時間を消費することがあります。",
    "何かを変更する前に、既存の議論や貢献ガイド、プロジェクトの設計意図に目を向けることも貢献の一部です。必要な変更が見つからなければ、何も提案しなくても構いません。公開されたIssueやPull Requestの件数を増やすことよりも、そのソフトウェアや利用者にとって意味のある関わり方を選べることに価値があります。",
    "自分が普段利用しているOSSに対して、疑問を持ったり、不便を感じたりしたときには、その仕組みを調べるところから始めてみてください。",
    "技術を利用する側から、技術を支え、発展させる側へと関わり方を広げていくことも、エンジニアとしての経験の一つです。",
  ],
  "tp-product": [
    "個人開発には、さまざまな楽しみ方や目的があります。自分が欲しいものを作ること、誰かに使ってもらうこと、技術力を高めること、あるいは収益を得ること。どれも個人開発を行う十分な理由であり、そこに優劣はないと思っています。",
    "収益を得ることを目的とするのであれば、技術だけでなく、ユーザーの需要や市場、集客、事業としての継続性について考える必要があります。一方で、技術力を高めることが目的であれば、あえて難しい技術を選択したり、既存の仕組みを自分で実装したりすることにも価値があります。",
    "単純に作ることが楽しいのであれば、誰にも使われなくても、収益が生まれなくても、構いません。",
    "個人開発の魅力の一つは、何を成果とするのかを自分自身で決められることにあります。収益性を重視する開発と、技術的な探究を重視する開発では、合理的な意思決定も当然異なります。",
    "AIによって、ある程度動作するソフトウェアを短い時間で作れるようになったとしても、それを必要とする人が存在することや、その人に存在を知ってもらえることまで保証されるわけではありません。作ること、使ってもらうこと、使い続けてもらうこと、対価を得ることは、それぞれ異なる課題です。収益を目的とするのであれば、作ったものの魅力だけでなく、利用者を獲得するための活動や、運用・問い合わせ・依存するサービスにかかる費用も含めて考える必要があります。",
    "反対に、収益性や利用者数で個人開発の価値を判断する必要のない場合もあります。AIを利用すれば短時間で作れるものを、あえて自分で理解しながら作ることにも価値があります。効率的に成果物を作ることと、作る過程そのものを楽しんだり、能力を獲得したりすることを混同しないでほしいと思います。",
    "また、個人開発では、新しいものを作ることに意識が向きがちですが、一つのソフトウェアを継続的に運用することにも大きな価値があります。",
    "ユーザーからの意見を受けて改善すること、過去の設計に起因する問題に直面すること、技術的負債を解消すること、依存する技術の変化に対応することなど、継続的に開発するからこそ得られる経験があります。",
    "一方で、始めたものをすべて完成させ、運用し続ける必要もありません。興味がなくなったら別のものを作ってもよいですし、途中で得た経験だけでも十分な価値があります。",
    "何を作るかだけでなく、なぜ作るのか、何を楽しむのか、どのような経験を得たいのかも、自分自身で決めてほしいと思います。",
  ],
  "tp-research": [
    "技術に関わる活動は、必ずしも何らかのプロダクトを開発することだけではありません。既存の技術に疑問を持ち、その仕組みや特性、限界を明らかにすることにも価値があります。",
    "ある技術がなぜ高速に動作するのか。異なる手法の間にはどのような違いがあるのか。一般的に正しいとされている考え方は、どのような条件でも成立するのか。こうした疑問も、研究や技術検証の出発点になります。",
    "AIによって既存の知識を容易に得られるようになる一方で、その知識がどのような前提や根拠に基づいているのかを理解することは、依然として重要です。",
    "自ら仮説を立て、実験方法を考え、結果を観察し、その結果から何が言えるのかを考察する経験は、情報を無批判に受け入れるのではなく、自らその妥当性を判断する力にもつながります。",
    "また、仮説が否定されたり、期待していた結果が得られなかったりすることも、決して無駄ではありません。何が成立しないのか、どのような条件で成立しなくなるのかを知ることも、立派な知見です。",
    "自分で技術を比較したり、既存手法を再現したりすることは、技術検証や学習として十分な価値があります。一方、学術的な研究として位置づける場合には、既に何が明らかにされているのか、どのような問いが残っているのか、今回の結果によって何が新しく言えるのかを考える必要があります。自分にとって新しい知識であることと、研究領域における新規性は異なります。",
    "また、数値が得られたことと、そこから結論を導けることは同じではありません。比較条件や対象の選び方によって結果は変化することがあります。測定していない条件にまで結論を広げていないか、他者が同じ手順を確認できるか、仮説以外の説明が成立しないかを考えることが大切です。期待した結果を得ることよりも、なぜその結果になったのか、どこまで主張できるのかを理解することに価値があります。",
    "研究や技術検証を、大学や研究機関だけで行われる特別な活動として捉える必要はありません。世界で初めての発見でなくても、自分自身が知らなかったことを明らかにする過程には、十分な学習の価値があります。",
    "普段技術に触れる中で生まれた小さな疑問を、そのままにせず、自分なりに確かめてみてほしいと思います。",
  ],
  "tp-solve": [
    "例えば、大学のサークルで、イベントへの参加希望を一人ずつ聞き取り、名簿に転記する作業をしているとします。",
    "この作業を自動化するアプリを作ろうと考えるのは自然なことです。ただ、その前に、実際にどのような作業が行われているのかを知ることには価値があります。",
    "参加の可否を聞くことに時間がかかっているのか。回答を名簿に転記することが負担なのか。それとも、締め切りまでに回答していない人を探し、個別に連絡することが負担なのか。不便が生じている場所によって、効果的な解決方法は変わります。",
    "転記だけが問題なら、既存のフォームと表計算ソフトを組み合わせれば十分かもしれません。回答が集まらないことが問題なら、回答方法や締め切りの伝え方を変えるほうが効果的なこともあります。専用のアプリを作ることで解決できることと、そのアプリを導入するだけでは解決できないことがあるのです。",
    "さらに、なくそうとしている作業が、それまでどのような役割を担っていたのかにも目を向ける必要があります。",
    "例えば、担当者が回答を転記する際に、記入内容が不自然な場合には本人に確認していたとします。転記を自動化した結果、不自然な回答もそのまま記録されるようになるのであれば、入力にかかる時間は減っても、別のところで確認や修正の負担が生まれます。",
    "仕事の中には、表面上は単純な作業に見えても、その過程で例外に対応したり、判断に必要な知識を得たりしているものがあります。こうした作業をなくすのであれば、そこで行われていた判断をどのように扱うのかも、解決方法に含める必要があります。",
    "実際に何かを変えた後には、以前の作業と比較できます。担当者の時間がどれだけ減ったのか、参加する人にとって手続きが楽になったのか、別の人に負担が移っていないか。自分が便利だと考えていたものと、利用する人が便利だと感じるものの違いも、実際に使ってもらうことで見えてきます。",
    "調べた結果、年に数回しか発生しない作業のために、新しいシステムを維持するほうが負担になると分かることもあります。そのときは、作業の手順を少し変えるだけでよかったり、今の方法を維持することが適切だったりします。",
    "不要なソフトウェアを作らずに済んだことも、課題について理解を深めた結果です。解決したことの成果は、作成した機能の数ではなく、その仕事をする人に生じた変化にあります。",
  ],
  "tp-team": [
    "二人でWebアプリケーションを開発することになり、一人が画面を担当し、もう一人がサーバーを担当するとします。",
    "それぞれが担当する部分を問題なく実装できたとしても、二人で作ったソフトウェアがそのまま動くとは限りません。画面が必要とするデータをサーバーが返せるのか、どのような形式でやり取りするのか、通信に失敗したときにどう振る舞うのかといった、二人の仕事の接続部分を決める必要があるからです。",
    "チーム開発では、そのような前提を共有しながら、それぞれが一つのソフトウェアに変更を加えていきます。自分が理解できるコードを書くことだけでなく、他者が理解し、変更できるコードを書くことが求められます。",
    "例えば、自分が書いたコードについて、なぜこのような実装にしたのかを別の人から聞かれることがあります。説明しているうちに、自分でも意識していなかった前提に気づくこともありますし、別の実装方法を提案されて、より簡単な方法が存在することを知ることもあります。",
    "逆に、他者が実装した機能に変更を加える経験も大切です。どのコードを読めばよいのか、何を変更すると他の機能に影響するのか、既存の設計がどのような理由で採用されたのか。自分で最初から作る場合には意識しなかったことを、他者のコードから学べます。",
    "全員が自分の担当だけを最速で実装するよりも、一度APIの仕様をそろえたり、誰でも同じ手順で開発環境を立ち上げられるようにしたりするほうが、後の開発が進みやすいこともあります。こうした仕事には実装とは異なる技術的な判断が必要です。",
    "チームの人数や目的によって、必要な開発の進め方も変わります。短いハッカソンでの口頭のやり取りと、数か月にわたる共同制作で必要な情報の残し方は、同じである必要はありません。",
    "実際に他者と活動して初めて、開発手法やコードレビュー、設計に関する知識が、何のために存在しているのかを理解できることがあります。",
    "一人では作れなかったものを作れるということに加え、自分一人で作っていたときとは異なる問題に出会えることも、チームでソフトウェアを作る面白さです。",
  ],
  "tp-team-scrum": [
    "スクラムは、複雑な問題に対して、チームが経験から学びながら価値を生み出すためのフレームワークです。",
    "アジャイルが開発に対する価値観や考え方であるのに対し、スクラムは、それを実践するための具体的な枠組みの一つです。",
    "スクラムでは、スプリントと呼ばれる一定期間を繰り返し、その中で計画、開発、成果の確認、開発プロセスの改善を行います。",
    "プロダクトの価値を最大化する責任を持つプロダクトオーナー、成果物を生み出す開発者、スクラムの確立とチームの有効性に責任を持つスクラムマスターという役割があります。",
    "また、スクラムは透明性・検査・適応という考え方を基盤としています。現状を把握できるようにし、その現状を確認し、得られた知見に基づいて行動を変えていくというものです。",
    "しかし、実際の開発現場においては、その思想よりも形式が先行してしまうことがあります。",
    "毎朝ミーティングを行う。2週間ごとに開発の期限を設ける。タスクを細かく分割し、ストーリーポイントを割り振る。スプリントの終了時には成果物を発表し、振り返りを行う。",
    "これらを実施していることが、スクラムを実践していることの証明として扱われる場合があります。",
    "デイリースクラムが上司への進捗報告になり、スプリントが短い納期の繰り返しになり、振り返りで何度も同じ問題が挙げられながら、実際には何も変わらない。そのような状態では、チームの自律性を高めるはずの仕組みが、開発者をより細かく管理するための仕組みに変わってしまいます。",
    "スクラムやアジャイルの形式を守るために時間を使いながら、実際にはソフトウェア開発に必要な改善が行われていないのであれば、その手法を何のために採用したのかを問い直す必要があります。特定の開発手法の名称や形式を守れているかよりも、実際に優れたソフトウェアを作れるようになっているかを重視するべきです。",
    "ただし、スクラムへの批判を、すべて誤った運用の問題として片付けることにも注意が必要です。",
    "ある開発手法が、現実の組織において繰り返し同じような誤用をされるのであれば、それは利用者の理解不足だけでなく、その手法の構造や導入のされ方にも問題がある可能性があります。",
    "スクラムは、意図的に不完全なフレームワークとして設計されています。ソフトウェアをどのように設計するのか、どのようにテストするのか、技術的負債をどのように扱うのかといった、具体的な技術的実践までは規定していません。",
    "これは、さまざまな領域やチームに適用できるという強みである一方、弱みにもなります。",
    "ソフトウェアを安全かつ継続的に変更するための技術的能力がなければ、短い期間で価値を提供し続けることは困難です。自動テストもなく、変更の影響範囲も分からず、リリースするたびに障害が発生するような状態では、いくら開発プロセスを改善しても限界があります。",
    "スクラムによって問題が可視化されたとしても、問題を解決する能力まで得られるわけではありません。",
    "同様に、チームに自律性を求めるのであれば、それに見合う権限や能力、時間、組織からの支援が必要です。意思決定の権限を持たないチームに自律性だけを要求することは、責任の押し付けになり得ます。",
    "特に経験の浅い開発者に対しては、自ら考えることを求めるだけでは不十分です。何を知らないのかすら分からない状態にある人には、知識を提供することや、経験者が判断を支援することも必要になります。",
    "また、スプリントという時間の区切りが、あらゆる開発活動に適しているわけでもありません。",
    "研究や技術検証、障害対応、複数チームにまたがる基盤開発など、作業量や完了時期を予測しにくい活動もあります。継続的に作業が流入するチームでは、一定期間で作業を区切るよりも、作業中のタスク数を制限し、その流れを改善するカンバンのような考え方が適している場合もあります。",
    "スクラムの導入や維持にも、当然ながらコストが存在します。会議、調整、見積もり、役割の分担は、それによって得られる価値が費用を上回って初めて意味を持ちます。",
    "AIによって実装速度が大きく変化するのであれば、これまで前提としていたスプリントの長さや、タスクの分割方法、見積もりの必要性についても、改めて価値を問う必要があるでしょう。",
    "だからといって、スクラムに価値がないわけではありません。",
    "多くの人が関わる開発において、共通の目標を持ち、成果物をもとに認識を合わせ、定期的に開発の進め方を見直すことには、大きな価値があります。一定の枠組みが存在することで、経験の異なる人々が協働しやすくなることもあります。",
    "一方で、学生同士の開発や少人数での個人開発に近い活動において、スクラムを厳密に導入する必要はありません。スクラムの一部を取り入れることも、別の開発手法を採用することも、何ら問題ではありません。",
    "スクラムを上手に実践することと、ソフトウェアを上手に開発することは、同じではありません。",
    "開発プロセスは、守るべき信仰ではなく、自分たちが価値を生み出すために選択し、必要に応じて変更し、場合によっては手放すことのできる手段です。",
  ],
  "tp-team-waterfall-agile": [
    "ソフトウェア開発において、ウォーターフォールとアジャイルは、しばしば対立する開発手法として紹介されます。",
    "ウォーターフォールは古く、アジャイルは新しい。ウォーターフォールは変化に弱く、アジャイルは柔軟である。しかし、そのような理解だけで開発手法の優劣を判断することはできません。",
    "ウォーターフォールは、要求分析、設計、実装、テストといった工程を段階的に進める考え方です。関係者間の合意を形成し、工程ごとの成果物や責任を明確にし、プロジェクト全体の見通しを持つことに価値があります。",
    "一方で、ウォーターフォールの起源としてしばしば参照される1970年のソフトウェア開発工程に関する論文でも、単純に工程を順番に進めることの危険性が、既に指摘されています。後工程で初めて発覚する問題が存在し、前工程への手戻りが必要になることは、当初から認識されていたのです。",
    "アジャイルは、ソフトウェア開発において、すべてを事前に理解し、計画することは難しいという事実に向き合う考え方です。",
    "2001年のアジャイルソフトウェア開発宣言では、計画や文書の価値を認めながらも、動作する成果物や人との協力、変化への適応をより重視しています。",
    "実際にソフトウェアを作って初めて、自分たちが解決しようとしていた問題が間違っていたことに気づく場合があります。利用者自身も、何が欲しいのかを事前に正確に説明できるとは限りません。",
    "そのような不確実性に対して、成果物を小さく作り、そこから得られる情報を次の意思決定に反映することが、アジャイルの重要な価値です。",
    "アジャイルとは、計画を立てないことではなく、計画が誤っている可能性を受け入れることです。",
    "しかし、アジャイルが広く普及するにつれて、その思想と実践の間には乖離が生まれました。",
    "変化に適応できることは、研修を受けたり、認定を得たり、特定の手順を導入したりしたことだけでは判断できません。それにもかかわらず、アジャイルが、変化に適応するという性質を表す言葉ではなく、導入したり認定を受けたりする対象として扱われることがあります。",
    "また、組織全体でアジャイルを導入するために、すべてのチームに同じ手順や役割を求めた結果、個々のチームが自分たちの状況に応じて開発の進め方を変えられなくなることもあります。",
    "本来、組織やチームが自らの状況に適応するための思想であったものが、組織全体に共通のプロセスを強制するために用いられるようになったのです。",
    "もちろん、研修や資格、コンサルティングそのものに価値がないわけではありません。しかし、アジャイルを導入することが組織の目標となり、導入したという事実が成果として扱われるようになれば、手段と目的は逆転します。",
    "また、アジャイルには、その思想を正しく理解したとしても解決できない問題があります。",
    "短い期間で成果物を作り、フィードバックを得ることが有効であるためには、成果物を評価できる人が存在し、その評価を意思決定に反映できる必要があります。",
    "顧客が開発に関与できない場合や、意思決定の権限が別の組織にある場合、変更に大きな費用を伴う場合には、開発チームだけが柔軟に動こうとしても限界があります。",
    "さらに、短期的な成果を重視するあまり、長期的な設計、技術的負債の解消、基盤の整備、人材の育成といった、すぐには価値を観測できない活動が軽視されることもあります。",
    "小さく作ることと、小さな視野でものを作ることは異なります。",
    "一方で、事前に要求を整理し、変更による影響を分析し、関係者間で合意を形成することには、依然として価値があります。実際の開発では、プロジェクト全体の計画を持ちながら、その内部で反復的な開発を行うことも可能です。",
    "AIによって実装にかかる時間が短縮されるのであれば、これまでの開発手法が前提としていた制約も変化します。試作を通じて得られる情報が増え、事前に決めなければならなかったことを、実際に作りながら判断できるようになるかもしれません。",
    "しかし、実装が速くなることと、利用者や事業への理解が深まることは別です。",
    "これまで以上に、開発手法そのものを固定的に捉えない姿勢が求められると思います。",
    "ウォーターフォールを採用することも、アジャイルを採用することも、特定の思想への忠誠を示すものではありません。",
    "変化への適応を重視するのであれば、アジャイルという開発手法そのものも、変化や批判の対象であるべきです。",
  ],
} satisfies Record<string, LessonLines>;

/** The items under 目的駆動: each group, followed by the items it leads to. */
export const TECH_PURPOSE_NODES: readonly RoadmapNode[] = [
  {
    branches: "comb",
    category: "ability",
    id: "tp-product",
    mode: { kind: "dialog", lines: PURPOSE_LESSON_LINES["tp-product"] },
    summary:
      "自分が欲しいもの、誰かに使ってもらうもの、技術を試すためのものなど、目的を自分で決めて進める個人開発のことを、案内役と話しながら知る。",
    tier: 3,
    timing: "自分で何か作ってみたいとき",
    title: "個人開発・プロダクト開発",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-product-idea",
    mode: PROGRESS,
    summary:
      "自分が作ってみたいものや欲しいもの、使ってみたい技術などを考えてみる。課題解決や収益を目的にする必要はなく、作ること自体が目的でも構わない。",
    tier: 4,
    timing: "いつでも",
    title: "作りたいもの・作る理由を考える",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-product-requirements",
    links: [
      {
        label: "Atlassian「ユーザーストーリー」",
        url: "https://www.atlassian.com/ja/agile/project-management/user-stories",
      },
    ],
    mode: PROGRESS,
    summary:
      "誰が何のために使うのかと、最初に作る機能を書き出す。作らない機能も決めておくと、作る範囲がはっきりする。",
    tier: 4,
    timing: "作るものを決めたら",
    title: "要件を整理する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-product-stack",
    links: [
      {
        label:
          "Qiita「個人開発のすゝめ ― 題材探し、技術選定、Git、mise、インフラ、そして AI」",
        url: "https://qiita.com/heki-dm/items/eba19ee8af362a609e0d",
      },
      {
        label: "State of JavaScript 2025（日本語）",
        url: "https://2025.stateofjs.com/ja-JP/",
      },
    ],
    mode: PROGRESS,
    summary:
      "作るものに合う言語やサービスを調べて選ぶ。自分が学びたいものと、作りやすいものの両方から考える。",
    tier: 4,
    timing: "要件を整理したら",
    title: "技術を選定する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-product-build",
    links: [
      {
        label: "U-Site「UXプロトタイプ：低忠実度か高忠実度か」",
        url: "https://u-site.jp/alertbox/ux-prototype-hi-lo-fidelity",
      },
    ],
    mode: PROGRESS,
    summary:
      "作るものの中心になる機能を、まず動く形にして試してみる。考えていた作り方や使い方が合っているかを、早いうちに確かめられる。",
    tier: 4,
    timing: "技術を選んだら",
    title: "プロトタイプを作る",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-product-release",
    links: [
      {
        label: "MDN「ウェブサイトの公開」",
        url: "https://developer.mozilla.org/ja/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website",
      },
      {
        label: "GitHub「GitHub Pages のクイックスタート」",
        url: "https://docs.github.com/ja/pages/quickstart",
      },
    ],
    mode: PROGRESS,
    summary:
      "作ったものを、ほかの人が使える場所に公開する。公開に必要な手順や費用もこのとき確かめる。",
    tier: 4,
    timing: "動くものができたら",
    title: "プロダクトを公開する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-product-feedback",
    links: [
      {
        label: "U-Site「ユーザーインタビュー：実施の理由・方法・タイミング」",
        url: "https://u-site.jp/alertbox/user-interviews",
      },
      {
        label: "Google フォーム ヘルプ",
        url: "https://support.google.com/docs/topic/9055404?hl=ja",
      },
    ],
    mode: PROGRESS,
    summary:
      "使った人に感想や困ったことを聞く。直接聞くほか、問い合わせの窓口やアンケートを用意する方法もある。",
    tier: 4,
    timing: "公開したあと",
    title: "ユーザーから意見を得る",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-product-operate",
    links: [
      {
        label:
          "Sreake「SREの中核を担うモニタリングの必要性とその戦略について理解する」",
        url: "https://sreake.com/blog/sre-monitoring-strategy/",
      },
    ],
    mode: PROGRESS,
    summary:
      "公開したものを利用できる状態に保ち、不具合や利用者の反応をもとに一度改善してみる。継続期間を決めたり、運用を続けることを義務にしたりする必要はない。",
    tier: 4,
    timing: "公開したあと",
    title: "公開後の運用・改善を経験する",
    track: "expertise",
  },
  {
    branches: "comb",
    category: "ability",
    id: "tp-solve",
    mode: { kind: "dialog", lines: PURPOSE_LESSON_LINES["tp-solve"] },
    summary:
      "日常の不便や繰り返している作業を出発点に、課題の背景を調べて解決の方法を考え、使ってもらって変化を確かめることを、案内役と話しながら知る。",
    tier: 3,
    timing: "身の回りの手間を減らしたいとき",
    title: "課題解決・業務効率化",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-solve-find",
    mode: PROGRESS,
    summary:
      "大学やアルバイト先、家庭で、時間がかかっている作業や何度も繰り返している作業を書き出す。",
    tier: 4,
    timing: "いつでも",
    title: "身近な課題を発見する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-solve-cause",
    links: [
      {
        label: "Wikipedia「なぜなぜ分析」",
        url: "https://ja.wikipedia.org/wiki/%E3%81%AA%E3%81%9C%E3%81%AA%E3%81%9C%E5%88%86%E6%9E%90",
      },
    ],
    mode: PROGRESS,
    summary:
      "その作業がなぜ必要で、なぜ手間がかかっているのかを、関わっている人に聞いて調べる。",
    tier: 4,
    timing: "課題を見つけたら",
    title: "課題の背景や原因を調べる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-solve-means",
    links: [
      {
        label: "Google Apps Script のドキュメント",
        url: "https://developers.google.com/apps-script?hl=ja",
      },
      {
        label: "Microsoft Learn「Power Automate でクラウド フローを作成する」",
        url: "https://learn.microsoft.com/ja-jp/power-automate/get-started-logic-flow",
      },
    ],
    mode: PROGRESS,
    summary:
      "既存のサービス、表計算ソフトの機能、自作のプログラムなど、いくつかの手段を比べて選ぶ。手順を変えるだけで済むこともある。",
    tier: 4,
    timing: "原因が分かったら",
    title: "解決手段を考える",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-solve-automate",
    links: [
      {
        label:
          "Google Codelabs「Google スプレッドシートでの Apps Script の基礎 #1」",
        url: "https://developers.google.com/codelabs/apps-script-fundamentals-1?hl=ja",
      },
      {
        label: "Google Apps Script のドキュメント",
        url: "https://developers.google.com/apps-script?hl=ja",
      },
    ],
    mode: PROGRESS,
    summary:
      "自動化、既存のサービス、作業手順の見直しなど、課題に適した方法を試す。調べた結果、自動化や変更を行わない判断に至った場合も、その理由を整理してみる。",
    tier: 4,
    timing: "手段を決めたら",
    title: "解決策を実践する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-solve-measure",
    mode: PROGRESS,
    summary:
      "作業の時間や間違いの数を、解決する前と比べる。使っている人にも、困っていた点がなくなったかを聞く。",
    tier: 4,
    timing: "解決策を使い始めたら",
    title: "解決の効果を検証する",
    track: "expertise",
  },
  {
    branches: "comb",
    category: "ability",
    id: "tp-team",
    mode: { kind: "dialog", lines: PURPOSE_LESSON_LINES["tp-team"] },
    summary:
      "複数人で一つのソフトウェアを作るときに、一人で作るときと何が違うのかを、案内役と話しながら知る。",
    tier: 3,
    timing: "ほかの人と一緒に作ってみたいとき",
    title: "チーム開発",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-team-waterfall-agile",
    mode: {
      kind: "dialog",
      lines: PURPOSE_LESSON_LINES["tp-team-waterfall-agile"],
    },
    summary:
      "ウォーターフォールとアジャイルがそれぞれ何を解決するためのものかと、アジャイルの導入自体が目的になることや、共通の開発プロセスを強制する手段として使われることへの批判を含め、開発手法そのものも変化や批判の対象であることを、案内役と話しながら知る。",
    tier: 4,
    timing: "いつでも",
    title: "ウォーターフォールとアジャイル",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-team-scrum",
    mode: { kind: "dialog", lines: PURPOSE_LESSON_LINES["tp-team-scrum"] },
    summary:
      "スクラムの仕組みと、それが開発者を管理する仕組みに変わってしまう問題や技術的な実践までは定めていない限界を含め、スクラムを上手に実践することとソフトウェアを上手に開発することは同じではないことを、案内役と話しながら知る。",
    tier: 4,
    timing: "いつでも",
    title: "スクラム",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-team-kanban",
    links: [
      {
        label: "カンバンガイド（日本語）",
        url: "https://kanbanguides.org/ja/the-kanban-guide/",
      },
    ],
    mode: PROGRESS,
    summary:
      "チームの作業を見える形にし、同時に進める作業数を制限して、進み方がどう変わるかを確かめる。ボードを用意するだけで導入できたことにしない。",
    tier: 4,
    timing: "チームを組んだら",
    title: "カンバンを試してみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-team-xp",
    links: [
      {
        label: "オブジェクト倶楽部「エクストリームプログラミングとは何か？」",
        url: "https://objectclub.jp/community/XP-jp/xp_relate/whatisxp-j",
      },
    ],
    mode: PROGRESS,
    summary:
      "テスト駆動開発、ペアプログラミング、継続的インテグレーション、小さなリリースなどから一つを選び、実際の開発で試してみる。全プラクティスの導入を求めない。",
    tier: 4,
    timing: "チームを組んだら",
    title: "XPの実践を試してみる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-team-form",
    mode: PROGRESS,
    summary:
      "授業やサークル、友人の中から一緒に作る人を集め、それぞれができることと担当したいことを話し合う。",
    tier: 4,
    timing: "いつでも",
    title: "チームを組む",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-team-policy",
    links: [
      {
        label:
          "GitHub「プロジェクトのコントリビューター向けガイドラインを設定する」",
        url: "https://docs.github.com/ja/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors",
      },
      {
        label: "Google Cloud「アーキテクチャ決定レコードの概要」",
        url: "https://docs.cloud.google.com/architecture/architecture-decision-records?hl=ja",
      },
    ],
    mode: PROGRESS,
    summary:
      "何を作るか、いつまでに作るか、どの技術を使い、コードをどう書くかを、チームで決めて書き残す。",
    tier: 4,
    timing: "チームを組んだら",
    title: "開発方針を決める",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-team-tasks",
    links: [
      {
        label: "GitHub「Projects について」",
        url: "https://docs.github.com/ja/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects",
      },
    ],
    mode: PROGRESS,
    summary:
      "やることを小さく分けて書き出し、担当者と期限を決める。進み具合をチームの全員が見られる場所で管理する。",
    tier: 4,
    timing: "方針を決めたら",
    title: "タスクを管理する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-team-build",
    links: [
      {
        label: "GitHub「GitHub フロー」",
        url: "https://docs.github.com/ja/get-started/using-github/github-flow",
      },
      {
        label: "GitHub「マージ コンフリクトについて」",
        url: "https://docs.github.com/ja/pull-requests/reference/merge-conflicts",
      },
    ],
    mode: PROGRESS,
    summary:
      "Git と GitHub などでコードを共有しながら、分担して実装する。ほかの人の変更とぶつかったときの直し方も経験する。",
    tier: 4,
    timing: "タスクを分けたら",
    title: "共同で実装する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-team-review",
    links: [
      {
        label:
          "Google Engineering Practices（日本語訳）「コードレビュー開発者ガイド」",
        url: "https://fujiharuka.github.io/google-eng-practices-ja/ja/review/",
      },
      {
        label: "GitHub「プルリクエストのレビューについて」",
        url: "https://docs.github.com/ja/pull-requests/reference/pull-request-reviews",
      },
    ],
    mode: PROGRESS,
    summary:
      "ほかのメンバーが書いたコードを読み、気づいたことを伝える。自分のコードにも意見をもらう。",
    tier: 4,
    timing: "実装を始めたら",
    title: "コードレビューを行う",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-team-retro",
    links: [
      {
        label: "Atlassian「振り返り」",
        url: "https://www.atlassian.com/ja/team-playbook/plays/retrospective",
      },
    ],
    mode: PROGRESS,
    summary:
      "開発が一区切りついたら、うまくいったことと次に変えたいことを、チームで話し合って書き残す。",
    tier: 4,
    timing: "一区切りついたら",
    title: "開発を振り返る",
    track: "expertise",
  },
  ...HACKATHON.nodes,
  {
    branches: "comb",
    category: "ability",
    id: "tp-contest",
    mode: { kind: "dialog", lines: PURPOSE_LESSON_LINES["tp-contest"] },
    summary:
      "明確なルールや制約の中で、技術を使って競い合う競技やコンテストのことを、案内役と話しながら知る。",
    tier: 3,
    timing: "腕試しをしたいとき",
    title: "技術競技・コンテスト",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-contest-cp",
    links: [
      { label: "AtCoder", url: "https://atcoder.jp/" },
      { label: "AtCoder Problems", url: "https://kenkoooo.com/atcoder/" },
    ],
    mode: PROGRESS,
    summary:
      "与えられた問題を解くプログラムを、決められた時間内に書いて正しさと速さを競う。オンラインで定期的に開かれる大会がある。",
    tier: 4,
    timing: "プログラムを書けるようになったら",
    title: "競技プログラミング",
    track: "expertise",
  },
  {
    category: "ability",
    id: "ctf",
    links: [
      {
        label: "Satoooon1024 CTF Wiki「CTFの始め方」",
        url: "https://scrapbox.io/satoooon-ctf-wiki/CTF%E3%81%AE%E5%A7%8B%E3%82%81%E6%96%B9",
      },
      { label: "CTFtime", url: "https://ctftime.org/" },
    ],
    mode: PROGRESS,
    summary:
      "情報セキュリティの知識を使って問題を解き、隠された文字列を見つけて得点を競う。初心者向けの大会も開かれていて、過去の問題も公開されている。",
    tier: 4,
    timing: "いつでも",
    title: "CTF",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-contest-gamejam",
    links: [
      { label: "unityroom", url: "https://unityroom.com/" },
      {
        label: "unityroom「Unity 1週間ゲームジャム」",
        url: "https://unityroom.com/unity1weeks",
      },
    ],
    mode: PROGRESS,
    summary:
      "決められたテーマに沿って、数日ほどでゲームを作って公開する。一人でもチームでも参加できるものが多い。",
    tier: 4,
    timing: "いつでも",
    title: "ゲームジャム",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-contest-ml",
    links: [
      { label: "Kaggle", url: "https://www.kaggle.com/" },
      { label: "SIGNATE", url: "https://service.signate.jp/" },
    ],
    mode: PROGRESS,
    summary:
      "配られたデータを使って予測のモデルを作り、その精度を競う。上位者の手法が公開されることが多く、読んで学べる。",
    tier: 4,
    timing: "プログラムを書けるようになったら",
    title: "機械学習コンペティション",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-contest-robot",
    links: [
      {
        label: "学生ロボコン（ロボコン公式サイト）",
        url: "https://official-robocon.com/gakusei/",
      },
      {
        label: "ロボカップ日本委員会（ジャパンオープンなど）",
        url: "https://www.robocup.or.jp/",
      },
    ],
    mode: PROGRESS,
    summary:
      "決められた競技のためにロボットを設計して作り、動かして競う。機械や電子回路と、それを動かすプログラムの両方に関わる。",
    tier: 4,
    timing: "大会やチームを見つけたら",
    title: "ロボットコンテスト",
    track: "expertise",
  },
  {
    branches: "comb",
    category: "ability",
    id: "tp-oss",
    mode: { kind: "dialog", lines: PURPOSE_LESSON_LINES["tp-oss"] },
    summary:
      "普段使っているソフトウェアを支える OSS に、不具合の報告やドキュメントの改善、コードの修正などで関わることを、案内役と話しながら知る。",
    tier: 3,
    timing: "いつでも",
    title: "OSS開発・貢献",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-oss-read",
    links: [
      {
        label: "How to Contribute to Open Source（Open Source Guides）",
        url: "https://opensource.guide/ja/how-to-contribute/",
      },
    ],
    mode: PROGRESS,
    summary:
      "普段使っている OSS のリポジトリを開き、気になる機能がどこでどう書かれているのかを読んでみる。",
    tier: 4,
    timing: "いつでも",
    title: "OSSのソースコードを読む",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-oss-debug",
    mode: PROGRESS,
    summary:
      "OSS で起きた不具合を、手元で同じ状況を作って確かめ、どのコードが原因かを調べる。",
    tier: 4,
    timing: "ソースコードを読んだら",
    title: "OSSの不具合を調査する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-oss-issue",
    links: [
      {
        label: "GitHub「Issue の作成」",
        url: "https://docs.github.com/ja/issues/tracking-your-work-with-issues/using-issues/creating-an-issue",
      },
      {
        label: "How to Contribute to Open Source（Open Source Guides）",
        url: "https://opensource.guide/ja/how-to-contribute/",
      },
    ],
    mode: PROGRESS,
    summary:
      "利用しているOSSで実際に問題や改善点を見つけた場合、既存Issueと貢献ガイドを確認し、必要なら再現手順や期待する動作を添えて報告する。報告件数を目的にしない。",
    tier: 4,
    timing: "不具合や改善点を見つけたら",
    title: "必要な不具合・改善提案を報告する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-oss-pr",
    links: [
      {
        label: "GitHub「プル リクエストの作成」",
        url: "https://docs.github.com/ja/pull-requests/how-tos/create-pull-requests/creating-a-pull-request",
      },
      {
        label: "First Contributions（日本語）",
        url: "https://github.com/firstcontributions/first-contributions/blob/main/docs/translations/README.ja.md",
      },
    ],
    mode: PROGRESS,
    summary:
      "必要な修正やドキュメントの改善等がある場合に、プロジェクトの方針に沿って変更を提案する。受理・マージされることを達成条件にせず、必要のないPRは送らない。",
    tier: 4,
    timing: "直し方が分かったら",
    title: "既存のOSSに変更を提案する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-oss-publish",
    links: [
      {
        label: "Choose a License（日本語）",
        url: "https://choosealicense.com/ja/",
      },
      {
        label: "Starting an Open Source Project（Open Source Guides）",
        url: "https://opensource.guide/ja/starting-a-project/",
      },
    ],
    mode: PROGRESS,
    summary:
      "自分で作ったものを、使い方の説明とライセンスを付けて公開し、ほかの人が使ったり直したりできるようにする。",
    tier: 4,
    timing: "作ったものがあれば",
    title: "自作のOSSを公開する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-oss-maintain",
    links: [
      {
        label: "Best Practices for Maintainers（Open Source Guides）",
        url: "https://opensource.guide/ja/best-practices/",
      },
      {
        label: "GitHub「サプライ チェーンのセキュリティ保護」",
        url: "https://docs.github.com/ja/code-security/how-tos/secure-your-supply-chain",
      },
    ],
    mode: PROGRESS,
    summary:
      "自作または管理に関わるOSSに対して、問い合わせ対応、依存関係の更新、不具合修正、ドキュメント改善などの維持作業を経験する。無期限に活動を続けることは求めない。",
    tier: 4,
    timing: "OSSを公開したら",
    title: "OSSのメンテナンスを経験する",
    track: "expertise",
  },
  {
    branches: "comb",
    category: "ability",
    id: "tp-research",
    mode: { kind: "dialog", lines: PURPOSE_LESSON_LINES["tp-research"] },
    summary:
      "技術に対する疑問から仮説を立てて確かめ、その結果から何が言えるのかを考えることを、案内役と話しながら知る。",
    tier: 3,
    timing: "確かめたいことがあるとき",
    title: "研究・技術検証",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-research-survey",
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/" },
      { label: "CiNii Research", url: "https://cir.nii.ac.jp/" },
      { label: "arXiv", url: "https://arxiv.org/" },
    ],
    mode: PROGRESS,
    summary:
      "確かめたいテーマについて、論文や技術記事、公式の資料を読み、すでに分かっていることを整理する。",
    tier: 4,
    timing: "いつでも",
    title: "既存の研究・技術を調査する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-research-hypothesis",
    mode: PROGRESS,
    summary:
      "答えが分からない問いについて、調べたことや今ある情報をもとに、何を確かめたいのかと、どんな結果になると予想するのかを書き出す。確かめた結果をもとに、仮説を直していく。",
    tier: 4,
    timing: "何かを調べたら",
    title: "仮説を立てる",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-research-reproduce",
    links: [
      {
        label: "Hugging Face Papers（旧 Papers with Code）",
        url: "https://huggingface.co/papers/trending",
      },
      {
        label: "ACM「Artifact Review and Badging」",
        url: "https://www.acm.org/publications/policies/artifact-review-and-badging-current",
      },
    ],
    mode: PROGRESS,
    summary:
      "論文や記事に書かれた手法を自分の手で動かし、同じ結果が出るかを確かめる。",
    tier: 4,
    timing: "調査をしたら",
    title: "既存技術を再現する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-research-verify",
    mode: PROGRESS,
    summary:
      "確かめたい仮説に応じて実験、ベンチマーク、比較、観察などの方法を選び、条件と結果を記録する。仮説が支持されない結果も含めて考察する。",
    tier: 4,
    timing: "比べたいものが決まったら",
    title: "仮説を検証する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-research-method",
    mode: PROGRESS,
    summary:
      "既存の手法で足りない点をもとに、新しいやり方を考えて試し、既存の手法と比べる。",
    tier: 4,
    timing: "既存技術を再現したら",
    title: "新しい手法を考案する",
    track: "expertise",
  },
  {
    category: "ability",
    id: "tp-research-publish",
    links: [{ label: "Zenn", url: "https://zenn.dev/" }],
    mode: PROGRESS,
    summary:
      "確かめた結果を、条件や手順と一緒に、記事や発表、論文としてまとめて公開する。",
    tier: 4,
    timing: "結果が出たら",
    title: "検証結果を公開する",
    track: "expertise",
  },
];

/** 目的駆動 leads to each group, and each group to every item listed under it at once. */
export const TECH_PURPOSE_EDGES: readonly RoadmapEdge[] = [
  { from: "tech-purpose", kind: "next", to: "tp-product" },
  { from: "tp-product", kind: "next", to: "tp-product-idea" },
  { from: "tp-product", kind: "next", to: "tp-product-requirements" },
  { from: "tp-product", kind: "next", to: "tp-product-stack" },
  { from: "tp-product", kind: "next", to: "tp-product-build" },
  { from: "tp-product", kind: "next", to: "tp-product-release" },
  { from: "tp-product", kind: "next", to: "tp-product-feedback" },
  { from: "tp-product", kind: "next", to: "tp-product-operate" },
  { from: "tech-purpose", kind: "next", to: "tp-solve" },
  { from: "tp-solve", kind: "next", to: "tp-solve-find" },
  { from: "tp-solve", kind: "next", to: "tp-solve-cause" },
  { from: "tp-solve", kind: "next", to: "tp-solve-means" },
  { from: "tp-solve", kind: "next", to: "tp-solve-automate" },
  { from: "tp-solve", kind: "next", to: "tp-solve-measure" },
  { from: "tech-purpose", kind: "next", to: "tp-team" },
  { from: "tp-team", kind: "next", to: "tp-team-waterfall-agile" },
  { from: "tp-team", kind: "next", to: "tp-team-scrum" },
  { from: "tp-team", kind: "next", to: "tp-team-kanban" },
  { from: "tp-team", kind: "next", to: "tp-team-xp" },
  { from: "tp-team", kind: "next", to: "tp-team-form" },
  { from: "tp-team", kind: "next", to: "tp-team-policy" },
  { from: "tp-team", kind: "next", to: "tp-team-tasks" },
  { from: "tp-team", kind: "next", to: "tp-team-build" },
  { from: "tp-team", kind: "next", to: "tp-team-review" },
  { from: "tp-team", kind: "next", to: "tp-team-retro" },
  ...HACKATHON.edges,
  { from: "tech-purpose", kind: "next", to: "tp-contest" },
  { from: "tp-contest", kind: "next", to: "tp-contest-cp" },
  { from: "tp-contest", kind: "next", to: "ctf" },
  { from: "tp-contest", kind: "next", to: "tp-contest-gamejam" },
  { from: "tp-contest", kind: "next", to: "tp-contest-ml" },
  { from: "tp-contest", kind: "next", to: "tp-contest-robot" },
  { from: "tech-purpose", kind: "next", to: "tp-oss" },
  { from: "tp-oss", kind: "next", to: "tp-oss-read" },
  { from: "tp-oss", kind: "next", to: "tp-oss-debug" },
  { from: "tp-oss", kind: "next", to: "tp-oss-issue" },
  { from: "tp-oss", kind: "next", to: "tp-oss-pr" },
  { from: "tp-oss", kind: "next", to: "tp-oss-publish" },
  { from: "tp-oss", kind: "next", to: "tp-oss-maintain" },
  { from: "tech-purpose", kind: "next", to: "tp-research" },
  { from: "tp-research", kind: "next", to: "tp-research-survey" },
  { from: "tp-research", kind: "next", to: "tp-research-hypothesis" },
  { from: "tp-research", kind: "next", to: "tp-research-reproduce" },
  { from: "tp-research", kind: "next", to: "tp-research-verify" },
  { from: "tp-research", kind: "next", to: "tp-research-method" },
  { from: "tp-research", kind: "next", to: "tp-research-publish" },
];
