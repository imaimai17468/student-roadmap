import { ArrowLeftIcon, SquareCheckIcon } from "lucide-react";
import type { CSSProperties, Ref } from "react";
import { useRef, useState } from "react";
import { Button } from "@/shared/ui/button";
import { BAND_HALFTONE_PATH } from "./band-halftone.ts";
import { BAND_HALFTONE } from "./band.tuning.ts";
import type { LessonLines } from "./graph.ts";
import { LessonReadingMode } from "./lesson-reading-mode.tsx";
import { LessonSlide } from "./lesson-slide.tsx";
import { LessonWholeText } from "./lesson-whole-text.tsx";
import type { LineStep, ReadingMode } from "./lesson.ts";
import {
  chooseTextEffect,
  openScreen,
  pickLineToResume,
  placeHeadingTo,
  placeOnScreen,
  pressStep,
  resumeScreen,
  settleLine,
  showPiece,
} from "./lesson.ts";
import type { Motion } from "./motion.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";
import type { TextEffectStore } from "./text-effect-store.ts";

/**
 * The halftone's own sizes in pixels, which the card's notch and band take
 * theirs from, so the circles end where the notch's inner corner does at any
 * root font size.
 */
const CARD_GEOMETRY: CSSProperties & Record<`--${string}`, string> = {
  "--halftone-dark-height": `${BAND_HALFTONE.solidHeight + BAND_HALFTONE.cell}px`,
  "--halftone-height": `${BAND_HALFTONE.height}px`,
};

export interface LessonViewProps {
  /** The motion a change the reader starts now plays with. */
  readonly currentMotion: () => Motion;
  readonly lines: LessonLines;
  /** 「次へ」: the control focus moves to when the lesson opens, and the one → presses. */
  readonly nextButtonRef: Ref<HTMLButtonElement>;
  readonly onComplete: () => void;
  readonly onLeave: () => void;
  /**
   * Called with the line, counted from 1, the card is on or heading to
   * whenever a step or a return from the whole text changes it, for the
   * reading position. A place scrolled to in the whole text counts once the
   * reader is back on the card.
   */
  readonly onPlaceChange: (place: number) => void;
  /** 「前へ」, which ← presses. */
  readonly previousButtonRef: Ref<HTMLButtonElement>;
  /** The line, counted from 1, the lesson opens on: where the reader left it. */
  readonly startPlace: number;
  /**
   * The text effect the reader chose, read as the lesson opens, and where a
   * new choice is kept for the lessons after this one.
   */
  readonly textEffect: TextEffectStore;
  readonly title: string;
}

/**
 * A dialog item's lesson over the whole screen: a card the guide speaks from,
 * with the guide at its top left, the title in its top band, and only the
 * line said last in its body, or, once the reader switches to 「全文」,
 * every line at once. 「完了」 can be pressed from the first line on. It opens
 * on the line the reader left it on, and reports each line the card moves to.
 */
export const LessonView = ({
  currentMotion,
  lines,
  nextButtonRef,
  onComplete,
  onLeave,
  onPlaceChange,
  previousButtonRef,
  startPlace,
  textEffect,
  title,
}: LessonViewProps) => {
  const [screen, setScreen] = useState(() =>
    openScreen(lines, currentMotion(), startPlace, textEffect.current())
  );
  const [mode, setMode] = useState<ReadingMode>("slide");
  const viewRef = useRef<HTMLElement>(null);
  const here = placeOnScreen(screen.position).at;
  const step = (lineStep: LineStep) => {
    const motion = currentMotion();
    onPlaceChange(placeHeadingTo(pressStep(screen, lineStep, motion)));
    setScreen((current) => pressStep(current, lineStep, motion));
  };
  const readWhole = () => {
    setMode("whole");
  };
  /**
   * Back on the card, the reader resumes on the line they reached in the
   * whole text. On the card already, there is no whole text to leave.
   */
  const readInSlides = () => {
    const scroller = viewRef.current?.querySelector<HTMLElement>(
      "[data-lesson-whole]"
    );
    if (scroller === null || scroller === undefined) {
      return;
    }
    const wholeLines = [
      ...scroller.querySelectorAll<HTMLElement>("[data-lesson-whole-line]"),
    ];
    const count = pickLineToResume({
      here,
      hereTop: wholeLines[here - 1]?.offsetTop ?? 0,
      lineBottoms: wholeLines.map((line) => line.offsetTop + line.offsetHeight),
      maxScrollTop: scroller.scrollHeight - scroller.clientHeight,
      scrollTop: scroller.scrollTop,
    });
    setScreen(resumeScreen(lines, count, screen.textEffect));
    onPlaceChange(count);
    setMode("slide");
  };
  return (
    <section
      aria-labelledby="lesson-title"
      className="fixed inset-0 z-10 flex flex-col gap-4 overflow-y-auto bg-map-surface p-4 text-card-foreground sm:p-6"
      data-dotted-surface=""
      ref={viewRef}
    >
      <div className="flex items-center justify-between gap-3">
        <Button
          className="-ml-2"
          data-lesson-part="menu"
          onClick={onLeave}
          variant="quiet"
        >
          <ArrowLeftIcon />
          {LESSON_COPY.backToMenu}
        </Button>
        <LessonReadingMode
          className="sm:hidden"
          mode={mode}
          onReadInSlides={readInSlides}
          onReadWhole={readWhole}
          surface="page"
        />
      </div>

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
                  className="relative flex items-center justify-between gap-3"
                  data-lesson-band-title=""
                >
                  <h2
                    className="line-clamp-2 w-fit text-xl leading-7 font-bold tracking-tight sm:text-2xl sm:leading-9"
                    data-lesson-title=""
                    id="lesson-title"
                  >
                    {title}
                  </h2>
                  <LessonReadingMode
                    className="hidden sm:flex"
                    mode={mode}
                    onReadInSlides={readInSlides}
                    onReadWhole={readWhole}
                    surface="band"
                  />
                </div>
              </div>

              <div
                className="relative flex min-h-0 flex-1 flex-col gap-3 pr-5 pb-4"
                data-lesson-card-body=""
                data-lesson-part="body"
              >
                {mode === "slide" && (
                  <LessonSlide
                    nextButtonRef={nextButtonRef}
                    onChooseTextEffect={(effect) => {
                      textEffect.keep(effect);
                      setScreen((current) => chooseTextEffect(current, effect));
                    }}
                    onPieceShown={(piece) => {
                      setScreen((current) => showPiece(current, piece));
                    }}
                    onSettle={() => {
                      setScreen(settleLine);
                    }}
                    onStep={step}
                    previousButtonRef={previousButtonRef}
                    screen={screen}
                  />
                )}
                {mode === "whole" && (
                  <LessonWholeText here={here} lines={lines} />
                )}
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
