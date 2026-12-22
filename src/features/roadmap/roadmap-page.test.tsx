import { act, fireEvent, within } from "@testing-library/react";
import { describe, expect, it, onTestFinished, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { standInForDialog } from "@/shared/testing/stand-in-for-dialog";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { MAP_OVERSCAN, VIEW_SETTLE_MS } from "./map.tuning.ts";
import { PROGRESS_STORAGE_KEY } from "./progress-store.ts";
import { encodeProgress } from "./progress.ts";
import { READ_LATER_STORAGE_KEY } from "./read-later-store.ts";
import { encodeReadLater } from "./read-later.ts";
import { RoadmapPage } from "./roadmap-page.tsx";
import { TOUR_SEEN_STORAGE_KEY } from "./tour-seen-store.ts";
import { pixelsPerUnit } from "./viewport.ts";

/** A screen large enough for the map to draw every box, where jsdom measures none. */
const LARGE_SCREEN = new DOMRect(0, 0, 60_000, 44_000);

/** jsdom gives an element no `scrollTo`, which a lesson shows each line from its top with. */
const giveElementsScrollTo = () => {
  Object.defineProperty(Element.prototype, "scrollTo", {
    configurable: true,
    value: () => {},
  });
  onTestFinished(() => {
    Reflect.deleteProperty(Element.prototype, "scrollTo");
  });
};

type Saved = Record<string, "doing" | "done">;

const textOf = (progress: Saved) =>
  encodeProgress(new Map(Object.entries(progress)));

const TOUR_SEEN: readonly (readonly [string, string])[] = [
  [TOUR_SEEN_STORAGE_KEY, "seen"],
];

/** The storage of a device, which this page and its other tabs save to, holding `entries` besides the progress. */
const openDevice = (progress: Saved, entries = TOUR_SEEN) => {
  const saved = new Map([[READ_LATER_STORAGE_KEY, "[]"], ...entries]);
  const saveProgress = (next: Saved) => {
    saved.set(PROGRESS_STORAGE_KEY, textOf(next));
  };
  saveProgress(progress);
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(
    (key) => saved.get(key) ?? null
  );
  vi.spyOn(Storage.prototype, "setItem").mockImplementation((key, value) => {
    saved.set(key, value);
  });
  return { saveProgress, savedProgress: () => saved.get(PROGRESS_STORAGE_KEY) };
};

/**
 * The page on a device whose saved progress is `progress`, one that has seen
 * the tour unless `entries` says otherwise, used from the keyboard, so nothing
 * on it waits for an animation.
 */
const openPage = (progress: Saved, entries = TOUR_SEEN, Page = RoadmapPage) => {
  giveElementsScrollTo();
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
    LARGE_SCREEN
  );
  const device = openDevice(progress, entries);
  const page = render(
    <TooltipProvider>
      <Page />
    </TooltipProvider>
  );
  fireEvent.keyDown(window, { key: "Tab" });
  const press = (name: string) =>
    fireEvent.click(page.getByRole("button", { name }));
  const box = (key: string) =>
    page.container.querySelector<SVGElement>(`[data-box-key="${key}"]`) ??
    page.container;
  return {
    ...page,
    ...device,
    box,
    openBox: (key: string) => {
      fireEvent.click(box(key));
    },
    press,
    /** Presses 「次へ」 until the lesson offers none, at most once a line. */
    readToEnd: () => {
      const count = Number(
        page.container
          .querySelector("[data-lesson-place]")
          ?.textContent.split(" / ")[1]
      );
      Array.from({ length: count - 1 }, () => press("次へ"));
    },
  };
};

