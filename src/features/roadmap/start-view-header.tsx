import type { ReactNode } from "react";

interface StartViewHeaderProps {
  readonly children?: ReactNode;
  readonly id: string;
  readonly title: string;
}

/**
 * The heading of a view of the guide, which can be given focus though Tab
 * skips it, with the text under it as its children.
 */
export const StartViewHeader = ({
  children,
  id,
  title,
}: StartViewHeaderProps) => (
  <header className="flex flex-col gap-1">
    <h2
      className="w-fit text-xl leading-snug font-bold tracking-tight outline-none"
      id={id}
      tabIndex={-1}
    >
      {title}
    </h2>
    {children}
  </header>
);
