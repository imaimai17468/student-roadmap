import type { LessonInteractive } from "./graph.ts";
import { INTERACTIVE_MATERIALS } from "./interactive-materials.ts";

export interface LessonInteractiveFigureProps {
  readonly interactive: LessonInteractive;
}

/**
 * A material the reader works with, drawn by the component its name picks,
 * with its description under it. The material's own changes are kept out of
 * the line's announcement, which would otherwise read the whole line again
 * at every step of a control such as a colour picker; the reader reads the
 * result where it stands.
 */
export const LessonInteractiveFigure = ({
  interactive,
}: LessonInteractiveFigureProps) => {
  const Material = INTERACTIVE_MATERIALS[interactive.name];
  return (
    <figure className="grid gap-3" data-lesson-interactive="">
      <div aria-live="off">
        <Material />
      </div>
      <figcaption className="text-muted-foreground">
        {interactive.description}
      </figcaption>
    </figure>
  );
};