describe("a lesson whose earlier items are not done", () => {
  it.each<readonly [string, string, string]>([
    ["expertise-intro", "expertise-intro", "tech-explore"],
    ["tm-fe-a11y", "tm-fe-a11y", "tm-fe-a11y-wcag"],
    ["tm-fe-a11y in its other place", "tm-fe-a11y@tm-uiux", "tm-fe-a11y-wcag"],
  ])(
    "should leave the progress and the items after it as they were when %s is read ahead to its end and closed",
    (_name, key, after) => {
      const page = openPage({});
      page.openBox(key);
      const isAfterLocked = () =>
        page.box(after).getAttribute("aria-label")?.includes("ロック中");
      const wasAfterLocked = isAfterLocked();

      page.press("先に読む");
      const completeInLesson = page.queryByRole("button", { name: "完了" });
      page.readToEnd();
      page.press("閉じる");

      expect({
        after: [wasAfterLocked, isAfterLocked()],
        completeInLesson,
        focused: document.activeElement?.textContent,
        saved: page.savedProgress(),
      }).toStrictEqual({
        after: [true, true],
        completeInLesson: null,
        focused: "先に読む",
        saved: "{}",
      });
    }
  );

  it("should say it can be read ahead and name the items to complete when its details are open", () => {
    const page = openPage({});
    page.openBox("expertise-intro");

    expect(
      page.getByRole("button", { name: "先に読む" })
    ).toHaveAccessibleDescription(
      "先に読めます。進捗を記録するには前の項目を完了してください。 前の項目：「はじめに」"
    );
  });

  it("should stay on the last line when → is pressed there, and open from the first line again once closed", () => {
    const page = openPage({});
    page.openBox("expertise-intro");
    page.press("先に読む");
    page.readToEnd();
    fireEvent.keyDown(window, { key: "ArrowRight" });
    page.press("閉じる");
    page.press("先に読む");

    expect(
      page.container.querySelector("[data-lesson-place]")?.textContent
    ).toMatch(/^1 \//u);
  });

  it("should focus 「閉じる」 when it is opened again on the last line it was left on", () => {
    const page = openPage({});
    page.openBox("expertise-intro");
    page.press("先に読む");
    page.readToEnd();
    page.press("メニューに戻る");
    page.press("先に読む");
    const focused = document.activeElement?.textContent;
    page.press("閉じる");

    expect(focused).toBe("閉じる");
  });

  it("should stay a preview until it is closed when another tab unlocks it, and then offer the lesson that counts", () => {
    const page = openPage({});
    page.openBox("expertise-intro");
    page.press("先に読む");
    page.saveProgress({ start: "done" });
    page.readToEnd();
    page.press("閉じる");

    expect([
      page.savedProgress(),
      page.queryByRole("button", { name: "先に読む" }),
      page.getByRole("button", { name: "はじめる" }),
    ]).toStrictEqual(['{"start":"done"}', null, document.activeElement]);
  });
});

describe("a lesson whose earlier items are done", () => {
  it.each<readonly [string, string, Saved, string]>([
    ["start", "start", {}, "expertise-intro"],
    ["tm-fe-a11y", "tm-fe-a11y", { "tm-uiux": "done" }, "tm-fe-a11y-wcag"],
    [
      "tm-fe-a11y",
      "tm-fe-a11y@tm-uiux",
      { "tm-uiux": "done" },
      "tm-fe-a11y-wcag",
    ],
  ])(
    "should start %s, complete it and unlock the item after it when it is opened from %s",
    (id, key, before, after) => {
      const page = openPage(before);
      page.openBox(key);
      page.press("はじめる");
      const started = page.savedProgress();
      page.press("完了");
      page.openBox(after);

      expect({
        completed: page.savedProgress(),
        next: page.queryByRole("button", { name: "はじめる" })?.textContent,
        started,
      }).toStrictEqual({
        completed: textOf({ ...before, [id]: "done" }),
        next: "はじめる",
        started: textOf({ ...before, [id]: "doing" }),
      });
    }
  );
});

describe("a step whose earlier items are not done", () => {
  it("should show its links and keep its statuses disabled when its details are open", () => {
    const page = openPage({});
    page.openBox("tp-product-requirements");

    expect({
      disabled: page
        .getAllByRole("radio")
        .map((radio) => radio.matches(":disabled")),
      hasLinks:
        within(page.getByRole("region", { name: "参考資料" })).getAllByRole(
          "link"
        ).length > 0,
    }).toStrictEqual({ disabled: [true, true, true], hasLinks: true });
  });
});

/** Gives the browser view transitions that show the new page at once and never finish. */
const neverFinishTransitions = () => {
  Object.defineProperty(document, "startViewTransition", {
    configurable: true,
    value: (update: () => void) => {
      update();
      return { finished: { finally: () => {} } };
    },
  });
  onTestFinished(() => {
    Reflect.deleteProperty(document, "startViewTransition");
  });
};

/** The page with the guide to where to start open on the choice `choice`. */
const openGuide = (choice: string, progress: Saved = {}) => {
  standInForDialog();
  const page = openPage(progress);
  page.press("どこから始める？");
  page.press(choice);
  return {
    ...page,
    pressOn: (title: string, name: string) =>
      fireEvent.click(
        within(page.getByRole("listitem", { name: title })).getByRole(
          "button",
          { name }
        )
      ),
  };
};

/** The control that has focus, by its name and what describes it. */
const focused = () => [
  document.activeElement?.textContent,
  document.activeElement?.getAttribute("aria-describedby")?.split(" ")[0],
];

describe("the guide to where to start", () => {
  it.each<readonly [string, readonly string[]]>([
    [
      "まだ何がしたいか分からない",
      ["探索駆動", "勉強の始め方", "技術に触れてみる"],
    ],
    [
      "何かを作ってみたい",
      ["目的駆動", "個人開発・プロダクト開発", "プロトタイプを作る"],
    ],
    [
      "AIをどう使えばいいか知りたい",
      ["AIの扱い方", "AIとの向き合い方", "AIを用いた学習"],
    ],
    [
      "学校生活や勉強が気になる",
      ["学生生活・青春", "学業との向き合い方", "学業と技術活動の両立"],
    ],
    [
      "就職や将来について考えたい",
      ["社会との接続の仕方", "キャリア選択", "エンジニアにならなくてもいい"],
    ],
  ])("should show its items when 「%s」 is chosen", (choice, titles) => {
    const page = openGuide(choice);

    expect(
      within(page.getByRole("dialog"))
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent)
    ).toStrictEqual(titles);
  });

  it("should return to the card with the progress as it was when a locked lesson is read from it and closed", () => {
    const page = openGuide("まだ何がしたいか分からない");
    page.pressOn("勉強の始め方", "先に読む");
    const isGuideAway = page.queryByRole("dialog") === null;
    page.readToEnd();
    page.press("閉じる");

    expect([isGuideAway, focused(), page.savedProgress()]).toStrictEqual([
      true,
      ["先に読む", "start-card-te-start"],
      "{}",
    ]);
  });

  it("should save an unlocked lesson as done and return to its card when it is completed from there", () => {
    const page = openGuide("まだ何がしたいか分からない", {
      "expertise-intro": "done",
    });
    page.pressOn("探索駆動", "読む");
    page.press("完了");

    expect([focused(), page.savedProgress()]).toStrictEqual([
      ["読む", "start-card-tech-explore"],
      textOf({ "expertise-intro": "done", "tech-explore": "done" }),
    ]);
  });

  it.each<readonly [string, () => void]>([
    ["at once", () => {}],
    ["while the page still moves back to it", neverFinishTransitions],
  ])(
    "should show on the map that the lesson completed from it is done when it is closed %s",
    (_moment, prepare) => {
      prepare();
      const page = openGuide("まだ何がしたいか分からない", {
        "expertise-intro": "done",
      });
      // Nothing waits for a frame, so the animation starts as the guide closes.
      vi.spyOn(window, "requestAnimationFrame").mockImplementation((step) => {
        step(0);
        return 0;
      });
      fireEvent.pointerDown(window);
      page.pressOn("探索駆動", "読む");
      page.press("完了");
      const part = () => page.box("tech-explore").dataset.celebration;
      const underGuide = part();
      page.press("閉じる");

      expect([underGuide, part()]).toStrictEqual(["awaitBurst", "burst"]);
    }
  );

  it("should leave the open item and the progress as they were and focus its button when it is closed after a choice", () => {
    standInForDialog();
    const page = openPage({});
    page.openBox("start");
    page.press("どこから始める？");
    page.press("何かを作ってみたい");
    page.press("閉じる");

    expect([
      page.queryByRole("dialog"),
      document.activeElement?.getAttribute("aria-label"),
      page.getByRole("heading", { level: 2 }).textContent,
      page.savedProgress(),
    ]).toStrictEqual([null, "どこから始める？", "はじめに", "{}"]);
  });

  it.each<readonly [string, string, string]>([
    ["何かを作ってみたい", "プロトタイプを作る", "詳細を見る"],
    ["気になる技術がある", "セキュリティ", "地図で場所を確認する"],
  ])(
    "should close and open the item on the map when 「%s」 is chosen and then 「%s」 is asked for with 「%s」",
    (choice, title, name) => {
      const page = openGuide(choice);
      page.pressOn(title, name);

      expect([
        page.queryByRole("dialog"),
        document.activeElement?.textContent,
      ]).toStrictEqual([null, title]);
    }
  );

  it("should open in place of the search when the search finds nothing", () => {
    standInForDialog();
    const page = openPage({});
    page.press("ノードを探す");
    fireEvent.change(page.getByRole("combobox"), {
      target: { value: "ぬぬぬ" },
    });
    fireEvent.click(
      within(page.getByRole("dialog")).getByRole("button", {
        name: "どこから始める？",
      })
    );

    expect(page.getByRole("dialog")).toHaveAccessibleName(
      "今、何に興味がありますか？"
    );
  });

  it("should focus the choice left when another is to be chosen", () => {
    const page = openGuide("何かを作ってみたい");
    page.press("入口を選び直す");

    expect(document.activeElement?.textContent).toBe("何かを作ってみたい");
  });

  it.each<readonly [string, string, readonly string[]]>([
    [
      "何を測っているのか",
      "数値や評価は判断を助けますが、測りたい価値そのものではありません。AI、仕事、日々の判断を同じ問いから眺めます。",
      [
        "ai-question-metrics",
        "il-metric-validity",
        "cr-being-evaluated",
        "il-beyond-numbers",
      ],
    ],
    [
      "役に立つことだけが価値か",
      "学びも遊びも人生の選択も、すべてを技術力や将来の成果で説明する必要はありません。",
      [
        "te-beyond",
        "lf-aimless-value",
        "lf-not-becoming-engineer",
        "lf-do-nothing",
      ],
    ],
  ])(
    "should introduce 「%s」 and show its items when it is chosen among the themes",
    (theme, introduction, ids) => {
      const page = openGuide("テーマで読む");
      page.press(theme);
      const dialog = page.getByRole("dialog");

      expect([
        document.activeElement?.textContent,
        within(dialog).queryByText(introduction) === null,
        within(dialog)
          .getAllByRole("heading", { level: 3 })
          .map((heading) => heading.id),
      ]).toStrictEqual([theme, false, ids.map((id) => `start-card-${id}`)]);
    }
  );

  it("should say which lesson the button reads ahead when a theme holds a locked lesson", () => {
    const page = openGuide("テーマで読む");
    page.press("役に立つことだけが価値か");

    expect(
      within(
        page.getByRole("listitem", { name: "エンジニアにならなくてもいい" })
      ).getByRole("button", { name: "先に読む" })
    ).toHaveAccessibleDescription("エンジニアにならなくてもいい");
  });

  it("should return to the card in the theme when a lesson read from it is closed", () => {
    const page = openGuide("テーマで読む");
    page.press("役に立つことだけが価値か");
    page.pressOn("エンジニアにならなくてもいい", "先に読む");
    page.readToEnd();
    page.press("閉じる");

    expect([
      focused(),
      page.getByRole("dialog").dataset.motion,
      page.savedProgress(),
    ]).toStrictEqual([
      ["先に読む", "start-card-lf-not-becoming-engineer"],
      "instant",
      "{}",
    ]);
  });

  it("should focus what each view was left by when the reader goes back from a theme to the choices", () => {
    const page = openGuide("テーマで読む");
    const heading = document.activeElement?.textContent;
    page.press("失敗をどう扱うか");
    page.press("テーマを選び直す");
    const theme = document.activeElement?.textContent;
    page.press("入口を選び直す");

    expect([heading, theme, document.activeElement?.textContent]).toStrictEqual(
      ["テーマで読む", "失敗をどう扱うか", "テーマで読む"]
    );
  });
});

