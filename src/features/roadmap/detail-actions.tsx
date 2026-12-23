import type { ReactNode } from "react";

interface DetailActionsProps {
  /** How far the item has got, and what moves it on. */
  readonly children: ReactNode;
  /** The icon buttons that share the item or keep it. */
  readonly shortcuts: ReactNode;
}

/** The row of an open item's controls: the icon buttons on the left, its progress on the right. */
export const DetailActions = ({ children, shortcuts }: DetailActionsProps) => (
  <div className="flex items-end justify-between gap-2">
    <div className="-ml-2.5 flex h-12 shrink-0 items-center">{shortcuts}</div>
    {children}
  </div>
);
