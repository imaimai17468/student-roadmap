import { ChevronsDownUpIcon, ChevronsUpDownIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { branchToggleLabel } from "./branch-toggle-shape.ts";
import type { BranchMark } from "./shown-map.ts";

interface BranchPanelToggleProps {
  readonly mark: BranchMark;
  /** Called when the reader shows or hides the branch. */
  readonly onToggle: () => void;
  /** The title of the open item, whose box the branch lies below. */
  readonly title: string;
}

/** The icon of which way a press moves the branch: chevrons pointing apart while it is hidden and together while it shows. */
const ICON_OF_BRANCH = {
  closed: ChevronsUpDownIcon,
  open: ChevronsDownUpIcon,
  simplified: ChevronsUpDownIcon,
} satisfies Record<BranchMark["kind"], LucideIcon>;

/**
 * The toggle of the open item's branch inside the detail panel, for a
 * keyboard user, whose focus a pick moves into the panel. It is hidden until
 * the keyboard focuses it.
 */
export const BranchPanelToggle = ({
  mark,
  onToggle,
  title,
}: BranchPanelToggleProps) => {
  const label = branchToggleLabel(title, mark);
  const Icon = ICON_OF_BRANCH[mark.kind];
  return (
    <div className="sr-only focus-within:not-sr-only">
      <Button
        aria-expanded={mark.kind === "open"}
        onClick={onToggle}
        size="sm"
        variant="outline"
      >
        <Icon aria-hidden="true" />
        {label}
      </Button>
    </div>
  );
};
