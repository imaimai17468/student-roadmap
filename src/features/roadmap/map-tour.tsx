import { ChevronRightIcon } from "lucide-react";
import type { RefObject } from "react";
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { Button } from "@/shared/ui/button";
import { showModalFocusing } from "./modal-dialog.ts";
import { TOUR_COPY } from "./tour.content.ts";
import { cardPlacement, centredPlacement } from "./tour.ts";
import type { ViewStore } from "./view-store.ts";
import type { Size } from "./viewport.ts";

interface MapTourProps {
  /** Where the step is in the tour, counted from 0. */
  readonly index: number;
  readonly isLast: boolean;
  /** What the step lights up, which the explanation sits beside, or nothing where it stands in the middle of the screen. */
  readonly litRef: RefObject<Element | null> | undefined;
  /** Called when the reader moves past the step, which on the last one ends the tour. */
  readonly onNext: () => void;
  readonly onSkip: () => void;
  readonly stepCount: number;
  readonly text: string;
  /** The map's view, whose every change moves the lit items. */
  readonly viewStore: ViewStore;
}

const showModal = showModalFocusing("[data-map-tour-next]");

/** Where the explanation goes: beside `lit`, or in the middle of the screen where nothing is lit. */
const placeBeside = (
  lit: Element | null | undefined,
  card: Size,
  screen: Size
) => {
  if (lit === null || lit === undefined) {
    return centredPlacement(card, screen);
  }
  return cardPlacement(lit.getBoundingClientRect(), card, screen);
};

/**
 * The tour's explanation, a modal dialog placed beside what is lit. Focus
 * moves to 「次へ」 on every step, Enter and → move on, and Escape skips the
 * rest of the tour. The last step has 「はじめる」 in its place, which ends the
 * tour on the map.
 */
export const MapTour = ({
  litRef,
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
      if (dialog === null) {
        return;
      }
      const at = placeBeside(
        litRef?.current,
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
        if (event.key === "ArrowRight" && !isLast) {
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
        <div className="flex items-center justify-between gap-3">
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
            {isLast && TOUR_COPY.start}
            {!isLast && (
              <>
                {TOUR_COPY.next}
                <ChevronRightIcon aria-hidden="true" />
              </>
            )}
          </Button>
        </div>
      </div>
    </dialog>
  );
};
