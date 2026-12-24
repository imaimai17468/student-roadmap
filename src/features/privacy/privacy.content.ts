interface PolicySection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

interface Policy {
  readonly date: string;
  readonly intro: string;
  readonly sections: readonly PolicySection[];
  readonly title: string;
}

/** Where a reader asks about their data, which the last section ends with. */
export const PRIVACY_CONTACT = "tosiki.801.life@gmail.com";

/** The site's privacy policy, in the order it is read. */
export const PRIVACY_POLICY = {
  date: "2026年12月24日制定",
  intro:
    "「いまいまいのエンジニアになるには」（roadmap.imaim.ai）は、個人が運営する学生向けの無料サイトです。このページでは、利用する方の情報をどのように取得し、保存し、利用するかを説明します。",
  sections: [
    {
      heading: "ログインせずに利用する場合",
      paragraphs: [
        "このサイトは、ログインしなくても利用できます。",
        "進み具合、「あとで読む」に追加した項目、授業を読んでいる位置などは、利用している端末のブラウザーにだけ保存されます。",
      ],
    },
    {
      heading: "Googleでログインする場合",
      paragraphs: [
        "Googleでログインすると、名前、メールアドレス、プロフィール画像のURL、Googleアカウントの識別子、ログイン用のトークンをGoogleから受け取り、保存します。",
        "GmailやGoogleドライブなど、それ以外のGoogleのデータにはアクセスしません。",
        "ログイン中は、進み具合と「あとで読む」に追加した項目をサーバーにも保存します。",
      ],
    },
    {
      heading: "ログインの維持と不正利用の防止",
      paragraphs: [
        "ログインの維持と不正利用の防止のために、IPアドレス、ブラウザーの種類、ログインの日時を保存します。",
        "また、ログインした状態を維持するためにCookieを使用します。",
      ],
    },
    {
      heading: "情報の使い道",
      paragraphs: [
        "取得した情報は、本人の確認、他の端末との記録の共有、ログイン中のアイコンの表示、不正利用の防止、障害の調査にのみ利用します。",
        "取得した情報を広告に利用したり、販売したりすることはありません。",
      ],
    },
    {
      heading: "情報の保存先と第三者への提供",
      paragraphs: [
        "サーバーに保存する情報は、サーバーの提供元であるCloudflareに保存します。",
        "法令に基づく場合を除き、Cloudflare以外の第三者に取得した情報を提供することはありません。",
      ],
    },
    {
      heading: "記録やアカウントの削除",
      paragraphs: [
        "ログアウトしても、サーバーと端末に保存された記録は残ります。",
        "端末に保存された記録は、ブラウザーの設定からこのサイトのサイトデータを削除することで消せます。",
        "アカウントとサーバーに保存された記録の削除を希望する場合は、ログインに使ったメールアドレスから運営者にご連絡ください。運営者が削除します。",
      ],
    },
    {
      heading: "プライバシーポリシーの変更",
      paragraphs: [
        "プライバシーポリシーの内容を変更した場合は、このページを更新します。",
      ],
    },
    {
      heading: "お問い合わせ",
      paragraphs: [
        "情報の取り扱いやアカウントの削除に関するお問い合わせは、以下の連絡先までお願いします。",
      ],
    },
  ],
  title: "プライバシーポリシー",
} satisfies Policy;
