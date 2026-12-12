import { MaximizeIcon, MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/shared/ui/button";

export interface MapControlsProps {
  readonly onFit: () => void;
  readonly onZoomIn: () => void;
  readonly onZoomOut: () => void;
}

/** The zoom buttons. */
export const MapControls = ({
  onFit,
  onZoomIn,
  onZoomOut,
}: MapControlsProps) => (
  <div
    aria-label="表示の操作"
    className="pointer-events-auto flex flex-col overflow-hidden rounded-xl border bg-card"
    role="toolbar"
  >
    <Button aria-label="拡大" onClick={onZoomIn} size="icon" variant="ghost">
      <PlusIcon />
    </Button>
    <Button aria-label="縮小" onClick={onZoomOut} size="icon" variant="ghost">
      <MinusIcon />
    </Button>
    <Button aria-label="全体を表示" onClick={onFit} size="icon" variant="ghost">
      <MaximizeIcon />
    </Button>
  </div>
);
