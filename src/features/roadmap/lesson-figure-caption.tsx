export interface LessonFigureCaptionProps {
  readonly description: string;
  /** What the owner adds about the figure, where they add anything. */
  readonly note?: string | undefined;
}

/**
 * The caption of a diagram or a material in a lesson: its description, and
 * the owner's note on it, where it has one, under that.
 */
export const LessonFigureCaption = ({
  description,
  note,
}: LessonFigureCaptionProps) => (
  <figcaption className="grid gap-2 text-muted-foreground">
    <p>{description}</p>
    {note !== undefined && <p data-lesson-figure-note="">{note}</p>}
  </figcaption>
);
