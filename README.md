# いまいまいのエンジニアになるには

大学生活でやってみたいことを、つながりの地図からたどって選べる日本語のサイトです。対象は、エンジニアを目指す学生で、学部や学科は問いません。情報系の授業を受けていることも前提にしません。トップページを開くとすぐに、「能力形成」（技術を学ぶ）、「社会接続」（キャリア・社会理解、人脈・社会的資産）、「自己形成」（対人・協働能力、教養・知的能力、人生経験・自己形成）の 3 分野、1,234 項目をつないだネットワークグラフが画面いっぱいに出ます。初めて開いた端末では、地図の読み方を実際の項目を照らしながら一歩ずつ案内し、左下の「使い方」からいつでも見直せます。何から始めるか決まっていなければ、左下の「どこから始める？」で「何かを作ってみたい」やなりたい職種などの目標を選ぶと、関係する項目がまとまりごとの一覧で出ます。項目を選べば詳細が開き、「地図で見る」を押せば、その目標の項目だけを地図の上で目立たせて見渡せます。選んだだけでは進み具合は変わりません。案内役が話す項目は「あとで読む」で保存でき、保存した項目は「どこから始める？」の「あとで読む」に並びます。保存もその端末の `localStorage` に入り、進み具合とは別に扱います。項目を選ぶとその説明が開き、未着手・進行中・完了の進み具合はその端末の `localStorage` に保存されます。地図の操作の下にある Google のボタンでログインすると、進み具合と「あとで読む」が D1 にも保存され、同じアカウントでログインしたほかの端末と共有されます。ログアウトしても、その端末の記録は残ります。どの項目も最初から開いて、読んで、進み具合をつけられます。項目をつなぐ線はつながりとおすすめの順を表し、項目を「完了」にすると、そこから伸びる破線が実線に変わります。別の領域の項目と話がつながる項目では、説明の下と話の終わりに「関連する話」が理由と一緒に出て、たどった先から元の場所へ戻れます。項目には 3 種類あります。ほとんどの項目は自分で進み具合をつける項目です。「人生経験・自己形成」のグループの下にある 52 項目は、経験や内省のきっかけで、進み具合の代わりに「まだ」か「触れた・考えた」の印だけをつけられ、完了にはなりません。残りの 360 項目は、「はじめる」を押すと画面いっぱいに案内役が出てきて、吹き出しを一つずつ出して話しながら進む項目です。真ん中の「はじめに」、6 つの道それぞれの最初の項目、下にほかの項目をまとめる項目は、すべてこの種類です。こちらは右下の「完了」を押すと完了になり、全部聞き終える前でも押せます。

マップはドラッグ、ホイール、ピンチで動かせ、キーボードでは Tab で項目を移り、Enter で開き、矢印キーで移動、`+` と `-` で拡大縮小、`0` で全体表示、`/` でノードの検索、Esc で詳細を閉じます。検索は左下の「ノードを探す」からも開けます。案内役と話している間は、Esc で「メニューに戻る」と同じく、開いた元の詳細か「どこから始める？」のカードに戻ります。

Void Pages で作り、Cloudflare Workers で動きます。

## はじめる

```bash
mise install    # Node / Bun などを mise.toml の版で入れる
bun run setup   # 依存、git hooks、生成ファイル、.env を用意する
bun run dev     # http://student-roadmap.localhost:1355 で開く
```

`.env` には `scripts/setup/placeholders.dotenv` にある Google OAuth の仮の値が入ります。Google ログインを試す前に、本物の値に書き換えてください。`BETTER_AUTH_SECRET` は開発中は要りません（Void が開発用の固定値で署名します）。`bun run dev` は Worker と D1・R2 をローカルで動かすので、Cloudflare のアカウントは要りません。

## よく使うコマンド

| コマンド | すること |
| --- | --- |
| `bun run dev` | 開発サーバーを起動する |
| `bun run check` | format・lint・型を検査する（`bun run check:fix` で直す） |
| `bun run test` | テストを実行する |
| `bun run build` | デプロイと同じビルドを、デプロイせずに作る |
| `bunx shadcn@latest add <name>` | shadcn/ui の部品を足す |

## コードの置き場所