/**
 * The page with the guide open on a side trip, whose first lesson is
 * 「共通化の罠」 where `random` is 0 and 「他者との向き合い方」 where it is near 1.
 */
const openSideTrip = (random: number, progress: Saved = {}) => {
  vi.spyOn(Math, "random").mockReturnValue(random);
  standInForDialog();
  const page = openPage(progress);
  page.press("どこから始める？");
  page.press("寄り道する");
  return {
    ...page,
    story: () => page.getByRole("heading", { level: 3 }).textContent,
  };
};

describe("a side trip", () => {
  it("should offer one lesson with what it is about and where it belongs, and focus its heading, when it is asked for", () => {
    const page = openSideTrip(0);

    expect([
      document.activeElement?.textContent,
      page.getByRole("article").textContent,
      page.getByRole("button", { name: "先に読む" }),
    ]).toStrictEqual([
      "こんな話もあります",
      expect.stringMatching(
        /^能力形成 › 技術を学ぶ › 手段駆動 › フロントエンド共通化の罠共通化は/u
      ),
      page.getByRole("button", {
        description:
          "共通化の罠 先に読めます。進捗を記録するには前の項目を完了してください。",
      }),
    ]);
  });

  it("should show a lesson not shown yet when another is asked for, and when the guide was closed between", () => {
    const page = openSideTrip(0);
    const first = page.story();
    page.press("別の話");
    const second = page.story();
    page.press("閉じる");
    page.press("どこから始める？");
    page.press("寄り道する");

    expect([first, second, page.story()]).toStrictEqual([
      "共通化の罠",
      "目的のない時間の価値",
      "失敗したとは限らない",
    ]);
  });

  it("should keep the focus on 「別の話」 and show the next lesson from its top when it is pressed", () => {
    const page = openSideTrip(0.99);
    const scrollTo = vi.spyOn(Element.prototype, "scrollTo");
    const another = page.getByRole("button", { name: "別の話" });
    another.focus();
    page.press("別の話");

    expect([
      document.activeElement === another,
      scrollTo.mock.calls,
    ]).toStrictEqual([true, [[{ top: 0 }]]]);
  });

  it("should return to the same lesson with the progress as it was when it is read ahead and closed", () => {
    const page = openSideTrip(0.99);
    const before = page.story();
    page.press("先に読む");
    const isGuideAway = page.queryByRole("dialog") === null;
    page.readToEnd();
    page.press("閉じる");

    expect([
      isGuideAway,
      page.story(),
      focused(),
      page.savedProgress(),
    ]).toStrictEqual([true, before, ["先に読む", "side-trip-title"], "{}"]);
  });

  it("should save an unlocked lesson as done when it is completed from there", () => {
    const page = openSideTrip(0.99, { start: "done" });
    page.press("読む");
    page.press("完了");

    expect([page.story(), focused(), page.savedProgress()]).toStrictEqual([
      "他者との向き合い方",
      ["読む", "side-trip-title"],
      textOf(
        Object.fromEntries([
          ["start", "done"],
          ["collaboration-intro", "done"],
        ])
      ),
    ]);
  });

  it("should close and open the lesson on the map when it is asked for there", () => {
    const page = openSideTrip(0.99);
    const title = page.story();
    page.press("地図で見る");

    expect([
      page.queryByRole("dialog"),
      document.activeElement?.textContent,
    ]).toStrictEqual([null, title]);
  });

  it("should focus its button when the reader goes back to the ways in", () => {
    const page = openSideTrip(0.99);
    page.press("入口を選び直す");

    expect(document.activeElement?.textContent).toBe("寄り道する");
  });
});

