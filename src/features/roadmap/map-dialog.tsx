import type { ComponentPropsWithRef } from "react";

interface MapDialogProps extends Omit<
  ComponentPropsWithRef<"dialog">,
  "className" | "closedby" | "onCancel" | "onClose"
> {
  readonly onClose: () => void;
}

/**
 * A dialog over the map. Escape puts it away, and so does a press outside it
 * where the browser reads `closedby`. The page takes it off the screen, so
 * the browser's own closing is held back.
 */
export const MapDialog = ({ onClose, ...props }: MapDialogProps) => (
  <dialog
    {...props}
    className="rounded-2xl border bg-card p-0 text-card-foreground"
    closedby="any"
    onCancel={(event) => {
      event.preventDefault();
      onClose();
    }}
  />
);
