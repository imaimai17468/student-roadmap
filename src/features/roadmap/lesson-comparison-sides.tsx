import type { LessonComparison } from "./graph.ts";
import { LessonListItems } from "./lesson-list-items.tsx";
import type { MapCustomStyle } from "./map-custom-style.ts";

export interface LessonComparisonSidesProps {
  readonly comparison: LessonComparison;
}

/**
 * Ideas set side by side, each a heading over its items, with the note that
 * holds across them under all of them. On a wide card the sides share one
 * grid, a column each, so the headings sit on one line and the items start on
 * one line under them, however long any heading is; on a narrow one each side
 * follows the one before it.
 */
export const LessonComparisonSides = ({
  comparison,
}: LessonComparisonSidesProps) => {
  const sideCountStyle: MapCustomStyle = {
    "--lesson-comparison-sides": `${comparison.sides.length}`,
  };
  return (
    <div data-lesson-comparison="" style={sideCountStyle}>
      {comparison.sides.map((side, index) => {
        const orderStyle: MapCustomStyle = {
          "--lesson-comparison-side-order": `${index}`,
        };
        return (
          <section key={side.heading} style={orderStyle}>
            <h3 className="font-bold" data-lesson-comparison-heading="">
              {side.heading}
            </h3>
            <LessonListItems data-lesson-copy="list" items={side.items} />
          </section>
        );
      })}
      {comparison.note !== undefined && (
        <p data-lesson-comparison-note="">{comparison.note}</p>
      )}
    </div>
  );
};
