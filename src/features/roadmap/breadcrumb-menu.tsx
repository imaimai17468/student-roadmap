import { EllipsisIcon } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import type { Crumb } from "./breadcrumb.ts";
import { BREADCRUMB_COPY } from "./roadmap-ui.content.ts";

interface BreadcrumbMenuProps {
  readonly crumbs: readonly Crumb[];
  /** Opens the box keyed by its argument and brings it into view. */
  readonly onShowBox: (key: string) => void;
}

const menuEntry = (crumb: Crumb, onShowBox: (key: string) => void) => {
  if (crumb.kind === "category") {
    return (
      <DropdownMenuLabel key={`category-${crumb.label}`}>
        {crumb.label}
      </DropdownMenuLabel>
    );
  }
  return (
    <DropdownMenuItem
      key={crumb.key}
      onSelect={() => {
        onShowBox(crumb.key);
      }}
    >
      {crumb.label}
    </DropdownMenuItem>
  );
};

/** The button standing in for the steps the breadcrumb leaves out, which lists them when pressed. */
export const BreadcrumbMenu = ({ crumbs, onShowBox }: BreadcrumbMenuProps) => (
  <DropdownMenu modal={false}>
    <DropdownMenuTrigger asChild>
      <Button aria-label={BREADCRUMB_COPY.more} size="sm" variant="ghost">
        <EllipsisIcon />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start" sideOffset={8}>
      {crumbs.map((crumb) => menuEntry(crumb, onShowBox))}
    </DropdownMenuContent>
  </DropdownMenu>
);
