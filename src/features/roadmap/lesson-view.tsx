import {
  ArrowLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SquareCheckIcon,
} from "lucide-react";
import type { CSSProperties, MouseEvent, Ref } from "react";
import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { BAND_HALFTONE_PATH } from "./band-halftone.ts";
import { BAND_HALFTONE } from "./band.tuning.ts";
import type { LessonLines } from "./graph.ts";
import { LessonBubble } from "./lesson-bubble.tsx";
import {
  canPressNext,
  canPressPrevious,
  classifyLineClick,
  classifyLineOnScreen,
  openScreen,
  pressStep,
  settleLine,
  showPiece,
} from "./lesson.ts";
import type { Motion } from "./motion.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";

/**
 * The halftone's own sizes in pixels, which the card's notch and band take
 * theirs from, so the circles end where the notch's inner corner does at any
 * root font size.
 */
const CARD_GEOMETRY: CSSProperties & Record<`--${string}`, string> = {
  "--halftone-dark-height": `${BAND_HALFTONE.solidHeight + BAND_HALFTONE.cell}px`,
  "--halftone-height": `${BAND_HALFTONE.height}px`,
};

/** The look 「前へ」 and 「次へ」 share. */
const LESSON_STEP_BUTTON =
  "inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-base font-medium text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring aria-disabled:opacity-50 sm:h-10 [&_svg]:size-5";

/** Each new line starts at its top, however far the one before it was scrolled. */
const showLineFromTop = (line: HTMLDivElement | null) => {
  line?.closest("[data-lesson-line-scroller]")?.scrollTo({ top: 0 });
};

export interface LessonViewProps {
  /** The motion a change the reader starts now plays with. */
  readonly currentMotion: () => Motion;
  readonly lines: LessonLines;
  /** 「次へ」: the control focus moves to when the lesson opens, and the one → presses. */
  readonly nextButtonRef: Ref<HTMLButtonElement>;
  readonly onComplete: () => void;
  readonly onLeave: () => void;
  /** 「前へ」, which ← presses. */
  readonly previousButtonRef: Ref<HTMLButtonElement>;
  readonly title: string;
}

/**
 * A dialog item's lesson over the whole screen: a card the guide speaks from,
 * with the guide at its top left, the title in its top band, and only the
 * line said last in its body. 「完了」 can be pressed from the first line on.
 */
