import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type {
  AnimationEvent,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  Ref,
} from "react";
import { cn } from "@/shared/lib/utils";
import { readDiagramBeforeOnScreen } from "./diagram-step.ts";
import type { NextPress } from "./lesson-access.ts";
import { LessonBubble } from "./lesson-bubble.tsx";
import { LessonTextEffect } from "./lesson-text-effect.tsx";
import type {
  LessonScreen,
  LineStep,
  TextEffect,
  TypedPiece,
} from "./lesson.ts";
import {
  canPressPrevious,
  classifyLineClick,
  classifyLineOnScreen,
  hasUnsaid,
  locateLineClick,
  placeOnScreen,
} from "./lesson.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";

/** The look 「前へ」 and 「次へ」 share. */
const LESSON_STEP_BUTTON =
  "inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-base whitespace-nowrap font-medium text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring aria-disabled:opacity-50 sm:h-10 [&_svg]:size-5";

/**
 * Where focus sits on a control inside the line on screen or under it, such
 * as 「考えを見る」, a copy button or a related item, it moves to `button`, the step button
 * pressed, before the line is replaced, so it is not lost with the line.
 */
const holdFocusOnStep = (button: HTMLButtonElement) => {
  const line = button
    .closest("[data-lesson-card]")
    ?.querySelector("[data-lesson-line-scroller]");
  if (line?.contains(document.activeElement) === true) {
    button.focus();
  }
};

/**
 * The line settles when its own coming in or going away ends. Any animation
 * inside it, a typed piece or a figure's pop, ends with an event that bubbles
 * up here too and must not settle the line early.
 */
const settleOnOwnAnimation = (
  event: AnimationEvent<HTMLDivElement>,
  onSettle: () => void
) => {
  if (event.target === event.currentTarget) {
    onSettle();
  }
};

/** The whole card presses the button where it steps through the lines, and only the button itself closes. */
const NEXT_REACH = {
  close: "cursor-pointer text-foreground",
  rest: "after:absolute after:inset-0 after:cursor-default",
  step: "after:absolute after:inset-0 after:cursor-pointer",
} satisfies Record<NextPress["kind"], string>;

/** A key held down to run through the lines stops at the end instead of closing the lesson. */
const ignoreHeldKey = (event: KeyboardEvent, nextPress: NextPress) => {
  if (event.repeat && nextPress.kind === "close") {
    event.preventDefault();
  }
};

/** Each new line starts at its top, however far the one before it was scrolled. */
const showLineFromTop = (line: HTMLDivElement | null) => {
  line?.closest("[data-lesson-line-scroller]")?.scrollTo({ top: 0 });
};

interface LessonSlideProps {
  /** 「次へ」: the control focus moves to when the lesson opens, and the one → presses. */
  readonly nextButtonRef: Ref<HTMLButtonElement>;
  /**
   * What pressing 「次へ」 does. Where it closes the lesson the button reads
   * 「閉じる」, only a press on the button itself closes, and the rest of the
   * card no longer presses it.
   */
  readonly nextPress: NextPress;
  /** Called when the reader turns the typing of new lines on or off. */
  readonly onChooseTextEffect: (effect: TextEffect) => void;
  /** Called as each piece of the line typing in appears. */
  readonly onPieceShown: (piece: TypedPiece) => void;
  /** Called when the line has finished coming in or going away. */
  readonly onSettle: () => void;
  /** Called when the reader asks for the next line or the one before. */
  readonly onStep: (step: LineStep) => void;
  /** 「前へ」, which ← presses. */
  readonly previousButtonRef: Ref<HTMLButtonElement>;
  /** What stands under the last line, there as soon as the line is. */
  readonly related: ReactNode;
  readonly screen: LessonScreen;
}

/**
 * A lesson read a line at a time: the line said last, where it stands among
 * the lesson's lines, 「文字の演出」, and 「前へ」 and 「次へ」, which closes a
 * preview once its last line is shown.
 */
