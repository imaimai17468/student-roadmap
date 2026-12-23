import type { ReactNode } from "react";

interface DetailActionsProps {
  /** How far the item has got, and what moves it on. */
  readonly children: ReactNode;
  /** The icon button that keeps the item for later. */
  readonly keepControl: ReactNode;
}

/** The row of a lesson item's controls: the button that saves it for later on the left, its progress and the start button on the right. */
export const DetailActions = ({
  children,
  keepControl,
}: DetailActionsProps) => (
  <div className="flex items-end justify-between gap-2">
    <div className="-ml-2.5 flex h-12 shrink-0 items-center">{keepControl}</div>
    {children}
  </div>
);
