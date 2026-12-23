import type { OutlineEntry } from "./outline.ts";
import { TECH_LESSON_LINES } from "./tech-lessons.content.ts";

/** The items under 共通技術, which every field uses. */
export const TECH_COMMON_OUTLINE: readonly OutlineEntry[] = [
  {
    id: "tc-git",
    lines: TECH_LESSON_LINES["tc-git"],
    summary:
      "変更の履歴を残すことで広がる開発の進め方と、GitとGitHubの役割を、案内役と話しながら知る。",
    timing: "いつでも",
    title: "Git・GitHub",
    under: [
      {
        id: "tc-git-record",
        lines: TECH_LESSON_LINES["tc-git-record"],
        summary:
          "変更をどのような単位で記録し、後から使える履歴を残すかを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "変更を記録する",
        under: [
          {
            id: "tc-git-repository",
            links: [
              {
                label: "サル先生のGit入門「新しいリポジトリを作成する」",
                url: "https://backlog.com/ja/git-tutorial/intro/07/",
              },
              {
                label: "Pro Git「Git リポジトリの取得」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E5%9F%BA%E6%9C%AC-Git-%E3%83%AA%E3%83%9D%E3%82%B8%E3%83%88%E3%83%AA%E3%81%AE%E5%8F%96%E5%BE%97",
              },
              {
                label: "Pro Git「最初のGitの構成」",
                url: "https://git-scm.com/book/ja/v2/%E4%BD%BF%E3%81%84%E5%A7%8B%E3%82%81%E3%82%8B-%E6%9C%80%E5%88%9D%E3%81%AEGit%E3%81%AE%E6%A7%8B%E6%88%90",
              },
            ],
            summary:
              "練習用のフォルダでgit initを実行し、別の練習用リポジトリをgit cloneで複製してみる。Gitで管理される作業場所の作り方と、既存の履歴を取得して作業を始める方法が分かる。",
            timing: "いつでも",
            title: "リポジトリ",
          },
          {
            id: "tc-git-commit",
            links: [
              {
                label: "サル先生のGit入門「ファイルをコミットする」",
                url: "https://backlog.com/ja/git-tutorial/intro/08/",
              },
              {
                label: "Pro Git「変更内容のリポジトリへの記録」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E5%9F%BA%E6%9C%AC-%E5%A4%89%E6%9B%B4%E5%86%85%E5%AE%B9%E3%81%AE%E3%83%AA%E3%83%9D%E3%82%B8%E3%83%88%E3%83%AA%E3%81%B8%E3%81%AE%E8%A8%98%E9%8C%B2",
              },
            ],
            summary:
              "練習用リポジトリで複数のファイルを変更し、そのうちの一部をgit addで選んで、git commitで記録してみる。ファイルを保存することと、変更を選んで履歴に残すことの違いが分かる。",
            timing: "リポジトリを作ったら",
            title: "コミット",
          },
          {
            id: "tc-git-history",
            links: [
              {
                label: "Pro Git「コミット履歴の閲覧」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E5%9F%BA%E6%9C%AC-%E3%82%B3%E3%83%9F%E3%83%83%E3%83%88%E5%B1%A5%E6%AD%B4%E3%81%AE%E9%96%B2%E8%A6%A7",
              },
              {
                label: "Pro Git「変更内容のリポジトリへの記録」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E5%9F%BA%E6%9C%AC-%E5%A4%89%E6%9B%B4%E5%86%85%E5%AE%B9%E3%81%AE%E3%83%AA%E3%83%9D%E3%82%B8%E3%83%88%E3%83%AA%E3%81%B8%E3%81%AE%E8%A8%98%E9%8C%B2",
              },
            ],
            summary:
              "いくつかのコミットを作り、git status、git diff、git log、git showで現在の変更と過去の変更を調べてみる。どのファイルが変わったのか、いつ目的の変更が加わったのかを、Gitの記録から確認できるようになる。",
            timing: "何度かコミットしたら",
            title: "差分と履歴の確認",
          },
          {
            id: "tc-git-ignore",
            links: [
              {
                label: "Pro Git「変更内容のリポジトリへの記録」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E5%9F%BA%E6%9C%AC-%E5%A4%89%E6%9B%B4%E5%86%85%E5%AE%B9%E3%81%AE%E3%83%AA%E3%83%9D%E3%82%B8%E3%83%88%E3%83%AA%E3%81%B8%E3%81%AE%E8%A8%98%E9%8C%B2",
              },
              {
                label: "Git 公式「gitignore」",
                url: "https://git-scm.com/docs/gitignore/ja",
              },
            ],
            summary:
              "練習用リポジトリに生成ファイルや架空の設定ファイルを作り、.gitignoreに記述して管理対象から外してみる。すでに追跡されているファイルには.gitignoreの追加だけでは効果がないことも確かめる。",
            timing: "管理したくないファイルができたら",
            title: ".gitignore",
          },
          {
            id: "tc-git-branch",
            links: [
              {
                label: "サル先生のGit入門「ブランチを作成する」",
                url: "https://backlog.com/ja/git-tutorial/stepup/07/",
              },
              {
                label: "Learn Git Branching（日本語）",
                url: "https://learngitbranching.js.org/?locale=ja",
              },
              {
                label:
                  "Qiita「git checkout はもう迷わない。git switch / git restore を実例で理解する」",
                url: "https://qiita.com/softbase/items/da6e96699f64243765d9",
              },
            ],
            summary:
              "git switch -cで新しいブランチを作り、そこでコミットした後、元のブランチに切り替えてファイルの状態を比べてみる。ブランチごとに異なる変更を進められることと、ブランチがコミットを指していることが分かる。",
            timing: "何度かコミットしたら",
            title: "ブランチ",
          },
        ],
      },
      {
        id: "tc-git-remote",
        lines: TECH_LESSON_LINES["tc-git-remote"],
        summary:
          "手元とリモートのリポジトリがそれぞれ持つ履歴と、その間で変更をやり取りする仕組みを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "リモートとGitHub",
        under: [
          {
            id: "tc-git-origin",
            links: [
              {
                label: "Pro Git「リモートでの作業」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E5%9F%BA%E6%9C%AC-%E3%83%AA%E3%83%A2%E3%83%BC%E3%83%88%E3%81%A7%E3%81%AE%E4%BD%9C%E6%A5%AD",
              },
              {
                label: "GitHub Docs「リモートリポジトリを管理する」",
                url: "https://docs.github.com/ja/get-started/git-basics/managing-remote-repositories",
              },
            ],
            summary:
              "自分の練習用GitHubリポジトリをクローンし、git remote -vでoriginが指すURLを確認した後、git remote renameで別の名前に変更してみる。originは複製元に付けられたリモートの名前であり、変更可能であることが分かる。",
            timing: "リポジトリをクローンしたら",
            title: "リモートとorigin",
          },
          {
            id: "tc-git-sync",
            links: [
              {
                label: "Learn Git Branching（日本語）",
                url: "https://learngitbranching.js.org/?locale=ja",
              },
              {
                label: "Pro Git「リモートブランチ」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E3%83%96%E3%83%A9%E3%83%B3%E3%83%81%E6%A9%9F%E8%83%BD-%E3%83%AA%E3%83%A2%E3%83%BC%E3%83%88%E3%83%96%E3%83%A9%E3%83%B3%E3%83%81",
              },
            ],
            summary:
              "自分の練習用リポジトリを二つのフォルダにクローンし、片方で変更をプッシュして、もう片方でfetchとpullを順に試してみる。リモートの情報を取得すること、自分のブランチに変更を取り込むこと、自分の変更をリモートへ送ることの違いが分かる。",
            timing: "リモートを登録したら",
            title: "fetch・pull・push",
          },
          {
            id: "tc-git-pull-request",
            links: [
              {
                label: "GitHub Docs「Hello World」",
                url: "https://docs.github.com/ja/get-started/using-github/hello-world",
              },
              {
                label: "GitHub Docs「プルリクエストについて」",
                url: "https://docs.github.com/ja/pull-requests/get-started/about-pull-requests",
              },
            ],
            summary:
              "自分の練習用GitHubリポジトリでブランチを作り、変更を加えてプルリクエストを開き、差分を確認してからマージしてみる。どのブランチからどのブランチへ変更を取り込む提案なのかを、GitHub上で確認できるようになる。",
            timing: "いつでも",
            title: "プルリクエスト",
          },
        ],
      },
      {
        id: "tc-git-combine",
        lines: TECH_LESSON_LINES["tc-git-combine"],
        summary:
          "異なる変更を取り込むときに、履歴の形やほかの人の作業への影響を考える視点を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "履歴をまとめる",
        under: [
          {
            id: "tc-git-merge-rebase",
            links: [
              {
                label: "Learn Git Branching（日本語）",
                url: "https://learngitbranching.js.org/?locale=ja",
              },
              {
                label: "サル先生のGit入門「rebaseでマージする」",
                url: "https://backlog.com/ja/git-tutorial/stepup/13/",
              },
              {
                label: "Pro Git「リベース」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E3%83%96%E3%83%A9%E3%83%B3%E3%83%81%E6%A9%9F%E8%83%BD-%E3%83%AA%E3%83%99%E3%83%BC%E3%82%B9",
              },
            ],
            summary:
              "二つのブランチで変更が分岐した状態を練習用リポジトリに作り、同じ変更をmergeとrebaseでそれぞれ取り込んで、コミットのつながりとIDを比べてみる。ファイルの状態が同じになっても、履歴の形が異なることが分かる。",
            timing: "ブランチを使ったら",
            title: "merge・rebase",
          },
          {
            id: "tc-git-conflict",
            links: [
              {
                label: "サル先生のGit入門「マージでの衝突を解決する」",
                url: "https://backlog.com/ja/git-tutorial/stepup/12/",
              },
              {
                label:
                  "GitHub Docs「コマンド ラインを使用してマージ コンフリクトを解決する」",
                url: "https://docs.github.com/ja/pull-requests/how-tos/merge-and-close-pull-requests/resolving-a-merge-conflict-using-the-command-line",
              },
              {
                label: "Pro Git「ブランチとマージの基本」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E3%83%96%E3%83%A9%E3%83%B3%E3%83%81%E6%A9%9F%E8%83%BD-%E3%83%96%E3%83%A9%E3%83%B3%E3%83%81%E3%81%A8%E3%83%9E%E3%83%BC%E3%82%B8%E3%81%AE%E5%9F%BA%E6%9C%AC",
              },
            ],
            summary:
              "練習用リポジトリの二つのブランチで同じファイルの同じ行に異なる変更を加え、マージ時のコンフリクトを意図的に起こしてみる。両方の変更を確認して解消したり、マージを中断したりすることで、Gitが自動で判断できない変更の扱い方が分かる。",
            timing: "ブランチを使ったら",
            title: "コンフリクトの解消",
          },
          {
            id: "tc-git-rebase-interactive",
            links: [
              {
                label: "サル先生のGit入門「rebase -i でコミットをまとめる」",
                url: "https://backlog.com/ja/git-tutorial/stepup/32/",
              },
              {
                label: "Learn Git Branching（日本語）",
                url: "https://learngitbranching.js.org/?locale=ja",
              },
              {
                label: "Pro Git「歴史の書き換え」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E3%81%95%E3%81%BE%E3%81%96%E3%81%BE%E3%81%AA%E3%83%84%E3%83%BC%E3%83%AB-%E6%AD%B4%E5%8F%B2%E3%81%AE%E6%9B%B8%E3%81%8D%E6%8F%9B%E3%81%88",
              },
            ],
            summary:
              "練習用リポジトリの未共有のブランチに複数のコミットを作り、対話的リベースでコミットをまとめたり、メッセージを変更したりしてみる。作業の結果を維持しながら履歴を整理できることと、コミットのIDが変わることを確かめる。",
            timing: "コミットをまとめたくなったら",
            title: "rebase -i",
          },
          {
            id: "tc-git-cherry-pick",
            links: [
              {
                label: "サル先生のGit入門「cherry-pick」",
                url: "https://backlog.com/ja/git-tutorial/stepup/31/",
              },
              {
                label: "Learn Git Branching（日本語）",
                url: "https://learngitbranching.js.org/?locale=ja",
              },
            ],
            summary:
              "練習用リポジトリの一方のブランチに複数の独立した変更を記録し、そのうち一つのコミットの変更を別のブランチにcherry-pickで取り込んでみる。ブランチ全体を統合せずに、目的の変更を新しいコミットとして取り込めることが分かる。",
            timing: "ブランチを使ったら",
            title: "cherry-pick",
          },
        ],
      },
      {
        id: "tc-git-undo",
        lines: TECH_LESSON_LINES["tc-git-undo"],
        summary:
          "どの状態に戻りたいのか、何を残しておきたいのかによって異なる、変更の取り消し方と復元の可能性を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "取り消しと復元",
        under: [
          {
            id: "tc-git-restore",
            links: [
              {
                label:
                  "Qiita「git checkout はもう迷わない。git switch / git restore を実例で理解する」",
                url: "https://qiita.com/softbase/items/da6e96699f64243765d9",
              },
              {
                label: "Pro Git「作業のやり直し」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E5%9F%BA%E6%9C%AC-%E4%BD%9C%E6%A5%AD%E3%81%AE%E3%82%84%E3%82%8A%E7%9B%B4%E3%81%97",
              },
            ],
            summary:
              "練習用ファイルを変更してステージングした後、git restore --stagedでコミットの対象から外し、git restoreでファイルの変更も取り消してみる。記録する対象から変更を外すことと、作業中の変更自体を失うことの違いが分かる。",
            timing: "コミットを試したら",
            title: "未コミットの変更の取り消し",
          },
          {
            id: "tc-git-reset-revert",
            links: [
              {
                label: "サル先生のGit入門「revert」",
                url: "https://backlog.com/ja/git-tutorial/stepup/29/",
              },
              {
                label: "サル先生のGit入門「reset」",
                url: "https://backlog.com/ja/git-tutorial/stepup/30/",
              },
              {
                label: "Learn Git Branching（日本語）",
                url: "https://learngitbranching.js.org/?locale=ja",
              },
            ],
            summary:
              "練習用リポジトリに同じ履歴を持つ二つのブランチを用意し、一方ではgit reset --soft HEAD~1、もう一方ではgit revert HEADを試してみる。コミットを履歴から外して変更を手元に残す方法と、打ち消す変更を新しいコミットにする方法の違いが分かる。",
            timing: "コミットを取り消したくなったら",
            title: "コミットの取り消し",
          },
          {
            id: "tc-git-stash",
            links: [
              {
                label: "Pro Git「作業の隠しかたと消しかた」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E3%81%95%E3%81%BE%E3%81%96%E3%81%BE%E3%81%AA%E3%83%84%E3%83%BC%E3%83%AB-%E4%BD%9C%E6%A5%AD%E3%81%AE%E9%9A%A0%E3%81%97%E3%81%8B%E3%81%9F%E3%81%A8%E6%B6%88%E3%81%97%E3%81%8B%E3%81%9F",
              },
            ],
            summary:
              "練習用リポジトリの追跡済みファイルを変更し、git stashで変更を退避した後、別のブランチで作業してから元のブランチに戻り、git stash applyで取り出してみる。作業途中の変更をコミットせずに一時保存できることが分かる。",
            timing: "作業を中断したくなったら",
            title: "stash",
          },
          {
            id: "tc-git-reflog",
            links: [
              {
                label: "Pro Git「メンテナンスとデータリカバリ」",
                url: "https://git-scm.com/book/ja/v2/Git%E3%81%AE%E5%86%85%E5%81%B4-%E3%83%A1%E3%83%B3%E3%83%86%E3%83%8A%E3%83%B3%E3%82%B9%E3%81%A8%E3%83%87%E3%83%BC%E3%82%BF%E3%83%AA%E3%82%AB%E3%83%90%E3%83%AA",
              },
            ],
            summary:
              "練習用リポジトリでコミットを作り、resetでブランチを以前の位置に戻した後、git reflogから移動前のコミットを探して新しいブランチを作ってみる。通常の履歴から見つけにくくなったコミットを、手元の参照の移動記録から復元できる場合があることを知る。",
            timing: "resetを試したら",
            title: "reflog",
          },
        ],
      },
      {
        id: "tc-git-secrets",
        lines: TECH_LESSON_LINES["tc-git-secrets"],
        summary:
          "秘密情報がGitの履歴に残ってしまったときに、被害の拡大を防ぐための対応と履歴を扱う際の注意点を、案内役と話しながら知る。",
        timing: "いつでも",
        title: "履歴に残った秘密情報",
        under: [
          {
            id: "tc-git-revoke",
            links: [
              {
                label:
                  "GitHub Docs「シークレット スキャンからのアラートの解決」",
                url: "https://docs.github.com/ja/code-security/how-tos/manage-security-alerts/manage-secret-scanning-alerts/resolving-alerts",
              },
              {
                label: "GitHub Docs「リポジトリからの機微なデータの削除」",
                url: "https://docs.github.com/ja/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository",
              },
            ],
            summary:
              "架空のトークンが練習用リポジトリで公開された場面を想定し、古いトークンを無効にして、新しいトークンだけを受け付ける状態にする処理を手元で模擬してみる。履歴から情報を消すより先に、漏れた情報を使ったアクセスを防ぐ理由が分かる。",
            timing: "APIキーを知ったら",
            title: "鍵の無効化・再発行",
          },
          {
            id: "tc-git-purge",
            links: [
              {
                label: "GitHub Docs「リポジトリからの機微なデータの削除」",
                url: "https://docs.github.com/ja/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository",
              },
            ],
            summary:
              "外部に公開していない練習用リポジトリに架空の値を書いた.envをコミットし、ファイルを削除した後も以前のコミットに残っていることを確かめ、新しくクローンした練習用の複製でgit-filter-repoによる除去を試してみる。ファイルの削除と履歴の書き換えの違いを知り、書き換え前の複製には情報が残っていることも確認する。",
            timing: "履歴の書き換えを知ったら",
            title: "履歴からの除去",
          },
          {
            id: "tc-git-pre-commit",
            links: [
              {
                label: "Pro Git「Git フック」",
                url: "https://git-scm.com/book/ja/v2/Git-%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA-Git-%E3%83%95%E3%83%83%E3%82%AF",
              },
              {
                label: "GitHub Docs「プッシュプロテクション」",
                url: "https://docs.github.com/ja/code-security/concepts/secret-security/push-protection",
              },
            ],
            summary:
              "練習用リポジトリのソースコードに架空の秘密情報を書き、コミットする前にgit diff --cachedで見つける仕組みや、特定の文字列を検出したらコミットを中断するGitフックを試してみる。自分で変更を確認する方法と、機械的な検査による事故の予防方法が分かる。",
            timing: "コミットを試したら",
            title: "コミット前の検査",
          },
        ],
      },
    ],
  },
  {
    id: "tc-cli",
    links: [
      {
        label: "The Missing Semester of Your CS Education（日本語訳）",
        url: "https://missing-semester-jp.github.io/",
      },
      {
        label: "MDN「コマンドライン短期集中講座」",
        url: "https://developer.mozilla.org/ja/docs/Learn_web_development/Getting_started/Environment_setup/Command_line",
      },
    ],
    summary:
      "ターミナルでコマンドを打って、ファイルの操作やプログラムの実行をしてみる。画面を操作するより、同じ作業を速く、繰り返し行えることが分かる。",
    timing: "いつでも",
    title: "コマンドライン",
  },
  {
    id: "tc-editor",
    links: [
      {
        label: "ファブラボ西播磨「VSCode 基本操作マニュアル」",
        url: "https://fablab-westharima.jp/manual/vscode",
      },
      {
        label: "Visual Studio Code のドキュメント",
        url: "https://code.visualstudio.com/docs",
      },
    ],
    summary:
      "エディタと、言語や道具を手元にそろえる。補完やエラーの表示、書式の自動整形など、エディタの機能を一つずつ使ってみる。",
    timing: "いつでも",
    title: "開発環境・エディタ",
  },
  {
    id: "tc-debug",
    links: [
      {
        label: "The Missing Semester「Debugging and Profiling」（日本語訳）",
        url: "https://missing-semester-jp.github.io/2020/debugging-profiling/",
      },
      {
        label: "エンベーダー「初心者にもわかる「VSCode」デバッグの使い方」",
        url: "https://envader.plus/article/547",
      },
    ],
    summary:
      "エラーメッセージを読み、ログやデバッガで値を確かめながら、問題の原因を絞り込んでいく。思い込みではなく、確かめた事実から原因を探す習慣をつける。",
    timing: "プログラムを書き始めたら",
    title: "デバッグ",
  },
  {
    id: "tc-test",
    links: [
      {
        label: "サバイバルTypeScript「Vitestでテストを書こう」",
        url: "https://typescriptbook.jp/tutorials/vitest",
      },
      {
        label:
          "gihyo.jp「テストピラミッド ～自動テストの信頼性を中長期的に保つ最適なバランス～」",
        url: "https://gihyo.jp/dev/serial/01/savanna-letter/0005",
      },
    ],
    summary:
      "書いたプログラムが期待どおりに動くことを、自動で確かめるテストを書いてみる。変更したあとも壊れていないことを、すぐに確かめられるようになる。",
    timing: "プログラムを書けるようになったら",
    title: "ソフトウェアテスト",
  },
  {
    id: "tc-design",
    lines: TECH_LESSON_LINES["tc-design"],
    summary:
      "設計とはどの複雑性をどこで引き受けるのかを決めることでもあり、アーキテクチャは正解となる構造を覚えるためではなくソフトウェアの複雑性と向き合うためのものであることを、案内役と話しながら知る。",
    timing: "ある程度の大きさのものを作ったら",
    title: "ソフトウェア設計",
    under: [
      {
        id: "tc-no-silver-bullet",
        lines: TECH_LESSON_LINES["tc-no-silver-bullet"],
        summary:
          "ソフトウェアの本質的な複雑性と偶発的な複雑性の違いと、一つの技術にあらゆる問題の解決を期待するべきではないことを、案内役と話しながら知る。",
        timing: "ある程度の大きさのものを作ったら",
        title: "銀の弾丸はない",
      },
      {
        id: "tc-placement-dependency-behavior",
        lines: TECH_LESSON_LINES["tc-placement-dependency-behavior"],
        summary:
          "アプリケーション内部のアーキテクチャを配置・依存関係・振る舞いの三つの観点に分けて考え、一つの観点での改善が他の観点での改善を保証しないことを、案内役と話しながら知る。",
        timing: "ある程度の大きさのものを作ったら",
        title: "配置・依存関係・振る舞い",
      },
      {
        id: "tc-cohesion-coupling",
        links: [
          {
            label: "結合度（Wikipedia）",
            url: "https://ja.wikipedia.org/wiki/%E7%B5%90%E5%90%88%E5%BA%A6",
          },
          {
            label: "凝集度（Wikipedia）",
            url: "https://ja.wikipedia.org/wiki/%E5%87%9D%E9%9B%86%E5%BA%A6",
          },
          {
            label:
              "On the Criteria To Be Used in Decomposing Systems into Modules（David Parnas）",
            url: "https://wstomv.win.tue.nl/edu/2ip30/references/criteria_for_modularization.pdf",
          },
        ],
        summary:
          "モジュールの中の要素が一つの目的にどれだけまとまっているか（凝集度）と、モジュール同士がどれだけ互いに依存しているか（結合度）を学ぶ。自分のコードで、一つの変更がどこまで波及するかを確かめてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "凝集度・結合度",
      },
      {
        id: "tc-separation-of-concerns",
        links: [
          {
            label:
              "On the role of scientific thought（Edsger W. Dijkstra, EWD447）",
            url: "https://www.cs.utexas.edu/~EWD/transcriptions/EWD04xx/EWD447.html",
          },
          {
            label: "関心の分離（Wikipedia）",
            url: "https://ja.wikipedia.org/wiki/%E9%96%A2%E5%BF%83%E3%81%AE%E5%88%86%E9%9B%A2",
          },
        ],
        summary:
          "画面の表示、データの取得、業務上のルールのように、異なる関心ごとをコードの中で分けて扱う考え方を学ぶ。混ざっている処理を一つ選んで、分けてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "関心の分離",
      },
      {
        id: "tc-solid",
        links: [
          {
            label: "SOLID（Wikipedia）",
            url: "https://ja.wikipedia.org/wiki/SOLID",
          },
        ],
        summary:
          "単一責任、開放閉鎖、リスコフの置換、インターフェース分離、依存性逆転の五つの原則を学ぶ。それぞれが何の変更から何を守ろうとしているのかを、例を書いて確かめる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "SOLID原則",
      },
      {
        id: "tc-fcis",
        links: [
          {
            label:
              "モチヤ「ロジックは内、副作用は外 Functional Core / Imperative Shell入門」",
            url: "https://www.mochiya.ad.jp/blog/system-dev/detail/283",
          },
          {
            label: "Boundaries（Gary Bernhardt）",
            url: "https://www.destroyallsoftware.com/talks/boundaries",
          },
        ],
        summary:
          "計算や判断を行う純粋な関数と、通信や保存のような副作用を行う処理を分けて書く考え方を学ぶ。純粋な部分だけを、外部に依存しないテストで確かめてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "Functional Core, Imperative Shell",
      },
      {
        id: "tc-tdd",
        lines: TECH_LESSON_LINES["tc-tdd"],
        summary:
          "テスト駆動開発は、何を実現するのかを検証可能な形で表現し、その基準をもとに実装し設計を改善していくための方法であり、テストが通ることとソフトウェアが正しいことは異なることを、案内役と話しながら知る。",
        timing: "ある程度の大きさのものを作ったら",
        title: "テスト駆動開発（TDD）",
      },
      {
        id: "tc-bdd",
        links: [
          {
            label: "BDDの導入（Dan North、日本語訳）",
            url: "https://digitalsoul.hatenadiary.org/entry/20090819/1250686015",
          },
          {
            label: "Beekle「Gherkin（ガーキン）入門」",
            url: "https://beekle.jp/knowledge/gherkin-bdd-introduction",
          },
        ],
        summary:
          "テスト駆動開発から発展した、関係者が共有する期待される振る舞いを起点に開発する方法を学ぶ。機能の振る舞いを「〜のとき、〜すると、〜になる」の形で書き出し、ほかの人と認識を合わせてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "振る舞い駆動開発（BDD）",
      },
    ],
  },
  {
    id: "tc-formal",
    lines: TECH_LESSON_LINES["tc-formal"],
    summary:
      "数学や論理学を用いてシステムの仕様を記述し、その性質を厳密に推論・検証する技術と、その価値を保証の範囲と費用対効果の中で評価することを、案内役と話しながら知る。",
    timing: "ある程度の大きさのものを作ったら",
    title: "形式手法",
    under: [
      {
        id: "tc-formal-what-proved",
        lines: TECH_LESSON_LINES["tc-formal-what-proved"],
        summary:
          "証明されたという事実と現実において正しいことを混同せず、何をモデル化し、何を前提とし、どの範囲について何が保証されたのかを確かめることを、案内役と話しながら知る。",
        timing: "ある程度の大きさのものを作ったら",
        title: "何を証明したのか",
      },
      {
        id: "tc-formal-spec-verification",
        links: [
          {
            label: "IPA「厳密な仕様記述入門」（PDF）",
            url: "https://www.ipa.go.jp/archive/digital/iot-en-ci/keishikisyuho/hjuojm000000m6wx-att/000026829.pdf",
          },
          {
            label: "Practical Alloy",
            url: "https://practicalalloy.github.io/",
          },
        ],
        summary:
          "システムの仕様を数学的に記述し、その仕様が求める性質を満たすかを検証する方法を学ぶ。自分のアプリケーションの小さな機能を一つ選び、守るべきことを仕様として書き出してみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "形式仕様・形式検証",
      },
      {
        id: "tc-formal-properties",
        links: [
          {
            label: "MOXBOX「PlusCal: 証明アプローチ」",
            url: "https://mu2197.tokyo/mox/lang/tla+/pluscal/proof/index.html",
          },
          {
            label: "形式的手法の基礎と応用「模型検査入門」",
            url: "https://itdojp.github.io/formal-methods-book/chapters/chapter08/",
          },
        ],
        summary:
          "常に守るべき性質（不変条件）、悪い状態に陥らないこと（安全性）、望ましい状態にいずれ到達すること（活性）の違いを学ぶ。身近なシステムについて、それぞれの例を一つずつ挙げてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "不変条件・安全性・活性",
      },
      {
        id: "tc-formal-pre-post",
        links: [
          {
            label: "Zenn「Getting Started with Dafny: A Guide」（日本語訳）",
            url: "https://zenn.dev/tmiya/articles/a88728b9f1c703",
          },
          {
            label: "契約プログラミング（Wikipedia）",
            url: "https://ja.wikipedia.org/wiki/%E5%A5%91%E7%B4%84%E3%83%97%E3%83%AD%E3%82%B0%E3%83%A9%E3%83%9F%E3%83%B3%E3%82%B0",
          },
        ],
        summary:
          "処理を実行する前に成り立つべき条件（事前条件）と、実行した後に成り立つべき条件（事後条件）を学ぶ。自分で書いた関数に、二つの条件を書き添えてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "事前条件・事後条件",
      },
      {
        id: "tc-formal-model-checking",
        links: [
          {
            label: "形式的手法の基礎と応用「模型検査入門」",
            url: "https://itdojp.github.io/formal-methods-book/chapters/chapter08/",
          },
          {
            label: "計測と制御「モデル検査入門」（PDF）",
            url: "https://www.jstage.jst.go.jp/article/sicejl/48/11/48_797/_pdf",
          },
        ],
        summary:
          "システムが取り得る状態や振る舞いを探索し、性質に違反する場合がないかを調べる方法を学ぶ。違反が見つかったときに示される反例を読んでみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "モデル検査",
      },
      {
        id: "tc-formal-theorem-proving",
        links: [
          {
            label: "Theorem Proving in Lean 4 日本語訳",
            url: "https://aconite-ac.github.io/theorem_proving_in_lean4_ja/",
          },
          {
            label: "Natural Number Game",
            url: "https://adam.math.hhu.de/#/g/leanprover-community/nng4",
          },
        ],
        summary:
          "論理的な推論を積み重ねて、命題が成り立つことを示す方法を学ぶ。証明支援系で、簡単な命題を一つ証明してみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "定理証明",
      },
      {
        id: "tc-formal-tla",
        links: [
          {
            label: "MOXBOX「TLA+ と PlusCal」",
            url: "https://mu2197.tokyo/mox/lang/tla+/index.html",
          },
          {
            label: "TLA+ 公式サイト",
            url: "https://lamport.azurewebsites.net/tla/tla.html",
          },
        ],
        summary:
          "並行処理や分散システムなどの仕様を記述し、モデル検査で確かめるための言語 TLA+ を学ぶ。公式サイトの例を動かし、複数の処理が同時に動くときの振る舞いを確かめる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "TLA+",
      },
      {
        id: "tc-formal-alloy",
        links: [
          {
            label:
              "形式的手法の基礎と応用「軽量形式的手法入門 - Alloy で始める仕様記述」",
            url: "https://itdojp.github.io/formal-methods-book/chapters/chapter04/",
          },
          {
            label: "KAYAC Engineers’ Blog「Alloy 6 による仕様検証」",
            url: "https://techblog.kayac.com/spec-verification-for-social-game-with-alloy6",
          },
        ],
        summary:
          "関係や制約をモデル化し、反例を探索するための言語 Alloy を学ぶ。権限やデータの関係を小さくモデル化し、意図しない状態が見つかるかを試してみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "Alloy",
      },
      {
        id: "tc-formal-lean",
        links: [
          {
            label: "Theorem Proving in Lean 4 日本語訳",
            url: "https://aconite-ac.github.io/theorem_proving_in_lean4_ja/",
          },
          {
            label: "Lean by Example",
            url: "https://lean-ja.github.io/lean-by-example/",
          },
        ],
        summary:
          "定理証明や数学的な形式化に使われる言語 Lean を学ぶ。『Theorem Proving in Lean 4』を読み進め、簡単な証明を書いてみる。",
        timing: "ある程度の大きさのものを作ったら",
        title: "Lean",
      },
      {
        id: "tc-formal-dafny",
        links: [
          {
            label: "Zenn「Getting Started with Dafny: A Guide」（日本語訳）",
            url: "https://zenn.dev/tmiya/articles/a88728b9f1c703",
          },
          {
            label: "Dafny 公式チュートリアル「Getting Started with Dafny」",
            url: "https://dafny.org/latest/OnlineTutorial/guide",
          },
        ],
        summary:
          "プログラムと仕様を一緒に書き、プログラムが仕様を満たすことを検証できる言語 Dafny を学ぶ。公式チュートリアルに沿って、事前条件と事後条件を持つ関数を書いて検証する。",
        timing: "ある程度の大きさのものを作ったら",
        title: "Dafny",
      },
    ],
  },
  {
    id: "tc-review",
    links: [
      {
        label: "Google「コードレビュー開発者ガイド」（日本語訳）",
        url: "https://fujiharuka.github.io/google-eng-practices-ja/ja/review/",
      },
      {
        label: "lacolaco’s marginalia「Conventional Comments」",
        url: "https://blog.lacolaco.net/posts/conventional-comments",
      },
    ],
    summary:
      "ほかの人が書いたコードを読んで意見を伝え、自分のコードにも意見をもらう。読む人に伝わる書き方と、伝わる指摘の仕方を知る。",
    timing: "人とコードを共有したら",
    title: "コードレビュー",
  },
  {
    id: "tc-docs",
    links: [
      {
        label: "MyEnigma「Diátaxis(ダイアタクシス)によるドキュメント分類入門」",
        url: "https://myenigma.hatenablog.com/entry/2024/09/16/183209",
      },
      {
        label: "サイボウズ「テクニカルライティングの基本 2023年版」",
        url: "https://speakerdeck.com/naohiro_nakata/technicalwriting2023",
      },
    ],
    summary:
      "使い方や設計の理由を、ほかの人が読んで分かる文章に残す。半年後の自分が読んでも分かるかを考えて書いてみる。",
    timing: "人に使ってもらうものを作ったら",
    title: "ドキュメンテーション",
  },
  {
    id: "tc-ai",
    links: [
      {
        label: "GitHub Copilot のドキュメント",
        url: "https://docs.github.com/ja/copilot",
      },
      {
        label: "Claude Code のドキュメント",
        url: "https://code.claude.com/docs/ja/overview",
      },
    ],
    summary:
      "AI にコードを書かせたり、説明させたりしながら開発してみる。生成されたコードが正しいかを、読んで、動かして確かめる。",
    timing: "プログラムを書き始めたら",
    title: "AIによる開発支援",
  },
];
