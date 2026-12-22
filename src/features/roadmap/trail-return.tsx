import { ArrowLeftIcon } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { RELATED_COPY } from "./roadmap-ui.content.ts";

interface TrailReturnProps {
  readonly onReturn: () => void;
  /** The title of the item the reader came from. */
  readonly title: string;
}

/** Takes the reader back to the item they followed a related item from. */
export const TrailReturn = ({ onReturn, title }: TrailReturnProps) => (
  <Button
    className="-ml-2.5 h-auto self-start text-left whitespace-normal"
    data-detail-part="return"
    onClick={onReturn}
    size="sm"
    variant="quiet"
  >
    <ArrowLeftIcon />「{title}」{RELATED_COPY.returnEnding}
  </Button>
);
