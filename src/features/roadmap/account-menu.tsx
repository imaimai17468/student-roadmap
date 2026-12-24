import { LogOutIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { ACCOUNT_COPY } from "./account.content.ts";
import type { ControlHintSide } from "./map-controls.tsx";

interface AccountMenuProps {
  /** What the button that opens the menu shows. */
  readonly children: ReactNode;
  /** The address of the account that is linked. */
  readonly email: string;
  readonly onUnlink: () => void;
  readonly side: ControlHintSide;
}

/** A button that opens the linked account's menu: whose it is, and signing out of it. */
export const AccountMenu = ({
  children,
  email,
  onUnlink,
  side,
}: AccountMenuProps) => (
  <DropdownMenu modal={false}>
    <DropdownMenuTrigger asChild>
      <Button aria-label={ACCOUNT_COPY.menu} size="icon" variant="ghost">
        {children}
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" side={side} sideOffset={12}>
      <DropdownMenuLabel>
        <span className="font-normal text-muted-foreground">{email}</span>
      </DropdownMenuLabel>
      <DropdownMenuItem onSelect={onUnlink}>
        <LogOutIcon />
        {ACCOUNT_COPY.unlink}
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);
