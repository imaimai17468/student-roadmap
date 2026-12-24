import type { OutlineEntry } from "./outline.ts";
import { AI_LESSON_LINES } from "./tech-ai-lessons.content.ts";

/**
 * The fields under 「AIの扱い方」, each with the items listed under it. An
 * item another part of the map already holds is referenced by its id.
 */
export const TECH_AI_OUTLINE: readonly OutlineEntry[] = [
  {
    id: "ai-stance",
    lines: AI_LESSON_LINES["ai-stance"],
    summary:
      "AIの活用とは、自分の外側にある知能を自分の目的のために扱うことであり、自分自身の専門性によって外部の能力を扱える範囲も広がることを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "AIとの向き合い方",
  },
  {
    id: "ai-models",
    lines: AI_LESSON_LINES["ai-models"],
    summary:
      "AIの能力と、私たちが実際に利用できる能力は必ずしも一致せず、どのモデルを、どこでどのように実行し、どのような情報や道具を与え、どの程度の時間や費用を許容し、どのような品質の成果を必要とするのかは、それぞれ独立した設計上の選択であることを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "AIモデル・利用環境",
    under: [
      {
        id: "ai-cloud",
        lines: AI_LESSON_LINES["ai-cloud"],
        summary:
          "クラウドモデルを利用することは、自分では保有することが難しい計算資源や運用基盤を得る代わりに、その一部の決定権を提供者に委ねるという技術的な選択であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "クラウドモデル",
        under: [
          {
            id: "ai-gpt",
            links: [
              { label: "ChatGPT", url: "https://chatgpt.com/" },
              {
                label: "OpenAI API ドキュメント「Models」",
                url: "https://developers.openai.com/api/docs/models",
              },
            ],
            summary:
              "OpenAI の GPT に、質問や文章の要約、コードの説明を頼んでみる。同じ頼みごとをほかのモデルにもして、答え方の違いを比べる。",
            timing: "いつでも",
            title: "GPT",
          },
          {
            id: "ai-claude",
            links: [
              { label: "Claude", url: "https://claude.ai/" },
              {
                label: "Claude のドキュメント「モデル概要」",
                url: "https://platform.claude.com/docs/ja/models/overview",
              },
            ],
            summary:
              "Anthropic の Claude に、質問や文章の要約、コードの説明を頼んでみる。同じ頼みごとをほかのモデルにもして、答え方の違いを比べる。",
            timing: "いつでも",
            title: "Claude",
          },
          {
            id: "ai-gemini",
            links: [
              {
                label: "Gemini アプリ ヘルプ「Gemini アプリを使用する」",
                url: "https://support.google.com/gemini/answer/13275745?hl=ja",
              },
              { label: "Gemini", url: "https://gemini.google.com/" },
            ],
            summary:
              "Google の Gemini に、質問や文章の要約、コードの説明を頼んでみる。同じ頼みごとをほかのモデルにもして、答え方の違いを比べる。",
            timing: "いつでも",
            title: "Gemini",
          },
          {
            id: "ai-deepseek",
            links: [
              {
                label: "DeepSeek API Docs",
                url: "https://api-docs.deepseek.com/",
              },
              {
                label: "DeepSeek「Models & Pricing」",
                url: "https://api-docs.deepseek.com/quick_start/pricing/",
              },
            ],
            summary:
              "DeepSeek のモデルに、ほかのモデルにしたのと同じ頼みごとをしてみる。答えの質を比べ、各社の料金表で同じ量を使ったときの料金も比べる。",
            timing: "ほかのモデルを使ったら",
            title: "DeepSeek",
          },
          {
            id: "ai-qwen",
            links: [
              { label: "Qwen（GitHub）", url: "https://github.com/QwenLM" },
              { label: "Qwen Chat", url: "https://chat.qwen.ai/" },
              {
                label: "Alibaba Cloud Model Studio「モデル価格」",
                url: "https://www.alibabacloud.com/help/ja/model-studio/model-pricing",
              },
            ],
            summary:
              "Alibaba の Qwen に、ほかのモデルにしたのと同じ頼みごとをしてみる。答えの質を比べ、各社の料金表で同じ量を使ったときの料金も比べる。",
            timing: "ほかのモデルを使ったら",
            title: "Qwen",
          },
          {
            id: "ai-glm",
            links: [
              {
                label: "Z.ai「Quick Start」",
                url: "https://docs.z.ai/guides/overview/quick-start",
              },
              {
                label: "Z.ai「Pricing」",
                url: "https://docs.z.ai/guides/overview/pricing",
              },
            ],
            summary:
              "Z.ai の GLM に、ほかのモデルにしたのと同じ頼みごとをしてみる。答えの質を比べ、各社の料金表で同じ量を使ったときの料金も比べる。",
            timing: "ほかのモデルを使ったら",
            title: "GLM",
          },
          {
            id: "ai-kimi",
            links: [
              { label: "Kimi", url: "https://www.kimi.com/" },
              {
                label: "Kimi API Platform「Model Inference Pricing」",
                url: "https://platform.kimi.ai/docs/pricing/chat",
              },
            ],
            summary:
              "Moonshot AI の Kimi に、ほかのモデルにしたのと同じ頼みごとをしてみる。答えの質を比べ、各社の料金表で同じ量を使ったときの料金も比べる。",
            timing: "ほかのモデルを使ったら",
            title: "Kimi",
          },
        ],
      },
      {
        id: "ai-local",
        lines: AI_LESSON_LINES["ai-local"],
        summary:
          "AIは自分のコンピューター上でも動かすことができ、そうすると、モデルのサイズやメモリ容量、量子化といった要素が直接的に利用体験へ影響することを実感でき、AIが物理的な計算資源の上で動作するソフトウェアであると理解することにも価値があることを、案内役と話しながら知る。",
        timing: "クラウドのモデルを使ったら",
        title: "ローカル推論",
        under: [
          {
            id: "ai-open-weight",
            links: [
              {
                label: "LLM-jp「日本語LLMまとめ」",
                url: "https://llm-jp.github.io/awesome-japanese-llm/",
              },
              {
                label: "Hugging Face「Models」",
                url: "https://huggingface.co/models",
              },
            ],
            summary:
              "学習済みの重みが公開されているモデルを探し、大きさや使ってよい条件を調べる。手元のパソコンのメモリで動かせる大きさがどれくらいかを確かめる。",
            timing: "いつでも",
            title: "オープンウェイトモデル",
          },
          {
            id: "ai-ollama",
            links: [
              {
                label:
                  "gihyo.jp「ローカルLLMの実行ツールであるOllamaをUbuntuで動かす」",
                url: "https://gihyo.jp/admin/serial/01/ubuntu-recipe/0825",
              },
              {
                label: "Ollama 公式ドキュメント「Quickstart」",
                url: "https://docs.ollama.com/quickstart",
              },
            ],
            summary:
              "Ollama でモデルを手元のパソコンにダウンロードし、ターミナルから話しかけてみる。ネットワークにつながずに答えが返ることを確かめる。",
            timing: "いつでも",
            title: "Ollama",
          },
          {
            id: "ai-lm-studio",
            links: [
              {
                label: "PC Watch「無料で使える「LM Studio」でローカルLLM入門」",
                url: "https://pc.watch.impress.co.jp/docs/topic/feature/2090806.html",
              },
            ],
            summary:
              "LM Studio で、画面を操作しながらモデルを選んで手元のパソコンで動かしてみる。モデルの大きさによって、答えが返る速さがどう変わるのかを比べる。",
            timing: "いつでも",
            title: "LM Studio",
          },
          {
            id: "ai-llama-cpp",
            links: [
              {
                label:
                  "PC Watch「あなたのPCスペックにドンピシャな「ローカルLLM」の選び方」",
                url: "https://pc.watch.impress.co.jp/docs/topic/feature/2123979.html",
              },
              {
                label: "llama.cpp（GitHub）",
                url: "https://github.com/ggml-org/llama.cpp",
              },
            ],
            summary:
              "llama.cpp でモデルを動かし、量子化の度合いが違うモデルファイルに替えてみる。度合いによって、使うメモリと答えの質がどう変わるのかを確かめる。",
            timing: "Ollama や LM Studio を使ったら",
            title: "llama.cpp",
          },
        ],
      },
      {
        id: "ai-api",
        lines: AI_LESSON_LINES["ai-api"],
        summary:
          "APIを利用するとAIを自分のプログラムの構成要素として扱えるが、生成AIの出力には不確実性があり、その処理結果をシステムとして受け入れるまでの境界を設計することも仕事であることを、案内役と話しながら知る。",
        timing: "プログラムを書けるようになったら",
        title: "API・モデル提供基盤",
        under: [
          {
            id: "ai-llm-api",
            links: [
              {
                label: "Claude のドキュメント「Claude を使い始める」",
                url: "https://platform.claude.com/docs/ja/get-started",
              },
              {
                label: "OpenAI API「Quickstart」",
                url: "https://developers.openai.com/api/docs/quickstart",
              },
              {
                label: "Claude のドキュメント「料金」",
                url: "https://platform.claude.com/docs/ja/about-claude/pricing",
              },
            ],
            summary:
              "モデルの API を自分のプログラムから呼び出してみる。送った文章と返ってきた文章のトークン数（モデルが文章を区切って数える単位）で料金が決まることを、利用量の画面で確かめる。",
            timing: "プログラムを書けるようになったら",
            title: "LLM API",
          },
          {
            id: "ai-openrouter",
            links: [
              {
                label: "OpenRouter「Quickstart」",
                url: "https://openrouter.ai/docs/quickstart",
              },
              {
                label: "OpenRouter「AI モデルの比較」",
                url: "https://openrouter.ai/ja/models",
              },
            ],
            summary:
              "OpenRouter を通して、一つの書き方のまま、いくつもの会社のモデルを呼び出してみる。モデルを切り替えるだけで、答えと料金がどう変わるのかを比べる。",
            timing: "API を呼び出したら",
            title: "OpenRouter",
          },
          {
            id: "ai-self-hosting",
            links: [
              {
                label:
                  "Fusic 技術ブログ「Qwen3-30Bを動かし、社内LANにOpenAI互換APIとしてvLLMで公開してみた」",
                url: "https://zenn.dev/fusic/articles/779af66b5810a9",
              },
              {
                label: "llama.cpp「llama-server」",
                url: "https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md",
              },
            ],
            summary:
              "オープンウェイトモデルを自分で用意したサーバーで動かし、API として呼び出せるようにしてみる。サービスを使う場合と比べて、何を自分で面倒を見ることになるのかを知る。",
            timing: "API を呼び出したら",
            title: "セルフホスティング",
          },
        ],
      },
      {
        id: "ai-choice",
        lines: AI_LESSON_LINES["ai-choice"],
        summary:
          "最も高性能なモデルを利用することが最も良いAIの活用方法であるとは限らず、必要な品質を、許容できる費用と時間で実現することが目的であることを、案内役と話しながら知る。",
        timing: "いくつかのモデルを使ったら",
        title: "モデルの選択",
        under: [
          {
            id: "ai-choice-by-task",
            lines: AI_LESSON_LINES["ai-choice-by-task"],
            summary:
              "ベンチマークの順位は自分の仕事におけるモデルの優劣をそのまま示しているわけではなく、実際に自分が委ねたい仕事を使って、必要な品質を満たす一つの仕事を完了するためにどの程度の資源が必要になるのかを評価することに価値があることを、案内役と話しながら知る。",
            timing: "いくつかのモデルを使ったら",
            title: "モデルをタスク単位で評価する",
          },
          {
            id: "ai-effort",
            links: [
              {
                label: "Claude のドキュメント「エフォート」",
                url: "https://platform.claude.com/docs/ja/build-with-claude/effort",
              },
              {
                label: "Claude のドキュメント「拡張思考」",
                url: "https://platform.claude.com/docs/ja/build-with-claude/extended-thinking",
              },
              {
                label: "OpenAI「リーズニングモデル」",
                url: "https://developers.openai.com/ja-JP/api/docs/guides/reasoning",
              },
            ],
            summary:
              "考える量を変えられるモデルで、同じ問題を少なめと多めの設定で解かせてみる。答えの正しさと、返ってくるまでの時間がどう変わるのかを比べる。",
            timing: "いくつかのモデルを使ったら",
            title: "推論能力・Effort",
          },
          {
            id: "ai-cost",
            links: [
              {
                label: "Claude のドキュメント「料金」",
                url: "https://platform.claude.com/docs/ja/about-claude/pricing",
              },
              {
                label: "Artificial Analysis（日本語）",
                url: "https://artificialanalysis.ai/ja",
              },
            ],
            summary:
              "一つの作業を終えるまでにかかった料金を、モデルごとに計算してみる。一回あたりの料金が安くても、やり直しが多いと高くつくことがあると分かる。",
            timing: "いくつかのモデルを使ったら",
            title: "タスクあたりのコスト",
          },
        ],
      },
    ],
  },
  {
    id: "ai-agents",
    lines: AI_LESSON_LINES["ai-agents"],
    summary:
      "AIに質問して回答を得ることと、調査、実行、観測、試行錯誤を含む一連の仕事を委ねることの違いを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "エージェント・開発環境",
    under: [
      {
        id: "ai-agent-vs-model",
        lines: AI_LESSON_LINES["ai-agent-vs-model"],
        summary:
          "エージェントはモデルを利用しながら環境の観測と操作を繰り返す仕組みであり、AIの知能を高めることと、AIが仕事を完了する能力を高めることは異なる問題であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "モデルとエージェントの違い",
      },
      {
        id: "ai-coding-agent",
        lines: AI_LESSON_LINES["ai-coding-agent"],
        summary:
          "コーディングエージェントによって仕事の単位が変わることと、何を自分で判断し、何を委ね、何を仕組みによって保証するのかを考える必要があることを、案内役と話しながら知る。",
        timing: "プログラムを書き始めたら",
        title: "コーディングエージェント",
        under: [
          {
            id: "ai-claude-code",
            links: [
              {
                label: "Claude Code「クイックスタート」",
                url: "https://code.claude.com/docs/ja/quickstart",
              },
              {
                label: "Claude Code「概要」",
                url: "https://code.claude.com/docs/ja/overview",
              },
            ],
            summary:
              "Claude Code をターミナルで動かし、小さなプログラムを作らせてみる。どのファイルを読み、どのコマンドを実行したのかを、画面の記録で確かめる。",
            timing: "いつでも",
            title: "Claude Code",
          },
          {
            id: "ai-codex",
            links: [
              {
                label: "Codex のドキュメント「Codex CLI」",
                url: "https://learn.chatgpt.com/ja-JP/docs/codex/cli",
              },
              {
                label: "Codex CLI（GitHub）",
                url: "https://github.com/openai/codex",
              },
            ],
            summary:
              "OpenAI の Codex に、小さなプログラムを作らせてみる。ほかのエージェントに同じ作業を頼んで、進め方と出来上がりを比べる。",
            timing: "いつでも",
            title: "Codex",
          },
          {
            id: "ai-antigravity-cli",
            links: [
              {
                label: "Google Codelabs「Antigravity CLI を使った実践演習」",
                url: "https://codelabs.developers.google.com/antigravity-cli-hands-on?hl=ja",
              },
              {
                label: "Antigravity CLI ドキュメント「Get started」（英語）",
                url: "https://antigravity.google/docs/getting-started/?tab=cli",
              },
            ],
            summary:
              "Google の Antigravity CLI をターミナルで動かし、小さなプログラムを作らせてみる。ほかのエージェントに同じ作業を頼んで、進め方と出来上がりを比べる。",
            timing: "いつでも",
            title: "Antigravity CLI",
          },
          {
            id: "ai-opencode",
            links: [
              {
                label: "OpenCode 公式ドキュメント（V1 日本語版）「はじめに」",
                url: "https://opencode.ai/v1/docs/ja/",
              },
              {
                label: "OpenCode 公式ドキュメント",
                url: "https://opencode.ai/docs/",
              },
            ],
            summary:
              "OpenCode で、使うモデルを切り替えながら同じ作業を頼んでみる。同じエージェントでも、モデルによって進め方と出来上がりがどう変わるのかを確かめる。",
            timing: "いつでも",
            title: "OpenCode",
          },
          {
            id: "ai-pi",
            links: [
              {
                label: "AI Heartland「pi coding agentとは」",
                url: "https://ai-heartland.com/agent/pi-coding-agent/",
              },
              {
                label: "Pi（GitHub）",
                url: "https://github.com/earendil-works/pi",
              },
            ],
            summary:
              "道具の少ないエージェントの Pi に、小さなプログラムを作らせてみる。ほかのエージェントと比べて、何が足りず、何が足りているのかを確かめる。",
            timing: "ほかのエージェントを使ったら",
            title: "Pi",
          },
        ],
      },
      {
        id: "ai-ide",
        lines: AI_LESSON_LINES["ai-ide"],
        summary:
          "開発環境の違いは人間とAIの仕事の分担の思想の違いでもあり、最も多くの仕事を自動化できる環境が自分にとって最良とは限らないことを、案内役と話しながら知る。",
        timing: "プログラムを書き始めたら",
        title: "AI統合開発環境",
        under: [
          {
            id: "ai-cursor",
            links: [{ label: "Cursor", url: "https://cursor.com/" }],
            summary:
              "Cursor で、コードの補完や、エディタの中での AI への頼みごとを使ってみる。提案された変更を、受け入れる前に読んで確かめる。",
            timing: "いつでも",
            title: "Cursor",
          },
          {
            id: "ai-copilot",
            links: [
              {
                label: "GitHub Copilot のドキュメント",
                url: "https://docs.github.com/ja/copilot",
              },
              {
                label: "GitHub Copilot「クイックスタート」",
                url: "https://docs.github.com/ja/copilot/get-started/quickstart-for-using-github-copilot-on-github-com",
              },
            ],
            summary:
              "GitHub Copilot を、普段使っているエディタや GitHub の上で使ってみる。コードの補完や、変更の説明を書かせるところから試す。",
            timing: "いつでも",
            title: "GitHub Copilot",
          },
          {
            id: "ai-antigravity",
            links: [
              {
                label: "Google Codelabs「Google Antigravity のスタートガイド」",
                url: "https://codelabs.developers.google.com/getting-started-google-antigravity?hl=ja",
              },
              {
                label: "Google Antigravity",
                url: "https://antigravity.google/",
              },
            ],
            summary:
              "Google の Antigravity で、エージェントに作業を頼み、その進み具合を画面で追ってみる。エディタで自分が書くときと、作業の分担がどう変わるのかを確かめる。",
            timing: "いつでも",
            title: "Antigravity",
          },
        ],
      },
    ],
  },
  {
    id: "ai-context",
    lines: AI_LESSON_LINES["ai-context"],
    summary:
      "コンテキストを充実させることと与える情報の量を増やすことは異なり、AIがその時点で必要な判断を行うために適切な情報へ到達できるようにすることを、案内役と話しながら知る。",
    timing: "AI に作業を頼み始めたら",
    title: "タスク・コンテキスト設計",
    under: [
      {
        id: "ai-goal-over-steps",
        lines: AI_LESSON_LINES["ai-goal-over-steps"],
        summary:
          "人間が先に解決方法を決めるとAIの問題解決能力を利用する機会を失うことと、目的と制約を明確にすることはAIが自由に問題を解決するための前提を作ることであることを、案内役と話しながら知る。",
        timing: "AI に作業を頼み始めたら",
        title: "手順ではなく目的を伝える",
      },
      {
        id: "ai-done-criteria",
        lines: AI_LESSON_LINES["ai-done-criteria"],
        summary:
          "完了条件は実装によって実現される状態として定義できる場合があることと、仕事が完了したと判断できる仕組みがあってこそ自律的な開発は成立することを、案内役と話しながら知る。",
        timing: "AI に作業を頼み始めたら",
        title: "完了条件を定義する",
      },
      {
        id: "ai-adr",
        lines: AI_LESSON_LINES["ai-adr"],
        summary:
          "ADRに価値があるのは採用された技術だけを見ても分からない情報が残されているからであり、何を記録し何を記録しないのかを判断し、未来の意思決定に必要となる過去の知識を残すことを、案内役と話しながら知る。",
        timing: "AI に作業を頼み始めたら",
        title: "ADRは何を残すためのものか",
      },
      {
        id: "ai-prompt",
        links: [
          {
            label: "Claude のドキュメント「プロンプトエンジニアリングの概要」",
            url: "https://platform.claude.com/docs/ja/build-with-claude/prompt-engineering/overview",
          },
          {
            label: "Prompt Engineering Guide（日本語）",
            url: "https://www.promptingguide.ai/jp",
          },
        ],
        summary:
          "同じ頼みごとを、書き方を変えて何通りか AI に渡してみる。前提や答えの形を書き添えると、返ってくる答えがどう変わるのかを比べる。",
        timing: "いつでも",
        title: "プロンプトエンジニアリング",
      },
      {
        id: "ai-context-engineering",
        links: [
          {
            label:
              "Zenn「コンテキストエンジニアリングとは？「思い通りに動くAI」を実現するコツ」",
            url: "https://zenn.dev/tmasuyama1114/articles/context_engineering",
          },
        ],
        summary:
          "作業に要る資料やコードを、どれだけ、どの順で AI に渡すのかを変えて試す。渡す情報が足りないときと多すぎるときで、答えがどう崩れるのかを確かめる。",
        timing: "AI に作業を頼み始めたら",
        title: "コンテキストエンジニアリング",
      },
      {
        id: "ai-progressive-disclosure",
        links: [
          {
            label: "Claude のドキュメント「Agent Skills」",
            url: "https://platform.claude.com/docs/ja/agents-and-tools/agent-skills/overview",
          },
          {
            label: "Agent Skills「Specification」",
            url: "https://agentskills.io/specification",
          },
        ],
        summary:
          "最初は資料の見出しと要約だけを AI に渡し、要るときに中身を読ませる構成にしてみる。全部を最初から渡す場合と、答えの質や使うトークン数を比べる。",
        timing: "コンテキストを設計したら",
        title: "Progressive Disclosure",
      },
      {
        id: "ai-spec-docs",
        links: [
          {
            label: "Claude Code「一般的なワークフロー」",
            url: "https://code.claude.com/docs/ja/common-workflows",
          },
          {
            label: "Claude Code のベストプラクティス",
            url: "https://code.claude.com/docs/ja/best-practices",
          },
        ],
        summary:
          "作りたいものの仕様や設計を文章に書き、それを AI に読ませてから作業を頼む。口頭で頼んだときと比べて、出来上がりがどれだけ意図に近づくのかを確かめる。",
        timing: "AI に作業を頼み始めたら",
        title: "仕様・設計資料の活用",
      },
      {
        id: "ai-agents-md",
        links: [
          {
            label: "Claude Code「Claude があなたのプロジェクトを記憶する方法」",
            url: "https://code.claude.com/docs/ja/memory",
          },
          {
            label: "Codex のドキュメント「AGENTS.md によるカスタム指示」",
            url: "https://learn.chatgpt.com/ja-JP/docs/agent-configuration/agents-md",
          },
        ],
        summary:
          "エージェントが作業のたびに読む AGENTS.md や CLAUDE.md に、プロジェクトの決まりを書いてみる。書いた決まりが守られたかを、次の作業で確かめる。",
        timing: "コーディングエージェントを使ったら",
        title: "AGENTS.md・CLAUDE.md",
      },
      {
        id: "ai-agent-skills",
        links: [
          {
            label: "Claude Code「Claude をスキルで拡張する」",
            url: "https://code.claude.com/docs/ja/skills",
          },
          {
            label: "Codex のドキュメント「スキルの作成」",
            url: "https://learn.chatgpt.com/ja-JP/docs/build-skills",
          },
        ],
        summary:
          "決まった作業の手順を Agent Skills として書き、エージェントに使わせてみる。要る場面で読み込まれ、要らない場面では読まれないことを確かめる。",
        timing: "コーディングエージェントを使ったら",
        title: "Agent Skills",
      },
      {
        id: "ai-memory",
        links: [
          {
            label: "Claude Code「Claude があなたのプロジェクトを記憶する方法」",
            url: "https://code.claude.com/docs/ja/memory",
          },
          {
            label: "Claude Code「コンテキストウィンドウを探索する」",
            url: "https://code.claude.com/docs/ja/context-window",
          },
        ],
        summary:
          "長い作業や何回にも分けた作業で、エージェントが前の内容をどう覚えているのかを調べる。会話の途中で古い内容が要約されたり、抜け落ちたりする様子を確かめる。",
        timing: "コーディングエージェントを使ったら",
        title: "メモリ・コンテキスト管理",
      },
    ],
  },
  {
    id: "ai-harness",
    lines: AI_LESSON_LINES["ai-harness"],
    summary:
      "モデルの周辺に存在する仕組みを設計し、AIが自分で判断しても望ましい成果にたどり着ける環境を作る考え方を、案内役と話しながら知る。",
    timing: "コーディングエージェントを使ったら",
    title: "ハーネスエンジニアリング",
    under: [
      {
        id: "ai-environment-over-prompt",
        lines: AI_LESSON_LINES["ai-environment-over-prompt"],
        summary:
          "AIが同じ失敗を繰り返すとき、指示を追加する前に、失敗の原因や観測できる情報を確認し、必要に応じて開発環境そのものを改善することを、案内役と話しながら知る。",
        timing: "コーディングエージェントを使ったら",
        title: "プロンプトよりも環境を整える",
      },
      {
        id: "ai-shortest-path",
        lines: AI_LESSON_LINES["ai-shortest-path"],
        summary:
          "規律に従うことが最も簡単な選択肢になるように設計することと、そこから外れる場合にはその判断を意識的に行えるようにすることを、案内役と話しながら知る。",
        timing: "コーディングエージェントを使ったら",
        title: "最短経路を正しい経路にする",
      },
      {
        id: "ai-constraints-vs-steps",
        lines: AI_LESSON_LINES["ai-constraints-vs-steps"],
        summary:
          "制約は成果物が満たすべき条件で、手順はそこにたどり着く方法であり、その手順が何らかの性質を保証するために必要なのかを区別することを、案内役と話しながら知る。",
        timing: "コーディングエージェントを使ったら",
        title: "制約と手順は異なる",
      },
      {
        id: "ai-fewer-constraints",
        lines: AI_LESSON_LINES["ai-fewer-constraints"],
        summary:
          "モデルの能力不足を補うための制約とシステムの性質を保証するための制約を区別し、制約を作る能力と同じくらい、制約を疑い取り除く能力が必要であることを、案内役と話しながら知る。",
        timing: "コーディングエージェントを使ったら",
        title: "制約を増やしすぎない",
      },
      {
        id: "ai-hard-soft-constraints",
        lines: AI_LESSON_LINES["ai-hard-soft-constraints"],
        summary:
          "文章で判断を誘導する Soft Constraints と、構造によって反する行動や成果物を拒否する Hard Constraints の違いと、何を強制し、何を委ね、何を例外として認めるのかの境界を決めることを、案内役と話しながら知る。",
        timing: "コーディングエージェントを使ったら",
        title: "Hard Constraints・Soft Constraints",
      },
      {
        id: "ai-mcp",
        links: [
          {
            label:
              "Claude Code「MCP を使用して Claude Code をツールに接続する」",
            url: "https://code.claude.com/docs/ja/mcp",
          },
          {
            label: "Zenn「ModelContextProtocol tools入門」",
            url: "https://zenn.dev/jinjer_techblog/articles/64062a1adc2a5b",
          },
        ],
        summary:
          "MCP サーバーをエージェントにつなぎ、外部のサービスやデータを使わせてみる。つないだ道具が、エージェントからどのように見えているのかを確かめる。",
        timing: "コーディングエージェントを使ったら",
        title: "MCP",
      },
      {
        id: "ai-tool-calling",
        links: [
          {
            label: "Claude のドキュメント「ツール使用」",
            url: "https://platform.claude.com/docs/ja/agents-and-tools/tool-use/overview",
          },
          {
            label: "OpenAI「Function Calling」",
            url: "https://developers.openai.com/ja-JP/api/docs/guides/function-calling",
          },
        ],
        summary:
          "モデルの API に自分で作った関数を道具として渡し、モデルに呼び出させてみる。モデルが道具の名前と引数を返し、実行するのは自分のプログラムであることを確かめる。",
        timing: "API を呼び出したら",
        title: "Tool Calling",
      },
      {
        id: "ai-hooks",
        links: [
          {
            label: "Claude Code「フックでアクションを自動化する」",
            url: "https://code.claude.com/docs/ja/hooks-guide",
          },
        ],
        summary:
          "エージェントがファイルを書き換えた直後などに、決まったコマンドが自動で走る Hooks を設定してみる。頼まなくても、毎回同じ確認が行われることを確かめる。",
        timing: "コーディングエージェントを使ったら",
        title: "Hooks",
      },
      {
        id: "ai-agent-cli",
        links: [
          {
            label: "Zenn「AIエージェントに使わせるCLIの設計原則8選」",
            url: "https://zenn.dev/assign/articles/b3d1d07d385b87",
          },
          {
            label: "Command Line Interface Guidelines",
            url: "https://clig.dev/",
          },
        ],
        summary:
          "エージェントに使わせる小さなコマンドを作り、出力やエラーメッセージの書き方を変えてみる。エージェントが次に何をすればよいかを読み取れる出力を探す。",
        timing: "コマンドを作れるようになったら",
        title: "エージェント向けCLIの設計",
      },
      {
        id: "ai-architecture-constraints",
        links: [
          {
            label:
              "Zenn「「依存方向ゲート」でアーキテクチャの退行をCIで止める」",
            url: "https://zenn.dev/tokium_dev/articles/ai-harness-dependency-gate",
          },
          {
            label:
              "AkiTechBlog「ArchUnit で Java のソースコードのアーキテクチャのテストをしよう」",
            url: "https://ak-tech.hatenablog.com/entry/2025/04/20/235102",
          },
        ],
        summary:
          "どのファイルがどのファイルを読んでよいかといった構造の決まりを、ツールで自動的に確かめられるようにする。エージェントが決まりを破ったときに、すぐ気づけることを確かめる。",
        timing: "ソフトウェア設計を学んだら",
        title: "アーキテクチャの制約",
      },
      {
        id: "ai-lint",
        links: [
          {
            label:
              "サバイバルTypeScript「ESLintでTypeScriptのコーディング規約チェックを自動化しよう」",
            url: "https://typescriptbook.jp/tutorials/eslint",
          },
        ],
        summary:
          "Lint や型検査などの静的解析を設定し、エージェントが書いたコードにかけてみる。動かす前に見つかる誤りが、どれくらいあるのかを確かめる。",
        timing: "コーディングエージェントを使ったら",
        title: "Lint・静的解析",
      },
      {
        id: "ai-quality-gate",
        links: [
          {
            label: "GitHub「保護されたブランチについて」",
            url: "https://docs.github.com/ja/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches",
          },
          {
            label: "Claude Code「フックでアクションを自動化する」",
            url: "https://code.claude.com/docs/ja/hooks-guide",
          },
        ],
        summary:
          "テストや静的解析が通らない限り、変更を取り込めない仕組みを作ってみる。エージェントにも作業の終わりに同じ確認を走らせ、通るまで自分で直させてみる。",
        timing: "テストを書けるようになったら",
        title: "品質ゲート",
      },
    ],
  },
  {
    id: "ai-verification",
    lines: AI_LESSON_LINES["ai-verification"],
    summary:
      "AIに安心して仕事を委ねられる範囲は、AIが作れるものの範囲だけでなく、私たちがその正しさを確かめられる範囲によっても決まることと、検証は失敗したときの影響に応じて設計するものであることを、案内役と話しながら知る。",
    timing: "コーディングエージェントを使ったら",
    title: "Verification（成果物の検証）",
    under: [
      {
        id: "ai-self-verification",
        lines: AI_LESSON_LINES["ai-self-verification"],
        summary:
          "成果物を生成し、振る舞いを観測し、期待する状態との差を認識し、再び修正する循環が成立すると、AIはより自律的に仕事を進められることを、案内役と話しながら知る。",
        timing: "コーディングエージェントを使ったら",
        title: "AIが自身の成果を検証できるか",
      },
      {
        id: "ai-verification-not-self-report",
        lines: AI_LESSON_LINES["ai-verification-not-self-report"],
        summary:
          "検証で重要なのは確認したという報告ではなく、何をどのような方法で確認し、どのような結果が得られたのかであり、その主張を支える証拠を確認することを、案内役と話しながら知る。",
        timing: "コーディングエージェントを使ったら",
        title: "検証は自己申告ではない",
      },
      {
        id: "ai-verification-as-platform",
        lines: AI_LESSON_LINES["ai-verification-as-platform"],
        summary:
          "繰り返し利用する検証の能力を CLI やツール、Verification Skill、Feature Map として整備することが、未来の実装を任せられるようにするための開発基盤になることを、案内役と話しながら知る。",
        timing: "コーディングエージェントを使ったら",
        title: "検証機構は開発基盤である",
      },
      {
        id: "ai-verification-skill",
        links: [
          {
            label: "Claude Code「Claude をスキルで拡張する」",
            url: "https://code.claude.com/docs/ja/skills",
          },
          {
            label: "Claude Code のベストプラクティス",
            url: "https://code.claude.com/docs/ja/best-practices",
          },
        ],
        summary:
          "作ったものの確かめ方を Skill に書き、エージェントが作業の終わりに必ず使うようにしてみる。確かめ方を書く前と後で、見落としがどう変わるのかを比べる。",
        timing: "Agent Skills を書いたら",
        title: "Verification Skill",
      },
      {
        id: "ai-feature-map",
        links: [
          {
            label: "Claude Code のベストプラクティス",
            url: "https://code.claude.com/docs/ja/best-practices",
          },
        ],
        summary:
          "アプリの機能と、それぞれの確かめ方を一覧にまとめ、エージェントに読ませてみる。変更がどの機能に影響し、何を確かめればよいのかを、エージェントが選べるかを確かめる。",
        timing: "アプリを一つ作ったら",
        title: "Feature Map",
      },
      {
        id: "ai-run-check",
        links: [
          {
            label:
              "ICS MEDIA「AIがChromeを自分で見る時代へ。Chrome DevTools for agents入門」",
            url: "https://ics.media/entry/260727/",
          },
          {
            label:
              "Zenn「QA・スクショ・デモ動画までブラウザ操作を丸投げする(Playwright MCP / CLI)」",
            url: "https://zenn.dev/m16_llc/articles/claude-code-playwright-qa",
          },
        ],
        summary:
          "エージェントに、書いたコードを実際に動かし、画面やコマンドの結果を見て確かめさせる。テストが通っても、動かしてみると見つかる誤りがあることを確かめる。",
        timing: "コーディングエージェントを使ったら",
        title: "実行・動作確認",
      },
      {
        id: "ai-debug-tools",
        links: [
          {
            label:
              "DevelopersIO「Chrome DevTools MCPサーバーでAIエージェントからブラウザの中身を確認できるようにする」",
            url: "https://dev.classmethod.jp/articles/chrome-devtools-mcp-setup/",
          },
          {
            label:
              "i-plug Tech Blog「Claude Code × Playwright MCPでローカルの動作確認からバグ発見まで任せてみた話」",
            url: "https://iplug-tech.hatenablog.com/entry/2026/03/18/090000",
          },
        ],
        summary:
          "ログを読むコマンドやブラウザを操作する道具を、エージェントが使えるようにする。道具があるときとないときで、エージェントが原因にたどり着けるかを比べる。",
        timing: "コーディングエージェントを使ったら",
        title: "デバッグツールの提供",
      },
      {
        id: "ai-e2e",
        links: [
          {
            label: "ICS MEDIA「PlaywrightではじめるE2Eテスト入門（前編）」",
            url: "https://ics.media/entry/251226/",
          },
        ],
        summary:
          "ブラウザを自動で操作して、利用者と同じ手順で画面を確かめる E2E テストを書いてみる。エージェントの変更で、画面の操作が壊れていないかを毎回確かめられるようになる。",
        timing: "テストを書けるようになったら",
        title: "E2Eテスト",
      },
      {
        id: "ai-property-based",
        links: [
          {
            label:
              "azukiazusa.dev「TypeScript 製プロパティベーステストフレームワーク fast-check 入門」",
            url: "https://azukiazusa.dev/blog/fast-check-property-based-testing/",
          },
          {
            label:
              "DevelopersIO「HypothesisでProperty-Based Testingを始めてみた」",
            url: "https://dev.classmethod.jp/articles/pbt-hypothesis-python/",
          },
        ],
        summary:
          "入力をたくさん自動で作り、どの入力でも成り立つはずの性質を確かめるテストを書いてみる。自分では思いつかなかった入力で、誤りが見つかることを確かめる。",
        timing: "テストを書けるようになったら",
        title: "Property-based Testing",
      },
      {
        id: "ai-differential",
        links: [
          {
            label: "Oisix Creator’s Blog「転ばぬ先の杖としての差分テスト」",
            url: "https://creators.oisix.co.jp/entry/2026/11/17/165651",
          },
        ],
        summary:
          "同じ入力を、書き直す前と後のプログラムの両方に与え、出力を比べてみる。エージェントに書き直させたコードが、前と同じように動くかを確かめる。",
        timing: "テストを書けるようになったら",
        title: "Differential Testing",
      },
      {
        id: "ai-performance",
        links: [
          {
            label: "Chrome DevTools「ランタイム パフォーマンスを分析する」",
            url: "https://developer.chrome.com/docs/devtools/performance?hl=ja",
          },
          {
            label: "hyperfine（GitHub）",
            url: "https://github.com/sharkdp/hyperfine",
          },
        ],
        summary:
          "エージェントの変更の前と後で、処理にかかる時間やメモリの量を測る。数字で比べないと、遅くなったことに気づけない場合があると分かる。",
        timing: "コーディングエージェントを使ったら",
        title: "パフォーマンス計測",
      },
      { also: "tm-cs-formal" },
      {
        id: "ai-verification-independence",
        lines: AI_LESSON_LINES["ai-verification-independence"],
        summary:
          "実装とテストが同じ誤った認識に基づくことがあり、AIが変更できるものとAIの変更を評価するものの間に適切な境界が必要であることを、案内役と話しながら知る。",
        timing: "検証の仕組みを作ったら",
        title: "検証機構の独立性",
      },
    ],
  },
  {
    id: "ai-evals",
    lines: AI_LESSON_LINES["ai-evals"],
    summary:
      "AIの振る舞いにはばらつきがあり、他者の環境で効果があった方法が自分の環境でも効くとは限らないため、AIの活用方法そのものを評価し、自分たちで正しさを確かめられるようにすることを、案内役と話しながら知る。",
    timing: "コーディングエージェントを使ったら",
    title: "Evals（エージェントの評価）",
    under: [
      {
        id: "ai-verification-vs-evaluation",
        lines: AI_LESSON_LINES["ai-verification-vs-evaluation"],
        summary:
          "Verification は今回の成果物を受け入れてよいかという判断を、Evals は今後もこの仕組みに仕事を委ねることが適切なのかという判断を支え、両者は別々に設計する必要があることを、案内役と話しながら知る。",
        timing: "コーディングエージェントを使ったら",
        title: "検証と評価は異なる",
      },
      {
        id: "ai-question-metrics",
        lines: AI_LESSON_LINES["ai-question-metrics"],
        summary:
          "指標を改善することと、その指標によって観測したかった性質を改善することは異なり、評価指標は判断のために利用するものであって判断そのものを委ねるためのものではないことを、案内役と話しながら知る。",
        timing: "評価を始めたら",
        title: "評価指標そのものを疑う",
      },
      {
        id: "ai-eval-dataset",
        links: [
          {
            label: "Claude のドキュメント「成功基準を定義し、評価を構築する」",
            url: "https://platform.claude.com/docs/ja/test-and-evaluate/develop-tests",
          },
          {
            label:
              "Zenn「AnthropicのAIエージェント評価「Demystifying evals for AI agents」を理解する」",
            url: "https://zenn.dev/ttks/articles/0d2b16606b59f9",
          },
        ],
        summary:
          "エージェントに解かせる課題と、その正解や確かめ方を集めて、評価用のデータにしてみる。同じ課題を何度か解かせて、結果がどれくらいばらつくのかを確かめる。",
        timing: "コーディングエージェントを使ったら",
        title: "評価データセット",
      },
      {
        id: "ai-rubric",
        links: [
          {
            label: "Claude のドキュメント「成功基準を定義し、評価を構築する」",
            url: "https://platform.claude.com/docs/ja/test-and-evaluate/develop-tests",
          },
          {
            label: "LLM Evaluation Guidebook（Hugging Face）",
            url: "https://huggingface.co/spaces/OpenEvals/evaluation-guidebook",
          },
        ],
        summary:
          "正解が一つに決まらない出来上がりを採点するために、見るところと点数の付け方を書き出す。ほかの人や AI が同じ基準で採点して、点数がそろうかを確かめる。",
        timing: "評価データを作ったら",
        title: "評価基準・Rubric",
      },
      {
        id: "ai-harness-comparison",
        links: [
          {
            label:
              "RevComm Tech Blog「コーディングベンチマークの高スコアは何を意味するのか？」",
            url: "https://tech.revcomm.co.jp/understanding-coding-benchmarks",
          },
          { label: "SWE-bench", url: "https://www.swebench.com/" },
        ],
        summary:
          "同じ評価データで、モデルだけ、またはエージェントの設定だけを変えて結果を比べる。結果の違いが、モデルと設定のどちらから来ているのかを確かめる。",
        timing: "評価データを作ったら",
        title: "モデル・ハーネスの比較",
      },
      {
        id: "ai-skills-evaluation",
        links: [
          {
            label: "Claude のドキュメント「スキル作成のベストプラクティス」",
            url: "https://platform.claude.com/docs/ja/agents-and-tools/agent-skills/best-practices",
          },
        ],
        summary:
          "Skill があるときとないときで、同じ課題をエージェントに解かせて結果を比べる。書いた Skill が本当に役に立っているのかを確かめる。",
        timing: "Agent Skills を書いたら",
        title: "Skillsの評価",
      },
      {
        id: "ai-regression-eval",
        links: [
          {
            label:
              "Zenn「AnthropicのAIエージェント評価「Demystifying evals for AI agents」を理解する」",
            url: "https://zenn.dev/ttks/articles/0d2b16606b59f9",
          },
          {
            label: "OpenAI「Promptfoo での評価の実行と比較」",
            url: "https://developers.openai.com/ja-JP/api/docs/guides/promptfoo-evals",
          },
        ],
        summary:
          "設定やモデルを変えるたびに、前に解けていた課題がまだ解けるかを確かめる。改善したつもりの変更で、別の課題が解けなくなることがあると分かる。",
        timing: "評価データを作ったら",
        title: "回帰評価",
      },
      {
        id: "ai-eval-overfitting",
        links: [
          {
            label: "グッドハートの法則（Wikipedia）",
            url: "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%83%E3%83%89%E3%83%8F%E3%83%BC%E3%83%88%E3%81%AE%E6%B3%95%E5%89%87",
          },
          {
            label: "LLM Evaluation Guidebook（Hugging Face）",
            url: "https://huggingface.co/spaces/OpenEvals/evaluation-guidebook",
          },
        ],
        summary:
          "評価データでよい点を取るための調整が、ほかの課題でも効くかを、評価に使っていない課題で確かめる。点数だけが上がり、実際の作業はよくならない場合があると知る。",
        timing: "評価を続けたら",
        title: "評価への過適合を防ぐ",
      },
      {
        id: "ai-continuous-eval",
        links: [
          {
            label: "promptfoo「CI/CD integration」",
            url: "https://www.promptfoo.dev/docs/integrations/ci-cd/",
          },
        ],
        summary:
          "評価を決まった時期に自動で走らせ、結果の移り変わりを記録する。結果をもとに設定を直し、また評価する流れを回してみる。",
        timing: "評価を続けたら",
        title: "継続的な評価・改善",
      },
    ],
  },
  {
    id: "ai-orchestration",
    lines: AI_LESSON_LINES["ai-orchestration"],
    summary:
      "複数のエージェントを動かすことと複数の仕事を成立させることは異なり、オーケストレーションは複数の主体による仕事を一つの成果として成立させるための技術であることを、案内役と話しながら知る。",
    timing: "コーディングエージェントに慣れたら",
    title: "オーケストレーション・並列化",
    under: [
      {
        id: "ai-parallel-after-trust",
        lines: AI_LESSON_LINES["ai-parallel-after-trust"],
        summary:
          "並列化によって増えるのは正しい成果だけではなく、並列化は信頼を作る手段ではなく、信頼できる仕組みの能力を拡張する手段であることを、案内役と話しながら知る。",
        timing: "コーディングエージェントに慣れたら",
        title: "信頼できるようになってから並列化する",
      },
      {
        id: "ai-bottleneck",
        lines: AI_LESSON_LINES["ai-bottleneck"],
        summary:
          "実装が速くなると別のボトルネックが目立つようになり、エンジニアリングの目的は個々の作業を最速にすることではなく、目的の達成を妨げているものを取り除くことであることを、案内役と話しながら知る。",
        timing: "コーディングエージェントに慣れたら",
        title: "ボトルネックはどこにあるのか",
      },
      {
        id: "ai-subagent",
        links: [
          {
            label: "Claude Code「カスタムサブエージェントの作成」",
            url: "https://code.claude.com/docs/ja/sub-agents",
          },
        ],
        summary:
          "調べものなどの一部の作業を、エージェントから別のエージェントに任せてみる。任せた先の細かい記録が、元のエージェントの会話に入らないことを確かめる。",
        timing: "コーディングエージェントに慣れたら",
        title: "Subagent",
      },
      {
        id: "ai-multi-agent",
        links: [
          {
            label: "Claude Code「カスタムサブエージェントの作成」",
            url: "https://code.claude.com/docs/ja/sub-agents",
          },
          {
            label:
              "Microsoft Learn「AI エージェント オーケストレーション パターン」",
            url: "https://learn.microsoft.com/ja-jp/azure/architecture/ai-ml/guide/ai-agent-design-patterns",
          },
        ],
        summary:
          "役割の違う複数のエージェントに、一つの作業を分けて進めさせてみる。エージェントどうしの受け渡しで、情報がどう抜け落ちるのかを確かめる。",
        timing: "Subagent を使ったら",
        title: "マルチエージェント",
      },
      {
        id: "ai-task-split",
        links: [
          {
            label: "Claude Code「一般的なワークフロー」",
            url: "https://code.claude.com/docs/ja/common-workflows",
          },
          {
            label: "Claude Code「Claude Code セッションのチームを調整する」",
            url: "https://code.claude.com/docs/ja/agent-teams",
          },
        ],
        summary:
          "大きな作業を、同時に進められるものと、前のものを待つものに分けてみる。分け方によって、変更どうしがぶつかる回数がどう変わるのかを確かめる。",
        timing: "コーディングエージェントに慣れたら",
        title: "タスクの分割・依存関係",
      },
      {
        id: "ai-git-worktree",
        links: [
          {
            label: "Claude Code「worktree を使用して並列セッションを実行する」",
            url: "https://code.claude.com/docs/ja/worktrees",
          },
          {
            label: "Claude Code「一般的なワークフロー」",
            url: "https://code.claude.com/docs/ja/common-workflows",
          },
        ],
        summary:
          "Git Worktree で一つのリポジトリから作業用のフォルダをいくつも作り、それぞれでエージェントを動かしてみる。同時に進めた変更が、互いのファイルを書き換えないことを確かめる。",
        timing: "Git に慣れたら",
        title: "Git Worktree",
      },
      {
        id: "ai-orca",
        links: [
          {
            label: "Kiva Tech Blog「Orca のススメ。実務での活用事例を公開」",
            url: "https://zenn.dev/kiva/articles/7b3bd2887ad228",
          },
          { label: "Orca", url: "https://orca.dev/" },
        ],
        summary:
          "Orca で、いくつものエージェントを作業ごとのフォルダで同時に動かしてみる。それぞれの進み具合を一つの画面で追い、終わったものから確かめる。",
        timing: "Git Worktree を使ったら",
        title: "Orca",
      },
      {
        id: "ai-t3-code",
        links: [
          {
            label:
              "Qiita「Claude CodeとCodexを併用したくて、OrcaとT3 Codeを比べてみた」",
            url: "https://qiita.com/hibiki_987kk/items/22239cd57eea6100dbdf",
          },
          {
            label: "T3 Code（GitHub）",
            url: "https://github.com/pingdotgg/t3code",
          },
        ],
        summary:
          "T3 Code で、いくつものコーディングエージェントを一つの画面から動かしてみる。ほかの道具と比べて、作業の追いやすさがどう違うのかを確かめる。",
        timing: "Git Worktree を使ったら",
        title: "T3 Code",
      },
      {
        id: "ai-cloud-agent",
        links: [
          {
            label: "Claude Code「クラウドで Claude Code を使用する」",
            url: "https://code.claude.com/docs/ja/claude-code-on-the-web",
          },
          {
            label: "GitHub「GitHub.com での GitHub Copilot」",
            url: "https://docs.github.com/ja/copilot/concepts/copilot-surfaces/copilot-on-github",
          },
        ],
        summary:
          "手元のパソコンではなく、クラウドの上で動くエージェントに作業を頼んでみる。パソコンを閉じている間も作業が進み、結果をあとから受け取れることを確かめる。",
        timing: "コーディングエージェントに慣れたら",
        title: "クラウドエージェント",
      },
      {
        id: "ai-long-running",
        links: [
          {
            label:
              "Zenn「Claude Codeで理解する「ハーネス」入門から設計・実践まで」",
            url: "https://zenn.dev/shirochan/articles/7b6f7bb878fe68",
          },
          {
            label: "Effective harnesses for long-running agents（Anthropic）",
            url: "https://www.anthropic.com/research/effective-harnesses-for-long-running-agents",
          },
        ],
        summary:
          "何時間もかかる作業をエージェントに頼み、途中で止まったときに続きから進められるようにする。終わるまで見張らずに済む頼み方を探す。",
        timing: "コーディングエージェントに慣れたら",
        title: "長時間・非同期実行",
      },
    ],
  },
  {
    id: "ai-process",
    lines: AI_LESSON_LINES["ai-process"],
    summary:
      "不要になった作業を取り除くことと、その作業が担っていた役割を取り除くことは異なり、これまでのプロセスが何を守っていたのかを理解して、その価値を現在の技術や費用の構造に合わせて実現し直すことを、案内役と話しながら知る。",
    timing: "人とコードを共有したら",
    title: "AI時代の開発プロセス",
    under: [
      {
        id: "ai-spec-driven",
        links: [
          {
            label: "Zenn「Spec Kitで仕様駆動開発を始めよう」",
            url: "https://zenn.dev/haru_iida/articles/github-spec-kit-guide",
          },
          {
            label: "AWS ブログ「Kiro のご紹介」",
            url: "https://aws.amazon.com/jp/blogs/news/introducing-kiro/",
          },
        ],
        summary:
          "コードを書く前に仕様を文章で決め、その仕様からエージェントに実装とテストを作らせてみる。仕様を直すと、実装もそれに合わせて直せることを確かめる。",
        timing: "仕様・設計資料を書いたら",
        title: "仕様駆動開発",
      },
      {
        id: "ai-code-review",
        links: [
          {
            label: "GitHub「GitHub Copilot を使ったコードレビュー」",
            url: "https://docs.github.com/ja/copilot/how-tos/use-copilot-agents/use-code-review",
          },
          {
            label: "Claude Code「Claude Code GitHub Actions」",
            url: "https://code.claude.com/docs/ja/github-actions",
          },
        ],
        summary:
          "自分やエージェントが書いた変更を、AI にレビューさせてみる。指摘のうち、本当に直すべきものがどれくらいあるのかを確かめる。",
        timing: "人とコードを共有したら",
        title: "AIを用いたコードレビュー",
      },
      {
        id: "ai-risk-based-review",
        lines: AI_LESSON_LINES["ai-risk-based-review"],
        summary:
          "変更によって生じるリスクに応じてレビューや検証の深さを変え、人間によるレビューを本当に人間の判断が必要な場所に集中させることを、案内役と話しながら知る。",
        timing: "人とコードを共有したら",
        title: "リスクベースのレビュー",
      },
      {
        id: "ai-human-bottleneck",
        lines: AI_LESSON_LINES["ai-human-bottleneck"],
        summary:
          "人間が判断する必要のないことまで人間の判断で支える状態を見直し、人間が価値を感じる仕事に自ら時間を使えるよう設計することを、案内役と話しながら知る。",
        timing: "コーディングエージェントに慣れたら",
        title: "人間をボトルネックにしない",
      },
      {
        id: "ai-cicd",
        links: [
          {
            label: "Claude Code「Claude Code GitHub Actions」",
            url: "https://code.claude.com/docs/ja/github-actions",
          },
          {
            label: "GitHub Actions のドキュメント",
            url: "https://docs.github.com/ja/actions",
          },
        ],
        summary:
          "エージェントの変更にも、テストや公開を自動で走らせる仕組みをかける。人が見る前に、自動で見つかる誤りを取り除けることを確かめる。",
        timing: "コードを公開したら",
        title: "CI/CDへの統合",
      },
      {
        id: "ai-approval-policy",
        links: [
          {
            label: "Claude Code「権限を設定する」",
            url: "https://code.claude.com/docs/ja/permissions",
          },
          {
            label: "Codex のドキュメント「エージェントの承認とセキュリティ」",
            url: "https://learn.chatgpt.com/ja-JP/docs/agent-approvals-security",
          },
        ],
        summary:
          "エージェントが自分で進めてよい操作と、人の許可を待つ操作を決めて設定する。どの操作に許可を求められるのかを、実際の作業で確かめる。",
        timing: "コーディングエージェントを使ったら",
        title: "承認ポリシー",
      },
      {
        id: "ai-canary",
        links: [
          {
            label: "AWS「カナリアデプロイ」",
            url: "https://docs.aws.amazon.com/ja_jp/whitepapers/latest/overview-deployment-options/canary-deployments.html",
          },
          {
            label: "Google Cloud「カナリア デプロイ戦略を使用する」",
            url: "https://docs.cloud.google.com/deploy/docs/deployment-strategies/canary?hl=ja",
          },
        ],
        summary:
          "新しい版を、まず一部の利用者にだけ届けて様子を見る仕組みを調べる。問題が起きたときに、影響を受ける人を少なく抑えられることを知る。",
        timing: "公開したものがあれば",
        title: "カナリアリリース",
      },
      { also: "ai-rollback" },
      {
        id: "ai-incident-feedback",
        lines: AI_LESSON_LINES["ai-incident-feedback"],
        summary:
          "なぜ誤りを検出できなかったのかを考え、インシデントから得た知識を開発基盤へ還元し、失敗を次の仕事に活かせる環境を作ることを、案内役と話しながら知る。",
        timing: "公開したものがあれば",
        title: "インシデントを開発基盤に還元する",
      },
    ],
  },
  {
    id: "ai-automation",
    lines: AI_LESSON_LINES["ai-automation"],
    summary:
      "処理のどの部分に知的な判断が必要なのかを見極めて従来のプログラムと組み合わせることと、継続的な自動化には実行状態の管理や冪等性、リトライ、監視、復旧の理解が依然として重要であることを、案内役と話しながら知る。",
    timing: "プログラムを書けるようになったら",
    title: "AIによる自動化",
    under: [
      {
        id: "ai-workflow",
        links: [
          {
            label:
              "フューチャー「セルフホストしたn8nで簡単なチャットボットを作ってみる」",
            url: "https://blog.future.ad.jp/n8n-hands-on-02",
          },
          {
            label:
              "Singularity Society「Building Effective Agents を実務に落とす」",
            url: "https://singularitysociety.org/articles/tech-blog/2026-10-01-building-effective-agents-practical/",
          },
        ],
        summary:
          "手作業で繰り返している作業を一つ選び、AI を組み込んだ手順として自動で動くようにする。どこまで任せられ、どこで人の判断が要るのかを確かめる。",
        timing: "いつでも",
        title: "ワークフローの自動化",
      },
      {
        id: "ai-schedule-event",
        links: [
          {
            label: "GitHub Actions「ワークフローをトリガーするイベント」",
            url: "https://docs.github.com/ja/actions/reference/workflows-and-actions/events-that-trigger-workflows",
          },
          {
            label: "ChatGPT のドキュメント「スケジュール済みタスク」",
            url: "https://learn.chatgpt.com/ja-JP/docs/automations",
          },
        ],
        summary:
          "決まった時刻や、メールの受信のような出来事をきっかけに、AI の処理が動くようにしてみる。人が呼び出さなくても処理が進むことを確かめる。",
        timing: "ワークフローを自動化したら",
        title: "定期実行・イベント駆動",
      },
      {
        id: "ai-external-services",
        links: [
          {
            label:
              "Claude Code「MCP を使用して Claude Code をツールに接続する」",
            url: "https://code.claude.com/docs/ja/mcp",
          },
          {
            label: "Slack「日本語のドキュメント」",
            url: "https://docs.slack.dev/ja-jp/",
          },
        ],
        summary:
          "チャットやカレンダーなど、普段使っているサービスと AI の処理をつないでみる。サービスの API から読める情報と書き込める操作を調べる。",
        timing: "ワークフローを自動化したら",
        title: "外部サービスとの連携",
      },
      {
        id: "ai-structured-output",
        links: [
          {
            label: "Claude のドキュメント「構造化出力」",
            url: "https://platform.claude.com/docs/ja/build-with-claude/structured-outputs",
          },
          {
            label: "OpenAI「モデルの構造化出力」",
            url: "https://developers.openai.com/ja-JP/api/docs/guides/structured-outputs",
          },
        ],
        summary:
          "AI の答えを、決めた形の JSON で返させてみる。形が決まっていると、答えをそのままプログラムで扱えることを確かめる。",
        timing: "API を呼び出したら",
        title: "構造化出力",
      },
      {
        id: "ai-run-history",
        links: [
          {
            label: "Zenn「Langfuse v4 で LLM アプリを計測・改善する」",
            url: "https://zenn.dev/takish/articles/ebb7cb6a230e2a",
          },
          {
            label:
              "Legalscapeテックブログ「OpenTelemetryによるAI Agentの監視」",
            url: "https://tech.legalscape.co.jp/entry/otel-genai-semconv",
          },
        ],
        summary:
          "自動で動いた処理ごとに、いつ、何を受け取り、何を返したのかを記録する。あとから記録を読んで、おかしな結果の原因を探せることを確かめる。",
        timing: "ワークフローを自動化したら",
        title: "実行状態・履歴の管理",
      },
      {
        id: "ai-failure-recovery",
        links: [
          {
            label:
              "DMM Developers Blog「失敗しても、続きから。TemporalでつくるDMMオンラインサロンの新基盤」",
            url: "https://developersblog.dmm.com/entry/2026/12/10/110000",
          },
          {
            label: "Qiita「AI自動化における冪等性設計」",
            url: "https://qiita.com/blinkgroup_jp/items/ee107a1fe5e3bb16cf0e",
          },
        ],
        summary:
          "処理の途中でわざと失敗させ、やり直しや、途中からの再開ができるようにする。同じ処理が二回動いても、結果が壊れないかを確かめる。",
        timing: "ワークフローを自動化したら",
        title: "失敗時の復旧",
      },
    ],
  },
  {
    id: "ai-safety",
    lines: AI_LESSON_LINES["ai-safety"],
    summary:
      "AIが誤った判断をしたときに何が起こり得るのかを考え、最小権限や、AIの判断とは独立した仕組みによって、AIが間違えたとしてもその結果を自分たちが引き受けられる環境を作ることを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "AIの安全性・責任",
    under: [
      {
        id: "ai-sandbox",
        links: [
          {
            label: "Claude Code「Bash サンドボックス化の概要」",
            url: "https://code.claude.com/docs/ja/sandboxing",
          },
          {
            label: "Codex のドキュメント「サンドボックス」",
            url: "https://learn.chatgpt.com/ja-JP/docs/sandboxing",
          },
        ],
        summary:
          "エージェントを、触れるファイルや通信先を限った環境の中で動かしてみる。環境の外のものを書き換えようとしたときに止められることを確かめる。",
        timing: "コーディングエージェントを使ったら",
        title: "サンドボックス",
      },
      { also: "ai-least-privilege" },
      {
        id: "ai-access-control",
        links: [
          {
            label: "Claude Code「権限を設定する」",
            url: "https://code.claude.com/docs/ja/permissions",
          },
          {
            label:
              "Zenn「LLM06：過剰なエージェンシーとは？AIに任せすぎると危険な理由」",
            url: "https://zenn.dev/monkey_gineer/articles/security-llm-06-excessive-agency",
          },
        ],
        summary:
          "ファイルの削除や公開のような取り消しにくい操作の前に、人の許可を求めるように設定する。誰が何を許可したのかを、あとから確かめられるようにする。",
        timing: "コーディングエージェントを使ったら",
        title: "承認・アクセス制御",
      },
      {
        id: "ai-prompt-injection",
        links: [
          {
            label:
              "Qiita「2025版 OWASP LLMアプリケーションのトップ10 全文翻訳」",
            url: "https://qiita.com/akiraokusawa/items/dcadb724e067233db569",
          },
          {
            label: "Zenn「AIエージェントを狙う間接プロンプトインジェクション」",
            url: "https://zenn.dev/76hata/articles/indirect-prompt-injection-data-boundary-design",
          },
        ],
        summary:
          "Web ページや文書に紛れ込ませた指示に、AI が従ってしまう例を調べる。自分の作ったものが外から読み込んだ文章をどう扱っているのかを確かめる。",
        timing: "いつでも",
        title: "プロンプトインジェクション",
      },
      {
        id: "ai-confidential-data",
        links: [
          {
            label:
              "個人情報保護委員会「生成AIサービスの利用に関する注意喚起等」",
            url: "https://www.ppc.go.jp/news/careful_information/230602_AI_utilize_alert/",
          },
          {
            label: "Anthropic Privacy Center",
            url: "https://privacy.claude.com/ja",
          },
        ],
        summary:
          "AI に渡した入力が、どこに送られ、どう保存されるのかを、使っているサービスの規約で調べる。人の名前や連絡先、鍵を渡す前に、取り除く習慣をつける。",
        timing: "いつでも",
        title: "機密情報・個人情報",
      },
      {
        id: "ai-copyright",
        links: [
          {
            label: "文化庁「AIと著作権について」",
            url: "https://www.bunka.go.jp/seisaku/chosakuken/aiandcopyright.html",
          },
        ],
        summary:
          "AI で作った文章やコード、画像を公開する前に、使ったサービスの利用規約と著作権の考え方を調べる。何をしてよく、何に許可が要るのかを確かめる。",
        timing: "AI で作ったものを公開するとき",
        title: "著作権・利用規約",
      },
      {
        id: "ai-audit-log",
        links: [
          {
            label: "Claude Code「監視」",
            url: "https://code.claude.com/docs/ja/monitoring-usage",
          },
          {
            label: "Zenn「AIエージェントの行動を可視化する」",
            url: "https://zenn.dev/76hata/articles/agentic-observability-tracing-activity-stream",
          },
        ],
        summary:
          "エージェントが実行したコマンドや読み書きしたファイルを、記録として残す。記録から、何が起きたのかをあとでたどれることを確かめる。",
        timing: "コーディングエージェントを使ったら",
        title: "観測可能性・監査ログ",
      },
      {
        id: "ai-run-limits",
        links: [
          {
            label: "Claude Code「コストを効果的に管理する」",
            url: "https://code.claude.com/docs/ja/costs",
          },
          {
            label: "Claude のドキュメント「レート制限」",
            url: "https://platform.claude.com/docs/ja/api/rate-limits",
          },
        ],
        summary:
          "エージェントが動く時間や、使ってよい料金に上限を設ける。上限に達したときに、処理が止まることを確かめる。",
        timing: "API を呼び出したら",
        title: "実行時間・コストの制限",
      },
    ],
  },
  {
    id: "ai-learning",
    lines: AI_LESSON_LINES["ai-learning"],
    summary:
      "AIによって学習の最初の障壁が低くなり、理解してから作ることに加えて、作ってから興味を持ち、理解を深めていく学び方も選びやすくなることを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "AIを用いた学習",
    under: [
      {
        id: "ai-answer-vs-understanding",
        lines: AI_LESSON_LINES["ai-answer-vs-understanding"],
        summary:
          "説明を読んで納得したことと理解していることは異なり、理解していることの価値は、まだ答えを持っていない問題に対しても自分で考えられることにあることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "答えを得ることと理解すること",
      },
      {
        id: "ai-keeping-growth",
        lines: AI_LESSON_LINES["ai-keeping-growth"],
        summary:
          "簡単な仕事が代替されても、それを通じて得ていた能力まで不要になったとは限らず、何を効率化し何を自分の経験として残すのかを考えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "能力獲得の機会を失わない",
      },
      {
        id: "ai-affirmation-friction",
        lines: AI_LESSON_LINES["ai-affirmation-friction"],
        summary:
          "自分の考えが綺麗に言語化されたことと自分の考えが深まったことは異なり、肯定されることでも否定されることでもなく、自分の考えを異なる前提や事実にさらすことが重要であることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "AIによる肯定と思考の摩擦",
      },
      {
        id: "ai-sparring",
        links: [
          {
            label: "Study Valley「探究学習で生成AIを壁打ち相手にする方法」",
            url: "https://blog.studyvalley.jp/2025/11/07/inquiry-learning-ai-support-method/",
          },
        ],
        summary:
          "自分の考えを AI に話し、反論や見落としを挙げてもらう。答えを出してもらうのではなく、自分の考えを確かめる相手として使ってみる。",
        timing: "いつでも",
        title: "思考の壁打ち",
      },
      {
        id: "ai-understanding-check",
        links: [
          {
            label: "「ChatGPT に学習モードが登場」（OpenAI）",
            url: "https://openai.com/ja-JP/index/chatgpt-study-mode/",
          },
        ],
        summary:
          "学んだことについて、AI に問題を出してもらい、自分の言葉で答えてみる。説明できないところが、まだ理解できていないところだと分かる。",
        timing: "何かを学んだら",
        title: "自身の理解度の検証",
      },
      {
        id: "ai-research",
        links: [
          {
            label: "京都産業大学「生成AI利用ガイドライン」",
            url: "https://www.kyoto-su.ac.jp/torikumi/ai-basic-stance/ai-guideline/",
          },
          {
            label: "Claude takes research to new places（Anthropic）",
            url: "https://claude.com/resources/articles/research",
          },
        ],
        summary:
          "調べたいことを AI に調べさせ、示された出典を自分で開いて確かめる。出典と答えが食い違う場合があることを知る。",
        timing: "いつでも",
        title: "情報収集・調査",
      },
    ],
  },
  {
    id: "ai-making",
    lines: AI_LESSON_LINES["ai-making"],
    summary:
      "技術を知ることによって新しい目的が生まれることや、ものづくりの過程には生産性や市場の評価だけでは測れない価値があることを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "AI時代のものづくり",
    under: [
      {
        id: "ai-amplifier",
        lines: AI_LESSON_LINES["ai-amplifier"],
        summary:
          "AIは既存の能力を増幅すると同時に存在しなかった能力を補い、誤った判断の影響範囲も広げることと、人間がどのような能力を持つ必要があるのかを変化させる存在でもあることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "AIは増幅器なのか",
      },
      {
        id: "ai-code-as-memory",
        lines: AI_LESSON_LINES["ai-code-as-memory"],
        summary:
          "型やテスト、依存関係、スキーマなどソースコードそのものに多くの知識が含まれ、知識を蓄積することは知識をより適切な構造へ移すことでもあることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "コードそのものがメモリである",
      },
      {
        id: "ai-implementation-vs-understanding",
        lines: AI_LESSON_LINES["ai-implementation-vs-understanding"],
        summary:
          "コードを生成する費用が下がってもそのコードを理解する費用まで下がるとは限らず、減らしたいのはコードの行数ではなく目的の達成に必要のない複雑さであることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "実装コストと理解コスト",
      },
      {
        id: "ai-code-for-whom",
        lines: AI_LESSON_LINES["ai-code-for-whom"],
        summary:
          "誰がコードを読みどのように変更するのかによって適切な設計は変化し、コードの品質は誰が、何を根拠として、安全に変更できるのかという視点からも考える必要があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "人間のためのコード、AIのためのコード",
      },
      {
        id: "ai-software-factory",
        lines: AI_LESSON_LINES["ai-software-factory"],
        summary:
          "ソフトウェアファクトリーという名称が何を最適化するべきだと考えさせるのかと、特別な開発手法の名称を得ることよりもエンジニアリングそのものの質を高めることに価値があることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "ソフトウェアファクトリーという言葉",
      },
      {
        id: "ai-productivity-vs-value",
        lines: AI_LESSON_LINES["ai-productivity-vs-value"],
        summary:
          "供給する能力が増えることと需要が増えることは異なり、生産性の向上はできることを増やすが、その能力を何に使いたいのかまで決めてくれるわけではないことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "生産性と価値は異なる",
      },
      {
        id: "ai-delegating-responsibility",
        lines: AI_LESSON_LINES["ai-delegating-responsibility"],
        summary:
          "仕事を委ねることと結果に対する責任を委ねることは異なり、責任を持つことは自分ですべてを実行することではなく、何を委ね、何を保証し、何を引き受けるのかの境界を考えることを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "仕事を委ねることと責任を委ねること",
      },
      {
        id: "ai-love-programming",
        lines: AI_LESSON_LINES["ai-love-programming"],
        summary:
          "自分はプログラミングの何を好きだったのかという問いと、目的地に到達することとそこへ至る過程を楽しむことは必ずしも同じではないことを、案内役と話しながら知る。",
        timing: "いつでも",
        title: "プログラミングの何を愛しているのか",
      },
    ],
  },

  {
    id: "ai-career-skills",
    lines: AI_LESSON_LINES["ai-career-skills"],
    summary:
      "AIが実装を担う場面が増えても、何を解決するのかを考え、技術を選び、結果に責任を持つエンジニアの役割は残ることと、そのために必要な能力は一つではないことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "AI時代のエンジニアに求められる能力",
  },
  {
    id: "ai-workplace",
    lines: AI_LESSON_LINES["ai-workplace"],
    summary:
      "開発現場では実装だけでなく、要求の確認からリリース後の運用まで多くの仕事があり、新人はチームの中で小さな変更や調査から担当し、レビューや対話を通じて仕事を学んでいくことを、案内役と話しながら知る。",
    timing: "いつでも",
    title: "AI時代の開発現場と新人エンジニアの仕事",
  },
];
