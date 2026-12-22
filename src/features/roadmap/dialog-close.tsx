import { XIcon } from "lucide-react";
import { Button } from "@/shared/ui/button";

interface DialogCloseProps {
  readonly label: string;
  readonly onClose: () => void;
}

/** The cross at the top right of a dialog, which puts it away. */
export const DialogClose = ({ label, onClose }: DialogCloseProps) => (
  <Button aria-label={label} onClick={onClose} size="icon" variant="ghost">
    <XIcon />
  </Button>
);
