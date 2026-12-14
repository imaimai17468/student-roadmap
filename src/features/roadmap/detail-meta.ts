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
