import type { ReactNode } from "react";
import type { StartEntry } from "./start-guide.ts";

/** What every card of the guide takes: the item it shows and what its buttons do. */
export interface GuideCardProps {
  readonly entry: StartEntry;
  readonly onRead: (id: string) => void;
  /** Leaves the guide for the box keyed by its argument. */
  readonly onShowOnMap: (key: string) => void;
  /** The control that saves the lesson to read later. */
  readonly readLaterControl: ReactNode;
}

/** The id of the title on the card of the item `id` in a list, which describes the card's buttons. */
export const cardTitleIdOf = (id: string) => `start-card-${id}`;

/** The id of the title on a side trip's card, which stands alone. */
export const SIDE_TRIP_TITLE_ID = "side-trip-title";