export const LessonView = ({
  currentMotion,
  lines,
  nextButtonRef,
  onComplete,
  onLeave,
  previousButtonRef,
  title,
}: LessonViewProps) => {
  const [screen, setScreen] = useState(() =>
    openScreen(lines, currentMotion())
  );
  const { said } = screen.position;
  const isNextActive = canPressNext(screen);
  const isPreviousActive = canPressPrevious(screen);
  const sayNextLine = () => {
    const motion = currentMotion();
    setScreen((current) => pressStep(current, "next", motion));
  };
  const clickLine = (event: MouseEvent<HTMLDivElement>) => {
    const isSelectingText = window.getSelection()?.isCollapsed === false;
    const isOnLink =
      event.target instanceof Element && event.target.closest("a") !== null;
    if (classifyLineClick(isSelectingText, isOnLink) === "next") {
      sayNextLine();
    }
  };
  const sayPreviousLine = () => {
    const motion = currentMotion();
    setScreen((current) => pressStep(current, "previous", motion));
  };
  return (
    <section
      aria-labelledby="lesson-title"
      className="fixed inset-0 z-10 flex flex-col gap-4 overflow-y-auto bg-map-surface p-4 text-card-foreground sm:p-6"
      data-dotted-surface=""
    >
      <Button
        className="-ml-2 self-start"
        data-lesson-part="menu"
        onClick={onLeave}
        variant="quiet"
      >
        <ArrowLeftIcon />
        {LESSON_COPY.backToMenu}
      </Button>

      <div className="flex min-h-0 flex-1">
        <div
          className="relative flex w-full flex-col"
          data-lesson-card=""
          style={CARD_GEOMETRY}
          data-lesson-surface=""
        >
          <div
            className="flex min-h-0 flex-1 flex-col bg-border"
            data-lesson-card-surface=""
          >
            <div
              className="flex min-h-0 flex-1 flex-col overflow-hidden bg-map-card"
              data-lesson-card-fill=""
              data-lesson-card-surface=""
            >
              <div
                className="relative shrink-0 overflow-hidden pr-5 text-on-strong"
                data-lesson-card-band=""
              >
                <svg
                  aria-hidden="true"
                  className="absolute top-0 left-0 text-strong"
                  height={BAND_HALFTONE.height}
                  viewBox={`0 0 ${BAND_HALFTONE.width} ${BAND_HALFTONE.height}`}
                  width={BAND_HALFTONE.width}
                >
                  <path d={BAND_HALFTONE_PATH} fill="currentColor" />
                </svg>
                <div
                  className="relative flex items-center"
                  data-lesson-band-title=""
                >
                  <h2
                    className="line-clamp-2 w-fit text-xl leading-7 font-bold tracking-tight sm:text-2xl sm:leading-9"
                    data-lesson-title=""
                    id="lesson-title"
                  >
                    {title}
                  </h2>
                </div>
              </div>

              <div
                className="relative flex min-h-0 flex-1 flex-col gap-3 pr-5 pb-4"
                data-lesson-card-body=""
                data-lesson-part="body"
              >
                {/*
                 * The line sits above the click area of 「次へ」 below, so a
                 * wheel or a swipe over it scrolls it, its text can be
                 * selected, and a click on it moves to the next line as the
                 * click area does, unless the click ends a selection or lands
                 * on a link.
                 */}
                <div
                  className={cn(
                    "relative z-10 min-h-0 flex-1 overflow-y-auto",
                    {
                      "cursor-default": !isNextActive,
                      "cursor-pointer": isNextActive,
                    }
                  )}
                  onClick={clickLine}
                  data-lesson-line-scroller=""
                  role="presentation"
                >
                  <div
                    aria-atomic="true"
                    aria-live="polite"
                    className="font-medium tracking-wide"
                    data-lesson-line=""
                    id="lesson-line"
                  >
                    <div
                      data-lesson-line-motion={screen.motion}
                      data-lesson-line-stage={screen.stage}
                      data-lesson-line-step={screen.step}
                      key={said.length}
                      onAnimationEnd={() => {
                        setScreen(settleLine);
                      }}
                      ref={showLineFromTop}
                    >
                      <LessonBubble
                        bubble={classifyLineOnScreen(screen.position)}
                        onPieceShown={(piece) => {
                          setScreen((current) => showPiece(current, piece));
                        }}
                        reveal={screen.reveal}
                      />
                    </div>
                  </div>
                </div>
                {/*
                 * 「前へ」 sits above the click area of 「次へ」, so a press
                 * on it goes back and never also moves on.
                 */}
                <div className="flex shrink-0 items-center gap-2 self-end">
                  <button
                    aria-disabled={!isPreviousActive}
                    data-lesson-previous=""
                    className={cn(
                      LESSON_STEP_BUTTON,
                      "relative z-10 cursor-pointer aria-disabled:cursor-default"
                    )}
                    onClick={sayPreviousLine}
                    ref={previousButtonRef}
                    type="button"
                  >
                    <ChevronLeftIcon aria-hidden="true" />
                    {LESSON_COPY.previous}
                  </button>
                  <button
                    aria-describedby="lesson-line"
                    aria-disabled={!isNextActive}
                    data-lesson-next=""
                    className={cn(
                      LESSON_STEP_BUTTON,
                      "after:absolute after:inset-0 after:cursor-pointer aria-disabled:after:cursor-default"
                    )}
                    onClick={sayNextLine}
                    ref={nextButtonRef}
                    type="button"
                  >
                    {LESSON_COPY.next}
                    <ChevronRightIcon aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            className="absolute top-0 left-0 flex flex-col items-center gap-1"
            data-lesson-guide=""
            data-lesson-part="guide"
          >
            <img
              alt={LESSON_COPY.guideName}
              className="aspect-square rounded-full border"
              height={256}
              src="/guide-avatar.webp"
              width={256}
            />
            <span
              aria-hidden="true"
              className="text-sm leading-5 whitespace-nowrap text-muted-foreground"
            >
              {LESSON_COPY.guideName}
            </span>
          </div>
        </div>
      </div>

      <button
        aria-describedby="lesson-complete-note"
        aria-labelledby="lesson-complete-label"
        className="grid w-58 shrink-0 self-end overflow-hidden rounded-lg border border-strong"
        data-lesson-finish=""
        data-lesson-part="finish"
        onClick={onComplete}
        type="button"
      >
        <span
          className="flex items-center justify-center gap-2 bg-strong font-semibold text-on-strong"
          data-lesson-finish-main=""
        >
          <SquareCheckIcon aria-hidden="true" className="size-4.5" />
          <span id="lesson-complete-label">{LESSON_COPY.complete}</span>
        </span>
        <span
          className="flex items-center justify-center bg-map-card text-xs whitespace-nowrap text-muted-foreground"
          data-lesson-finish-note=""
          id="lesson-complete-note"
        >
          {LESSON_COPY.completeNote}
        </span>
      </button>
    </section>
  );
};
