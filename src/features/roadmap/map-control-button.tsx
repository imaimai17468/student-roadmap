import type { ReactNode, Ref } from "react";
import { Button } from "@/shared/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";

interface MapControlButtonProps {
  readonly buttonRef?: Ref<HTMLButtonElement>;
  readonly children: ReactNode;
  /** The button's name, which a screen reader hears and the tooltip shows. */
  readonly label: string;
  readonly onPress: () => void;
}

/** A square icon button named by its label, shown in a tooltip to its right. */
export const MapControlButton = ({
  buttonRef,
  children,
  label,
  onPress,
}: MapControlButtonProps) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <Button
        aria-label={label}
        onClick={onPress}
        ref={buttonRef}
        size="icon"
        variant="ghost"
      >
        {children}
      </Button>
    </TooltipTrigger>
    <TooltipContent side="right">{label}</TooltipContent>
  </Tooltip>
);
