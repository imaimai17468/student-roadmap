import { MaximizeIcon, MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/shared/ui/button";
import type { EdgeKind } from "./graph.ts";

const LEGEND: readonly { readonly kind: EdgeKind; readonly label: string }[] = [
  { kind: "next", label: "次の一歩" },
  { kind: "related", label: "関連する項目" },
];

export interface MapControlsProps {
  readonly onFit: () => void;
  readonly onZoomIn: () => void;
  readonly onZoomOut: () => void;
}

/** The zoom buttons and the legend of the two kinds of line. */
export const MapControls = ({
  onFit,
  onZoomIn,
  onZoomOut,
}: MapControlsProps) => (
  <div className="pointer-events-auto flex items-end gap-3">
    <div
      aria-label="表示の操作"
      className="flex flex-col overflow-hidden rounded-xl border bg-card"
      role="toolbar"
    >
      <Button aria-label="拡大" onClick={onZoomIn} size="icon" variant="ghost">
        <PlusIcon />
      </Button>
      <Button aria-label="縮小" onClick={onZoomOut} size="icon" variant="ghost">
        <MinusIcon />
      </Button>
      <Button
        aria-label="全体を表示"
        onClick={onFit}
        size="icon"
        variant="ghost"
      >
        <MaximizeIcon />
      </Button>
    </div>
    <dl className="hidden flex-col gap-1 rounded-xl border bg-card px-3 py-2 text-xs text-muted-foreground sm:flex">
      {LEGEND.map(({ kind, label }) => (
        <div className="flex items-center gap-2" key={kind}>
          <dt>
            <svg aria-hidden="true" className="h-2 w-7" viewBox="0 0 28 8">
              <path d="M 0 4 L 28 4" data-map-edge={kind} />
            </svg>
          </dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  </div>
);
