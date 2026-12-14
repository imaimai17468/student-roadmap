/**
 * The site's name split where a line may break, so a narrow header or the
 * social preview image wraps it between phrases rather than inside a word.
 */
const TITLE_PHRASES = ["いまいまいの", "エンジニアになるまで"];

/** The site's name and summary, which the document head and the social preview image both show. */
export const SITE_METADATA = {
  description:
    "能力形成・社会接続・自己形成の 3 分野で、大学生活でやってみたいことをつながりの地図からたどって選べるロードマップ。",
  title: TITLE_PHRASES.join(""),
  titlePhrases: TITLE_PHRASES,
};