const saveButton = { name: "あとで読む", pressed: false };
const savedButton = { name: "あとで読む", pressed: true };

/** The page on a device that saved the lessons `ids` to read later, with the guide open on them. */
const openReadLater = (...ids: readonly string[]) => {
  standInForDialog();
  const page = openPage({}, [
    ...TOUR_SEEN,
    [READ_LATER_STORAGE_KEY, encodeReadLater(ids)],
  ]);
  const openList = () => {
    page.press("どこから始める？");
    page.press("あとで読む");
  };
  openList();
  const card = (name: string) => within(page.getByRole("listitem", { name }));
  return {
    ...page,
    card,
    openList,
    titles: () =>
      within(page.getByRole("dialog"))
        .queryAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    toggle: (name: string) =>
      fireEvent.click(card(name).getByRole("button", { name: "あとで読む" })),
  };
};

describe("the lessons to read later", () => {
  it("should save the lesson a side trip shows alone when another is asked for after", () => {
    const page = openSideTrip(0);
    const title = page.story();
    page.press("あとで読む");
    page.press("別の話");
    const isNextSaved = page.queryByRole("button", savedButton) !== null;
    page.press("入口を選び直す");
    page.press("あとで読む");

    expect([isNextSaved, page.story()]).toStrictEqual([false, title]);
  });

  it("should list a locked lesson first and leave the progress alone when it is saved from its details", () => {
    standInForDialog();
    const page = openPage({}, [
      ...TOUR_SEEN,
      [READ_LATER_STORAGE_KEY, '["te-beyond"]'],
    ]);
    page.openBox("expertise-intro");
    fireEvent.click(page.getByRole("button", saveButton));
    const isShownSaved = page.queryByRole("button", savedButton) !== null;
    page.press("どこから始める？");
    fireEvent.click(
      within(page.getByRole("dialog")).getByRole("button", {
        name: "あとで読む",
      })
    );

    expect({
      ids: within(page.getByRole("dialog"))
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.id),
      isShownSaved,
      progress: page.savedProgress(),
    }).toStrictEqual({
      ids: ["start-card-expertise-intro", "start-card-te-beyond"],
      isShownSaved: true,
      progress: "{}",
    });
  });

  it("should offer no button to save when the item is not a lesson", () => {
    const page = openPage({});
    page.openBox("tp-product-requirements");

    expect(page.queryByRole("button", { name: "あとで読む" })).toBeNull();
  });

  it("should say how to save when nothing is saved", () => {
    const page = openReadLater();

    expect([
      page.titles(),
      page.queryByText(/まだ何も保存していません/u) === null,
      document.activeElement?.textContent,
    ]).toStrictEqual([[], false, "あとで読む"]);
  });

  it("should offer to put a lesson back until the list is left when it is taken off", () => {
    const page = openReadLater("te-start", "tech-explore");
    page.toggle("勉強の始め方");
    const takenOff = [
      page.titles(),
      page.card("勉強の始め方").queryByRole("button", savedButton),
    ];
    page.toggle("勉強の始め方");
    page.press("入口を選び直す");
    const focusedLabel = document.activeElement?.textContent;
    page.press("あとで読む");
    const putBack = page.titles();
    page.toggle("勉強の始め方");
    page.press("閉じる");
    page.openList();

    expect({
      focusedLabel,
      left: page.titles(),
      putBack,
      takenOff,
    }).toStrictEqual({
      focusedLabel: "あとで読む",
      left: ["探索駆動"],
      putBack: ["勉強の始め方", "探索駆動"],
      takenOff: [["勉強の始め方", "探索駆動"], null],
    });
  });

  it("should offer to put a lesson back when it was saved after the list was opened", () => {
    const page = openReadLater("ai-learning");
    fireEvent.click(
      page.card("AIを用いた学習").getByRole("button", { name: "先に読む" })
    );
    page.readToEnd();
    page.press("下手である時間");
    fireEvent.click(page.getByRole("button", saveButton));
    page.press("「AIを用いた学習」に戻る");
    page.press("閉じる");
    page.toggle("下手である時間");
    const takenOff = [
      page.titles(),
      page.card("下手である時間").queryByRole("button", savedButton),
    ];
    page.toggle("下手である時間");

    expect([
      takenOff,
      page.titles(),
      page.card("下手である時間").queryByRole("button", savedButton) === null,
    ]).toStrictEqual([
      [["下手である時間", "AIを用いた学習"], null],
      ["下手である時間", "AIを用いた学習"],
      false,
    ]);
  });

  it("should keep a lesson saved and return to its card when it is completed from the list", () => {
    const page = openReadLater("start");
    fireEvent.click(
      page.card("はじめに").getByRole("button", { name: "読む" })
    );
    page.press("完了");

    expect([
      focused(),
      page.card("はじめに").queryByRole("button", savedButton) === null,
      page.savedProgress(),
    ]).toStrictEqual([
      ["読む", "start-card-start"],
      false,
      textOf({ start: "done" }),
    ]);
  });

  it("should save a lesson from its card, and offer that on no ToDo's, when a choice leads to both", () => {
    const page = openGuide("何かを作ってみたい");
    page.pressOn("目的駆動", "あとで読む");
    const cards = page
      .getAllByRole("listitem")
      .filter((item) => item.querySelector("[data-start-action]"));

    expect(
      cards.map((card) => [
        within(card).getByRole("heading").textContent,
        within(card)
          .queryByRole("button", { name: "あとで読む" })
          ?.getAttribute("aria-pressed"),
      ])
    ).toStrictEqual([
      ["目的駆動", "true"],
      ["個人開発・プロダクト開発", "false"],
      ["プロトタイプを作る", undefined],
    ]);
  });
});

