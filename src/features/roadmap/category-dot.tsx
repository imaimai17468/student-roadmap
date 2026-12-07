import type { CategoryId } from "./graph.ts";

const DOT_COLORS = {
  communication: "bg-category-communication",
  start: "bg-category-start",
  tech: "bg-category-tech",
} satisfies Record<CategoryId, string>;

/** The category's color as a small dot, the same color its nodes are drawn in. */
export const CategoryDot = ({
  category,
}: {
  readonly category: CategoryId;
}) => (
  <span
    aria-hidden="true"
    className={`size-2.5 shrink-0 rounded-full ${DOT_COLORS[category]}`}
  />
);
