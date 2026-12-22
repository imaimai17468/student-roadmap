import { BookmarkIcon } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { READ_LATER_COPY } from "./read-later.content.ts";

interface ReadLaterToggleProps {
  /** The id of the text naming the lesson, where the button stands among other lessons'. */
  readonly describedBy?: string;
  readonly isSaved: boolean;
  readonly look: keyof typeof LOOKS;
  readonly onToggle: () => void;
}

/** The bookmark with its words beside it, or alone where the row has no room for them. */
const LOOKS = {
  icon: { size: "icon", text: "sr-only" },
  labelled: { size: "lg", text: "" },
} as const;

const ICON_CLASS = {
  false: "",
  true: "fill-primary text-primary",
} satisfies Record<`${boolean}`, string>;

/** Saves a lesson to read later, or takes it off: the bookmark is filled while it is saved. */
export const ReadLaterToggle = ({
  describedBy,
  isSaved,
  look,
  onToggle,
}: ReadLaterToggleProps) => (
  <Button
    aria-describedby={describedBy}
    aria-pressed={isSaved}
    onClick={onToggle}
    size={LOOKS[look].size}
    variant="quiet"
  >
    <BookmarkIcon aria-hidden="true" className={ICON_CLASS[`${isSaved}`]} />
    <span className={LOOKS[look].text}>{READ_LATER_COPY.label}</span>
  </Button>
);