const importPage = () => import("./roadmap-page.tsx");

/**
 * The page from modules of its own, for a first visit: a page keeps that the
 * tour was seen for the rest of the visit.
 */
const loadFirstVisit = () => {
  vi.resetModules();
  return importPage();
};

describe("the hint to the guide", () => {
  const HINT = "何から始めるか迷ったら、ここから選べます。";

  it("should come once the first tour is over and go when an item is opened", () =>
    loadFirstVisit().then((firstVisit) => {
      standInForDialog();
      const page = openPage({}, [], firstVisit.RoadmapPage);
      const duringTour = page.queryByText(HINT);
      page.press("スキップ");
      const afterTour = page.queryByText(HINT)?.textContent;
      page.openBox("start");

      expect([duringTour, afterTour, page.queryByText(HINT)]).toStrictEqual([
        null,
        HINT,
        null,
      ]);
    }));

  it("should stay away when a reader who has seen the tour replays it", () => {
    standInForDialog();
    const page = openPage({});
    page.press("使い方");
    page.press("スキップ");

    expect(page.queryByText(HINT)).toBeNull();
  });
});

const numbersIn = (text: string | null | undefined): readonly number[] =>
  (text?.match(/-?[\d.]+(?:e-?\d+)?/gu) ?? []).map(Number);

