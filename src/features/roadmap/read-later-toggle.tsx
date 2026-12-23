import { Button } from "@/shared/ui/button";
import { READ_LATER_COPY } from "./read-later.content.ts";
import { SavedBookmark } from "./saved-bookmark.tsx";

interface ReadLaterToggleProps {
  /** The id of the text naming the lesson, where the button stands among other lessons'. */
  readonly describedBy?: string;
  readonly isSaved: boolean;
  /** What the button saves, where that is more than the lesson it stands with. */
  readonly label?: string;
  readonly look: keyof typeof LOOKS;
  readonly onToggle: () => void;
}

/** The bookmark with its words beside it, filled as one of a view's actions, or alone where the row has no room for them. */
const LOOKS = {
  action: { size: "default", text: "", variant: "secondary" },
  icon: { size: "icon", text: "sr-only", variant: "quiet" },
  labelled: { size: "lg", text: "", variant: "quiet" },
} as const;

/** Saves a lesson, or several at once, to read later, or takes them off: the bookmark is filled while they are saved. */
export const ReadLaterToggle = ({
  describedBy,
  isSaved,
  label = READ_LATER_COPY.label,
  look,
  onToggle,
}: ReadLaterToggleProps) => (
  <Button
    aria-describedby={describedBy}
    aria-pressed={isSaved}
    onClick={onToggle}
    size={LOOKS[look].size}
    variant={LOOKS[look].variant}
  >
    <SavedBookmark isSaved={isSaved} />
    <span className={LOOKS[look].text}>{label}</span>
  </Button>
);
