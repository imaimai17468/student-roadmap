/** The words of the lessons kept to read later and of the button that keeps one. */
export const READ_LATER_COPY = {
  all: (count: number) => `文章${count}件をあとで読む`,
  empty:
    "まだ何も保存していません。文章の詳細やカードにある、しおりのボタン「あとで読む」を押すと、ここに並びます。",
  label: "あとで読む",
  open: (count: number) => `あとで読む ${count}件`,
};
