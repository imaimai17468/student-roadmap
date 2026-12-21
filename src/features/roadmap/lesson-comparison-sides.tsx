import type { LessonComparison } from "./graph.ts";
import { LessonListItems } from "./lesson-list-items.tsx";

export interface LessonComparisonSidesProps {
  readonly comparison: LessonComparison;
}

/**
 * Two ideas set side by side, each a heading over its items. On a wide card
 * the two share one grid, so the headings sit on one line and the items start
 * on one line under them, however long either heading is; on a narrow one
 * the second follows the first.
 */
export const LessonComparisonSides = ({
  comparison,
}: LessonComparisonSidesProps) => (
  <div data-lesson-comparison="">
    {comparison.sides.map((side) => (
      <section key={side.heading}>
        <h3 className="font-bold" data-lesson-comparison-heading="">
          {side.heading}
        </h3>
        <LessonListItems data-lesson-copy="list" items={side.items} />
      </section>
    ))}
  </div>
);
