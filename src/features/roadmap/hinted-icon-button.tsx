import type { ComponentProps, ReactNode, Ref } from "react";
import { Button } from "@/shared/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";

interface HintedIconButtonProps {
  readonly buttonRef?: Ref<HTMLButtonElement>;
  readonly children: ReactNode;
  /** Who opens the tooltip, where it is more than the pointer and the focus. */
  readonly hint?: Pick<ComponentProps<typeof Tooltip>, "onOpenChange" | "open">;
  /** Whether what the button turns on is on, where it turns something on. */
  readonly isPressed?: boolean;
  /** The button's name, which a screen reader hears and the tooltip shows. */
  readonly label: string;
  readonly onPress: () => void;
  /** Where the tooltip stands from the button. */
  readonly side: "bottom" | "right" | "top";
}

/** A square icon button named by its label, shown in a tooltip beside it. */
export const HintedIconButton = ({
  buttonRef,
  children,
  hint,
  isPressed,
  label,
  onPress,
  side,
}: HintedIconButtonProps) => (
  <Tooltip {...hint}>
    <TooltipTrigger asChild>
      <Button
        aria-label={label}
        aria-pressed={isPressed}
        onClick={onPress}
        ref={buttonRef}
        size="icon"
        variant="ghost"
      >
        {children}
      </Button>
    </TooltipTrigger>
    <TooltipContent side={side}>{label}</TooltipContent>
  </Tooltip>
);