/**
 * The view the map shows on `LARGE_SCREEN`: the one its lowest layer is drawn
 * at, moved and scaled by the box that holds the drawing.
 */
const shownViewOf = (container: HTMLElement) => {
  const plane = container.querySelector<HTMLElement>("[data-map-plane]");
  const layer = plane?.querySelector("svg");
  const [left = 0, top = 0, width = 1, height = 1] = numbersIn(
    layer?.getAttribute("viewBox")
  );
  const [x = 0, y = 0, scale = 1] = numbersIn(
    layer?.querySelector("g")?.getAttribute("transform")
  );
  const boxOf = (part: string) =>
    numbersIn(plane?.style.getPropertyValue(`--map-box-${part}`))[0] ?? 0;
  const pixels = pixelsPerUnit(
    {
      height: height / MAP_OVERSCAN,
      width: width / MAP_OVERSCAN,
      x: left,
      y: top,
    },
    LARGE_SCREEN
  );
  const boxScale = boxOf("scale");
  const along = (drawn: number, moved: number, centre: number) =>
    Math.round(moved / pixels + boxScale * drawn + (1 - boxScale) * centre);
  return [
    (scale * boxScale).toFixed(4),
    along(x, boxOf("x"), left + width / 2),
    along(y, boxOf("y"), top + height / 2),
  ].join(" ");
};

/** Holds each animation frame until `run` plays them all, and every one they ask for, to the end. */
const holdFrames = () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((frame) =>
    frames.push(frame)
  );
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => {
    frames[id - 1] = () => {};
  });
  const clock = { played: 0 };
  const playRest = (): void => {
    const frame = frames[clock.played];
    if (frame !== undefined) {
      clock.played += 1;
      frame(clock.played * 100);
      playRest();
    }
  };
  return {
    run: () => {
      act(playRest);
    },
  };
};

/** Gives the page view transitions that wait for `run` before they change it, in the order they were asked for. */
const holdTransitions = () => {
  const held: (() => void)[] = [];
  const runRest = (): void => {
    const update = held.shift();
    if (update !== undefined) {
      update();
      runRest();
    }
  };
  Object.defineProperty(document, "startViewTransition", {
    configurable: true,
    value: (update: () => void) => {
      held.push(update);
      return {
        finished: {
          finally: (settle: () => void) => {
            settle();
          },
        },
      };
    },
  });
  onTestFinished(() => {
    Reflect.deleteProperty(document, "startViewTransition");
  });
  return {
    run: () => {
      act(runRest);
    },
  };
};

