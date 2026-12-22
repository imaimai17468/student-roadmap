import { fireEvent, within } from "@testing-library/react";
import { describe, expect, it, onTestFinished, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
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

/** The storage of a device that has seen the tour, which this page and its other tabs save to. */
const openDevice = (progress: Saved) => {
  const saved = new Map([[TOUR_SEEN_STORAGE_KEY, "seen"]]);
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
 * The page on a device whose saved progress is `progress`, used from the
 * keyboard, so nothing on it waits for an animation.
 */
const openPage = (progress: Saved) => {
  giveElementsScrollTo();
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
    LARGE_SCREEN
  );
  const device = openDevice(progress);
  const page = render(
    <TooltipProvider>
      <RoadmapPage />
    </TooltipProvider>
  );
  fireEvent.keyDown(window, { key: "Tab" });
  const press = (name: string) =>
    fireEvent.click(page.getByRole("button", { name }));
  const box = (key: string) =>
    page.container.querySelector(`[data-box-key="${key}"]`) ?? page.container;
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
