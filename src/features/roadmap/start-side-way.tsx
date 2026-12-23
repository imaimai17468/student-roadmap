import type { ReactNode } from "react";

interface StartSideWayProps {
  readonly icon: ReactNode;
  readonly label: string;
  readonly onOpen: () => void;
}

/** A way on from the guide that does not answer the question it asks. */
export const StartSideWay = ({ icon, label, onOpen }: StartSideWayProps) => (
  <button
    className="flex min-h-14 w-full shrink-0 cursor-pointer items-center gap-3 rounded-xl bg-secondary px-5 py-2 text-left leading-snug font-medium text-secondary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg [&_svg]:size-5"
    data-start-side-way=""
    onClick={onOpen}
    type="button"
  >
    {icon}
    {label}
  </button>
);
