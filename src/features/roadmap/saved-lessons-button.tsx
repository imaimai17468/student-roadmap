import { BookmarkIcon } from "lucide-react";
import { READ_LATER_COPY } from "./read-later.content.ts";

interface SavedLessonsButtonProps {
  readonly count: number;
  readonly onOpen: () => void;
}

/** The way to the lessons saved to read later, with how many there are. Nothing is drawn while none is saved. */
export const SavedLessonsButton = ({
  count,
  onOpen,
}: SavedLessonsButtonProps) => {
  if (count === 0) {
    return null;
  }
  return (
    <button
      className="flex min-h-14 w-full shrink-0 cursor-pointer items-center gap-3 rounded-xl bg-secondary px-5 py-2 text-left leading-snug font-medium text-secondary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg"
      data-start-read-later=""
      onClick={onOpen}
      type="button"
    >
      <BookmarkIcon
        aria-hidden="true"
        className="size-5 fill-primary text-primary"
      />
      {READ_LATER_COPY.label}
      <span className="ml-auto text-base font-normal">
        {READ_LATER_COPY.count(count)}
      </span>
    </button>
  );
};