export const LessonSlide = ({
  nextButtonRef,
  nextPress,
  onChooseTextEffect,
  onPieceShown,
  onSettle,
  onStep,
  previousButtonRef,
  related,
  screen,
}: LessonSlideProps) => {
  const isNextActive = nextPress.kind === "step";
  const isClosing = nextPress.kind === "close";
  const isPreviousActive = canPressPrevious(screen);
  const place = placeOnScreen(screen.position);
  const clickLine = (event: MouseEvent<HTMLDivElement>) => {
    const isSelectingText = window.getSelection()?.isCollapsed === false;
    const target = locateLineClick(event.target);
    if (classifyLineClick(isSelectingText, target) === "next") {
      onStep("next");
    }
  };
  return (
    <>
      {/*
       * The line sits above the click area of 「次へ」 below, so a wheel or a
       * swipe over it scrolls it, its text can be selected, and a click on it
       * moves to the next line as the click area does, unless the click ends
       * a selection or lands on a link, a control, or a box that scrolls on
       * its own.
       */}
      <div
        className={cn("relative z-10 min-h-0 flex-1 overflow-y-auto", {
          "cursor-default": !isNextActive,
          "cursor-pointer": isNextActive,
        })}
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
            key={place.at}
            onAnimationEnd={(event) => {
              settleOnOwnAnimation(event, onSettle);
            }}
            ref={showLineFromTop}
          >
            <LessonBubble
              bubble={classifyLineOnScreen(screen.position)}
              diagramBefore={readDiagramBeforeOnScreen(screen.position)}
              onPieceShown={onPieceShown}
              reveal={screen.reveal}
            />
          </div>
        </div>
        {!hasUnsaid(screen.position) && (
          <div
            className="w-full px-0.5 pt-6"
            data-lesson-line-motion={screen.motion}
            data-lesson-line-stage={screen.stage}
            data-lesson-line-step={screen.step}
          >
            {related}
          </div>
        )}
      </div>
      {/*
       * 「文字の演出」 and 「前へ」 sit above the click area of 「次へ」, so a
       * press on either does what it says and never also moves on. A phone
       * has no room for all four in a row, so 「文字の演出」 takes a row of
       * its own under the others there.
       */}
      <div className="flex shrink-0 flex-wrap items-center gap-x-2">
        <p
          className="mr-auto text-sm whitespace-nowrap text-muted-foreground tabular-nums sm:mr-0 sm:text-base"
          data-lesson-place=""
        >
          {place.at} / {place.total}
        </p>
        <div className="order-last basis-full sm:order-0 sm:mr-auto sm:basis-auto">
          <LessonTextEffect
            className="relative z-10 -ml-2 cursor-pointer sm:ml-0"
            effect={screen.textEffect}
            onChoose={onChooseTextEffect}
          />
        </div>
        <button
          aria-disabled={!isPreviousActive}
          data-lesson-previous=""
          className={cn(
            LESSON_STEP_BUTTON,
            "relative z-10 cursor-pointer aria-disabled:cursor-default"
          )}
          onClick={(event) => {
            holdFocusOnStep(event.currentTarget);
            onStep("previous");
          }}
          ref={previousButtonRef}
          type="button"
        >
          <ChevronLeftIcon aria-hidden="true" />
          {LESSON_COPY.previous}
        </button>
        <button
          aria-describedby="lesson-line"
          aria-disabled={nextPress.kind === "rest"}
          data-lesson-next={nextPress.kind}
          className={cn(
            LESSON_STEP_BUTTON,
            "min-w-21 justify-center",
            NEXT_REACH[nextPress.kind]
          )}
          onClick={(event) => {
            if (nextPress.kind === "close") {
              nextPress.onClose();
              return;
            }
            holdFocusOnStep(event.currentTarget);
            onStep("next");
          }}
          onKeyDown={(event) => {
            ignoreHeldKey(event, nextPress);
          }}
          ref={nextButtonRef}
          type="button"
        >
          {isClosing && LESSON_COPY.close}
          {!isClosing && (
            <>
              {LESSON_COPY.next}
              <ChevronRightIcon aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </>
  );
};