/** `openPage`, with what tells where the reader is on it and what takes them along related items. */
const openTrailPage = (progress: Saved = {}) => {
  const page = openPage(progress);
  const related = (id: string) =>
    page.container.querySelector<HTMLElement>(`[data-related-id="${id}"]`);
  const place = () => ({
    focused: page.container.querySelector<HTMLElement>(
      "[data-related-id]:focus"
    )?.dataset.relatedId,
    lesson: page.container.querySelector("[data-lesson-place]")?.textContent,
    selected: page.container.querySelector<SVGElement>(
      '[data-box-key][data-selected="true"]'
    )?.dataset.boxKey,
    view: shownViewOf(page.container),
  });
  return {
    ...page,
    back: () =>
      page
        .queryAllByRole("button", { name: /に戻る$/u })
        .map((button) => button.textContent),
    follow: (id: string) => {
      fireEvent.click(related(id) ?? page.container);
    },
    place,
    related,
  };
};

describe("the map zoomed out until it leaves deep boxes out", () => {
  it("should draw the box of an item picked in the search when the zoom had left it out", () => {
    standInForDialog();
    vi.useFakeTimers();
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const page = openTrailPage();
    const isDrawn = () =>
      page.container.querySelector('[data-box-key="lf-unequal-start"]') !==
      null;
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 1280, 800)
    );
    page.press("縮小");
    act(() => {
      vi.advanceTimersByTime(VIEW_SETTLE_MS);
    });
    const before = isDrawn();
    fireEvent.keyDown(window, { key: "/" });
    const field = page.getByRole("combobox", { name: "ノードを探す" });
    fireEvent.change(field, {
      target: { value: "成長できる環境は平等ではない" },
    });
    fireEvent.keyDown(field, { key: "Enter" });

    expect([before, isDrawn(), page.place().selected]).toStrictEqual([
      false,
      true,
      "lf-unequal-start",
    ]);
  });
});

describe("an item with related items", () => {
  it("should list each related item by its title when its details are open", () => {
    const page = openTrailPage();
    page.openBox("tm-fe-sharing");

    const list = within(page.getByRole("region", { name: "関連する話" }));

    expect(
      ["共通化の前提は変わる", "ソフトウェア設計"].map((name) =>
        list.getAllByRole("button").indexOf(list.getByRole("button", { name }))
      )
    ).toStrictEqual([0, 1]);
  });

  it("should describe a related item by where it stands and why it is related when it is reached", () => {
    const page = openTrailPage();
    page.openBox("tm-fe-sharing");

    expect(page.related("tc-design")).toHaveAccessibleDescription(
      "技術を学ぶ › 共通技術 重複削減の話から、責務や変更の境界をどう設計するかにつながります。"
    );
  });

  it("should show no related items when the item has none", () => {
    const page = openTrailPage();
    page.openBox("start");

    expect(page.queryByRole("region", { name: "関連する話" })).toBeNull();
  });

  it("should go back through each item to where the reader was, one at a time, when they followed two in a row", () => {
    const page = openTrailPage();
    page.openBox("tm-be-unknown-outcome");
    fireEvent.keyDown(window, { key: "+" });
    const first = page.place();
    page.follow("tm-in-fail-small");
    const second = page.place();
    page.follow("tm-em-safe-updates");
    const third = page.place();
    page.press("「小さく失敗する」に戻る");
    const backOnSecond = page.place();
    page.press("「失敗したとは限らない」に戻る");

    expect({
      back: page.back(),
      backOnFirst: page.place(),
      backOnSecond,
      movedMap: new Set([first, second, third].map(({ view }) => view)).size,
      saved: page.savedProgress(),
    }).toStrictEqual({
      back: [],
      backOnFirst: { ...first, focused: "tm-in-fail-small" },
      backOnSecond: { ...second, focused: "tm-em-safe-updates" },
      movedMap: 3,
      saved: "{}",
    });
  });

  it("should go back to where the map was heading when the reader followed an item before the map had stopped", () => {
    const frames = holdFrames();
    const page = openTrailPage();
    fireEvent.pointerDown(window);
    page.openBox("tm-be-unknown-outcome");
    frames.run();
    const { view: arrived } = page.place();
    page.openBox("start");
    frames.run();
    page.openBox("tm-be-unknown-outcome");
    page.follow("tm-in-fail-small");
    frames.run();
    page.press("「失敗したとは限らない」に戻る");
    frames.run();

    expect(page.place().view).toBe(arrived);
  });

  it.each<readonly [string, (page: ReturnType<typeof openTrailPage>) => void]>([
    [
      "picks another item on the map",
      (page) => {
        page.openBox("start");
      },
    ],
    [
      "picks another item in the search",
      (page) => {
        fireEvent.keyDown(window, { key: "/" });
        const field = page.getByRole("combobox", { name: "ノードを探す" });
        fireEvent.change(field, { target: { value: "はじめに" } });
        fireEvent.keyDown(field, { key: "Enter" });
      },
    ],
  ])("should offer no way back when the reader %s", (_case, pick) => {
    standInForDialog();
    const page = openTrailPage();
    page.openBox("tm-be-unknown-outcome");
    page.follow("tm-in-fail-small");
    const before = page.back();
    pick(page);

    expect([before, page.back(), page.place().selected]).toStrictEqual([
      ["「失敗したとは限らない」に戻る"],
      [],
      "start",
    ]);
  });
});

