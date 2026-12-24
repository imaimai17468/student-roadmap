import { act, fireEvent, waitFor, within } from "@testing-library/react";
import { SharedContext } from "@void/react";
import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, onTestFinished, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { standInForDialog } from "@/shared/testing/stand-in-for-dialog";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { ACCOUNT_COPY } from "./account.content.ts";
import { GOAL_PARTS, START_CHOICES } from "./goals.content.ts";
import {
  MAP_OVERSCAN,
  VIEW_SETTLE_MS,
  GLIDE_DURATION,
  LONGEST_GLIDE_FRAME,
} from "./map.tuning.ts";
import type { Opening } from "./opening.ts";
import { MAP_OPENING } from "./opening.ts";
import { PROGRESS_STORAGE_KEY } from "./progress-store.ts";
import { encodeProgress } from "./progress.ts";
import { READ_LATER_STORAGE_KEY } from "./read-later-store.ts";
import { encodeReadLater } from "./read-later.ts";
import { READING_PLACE_STORAGE_KEY } from "./reading-place-store.ts";
import { RoadmapPage } from "./roadmap-page.tsx";
import { NODES } from "./roadmap.content.ts";
import { START_LESSON_LINES } from "./start-lesson.content.ts";
import { TOUR_SEEN_STORAGE_KEY } from "./tour-seen-store.ts";
import { TOUR_STEPS } from "./tour.content.ts";
import { pixelsPerUnit } from "./viewport.ts";

/** A screen large enough for the map to open showing the whole of it, where jsdom measures none. */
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

const TITLES = new Map(NODES.map((node) => [node.id, node.title]));

/** The choices that are goals themselves, read from the data so a test holds whatever they are. */
const GOALS = START_CHOICES.filter((choice) => choice.kind === "goal");

const [GOAL_ALONE = ""] = GOALS.map(({ label }) => label);

/** The first goal inside a group: the buttons that lead to it and back from it, an item at its core, and its lessons in the order they are listed. */
const [
  GROUPED = { chooseAgain: "", group: "", item: "", label: "", lessons: [] },
] = START_CHOICES.filter((choice) => choice.kind === "group").flatMap(
  ({ chooseAgain, goals, label: group }) =>
    goals.map(({ itemIds, label }) => ({
      chooseAgain,
      group,
      item: itemIds.core?.at(1) ?? "",
      label,
      lessons: GOAL_PARTS.flatMap(({ part }) => itemIds[part] ?? []).filter(
        (id) => NODES.find((node) => node.id === id)?.mode.kind === "dialog"
      ),
    }))
);

const GROUPED_ITEM_TITLE = TITLES.get(GROUPED.item) ?? "";

const SITE = "いまいまいのエンジニアになるには";

const START_LINES = START_LESSON_LINES.length;

const idOfKind = (kind: "progress" | "reflection") =>
  NODES.find((node) => node.mode.kind === kind)?.id ?? "";

const STEP_ID = idOfKind("progress");

const REFLECTION_ID = idOfKind("reflection");

/** A clipboard that takes every text, recording each one. */
const holdClipboard = () => {
  const writeText = vi
    .fn<(text: string) => Promise<void>>()
    .mockResolvedValue();
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  onTestFinished(() => {
    Reflect.deleteProperty(navigator, "clipboard");
  });
  return writeText;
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
  return {
    saveProgress,
    savedPlace: () => saved.get(READING_PLACE_STORAGE_KEY),
    savedProgress: () => saved.get(PROGRESS_STORAGE_KEY),
  };
};

/** Who is signed in, as every page is handed it. */
interface SharedData {
  readonly currentUser: {
    readonly avatarUrl: null;
    readonly email: string;
    readonly id: string;
    readonly name: string;
  } | null;
}

const SIGNED_OUT: SharedData = { currentUser: null };

const SIGNED_IN: SharedData = {
  currentUser: {
    avatarUrl: null,
    email: "reader@example.com",
    id: "reader",
    name: "Reader",
  },
};

/** What the page is drawn inside: who is signed in, and the tooltips its buttons open. */
const PageFrame = ({
  children,
  shared = SIGNED_OUT,
}: {
  readonly children: ReactNode;
  readonly shared?: SharedData;
}) => (
  <SharedContext value={{ ...shared }}>
    <TooltipProvider>{children}</TooltipProvider>
  </SharedContext>
);

/**
 * The page on a device whose saved progress is `progress`, one that has seen
 * the tour unless `entries` says otherwise, used from the keyboard, so nothing
 * on it waits for an animation.
 */
