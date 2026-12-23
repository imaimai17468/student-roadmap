import type { ReactNode } from "react";
import { READ_LATER_COPY } from "./read-later.content.ts";

/** The lessons kept to read later, one of `cards` for each, or how to keep one where there is none. */
export const ReadLaterList = ({
  cards,
}: {
  readonly cards: readonly ReactNode[];
}) => {
  if (cards.length === 0) {
    return (
      <p className="text-sm leading-relaxed text-muted-foreground">
        {READ_LATER_COPY.empty}
      </p>
    );
  }
  return (
    <ul className="grid gap-3 sm:grid-cols-2" data-start-cards="">
      {cards}
    </ul>
  );
};