describe("the end of a lesson with related items", () => {
  it("should offer them on the last line alone, and bring the reader back to that line when they follow one", () => {
    const page = openTrailPage();
    page.openBox("te-works");
    const before = page.place();
    page.press("先に読む");
    const onFirstLine = page.related("lf-unequal-start");
    page.readToEnd();
    const { lesson } = page.place();
    page.follow("lf-unequal-start");
    const followed = page.place();
    page.press("「他者の成果に触れる」に戻る");
    const back = page.place();
    page.press("閉じる");

    expect({
      back,
      followed: [followed.lesson, followed.selected],
      onFirstLine,
      saved: page.savedProgress(),
    }).toStrictEqual({
      back: { ...before, focused: "lf-unequal-start", lesson },
      followed: [undefined, "lf-unequal-start"],
      onFirstLine: null,
      saved: "{}",
    });
  });

  it("should bring the reader back to the whole text when they followed one from it", () => {
    const page = openTrailPage();
    page.openBox("te-works");
    page.press("先に読む");
    fireEvent.click(
      page.getAllByRole("button", { name: "全文" })[0] ?? page.container
    );
    page.follow("lf-unequal-start");
    page.press("「他者の成果に触れる」に戻る");

    expect([
      page.queryByRole("region", { name: "話の全文" }) === null,
      page.place().focused,
    ]).toStrictEqual([false, "lf-unequal-start"]);
  });

  it("should keep the lesson one that counts, without completing it, when the reader comes back to it", () => {
    const before = { "tech-explore": "done" } satisfies Saved;
    const page = openTrailPage(before);
    page.openBox("te-works");
    page.press("はじめる");
    page.readToEnd();
    page.follow("lf-unequal-start");
    page.press("「他者の成果に触れる」に戻る");
    const back = page.savedProgress();
    page.press("完了");

    expect([back, page.savedProgress()]).toStrictEqual([
      textOf({ ...before, "te-works": "doing" }),
      textOf({ ...before, "te-works": "done" }),
    ]);
  });

  it("should stay closed with the map in place when the reader closes the details before the page goes back to the lesson", () => {
    const page = openTrailPage();
    page.openBox("te-works");
    page.press("先に読む");
    page.readToEnd();
    page.follow("lf-unequal-start");
    const { view } = page.place();
    const transitions = holdTransitions();
    fireEvent.pointerDown(window);
    page.press("「他者の成果に触れる」に戻る");
    fireEvent.keyDown(window, { key: "Escape" });
    transitions.run();
    const after = page.place();
    page.openBox("te-works");
    page.press("先に読む");
    transitions.run();
    page.press("閉じる");
    transitions.run();

    expect([after.lesson, after.selected, after.view]).toStrictEqual([
      undefined,
      undefined,
      view,
    ]);
  });

  it("should bring the reader back to the card they read the lesson from when they followed an item from it", () => {
    const page = openGuide("AIをどう使えばいいか知りたい");
    page.pressOn("AIを用いた学習", "先に読む");
    page.readToEnd();
    fireEvent.click(
      page.container.querySelector('[data-related-id="te-start-being-bad"]') ??
        page.container
    );
    const isGuideAway = page.queryByRole("dialog") === null;
    page.press("「AIを用いた学習」に戻る");
    page.press("閉じる");
    const onCard = focused();
    page.press("閉じる");

    expect([
      isGuideAway,
      onCard,
      page.queryByRole("heading", { level: 2 }),
      page.savedProgress(),
    ]).toStrictEqual([
      true,
      ["先に読む", "start-card-ai-learning"],
      null,
      "{}",
    ]);
  });

  it("should show on the map that the lesson is done when it is completed before the page moves to the item followed from it", () => {
    const page = openGuide("AIをどう使えばいいか知りたい", {
      "tech-ai": "done",
    });
    page.pressOn("AIを用いた学習", "読む");
    page.readToEnd();
    const frames = holdFrames();
    const transitions = holdTransitions();
    fireEvent.pointerDown(window);
    fireEvent.click(
      page.container.querySelector('[data-related-id="te-start-being-bad"]') ??
        page.container
    );
    page.press("完了");
    const part = () => page.box("ai-learning").dataset.celebration;
    const waiting = part();
    transitions.run();
    frames.run();

    expect([waiting, part()]).toStrictEqual(["awaitBurst", "burst"]);
  });

  it("should move focus to 「前へ」 when it is pressed with focus on a related item", () => {
    const page = openTrailPage();
    page.openBox("te-works");
    page.press("先に読む");
    page.readToEnd();
    const item = page.related("lf-unequal-start");
    item?.focus();
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    const focusedText = document.activeElement?.textContent;
    const onLineBefore = page.related("lf-unequal-start");
    page.press("次へ");
    page.press("閉じる");

    expect([focusedText, onLineBefore]).toStrictEqual(["前へ", null]);
  });
});
