import type { CategoryId } from "./graph.ts";

const DOT_COLORS = {
  ability: "bg-category-ability",
  self: "bg-category-self",
  society: "bg-category-society",
  start: "bg-category-start",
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
