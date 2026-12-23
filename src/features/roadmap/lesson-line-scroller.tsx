import { ChevronDownIcon } from "lucide-react";
import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import { useCallback, useRef, useState } from "react";
import { cn } from "@/shared/lib/utils";
import type { Motion } from "./motion.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";
import type { EdgeFades } from "./scroll-rest.ts";
import { edgeFadesOf, scrollStepOf } from "./scroll-rest.ts";

/** The fades before the browser has measured the text. */
const NO_FADES: EdgeFades = { above: 0, below: 0 };

/** How the text moves to what a press of the arrow shows. */
const SCROLL_OF_MOTION = {
  fade: "instant",
  instant: "instant",
  move: "smooth",
} satisfies Record<Motion, ScrollBehavior>;

/**
 * The arrow goes once nothing is hidden below, so where it has focus, focus
 * moves on to 「次へ」, which is what the reader does next.
 */
const handFocusOn = (arrow: HTMLButtonElement | null) => {
  if (arrow !== null && document.activeElement === arrow) {
    arrow
      .closest("[data-lesson-card]")
      ?.querySelector<HTMLElement>("[data-lesson-next]")
      ?.focus();
  }
};

interface LessonLineScrollerProps {
  readonly children: ReactNode;
  readonly className?: string;
  /** The motion a change the reader starts now plays with. */
  readonly currentMotion: () => Motion;
  /** Called with a click anywhere in the box, the arrow included. */
  readonly onClick: MouseEventHandler<HTMLDivElement>;
}

/**
 * The box a line scrolls in when it is taller than the bubble. The text fades
 * towards an edge it goes on past, and an arrow at the bottom, there while
 * more is hidden below, scrolls to it. The arrow stands inside the box, so a
 * swipe or a wheel over it scrolls the text as anywhere else.
 */
export const LessonLineScroller = ({
  children,
  className,
  currentMotion,
  onClick,
}: LessonLineScrollerProps) => {
  const [fades, setFades] = useState(NO_FADES);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLButtonElement>(null);
  const watchScroller = useCallback((scroller: HTMLDivElement) => {
    scrollerRef.current = scroller;
    const measure = () => {
      const measured = edgeFadesOf(scroller);
      setFades(measured);
      if (measured.below === 0) {
        handFocusOn(arrowRef.current);
      }
    };
    const resizes = new ResizeObserver(measure);
    resizes.observe(scroller);
    const content = scroller.querySelector("[data-lesson-line-content]");
    resizes.observe(content ?? scroller);
    scroller.addEventListener("scroll", measure, { passive: true });
    measure();
    return () => {
      scroller.removeEventListener("scroll", measure);
      resizes.disconnect();
      scrollerRef.current = null;
    };
  }, []);
  const scrollOn = () => {
    const scroller = scrollerRef.current;
    scroller?.scrollBy({
      behavior: SCROLL_OF_MOTION[currentMotion()],
      top: scrollStepOf(scroller),
    });
  };
  const fadeStyle: CSSProperties & Record<`--${string}`, string> = {
    "--lesson-fade-above": `${fades.above}px`,
    "--lesson-fade-below": `${fades.below}px`,
  };
  return (
    <div
      className={cn("min-h-0 flex-1 overflow-y-auto", className)}
      data-lesson-line-scroller=""
      onClick={onClick}
      ref={watchScroller}
      role="presentation"
      style={fadeStyle}
    >
      <div className="sticky top-0 z-10 h-0" data-lesson-fade="above" />
      <div className="min-h-full overflow-clip" data-lesson-line-content="">
        {children}
      </div>
      <div className="sticky bottom-0 z-10 h-0" data-lesson-fade="below">
        <button
          aria-label={LESSON_COPY.scrollOn}
          className="absolute bottom-0 left-1/2 inline-flex size-11 -translate-x-1/2 cursor-pointer items-end justify-center rounded-md text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          data-lesson-scroll-on={fades.below > 0}
          onClick={scrollOn}
          ref={arrowRef}
          type="button"
        >
          <ChevronDownIcon aria-hidden="true" className="size-6" />
        </button>
      </div>
    </div>
  );
};
