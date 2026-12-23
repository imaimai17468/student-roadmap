import { ArrowLeftIcon, Share2Icon } from "lucide-react";
import type { CSSProperties, Ref } from "react";
import { useRef, useState } from "react";
import { Button } from "@/shared/ui/button";
import { AddressBar } from "./address-bar.tsx";
import { BAND_HALFTONE_PATH } from "./band-halftone.ts";
import { BAND_HALFTONE } from "./band.tuning.ts";
import type { LessonLines } from "./graph.ts";
import { LessonComplete } from "./lesson-complete.tsx";
import { LessonReadingMode } from "./lesson-reading-mode.tsx";
import { LessonSlide } from "./lesson-slide.tsx";
import { LessonWholeText } from "./lesson-whole-text.tsx";
import type { LessonArrival, LineStep, ReadingMode } from "./lesson.ts";
import {
  chooseTextEffect,
  modeOnArrival,
  pickLineToResume,
  placeHeadingTo,
  placeOnScreen,
  pressStep,
  resumeScreen,
  screenOnArrival,
  settleLine,
  showPiece,
} from "./lesson.ts";
import type { Motion } from "./motion.ts";
import type { RelatedItem } from "./related-items.ts";
import { RelatedList } from "./related-list.tsx";
import { LESSON_COPY } from "./roadmap-ui.content.ts";
import { pageTitle, slidePath, slideTitle } from "./share-path.ts";
import { SHARE_COPY } from "./share.content.ts";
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

/** The line, counted from 1, the reader reached in a lesson, and how they were reading. */
interface LessonReached {
  readonly mode: ReadingMode;
  readonly place: number;
}

interface LessonViewProps {
  /** Whether the reader opened the lesson or came back to it. */
  readonly arrival: LessonArrival;
  /** The motion a change the reader starts now plays with. */
  readonly currentMotion: () => Motion;
  /** The item the lesson belongs to, which its slides' addresses name. */
  readonly id: string;
  readonly lines: LessonLines;
  /** 「次へ」: the control focus moves to when the lesson opens, and the one → presses. */
  readonly nextButtonRef: Ref<HTMLButtonElement>;
  /** Called when the reader ends the lesson with 「完了」, which is there from the first line on. */
  readonly onComplete: () => void;
  readonly onLeave: () => void;
  /**
   * Called with the line, counted from 1, the reader is on or heading to
   * whenever a step, a return from the whole text or following a related item
   * sets it, for the reading position. A place scrolled to in the whole text
   * counts once the reader goes back to the card or follows a related item.
   */
  readonly onPlaceChange: (place: number) => void;
  /** Called with the line, counted from 1, the reader asks to share, and how many the lesson has. */
  readonly onShare: (place: number, total: number) => void;
  /** Called with the related item the reader picked, and where in the lesson they were. */
  readonly onShowRelated: (item: RelatedItem, reached: LessonReached) => void;
  /** 「前へ」, which ← presses. */
  readonly previousButtonRef: Ref<HTMLButtonElement>;
  /** The items offered under the lesson's last line. */
  readonly related: readonly RelatedItem[];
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
  arrival,
  currentMotion,
  id,
  lines,
  nextButtonRef,
  onComplete,
  onLeave,
  onPlaceChange,
  onShare,
  onShowRelated,
  previousButtonRef,
  related,
  startPlace,
  textEffect,
  title,
}: LessonViewProps) => {
  const [screen, setScreen] = useState(() =>
    screenOnArrival(
      arrival,
      lines,
      currentMotion,
      startPlace,
      textEffect.current()
    )
  );
  const [mode, setMode] = useState(() => modeOnArrival(arrival));
  const viewRef = useRef<HTMLElement>(null);
  const { at: here, total } = placeOnScreen(screen.position);
  const step = (lineStep: LineStep) => {
    const motion = currentMotion();
    onPlaceChange(placeHeadingTo(pressStep(screen, lineStep, motion)));
    setScreen((current) => pressStep(current, lineStep, motion));
  };
  const readWhole = () => {
    setMode("whole");
  };
  /** The line reached in the whole text, or on the card, the line on screen. */
  const placeReached = (): number => {
    const scroller = viewRef.current?.querySelector<HTMLElement>(
      "[data-lesson-whole]"
    );
    if (scroller === null || scroller === undefined) {
      return here;
    }
    const wholeLines = [
      ...scroller.querySelectorAll<HTMLElement>("[data-lesson-whole-line]"),
    ];
    return pickLineToResume({
      here,
      hereTop: wholeLines[here - 1]?.offsetTop ?? 0,
      lineBottoms: wholeLines.map((line) => line.offsetTop + line.offsetHeight),
      maxScrollTop: scroller.scrollHeight - scroller.clientHeight,
      scrollTop: scroller.scrollTop,
    });
  };
  /**
   * Back on the card, the reader resumes on the line they reached in the
   * whole text. On the card already, there is no whole text to leave.
   */
  const readInSlides = () => {
    if (mode === "slide") {
      return;
    }
    const count = placeReached();
    setScreen(resumeScreen(lines, count, screen.textEffect));
    onPlaceChange(count);
    setMode("slide");
  };
  const relatedList = related.length > 0 && (
    <RelatedList
      items={related}
      onShowItem={(item) => {
        const place = placeReached();
        onPlaceChange(place);
        onShowRelated(item, { mode, place });
      }}
    />
  );
  return (
    <section
      aria-labelledby="lesson-title"
      className="fixed inset-0 z-10 flex flex-col gap-4 overflow-y-auto bg-map-surface p-4 text-card-foreground sm:p-6"
      data-dotted-surface=""
      ref={viewRef}
    >
      <AddressBar
        path={slidePath(id, here)}
        title={pageTitle(slideTitle(title, here, total))}
      />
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
        <div className="flex items-center">
          <Button
            className="sm:-mr-2"
            data-lesson-part="share"
            onClick={() => {
              onShare(placeReached(), total);
            }}
            variant="quiet"
          >
            <Share2Icon aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">{SHARE_COPY.share}</span>
          </Button>
          <LessonReadingMode
            className="sm:hidden"
            mode={mode}
            onReadInSlides={readInSlides}
            onReadWhole={readWhole}
            surface="page"
          />
        </div>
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
                    currentMotion={currentMotion}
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
                    related={relatedList}
                    screen={screen}
                  />
                )}
                {mode === "whole" && (
                  <LessonWholeText
                    here={here}
                    lines={lines}
                    related={relatedList}
                  />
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

      <LessonComplete onComplete={onComplete} />
    </section>
  );
};