const openPage = (
  progress: Saved,
  entries = TOUR_SEEN,
  Page: (props: { readonly opening?: Opening }) => ReactNode = RoadmapPage,
  screen: DOMRect = LARGE_SCREEN,
  opening: Opening = MAP_OPENING,
  shared: SharedData = SIGNED_OUT
) => {
  giveElementsScrollTo();
  onTestFinished(() => {
    window.history.replaceState(null, "", "/");
  });
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(screen);
  const device = openDevice(progress, entries);
  const page = render(
    <PageFrame shared={shared}>
      <Page opening={opening} />
    </PageFrame>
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

/** How many lines the map draws solid. */
const countSolidLines = (container: HTMLElement) =>
  container.querySelectorAll('[data-edge-coat="ink"][data-look="solid"]')
    .length;

/** The page as an address that opens `opening` starts it. */
const openLink = (
  opening: Opening,
  progress: Saved = {},
  entries: readonly (readonly [string, string])[] = []
) => openPage(progress, entries, () => <RoadmapPage opening={opening} />);

const LINKED_SLIDE: Opening = { id: "start", kind: "slide", place: 3 };

const slidePlaceOf = ({ container }: { readonly container: HTMLElement }) =>
  container.querySelector("[data-lesson-place]")?.textContent;

/** Completes the lesson of the open item, which forgets the place a test before left in it. */
const forgetPlace = ({ press }: Pick<ReturnType<typeof openPage>, "press">) => {
  press("はじめる");
  press("完了");
};

const pointerAt = (clientX: number) => ({ clientX, clientY: 0, pointerId: 1 });

const addressShown = () => [window.location.pathname, document.title];

/** The bytes of a page Google's crawler reads before it stops. */
const CRAWLED_BYTES = 2_000_000;

/** The page as the server sends it, before the browser has measured the screen. */
const serverPage = () =>
  renderToString(
    <PageFrame>
      <RoadmapPage opening={LINKED_SLIDE} />
    </PageFrame>
  );

describe("the page a search engine reads", () => {
  it("should end before the crawler stops reading when it opens on a lesson", () => {
    expect(new TextEncoder().encode(serverPage()).length).toBeLessThan(
      CRAWLED_BYTES
    );
  });

  it("should show every line of the map in one path when the browser has not measured the screen yet", () => {
    const page = new DOMParser().parseFromString(serverPage(), "text/html");

    expect(
      [...page.querySelectorAll("[data-map-edge]")].map((line) =>
        line.getAttribute("d")?.startsWith("M")
      )
    ).toStrictEqual([true]);
  });
});

/** The page of a reader signed in to an account whose saved progress is `account`, with the requests it makes. */
const openLinkedPage = (progress: Saved, account: Saved) => {
  const request = vi.spyOn(globalThis, "fetch").mockResolvedValue(
    Response.json({
      account: "reader",
      progress: textOf(account),
      readLater: "{}",
    })
  );
  const page = openPage(
    progress,
    TOUR_SEEN,
    RoadmapPage,
    LARGE_SCREEN,
    MAP_OPENING,
    SIGNED_IN
  );
  return { ...page, request };
};

/** What the tour says at each step, from the first to the last. */
const tourTexts = (open: () => ReturnType<typeof openPage>) => {
  standInForDialog();
  const page = open();
  page.press("使い方");
  const text = () =>
    page.container.querySelector("[data-map-tour-text]")?.textContent;
  const count = Number(
    page.container
      .querySelector("[data-map-tour-count]")
      ?.textContent.split(" / ")[1]
  );
  return Array.from({ length: count }, (_, index) => {
    const shown = text();
    if (index < count - 1) {
      page.press("次へ");
    }
    return shown;
  });
};

describe("the account button", () => {
  it("should stand last in the map's controls when the map is shown", () => {
    const page = openPage({});

    expect(
      [...page.container.querySelectorAll("[data-map-controls] button")].at(-1)
        ?.ariaLabel
    ).toBe(ACCOUNT_COPY.link);
  });

  it("should open the account's menu in place of linking when an account is linked", () => {
    const page = openLinkedPage({}, {});

    expect([
      page.queryByRole("button", { name: ACCOUNT_COPY.link }),
      page.getByRole("button", { name: ACCOUNT_COPY.menu }).textContent,
    ]).toStrictEqual([null, "R"]);
  });
});

/** Moves the tour on to its last step. */
const pressToLastStep = (page: ReturnType<typeof openPage>) => {
  page.press("次へ");
  page.press("次へ");
  page.press("次へ");
  page.press("次へ");
  page.press("次へ");
  page.press("次へ");
};

describe("the map tour's steps", () => {
  it("should explain the map, then its ways to an item from the top, and see the reader off when the tour is replayed", () => {
    expect(tourTexts(() => openPage({}))).toStrictEqual([
      "線は、項目のつながりとおすすめの順番です。どの項目からでも始められます。",
      "項目によっては、案内役と話しながら学べます。",
      "そのほかの項目は、開いて進み具合をつけられます。",
      "「あとで読む」に保存した文章は、メニューのしおりのボタンから開けます。",
      "看板のボタンからは、やりたいことに合わせて項目を探せます。",
      "虫めがねのボタンからは、言葉で項目を検索できます。",
      "案内は以上です。気になる項目から、自由に始めてください。いってらっしゃい！",
    ]);
  });

  it("should light up items on the map, then each button in turn, then nothing when it moves on", () => {
    standInForDialog();
    const page = openPage({});
    page.press("使い方");
    const lit = () => [
      page.container.querySelector<HTMLElement>("[data-map-tour-spot]")?.dataset
        .mapTourSpot,
      page.container.querySelectorAll('[data-map-part="tour-hole"]').length,
    ];
    const shown = TOUR_STEPS.map((_, index) => {
      if (index > 0) {
        page.press("次へ");
      }
      return lit();
    });

    expect(shown).toStrictEqual([
      ["items", 1],
      ["items", 1],
      ["items", 1],
      ["readLater", 0],
      ["guide", 0],
      ["search", 0],
      ["farewell", 0],
    ]);
  });
});

describe("the saves of a linked account", () => {
  it("should ask the server for nothing when no account is linked", () => {
    const request = vi.spyOn(globalThis, "fetch");
    openPage({ [STEP_ID]: "doing" });

    expect(request).not.toHaveBeenCalled();
  });

  it("should put what the account holds on this device when the page opens", () => {
    const page = openLinkedPage({}, { [STEP_ID]: "done" });

    return waitFor(() => {
      expect([
        page.request.mock.calls.map(([address]) => address),
        page.savedProgress(),
      ]).toStrictEqual([["/api/saves"], textOf({ [STEP_ID]: "done" })]);
    });
  });
});

describe("a link to an item", () => {
  it("should show the item's details with focus on their heading, and no tour, when a new reader opens it", () => {
    const page = openLink({ id: "start", kind: "item" });

    expect({
      focused: document.activeElement?.textContent,
      path: window.location.pathname,
      tour: page.container.querySelector("[data-map-tour]"),
    }).toStrictEqual({ focused: "はじめに", path: "/items/start", tour: null });
  });

  it("should follow what is open in the address and the tab's title, and add nothing to the history, when the reader moves", () => {
    const page = openPage({});
    const entries = window.history.length;
    page.openBox("start");
    forgetPlace(page);
    const item = addressShown();
    page.press("はじめる");
    page.press("次へ");
    const slide = addressShown();
    page.press("メニューに戻る");
    const back = addressShown();
    page.press("詳細を閉じる");

    expect({
      added: window.history.length - entries,
      seen: [item, slide, back, addressShown()],
    }).toStrictEqual({
      added: 0,
      seen: [
        ["/items/start", `はじめに | ${SITE}`],
        ["/items/start/2", `はじめに（2 / ${START_LINES}） | ${SITE}`],
        ["/items/start", `はじめに | ${SITE}`],
        ["/", SITE],
      ],
    });
  });

  it("should leave opening a new tab to the browser, and open the item itself otherwise, when a box is clicked", () => {
    const page = openPage({});
    const box = page.box("start");

    expect({
      href: box.getAttribute("href"),
      modified: [
        { metaKey: true },
        { ctrlKey: true },
        { shiftKey: true },
        { altKey: true },
      ].map((modifier) => fireEvent.click(box, modifier)),
      panel: page.container.querySelector<HTMLElement>("[data-detail-panel]")
        ?.dataset.detailPanel,
      plain: fireEvent.click(box),
    }).toStrictEqual({
      href: "/items/start",
      modified: [true, true, true, true],
      panel: "closed",
      plain: false,
    });
  });

  it("should open nothing, not even in a new tab, when the click ends a drag of the map", () => {
    const page = openPage({});
    const box = page.box("start");
    fireEvent.pointerDown(box, pointerAt(0));
    fireEvent.pointerMove(box, pointerAt(200));
    fireEvent.pointerUp(box, pointerAt(200));

    expect({
      isLeftToBrowser: fireEvent.click(box, { metaKey: true }),
      path: window.location.pathname,
    }).toStrictEqual({ isLeftToBrowser: false, path: "/" });
  });

  it.each([["start"], [STEP_ID], [REFLECTION_ID]])(
    "should copy the item's link and say so when it is shared from the details of %s",
    (id) => {
      const copied = holdClipboard();
      const page = openLink({ id, kind: "item" });
      page.press("共有");

      return vi.waitFor(() => {
        expect({
          copied: copied.mock.calls,
          said: page.queryAllByRole("button", { name: "コピーしました" })
            .length,
        }).toStrictEqual({
          copied: [[`${window.location.origin}/items/${id}`]],
          said: 1,
        });
      });
    }
  );
});

describe("a link to a slide", () => {
  it("should open the slide and change neither the progress nor the kept place when it is only opened and left", () => {
    const earlier = openPage({});
    earlier.openBox("tm-frontend");
    forgetPlace(earlier);
    earlier.press("はじめる");
    earlier.press("次へ");
    earlier.unmount();
    const kept = '{"tm-frontend":2}';
    const page = openLink({ id: "tm-frontend", kind: "slide", place: 3 }, {}, [
      [READING_PLACE_STORAGE_KEY, kept],
    ]);
    const opened = slidePlaceOf(page);
    page.press("メニューに戻る");
    const left = { place: page.savedPlace(), progress: page.savedProgress() };
    page.press("はじめる");

    expect({ left, opened, resumed: slidePlaceOf(page) }).toStrictEqual({
      left: { place: kept, progress: textOf({}) },
      opened: "3 / 9",
      resumed: "2 / 9",
    });
  });

  it.each([
    ["次へ", 4],
    ["前へ", 2],
  ])(
    "should record the lesson and the place when %s is pressed",
    (step, place) => {
      const page = openLink(LINKED_SLIDE, {}, [
        [READING_PLACE_STORAGE_KEY, "{}"],
      ]);
      page.press(step);

      expect({
        place: page.savedPlace(),
        progress: page.savedProgress(),
      }).toStrictEqual({
        place: `{"start":${place}}`,
        progress: textOf({ start: "doing" }),
      });
    }
  );

  it("should record the lesson as done when it is completed", () => {
    const page = openLink(LINKED_SLIDE);
    page.press("完了");

    expect(page.savedProgress()).toBe(textOf({ start: "done" }));
  });

  it("should keep a lesson done when the reader moves in it", () => {
    const page = openLink(LINKED_SLIDE, { start: "done" });
    page.press("次へ");

    expect(page.savedProgress()).toBe(textOf({ start: "done" }));
  });
});

/** Lets the browser make addresses for files, which jsdom cannot. */
const giveFilesAddresses = () => {
  Object.assign(URL, {
    createObjectURL: () => "blob:slide",
    revokeObjectURL: () => false,
  });
  onTestFinished(() => {
    Reflect.deleteProperty(URL, "createObjectURL");
    Reflect.deleteProperty(URL, "revokeObjectURL");
  });
};

/** How long the picture may take to show on a busy machine that draws the whole map around it. */
const PICTURE_WAIT = { timeout: 15_000 };

/** Opens the dialog that shares the linked slide, in a browser that fetches its picture. */
const openShare = () => {
  standInForDialog();
  const drawn = vi
    .spyOn(globalThis, "fetch")
    .mockResolvedValue(
      new Response("drawn", { headers: { "Content-Type": "image/png" } })
    );
  giveFilesAddresses();
  const copied = holdClipboard();
  const page = openLink(LINKED_SLIDE);
  // Pressed outside `act`, which would hold back what waits for the picture.
  page.getByRole("button", { name: "共有" }).click();
  return page
    .findByRole("img", { name: `はじめに（3 / ${START_LINES}）` }, PICTURE_WAIT)
    .then((image) => ({ copied, drawn, image, page }));
};

describe("sharing a slide", () => {
  it("should show the slide's picture, asked for once, and offer to save it when it has come", () =>
    openShare().then(({ drawn, image, page }) => {
      expect({
        asked: drawn.mock.calls,
        saved: page
          .getByRole("link", { name: "画像を保存" })
          .getAttribute("download"),
        shown: image.getAttribute("src"),
      }).toStrictEqual({
        asked: [["/og/items/start/3"]],
        saved: "start-3.png",
        shown: "blob:slide",
      });
    }));

  it("should say the picture is being made when it has not come yet", () => {
    standInForDialog();
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(new ReadableStream())
    );
    const page = openLink(LINKED_SLIDE);
    page.press("共有");

    expect(
      page.getByText("画像を用意しています").closest("output")
    ).toBeInTheDocument();
  });

  it("should copy the slide's link when it is asked for", () =>
    openShare().then(({ copied, page }) => {
      page.press("リンクをコピー");

      expect(copied.mock.calls).toStrictEqual([
        [`${window.location.origin}/items/start/3`],
      ]);
    }));

  it("should close and leave the lesson open on its slide when Escape is pressed and the dialog asks to close", () =>
    openShare().then(({ page }) => {
      fireEvent.keyDown(page.getByRole("dialog"), { key: "Escape" });
      const kept = page.queryAllByRole("dialog").length;
      page.press("閉じる");

      expect({
        closed: page.queryAllByRole("dialog").length,
        kept,
        place: slidePlaceOf(page),
      }).toStrictEqual({ closed: 0, kept: 1, place: `3 / ${START_LINES}` });
    }));
});

describe("an item before which nothing is done", () => {
  it.each<readonly [string, string]>([
    ["start", "start"],
    ["tm-fe-a11y", "tm-fe-a11y"],
    ["tm-fe-a11y", "tm-fe-a11y@tm-uiux"],
    ["tm-fe-a11y-wcag", "tm-fe-a11y-wcag"],
  ])(
    "should start %s and complete it when its lesson is opened from %s",
    (id, key) => {
      const page = openPage({});
      page.openBox(key);
      page.press("はじめる");
      const started = page.savedProgress();
      page.press("完了");

      expect({
        completed: page.savedProgress(),
        focused: document.activeElement?.textContent,
        isDone: page.box(key).getAttribute("aria-label")?.includes("完了"),
        started,
      }).toStrictEqual({
        completed: textOf({ [id]: "done" }),
        focused: "はじめる",
        isDone: true,
        started: textOf({ [id]: "doing" }),
      });
    }
  );

  it("should move to the next line of its lesson and back when → and ← are pressed", () => {
    const page = openPage({});
    page.openBox("start");
    page.press("はじめる");
    const place = () =>
      page.container.querySelector("[data-lesson-place]")?.textContent;
    fireEvent.keyDown(window, { key: "ArrowRight" });
    const afterNext = place();
    fireEvent.keyDown(window, { key: "ArrowLeft" });

    expect([afterNext, place()]).toStrictEqual([
      expect.stringMatching(/^2 \//u),
      expect.stringMatching(/^1 \//u),
    ]);
  });

  it("should save the status of a step when it is picked from its details", () => {
    const page = openPage({});
    page.openBox("tp-product-requirements");
    fireEvent.click(page.getByRole("radio", { name: "完了" }));

    expect(page.savedProgress()).toBe(
      textOf({ "tp-product-requirements": "done" })
    );
  });

  it("should save that a reflection item was touched when it is marked from its details", () => {
    const page = openPage({});
    page.openBox("lf-strengths-weaknesses");
    fireEvent.click(page.getByRole("radio", { name: "触れた・考えた" }));

    expect(page.savedProgress()).toBe('{"lf-strengths-weaknesses":"touched"}');
  });
});

describe("the lines of the map", () => {
  it.each<readonly [string, Saved, number]>([
    ["draw none solid", {}, 0],
    ["draw the ones to the six tracks solid", { start: "done" }, 6],
    ["draw none solid", { start: "doing" }, 0],
  ])("should %s when the saved progress is %o", (_look, progress, count) => {
    expect(countSolidLines(openPage(progress).container)).toBe(count);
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
  return page;
};

/** Presses the map's button for the lessons saved to read later, which are `count`. */
const pressSaved = (page: ReturnType<typeof openPage>, count: number) => {
  page.press(`あとで読む ${count}件`);
};

/** The page on a device that saved the lessons `ids` to read later, with their list open. */
const openReadLater = (...ids: readonly string[]) => {
  standInForDialog();
  const page = openPage({}, [
    ...TOUR_SEEN,
    [READ_LATER_STORAGE_KEY, encodeReadLater(ids)],
  ]);
  pressSaved(page, ids.length);
  const card = (name: string) => within(page.getByRole("listitem", { name }));
  return {
    ...page,
    card,
    pressOn: (title: string, name: string) =>
      fireEvent.click(card(title).getByRole("button", { name })),
    titles: () =>
      within(page.getByRole("dialog"))
        .queryAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    toggle: (name: string) =>
      fireEvent.click(card(name).getByRole("button", { name: "あとで読む" })),
  };
};

/** The control that has focus, by its name and what describes it. */
const focused = () => [
  document.activeElement?.textContent,
  document.activeElement?.getAttribute("aria-describedby")?.split(" ")[0],
];

const CHOICE_LABELS = START_CHOICES.map(({ label }) => label);

/** The words on the buttons of the guide, in order, the one that closes it first. */
const waysIn = (page: ReturnType<typeof openPage>) =>
  within(page.getByRole("dialog"))
    .getAllByRole("button")
    .map((button) => button.textContent);

describe("the guide to where to start", () => {
  it("should offer a side trip before the choices, with focus on the first choice, when it opens", () => {
    standInForDialog();
    const page = openPage({});
    page.press("どこから始める？");

    expect([waysIn(page), document.activeElement?.textContent]).toStrictEqual([
      ["", "寄り道する", ...CHOICE_LABELS],
      CHOICE_LABELS[0],
    ]);
  });

  it("should return to the card with the lesson in progress when it is read from there and left", () => {
    const page = openReadLater("te-start");
    page.pressOn("勉強の始め方", "読む");
    const isGuideAway = page.queryByRole("dialog") === null;
    page.press("メニューに戻る");

    expect([isGuideAway, focused(), page.savedProgress()]).toStrictEqual([
      true,
      ["読む", "start-card-te-start"],
      textOf({ "te-start": "doing" }),
    ]);
  });

  it("should save the lesson as done and return to its card when it is completed from there", () => {
    const page = openReadLater("tech-explore");
    page.pressOn("探索駆動", "読む");
    page.press("完了");

    expect([focused(), page.savedProgress()]).toStrictEqual([
      ["読む", "start-card-tech-explore"],
      textOf({ "tech-explore": "done" }),
    ]);
  });

  it.each<readonly [string, () => void]>([
    ["at once", () => {}],
    ["while the page still moves back to it", neverFinishTransitions],
  ])(
    "should show on the map that the lesson completed from it is done when it is closed %s",
    (_moment, prepare) => {
      prepare();
      const page = openReadLater("tech-explore");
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
    page.press(GOAL_ALONE);
    page.press("閉じる");

    expect([
      page.queryByRole("dialog"),
      document.activeElement?.getAttribute("aria-label"),
      page.getByRole("heading", { level: 2 }).textContent,
      page.savedProgress(),
    ]).toStrictEqual([null, "どこから始める？", "はじめに", "{}"]);
  });

  it("should close and open the lesson on the map when a card asks for it there", () => {
    const page = openReadLater("tech-explore");
    page.pressOn("探索駆動", "地図で場所を確認する");

    expect([
      page.queryByRole("dialog"),
      document.activeElement?.textContent,
    ]).toStrictEqual([null, "探索駆動"]);
  });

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
      "今、何がしたいですか？"
    );
  });

  it("should focus the choice left when another is to be chosen", () => {
    const page = openGuide(GOAL_ALONE);
    page.press("入口を選び直す");

    expect(document.activeElement?.textContent).toBe(GOAL_ALONE);
  });
});

/** The map as `page` highlights it: the goal the bar names, and how many boxes are outlined. */
const highlightOn = ({ container }: { readonly container: HTMLElement }) => [
  container.querySelector("[data-map-highlight-bar] span")?.textContent,
  container.querySelectorAll('[data-map-part="highlight-ring"]').length,
];

const holesOn = ({ container }: { readonly container: HTMLElement }) =>
  container
    .querySelector('[data-map-part="highlight-veil"]')
    ?.getAttribute("d")
    ?.split("Z M ").length;

/** The page with the items that lead to a goal inside a group listed in the guide. */
const openGoal = (progress: Saved = {}) => {
  const page = openGuide(GROUPED.group, progress);
  page.press(GROUPED.label);
  return page;
};

/** The guide's button that saves every lesson of a goal to read later: its name and how many it saves, none where it is not offered. */
const saveAllOn = (page: ReturnType<typeof openPage>) => {
  const name =
    page.queryByRole("button", { name: /^文章\d+件をあとで読む$/u })
      ?.textContent ?? "";
  return { count: Number(/\d+/u.exec(name)?.[0] ?? 0), name };
};

/** `openGoal` with those items highlighted on the map. */
const openHighlight = () => {
  const page = openGoal();
  page.press("地図で見る");
  return page;
};

describe("the goals to look for items by", () => {
  it("should list what leads to each goal under a heading for each part it holds, when it is chosen", () => {
    standInForDialog();
    const page = openPage({});
    page.press("どこから始める？");
    const listed = GOALS.map(({ label }) => {
      page.press(label);
      const headings = within(page.getByRole("dialog"))
        .getAllByRole("heading")
        .map((heading) => heading.textContent);
      page.press("入口を選び直す");
      return headings;
    });

    expect(listed).toStrictEqual(
      GOALS.map(({ itemIds, label: goal }) => [
        goal,
        ...GOAL_PARTS.filter(({ part }) => part in itemIds).map(
          ({ label }) => label
        ),
      ])
    );
  });

  it("should tell where an item belongs, what it is and how far it has come when it is listed", () => {
    const page = openGoal({ [GROUPED.item]: "doing" });

    expect(
      page.getByRole("button", { name: GROUPED_ITEM_TITLE })
    ).toHaveAccessibleDescription(/.+(?:文章|ToDo)・進行中$/u);
  });

  it("should close and open the item on the map when it is picked from the list", () => {
    const page = openGoal();
    page.press(GROUPED_ITEM_TITLE);

    expect([
      page.queryByRole("dialog"),
      document.activeElement?.textContent,
      highlightOn(page),
    ]).toStrictEqual([null, GROUPED_ITEM_TITLE, [undefined, 0]]);
  });

  it("should save every lesson of a goal to read later, and take them off when it is pressed again", () => {
    const page = openGoal();
    const { name, count } = saveAllOn(page);
    page.press(name);
    const isPressed =
      page.queryByRole("button", { name, pressed: true }) !== null;
    page.press("閉じる");
    const savedCount = page.queryByRole("button", {
      name: `あとで読む ${count}件`,
    });
    page.press("どこから始める？");
    page.press(GROUPED.group);
    page.press(GROUPED.label);
    page.press(name);
    page.press("閉じる");

    expect([
      count > 1,
      isPressed,
      savedCount === null,
      page.queryByRole("button", { name: "あとで読む 0件" }) === null,
      page.savedProgress(),
    ]).toStrictEqual([true, true, false, false, "{}"]);
  });

  it("should list the lessons to read later in the order the goal lists them when they are saved at once", () => {
    const page = openGoal();
    const { count, name } = saveAllOn(page);
    page.press(name);
    page.press("閉じる");
    pressSaved(page, count);

    expect(
      within(page.getByRole("dialog"))
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent)
    ).toStrictEqual(GROUPED.lessons.map((id) => TITLES.get(id)));
  });

  it("should offer no way to save a goal's lessons when all of them are done", () => {
    const page = openGoal(
      Object.fromEntries(NODES.map(({ id }) => [id, "done"]))
    );

    expect(saveAllOn(page)).toStrictEqual({ count: 0, name: "" });
  });

  it("should focus what each view was left by when the reader goes back from a goal to the choices", () => {
    const page = openGoal();
    page.press(GROUPED.chooseAgain);
    const goal = document.activeElement?.textContent;
    page.press("入口を選び直す");

    expect([goal, document.activeElement?.textContent]).toStrictEqual([
      GROUPED.label,
      GROUPED.group,
    ]);
  });
});

describe("the items highlighted on the map", () => {
  it("should be outlined on the map with the open item put away and the bar focused when they are asked for", () => {
    standInForDialog();
    const page = openPage({});
    page.openBox("start");
    page.press("どこから始める？");
    page.press(GROUPED.group);
    page.press(GROUPED.label);
    page.press("地図で見る");
    const [label, count] = highlightOn(page);

    expect([
      page.queryByRole("dialog"),
      label,
      Number(count) >= 10,
      page.box("start").dataset.selected,
      document.activeElement?.getAttribute("aria-label"),
    ]).toStrictEqual([
      null,
      GROUPED.label,
      true,
      "false",
      `地図でハイライトしている項目：${GROUPED.label}`,
    ]);
  });

  it("should stay, with the open item undimmed but not outlined, when another item is opened", () => {
    const page = openHighlight();
    const before = { holes: holesOn(page), shown: highlightOn(page) };
    page.openBox("start");

    expect([
      page.box("start").dataset.selected,
      holesOn(page),
      highlightOn(page),
    ]).toStrictEqual(["true", Number(before.holes) + 1, before.shown]);
  });

  it("should leave as many boxes undimmed as before when one of them is opened", () => {
    const page = openHighlight();
    const before = holesOn(page);
    page.openBox(GROUPED.item);

    expect(holesOn(page)).toBe(before);
  });

  it("should leave every box on the map when the reader puts them away on a map zoomed out to show them", () => {
    vi.useFakeTimers();
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const page = openGoal();
    const boxCount = () =>
      page.container.querySelectorAll("[data-box-key]").length;
    const opened = boxCount();
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 1280, 800)
    );
    page.press("地図で見る");
    act(() => {
      vi.advanceTimersByTime(VIEW_SETTLE_MS);
    });
    page.press("ハイライトを解除");

    expect(boxCount()).toBe(opened);
  });

  it("should go when the reader puts them away, with focus on the guide's button", () => {
    const page = openHighlight();
    page.press("ハイライトを解除");

    expect([
      highlightOn(page),
      document.activeElement?.getAttribute("aria-label"),
    ]).toStrictEqual([[undefined, 0], "どこから始める？"]);
  });

  it("should stay under their list, and take focus back, when the reader goes back to it and closes it", () => {
    const page = openHighlight();
    const before = highlightOn(page);
    page.press("一覧に戻る");
    const dialog = page.getByRole("dialog");
    const name = within(dialog).getByRole("heading", { level: 2 }).textContent;
    page.press("閉じる");

    expect([
      name,
      highlightOn(page),
      document.activeElement?.getAttribute("aria-label"),
    ]).toStrictEqual([GROUPED.label, before, "一覧に戻る"]);
  });

  it("should give way to the tour and come back after it when the tour is replayed", () => {
    const page = openHighlight();
    const before = highlightOn(page);
    page.press("使い方");
    const [, during] = highlightOn(page);
    page.press("スキップ");

    expect([during, highlightOn(page)]).toStrictEqual([0, before]);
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
      page.getByRole("button", { name: "読む" }),
    ]).toStrictEqual([
      "こんな話もあります",
      expect.stringMatching(
        /^能力形成 › 技術を学ぶ › 手段駆動 › フロントエンド共通化の罠共通化は/u
      ),
      page.getByRole("button", {
        description: "共通化の罠",
        name: "読む",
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

  it("should return to the same lesson, in progress, when it is read and left", () => {
    const page = openSideTrip(0.99);
    const before = page.story();
    page.press("読む");
    const isGuideAway = page.queryByRole("dialog") === null;
    page.press("メニューに戻る");

    expect([
      isGuideAway,
      page.story(),
      focused(),
      page.savedProgress(),
    ]).toStrictEqual([
      true,
      before,
      ["読む", "side-trip-title"],
      textOf({ "collaboration-intro": "doing" }),
    ]);
  });

  it("should save the lesson as done when it is completed from there", () => {
    const page = openSideTrip(0.99);
    page.press("読む");
    page.press("完了");

    expect([page.story(), focused(), page.savedProgress()]).toStrictEqual([
      "他者との向き合い方",
      ["読む", "side-trip-title"],
      textOf({ "collaboration-intro": "done" }),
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

/** Whether the bookmark on the map's button for the lessons to read later is filled where `ids` are saved. */
const isBookmarkFilled = (...ids: readonly string[]) => {
  const page = openPage({}, [
    ...TOUR_SEEN,
    [READ_LATER_STORAGE_KEY, encodeReadLater(ids)],
  ]);
  const isFilled =
    page
      .getByRole("button", { name: `あとで読む ${ids.length}件` })
      .querySelector(".fill-primary") !== null;
  page.unmount();
  return isFilled;
};

describe("the lessons to read later", () => {
  it("should save the lesson a side trip shows alone when another is asked for after", () => {
    const page = openSideTrip(0);
    const title = page.story();
    page.press("あとで読む");
    page.press("別の話");
    const isNextSaved = page.queryByRole("button", savedButton) !== null;
    page.press("閉じる");
    pressSaved(page, 1);

    expect([isNextSaved, page.story()]).toStrictEqual([false, title]);
  });

  it("should list a lesson first and leave the progress alone when it is saved from its details", () => {
    standInForDialog();
    const page = openPage({}, [
      ...TOUR_SEEN,
      [READ_LATER_STORAGE_KEY, '["te-beyond"]'],
    ]);
    page.openBox("expertise-intro");
    fireEvent.click(page.getByRole("button", saveButton));
    const isShownSaved = page.queryByRole("button", savedButton) !== null;
    pressSaved(page, 2);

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

  it("should have a button in the map's menu, under the tour's and above the guide's, that tells how many there are when some are saved", () => {
    const page = openPage({}, [
      ...TOUR_SEEN,
      [READ_LATER_STORAGE_KEY, encodeReadLater(["te-start", "te-beyond"])],
    ]);

    expect(
      within(
        page.container.querySelector<HTMLElement>("[data-map-controls]") ??
          page.container
      )
        .getAllByRole("button")
        .slice(0, 3)
        .map((button) => button.getAttribute("aria-label"))
    ).toStrictEqual(["使い方", "あとで読む 2件", "どこから始める？"]);
  });

  it("should fill the bookmark of their button only when a lesson is saved", () => {
    expect([isBookmarkFilled(), isBookmarkFilled("te-start")]).toStrictEqual([
      false,
      true,
    ]);
  });

  it("should give focus back to their button when they are closed after every lesson is taken off", () => {
    const page = openReadLater("te-start");
    page.toggle("勉強の始め方");
    page.press("閉じる");

    expect(document.activeElement?.getAttribute("aria-label")).toBe(
      "あとで読む 0件"
    );
  });

  it("should offer to put a lesson back until the list is left when it is taken off", () => {
    const page = openReadLater("te-start", "tech-explore");
    page.toggle("勉強の始め方");
    const takenOff = [
      page.titles(),
      page.card("勉強の始め方").queryByRole("button", savedButton),
    ];
    page.toggle("勉強の始め方");
    page.press("閉じる");
    pressSaved(page, 2);
    const putBack = page.titles();
    page.toggle("勉強の始め方");
    page.press("閉じる");
    pressSaved(page, 1);

    expect({
      left: page.titles(),
      putBack,
      takenOff,
    }).toStrictEqual({
      left: ["探索駆動"],
      putBack: ["勉強の始め方", "探索駆動"],
      takenOff: [["勉強の始め方", "探索駆動"], null],
    });
  });

  it("should offer to put a lesson back when it was saved after the list was opened", () => {
    const page = openReadLater("ai-learning");
    fireEvent.click(
      page.card("AIを用いた学習").getByRole("button", { name: "読む" })
    );
    page.readToEnd();
    page.press("下手である時間");
    fireEvent.click(page.getByRole("button", saveButton));
    page.press("「AIを用いた学習」に戻る");
    page.press("完了");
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
  const TOUR_TITLE = "地図の使い方";
  const GUIDE_HEADING = "今、何がしたいですか？";

  it("should come once the first tour is skipped and go when an item is opened", () =>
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

  it("should stay away, with neither the tour nor the guide on screen, when the reader starts at the end of the first tour", () =>
    loadFirstVisit().then((firstVisit) => {
      standInForDialog();
      const page = openPage({}, [], firstVisit.RoadmapPage);
      pressToLastStep(page);
      const lastStep = page.queryByText(TOUR_TITLE)?.textContent;
      page.press("はじめる");

      expect([
        lastStep,
        page.queryByText(HINT),
        page.queryByText(TOUR_TITLE),
        page.queryByText(GUIDE_HEADING),
      ]).toStrictEqual([TOUR_TITLE, null, null, null]);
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

/** The id of the first frame `holdFrames` holds, past any the page asked for before it. */
const FIRST_HELD_FRAME = 1_000_000;

/** Holds each animation frame until `run` plays them, and every one they ask for, to the end or `most` of them. */
const holdFrames = () => {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(
    (frame) => FIRST_HELD_FRAME + frames.push(frame) - 1
  );
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => {
    frames[id - FIRST_HELD_FRAME] = () => {};
  });
  const clock = { played: 0 };
  const play = (most: number): void => {
    const frame = frames[clock.played];
    if (frame !== undefined && most > 0) {
      clock.played += 1;
      frame(clock.played * 100);
      play(most - 1);
    }
  };
  return {
    run: (most = Infinity) => {
      act(() => {
        play(most);
      });
    },
  };
};

/** The scale the map shows its lowest layer at, whatever the layer is drawn at. */
const shownScaleOf = (container: HTMLElement): number => {
  const plane = container.querySelector<HTMLElement>("[data-map-plane]");
  const drawnAt = plane?.querySelector("g[transform]");
  const scale = numbersIn(drawnAt?.getAttribute("transform")).at(2) ?? 0;
  return scale * Number(plane?.style.getPropertyValue("--map-box-scale"));
};

describe("the map as the page opens on a small screen", () => {
  const PHONE = new DOMRect(0, 0, 390, 844);

  /** More frames than a pick's glide takes, and fewer than the opening's. */
  const FRAMES_PAST_A_PICK =
    Math.ceil(GLIDE_DURATION / LONGEST_GLIDE_FRAME) + 2;

  const openOnPhone = (
    entries: typeof TOUR_SEEN | [] = TOUR_SEEN,
    opening?: Opening
  ) =>
    loadFirstVisit().then(({ RoadmapPage: Page }) => {
      standInForDialog();
      const frames = holdFrames();
      return { ...openPage({}, entries, Page, PHONE, opening), Page, frames };
    });

  it("should move in from the whole map when the page opens", () =>
    openOnPhone().then(({ container, frames }) => {
      const opened = shownScaleOf(container);
      frames.run();

      expect([opened, shownScaleOf(container)]).toStrictEqual([1, 24]);
    }));

  it("should start at the hub at once when the reader asked for reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query) =>
      Object.assign(new EventTarget(), {
        addListener: () => {},
        matches: true,
        media: query,
        onchange: null,
        removeListener: () => {},
      })
    );
    return openOnPhone().then(({ container }) => {
      expect(shownScaleOf(container)).toBe(24);
    });
  });

  it("should open the first tour once the map has moved in when a new reader comes", () =>
    openOnPhone([]).then(({ container, frames }) => {
      const tour = () => container.querySelector("[data-map-tour]");
      const whileMoving = tour();
      frames.run();

      expect([whileMoving, tour()?.isConnected]).toStrictEqual([null, true]);
    }));

  it("should open the first tour when a new reader moves the map before it has moved in", () =>
    openOnPhone([]).then(({ container }) => {
      fireEvent.keyDown(window, { key: "+" });

      expect(container.querySelector("[data-map-tour]")).not.toBeNull();
    }));

  it("should hold the first tour until the details are closed when a new reader opens an item before the map has moved in", () =>
    openOnPhone([]).then(({ container, frames, openBox }) => {
      const tour = () => container.querySelector("[data-map-tour]");
      openBox("start");
      frames.run();
      const whileOpen = tour();
      fireEvent.keyDown(window, { key: "Escape" });

      expect([whileOpen, tour()?.isConnected]).toStrictEqual([null, true]);
    }));

  it("should start at the hub at once when the map is shown again after another page", () =>
    openOnPhone().then(({ frames, Page, unmount }) => {
      frames.run();
      fireEvent.keyDown(window, { key: "-" });
      unmount();
      const { container } = openPage({}, TOUR_SEEN, Page, PHONE);

      expect(shownScaleOf(container)).toBe(24);
    }));

  it("should move in to the item at the opening's pace when a link opens it", () =>
    openOnPhone(TOUR_SEEN, { id: "start", kind: "item" }).then(
      ({ container, frames }) => {
        fireEvent.pointerDown(window);
        const opened = shownScaleOf(container);
        frames.run(FRAMES_PAST_A_PICK);
        const pastPick = shownScaleOf(container);
        frames.run();

        expect([
          opened,
          pastPick > 1 && pastPick < 24,
          shownScaleOf(container),
        ]).toStrictEqual([1, true, 24]);
      }
    ));

  it("should show the map at the item at once when a link opens a slide of its lesson", () =>
    openOnPhone(TOUR_SEEN, LINKED_SLIDE).then(({ container }) => {
      expect(shownScaleOf(container)).toBe(24);
    }));
});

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
    page.press("はじめる");
    const onFirstLine = page.related("lf-unequal-start");
    page.readToEnd();
    const { lesson } = page.place();
    page.follow("lf-unequal-start");
    const followed = page.place();
    page.press("「他者の成果に触れる」に戻る");
    const back = page.place();
    page.press("完了");

    expect({
      back,
      followed: [followed.lesson, followed.selected],
      onFirstLine,
      saved: page.savedProgress(),
    }).toStrictEqual({
      back: { ...before, focused: "lf-unequal-start", lesson },
      followed: [undefined, "lf-unequal-start"],
      onFirstLine: null,
      saved: textOf({ "te-works": "done" }),
    });
  });

  it("should bring the reader back to the whole text when they followed one from it", () => {
    const page = openTrailPage();
    page.openBox("te-works");
    page.press("はじめる");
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

  it("should leave the lesson in progress when the reader comes back to it", () => {
    const page = openTrailPage();
    page.openBox("te-works");
    page.press("はじめる");
    page.readToEnd();
    page.follow("lf-unequal-start");
    page.press("「他者の成果に触れる」に戻る");
    const back = page.savedProgress();
    page.press("完了");

    expect([back, page.savedProgress()]).toStrictEqual([
      textOf({ "te-works": "doing" }),
      textOf({ "te-works": "done" }),
    ]);
  });

  it("should stay closed with the map in place when the reader closes the details before the page goes back to the lesson", () => {
    const page = openTrailPage();
    page.openBox("te-works");
    page.press("はじめる");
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
    page.press("はじめる");
    transitions.run();
    page.press("完了");
    transitions.run();

    expect([after.lesson, after.selected, after.view]).toStrictEqual([
      undefined,
      undefined,
      view,
    ]);
  });

  it("should bring the reader back to the card they read the lesson from when they followed an item from it", () => {
    const page = openReadLater("ai-learning");
    page.pressOn("AIを用いた学習", "読む");
    page.readToEnd();
    fireEvent.click(
      page.container.querySelector('[data-related-id="te-start-being-bad"]') ??
        page.container
    );
    const isGuideAway = page.queryByRole("dialog") === null;
    page.press("「AIを用いた学習」に戻る");
    page.press("完了");
    const onCard = focused();
    page.press("閉じる");

    expect([
      isGuideAway,
      onCard,
      page.queryByRole("heading", { level: 2 }),
      page.savedProgress(),
    ]).toStrictEqual([
      true,
      ["読む", "start-card-ai-learning"],
      null,
      textOf({ "ai-learning": "done" }),
    ]);
  });

  it("should show on the map that the lesson is done when it is completed before the page moves to the item followed from it", () => {
    const page = openReadLater("ai-learning");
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
    page.press("はじめる");
    page.readToEnd();
    const item = page.related("lf-unequal-start");
    item?.focus();
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    const focusedText = document.activeElement?.textContent;
    const onLineBefore = page.related("lf-unequal-start");
    page.press("次へ");
    page.press("完了");

    expect([focusedText, onLineBefore]).toStrictEqual(["前へ", null]);
  });
});