`src/` は FVSA（[Functional Vertical Slice Architecture](https://zenn.dev/imaimai17468/articles/c786a7991bc272)）の形で分けます。モジュールはまず使う機能のディレクトリに置き、2 つ目の機能が使うことになったときに、何を知っているかで `src/domain/`・`src/data/`・`src/shared/` のどれかへ移します。機能どうしは import し合わず、機能を組み合わせるのはページです。この向きは自作の lint（`tools/oxlint-plugins/arch-rules/`）が確かめます。

```
src/
├── pages/        # URL ごとのページ（Void Pages のファイルベースルーティング）。機能を組み合わせるだけ
│   ├── _components/  # ルートのレイアウト、画面全体を使うレイアウト、ヘッダー、テーマ（ヘッダーは user-menu と theme-toggle を組み合わせる）
│   ├── _layouts/     # ページが名前で選ぶレイアウト（fullscreen はトップページのマップが使う）
│   ├── (home)/       # features/roadmap のページを再エクスポートし、fullscreen レイアウトを選ぶ index.tsx
│   ├── login/        # index.tsx と、ログイン失敗を読む index.server.ts
│   ├── privacy/      # プライバシーポリシーのページ
│   └── profile/      # index.tsx と、features/profile のサーバーモジュールを呼ぶ index.server.ts
├── routes/       # API ルートと画像のルート（/api/avatars、SNS で共有したときのプレビュー画像を返す /og など）
├── middleware/   # すべてのリクエストに掛けるミドルウェア
├── features/     # 機能ごとの平らなディレクトリ。テストはモジュールの隣に置く
│   ├── roadmap/       # トップページのロードマップ（項目と関係、配置、パンとズーム、進み具合の保存とアカウントとの同期。描画の数値は map.tuning.ts）
│   ├── login/         # ログインページ
│   ├── profile/       # プロフィールのページとフォーム、保存、ユーザーとアバターの書き込み
│   ├── privacy/       # プライバシーポリシーの文とページ
│   ├── user-menu/     # ヘッダーのサインインリンクとユーザーメニュー
│   ├── site-metadata/ # サイトの名前と説明、それを載せる head のタグと /og のプレビュー画像
│   └── theme-toggle/  # テーマの切り替え
├── domain/       # データの形と、入出力をしないその規則（user の型とスキーマ）
├── data/         # どの機能にも属さない読み書き（サインイン中のユーザーの読み取り、user テーブルと R2 へのアクセス、アバターのキーと形式の検証）
├── shared/       # 業務を知らないもの
│   ├── ui/              # shadcn/ui の部品（直下）と、自分で書いた共通の部品（page-title/、user-avatar/）
│   ├── lib/             # 業務を知らない小さな処理（レスポンスヘッダー、クラス名の結合）
│   ├── infrastructure/  # 外部とのつなぎ（認証、リクエストの実行環境、エラーの報告）
│   └── testing/         # どこか 1 か所に属さないテスト用の道具
├── db/           # D1 の表の定義とマイグレーション
├── auth.ts       # Void が受け持つ認証の設定
└── env.ts        # Worker が読む環境変数の宣言
```

`pages/`、`routes/`、`middleware/`、`auth.ts`、`env.ts` の場所は Void が決めています。

機能の中はディレクトリで分けず、ファイル名で役割を分けます。

- `*.server.ts`：サーバーだけで動くモジュール。認可とデータの読み書きを受け持つ
- `*.tsx`：画面の部品
- それ以外の `.ts`：部品とサーバーモジュールの両方が読むモジュール。ブラウザで動く Effect の処理もここに置く

`src/` の中で機能が import できるのは、その機能自身と `src/domain/`・`src/shared/` です。`src/data/` を読むのはサーバーモジュールで、部品とそれ以外の `.ts` は型だけを読みます。サーバーモジュールは同じ機能の部品を読みません。`src/shared/` は `src/domain/` と `src/data/` を import しません。テスト用の道具は、それを使うモジュールの隣の `testing/` に置きます。

どこに何を置くかの決まりは、[AGENTS.md](./AGENTS.md) の Rules と `.claude/hooks/guidance/data-fetching.md` の Layers にあります。

## 次に読むもの

| 知りたいこと | 読むもの |
| --- | --- |
| DB・認証・ストレージの設定 | [docs/DATABASE_SETUP.md](./docs/DATABASE_SETUP.md) |
| デプロイ、ロールバック、シークレット | [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) |
| 自分のプロジェクトとして使い始める | [docs/FORKING.md](./docs/FORKING.md) |
| AI エージェントで開発するときの決まり | [AGENTS.md](./AGENTS.md) と `.claude/` |

## 困ったとき

- `bun run dev` を起動していない間にページや API ルート（`src/pages/`・`src/routes/` のファイル）を足したり消したりしたときは、`bun run check` の前に `bun run generate-void` を実行してください。`.void/` にある URL の型を作り直します。
- portless を通さずに起動するときは `PORTLESS=0 bun run dev` を使います。`http://localhost:5173` で開きます。
- HTTPS で開くときは `bun run dev:https` を使います（443 番を使うので管理者権限が要ります）。HTTP と HTTPS を切り替える前に `bunx portless proxy stop` を実行してください。
- worktree では URL にブランチ名の末尾が付きます（ブランチ `fix-ui` なら `http://fix-ui.student-roadmap.localhost:1355`）。
- mise を使わないときは、`package.json` の `engines.node` を満たす Node と、`mise.toml` の版の Bun を入れてください。

## 技術スタック

- フレームワーク: [Void](https://void.cloud) の Void Pages と `@void/react`（React 19）。データはページの loader が読み、フォームは `useForm` で action へ送る
- サーバー側の処理: [Effect](https://effect.website) v4（`src/data/` と機能の `*.server.ts` が受け持つ認可とデータアクセス）
- 言語: TypeScript 7.1（RC）。型を使う lint と型検査は [tsrs](https://github.com/oxc-project/tsrs) が受け持つ
- スタイル: Tailwind CSS v4、shadcn/ui
- 認証: Void が受け持つ Better Auth（Google OAuth。dev ビルドに限り、固定ユーザーでワンクリックログインできる）
- データベース: Cloudflare D1（`void/db` 経由の Drizzle ORM）
- ストレージ: Cloudflare R2
- ホスティング: Cloudflare Workers（[Void](https://void.cloud) でデプロイ）
- 検査とテスト: Vite+（oxlint・oxfmt）、Vitest（ファイルごとにブランチカバレッジ 100%）、Mootant（ミューテーションテスト）、fallow（使われていないコードの検出）、React Doctor
- パッケージマネージャー: Bun
