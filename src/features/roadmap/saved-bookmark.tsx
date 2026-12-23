import { BookmarkIcon } from "lucide-react";

const FILL = {
  false: "",
  true: "fill-primary text-primary",
} satisfies Record<`${boolean}`, string>;

/** The mark of 「あとで読む」, filled where something is saved. */
export const SavedBookmark = ({ isSaved }: { readonly isSaved: boolean }) => (
  <BookmarkIcon aria-hidden="true" className={FILL[`${isSaved}`]} />
);
