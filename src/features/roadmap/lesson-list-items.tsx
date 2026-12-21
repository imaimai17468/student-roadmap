import type { ComponentPropsWithoutRef } from "react";

export interface LessonListItemsProps extends ComponentPropsWithoutRef<"ul"> {
  readonly items: readonly string[];
}

/** A list line's items, each an item of a list as the owner wrote it. */
export const LessonListItems = ({ items, ...list }: LessonListItemsProps) => (
  <ul {...list}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);
