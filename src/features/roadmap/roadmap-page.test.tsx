import { fireEvent, within } from "@testing-library/react";
import { describe, expect, it, onTestFinished, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { standInForDialog } from "@/shared/testing/stand-in-for-dialog";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { PROGRESS_STORAGE_KEY } from "./progress-store.ts";
import { encodeProgress } from "./progress.ts";
import { RoadmapPage } from "./roadmap-page.tsx";
import { TOUR_SEEN_STORAGE_KEY } from "./tour-seen-store.ts";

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
  const saved = new Map(entries);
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
      page.press("地図を自由に見る");

      expect([underGuide, part()]).toStrictEqual(["awaitBurst", "burst"]);
    }
  );

  it("should leave the open item and the progress as they were and focus its button when it is closed after a choice", () => {
    standInForDialog();
    const page = openPage({});
    page.openBox("start");
    page.press("どこから始める？");
    page.press("何かを作ってみたい");
    page.press("地図を自由に見る");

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

  it("should say what reading ahead means on the button that does when a theme holds a locked lesson", () => {
    const page = openGuide("テーマで読む");
    page.press("役に立つことだけが価値か");

    expect(
      within(
        page.getByRole("listitem", { name: "エンジニアにならなくてもいい" })
      ).getByRole("button", { name: "先に読む" })
    ).toHaveAccessibleDescription(
      "エンジニアにならなくてもいい 先に読めます。進捗を記録するには前の項目を完了してください。"
    );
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
