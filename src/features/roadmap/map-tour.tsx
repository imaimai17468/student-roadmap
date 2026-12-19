import { ChevronRightIcon } from "lucide-react";
import type { RefObject } from "react";
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { Button } from "@/shared/ui/button";
import { TOUR_COPY } from "./tour.content.ts";
import { cardPlacement } from "./tour.ts";
import type { ViewStore } from "./view-store.ts";

export interface MapTourProps {
  /** Where the step is in the tour, counted from 0. */
  readonly index: number;
  readonly isLast: boolean;
  /** The outline round the lit items, which the explanation sits beside. */
  readonly holeRef: RefObject<SVGRectElement | null>;
  readonly onNext: () => void;
  readonly onSkip: () => void;
  readonly stepCount: number;
  readonly text: string;
  /** The map's view, whose every change moves the lit items. */
  readonly viewStore: ViewStore;
}

// Opening the dialog focuses its first control, so focus is then moved on to
// 「次へ」.
const showModal = (element: HTMLDialogElement) => {
  element.showModal();
  element.querySelector<HTMLButtonElement>("[data-map-tour-next]")?.focus();
  return () => {
    element.close();
  };
};

const NEXT_LABEL = {
  false: TOUR_COPY.next,
  true: TOUR_COPY.finish,
} satisfies Record<`${boolean}`, string>;

/**
 * The tour's explanation, a modal dialog placed beside the lit items. Focus
 * moves to 「次へ」 on every step, Enter and → move on, and Escape skips the
 * rest of the tour.
 */
export const MapTour = ({
  holeRef,
  index,
  isLast,
  onNext,
  onSkip,
  stepCount,
  text,
  viewStore,
}: MapTourProps) => {
  // Drawn again whenever the view moves, so the effect below places the card
  // beside the lit items on every frame of a glide.
  useSyncExternalStore(
    viewStore.subscribe,
    viewStore.getSnapshot,
    viewStore.getSnapshot
  );
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const attachDialog = useCallback((element: HTMLDialogElement) => {
    dialogRef.current = element;
    const close = showModal(element);
    return () => {
      dialogRef.current = null;
      close();
    };
  }, []);
  // Each step mounts its own 「次へ」, which takes focus once as it does.
  const focusNext = useCallback((element: HTMLButtonElement | null) => {
    element?.focus();
  }, []);

  // Follows the lit items as the view glides to them or the window resizes.
  useLayoutEffect(() => {
    const place = () => {
      const dialog = dialogRef.current;
      const hole = holeRef.current;
      if (dialog === null || hole === null) {
        return;
      }
      const at = cardPlacement(
        hole.getBoundingClientRect(),
        { height: dialog.offsetHeight, width: dialog.offsetWidth },
        { height: window.innerHeight, width: window.innerWidth }
      );
      dialog.style.translate = `${at.x}px ${at.y}px`;
    };
    place();
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("resize", place);
    };
  });

  return (
    <dialog
      aria-describedby="map-tour-text"
      aria-labelledby="map-tour-title"
      className="rounded-2xl border bg-card p-0 text-card-foreground"
      data-map-tour=""
      onCancel={(event) => {
        event.preventDefault();
        onSkip();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          onNext();
        }
      }}
      ref={attachDialog}
    >
      <div
        className="flex flex-col gap-3 px-5 pt-4 pb-4"
        data-map-tour-step=""
        key={index}
      >
        <div className="flex items-baseline justify-between gap-3 text-xs text-muted-foreground">
          <h2 className="font-semibold tracking-wider" id="map-tour-title">
            {TOUR_COPY.title}
          </h2>
          <p className="tabular-nums" data-map-tour-count="">
            {index + 1} / {stepCount}
          </p>
        </div>
        <p
          aria-live="polite"
          className="text-sm leading-relaxed"
          data-map-tour-text=""
          id="map-tour-text"
        >
          {text}
        </p>
        <div className="flex items-center gap-3">
          {!isLast && (
            <Button
              className="-ml-2"
              onClick={onSkip}
              size="sm"
              variant="quiet"
            >
              {TOUR_COPY.skip}
            </Button>
          )}
          <Button
            className="ml-auto"
            data-map-tour-next=""
            onClick={onNext}
            ref={focusNext}
            size="sm"
          >
            {NEXT_LABEL[`${isLast}`]}
            {!isLast && <ChevronRightIcon aria-hidden="true" />}
          </Button>
        </div>
      </div>
    </dialog>
  );
};
