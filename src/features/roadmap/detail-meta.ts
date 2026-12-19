import type {
  Category,
  CategoryId,
  RoadmapNode,
  Track,
  TrackId,
} from "./graph.ts";

/**
 * The category and the track of an item as the panel names them, with one
 * label alone where the two read the same, and leaving out a label the item's
 * own title already gives, as the lesson that opens a track is titled after it.
 */
export const formatPlaceLabel = (
  categoryLabel: string,
  trackLabel: string,
  title: string
) =>
  [...new Set([categoryLabel, trackLabel])]
    .filter((label) => label !== title)
    .join(" / ");

/** Where the panel and the map say a box stands: its track's name, and the category it is coloured and named by. */
export interface BoxPlace {
  readonly category: CategoryId;
  readonly categoryLabel: string;
  readonly trackLabel: string;
}

/**
 * The place of a box of `item` that sits in `track`: that track's category,
 * which differs from the item's own where the item is shared from a track of
 * another category, or the item's own where `tracks` lists no such track.
 */
export const boxPlaceOf = (
  track: TrackId,
  item: RoadmapNode,
  tracks: readonly Track[],
  categories: readonly Category[]
): BoxPlace => {
  const placed = tracks.find((listed) => listed.id === track);
  const category = placed?.category ?? item.category;
  return {
    category,
    categoryLabel:
      categories.find((listed) => listed.id === category)?.label ?? "",
    trackLabel: placed?.label ?? "",
  };
};
