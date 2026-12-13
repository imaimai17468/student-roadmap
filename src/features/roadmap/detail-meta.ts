/**
 * The category and the track of an item as the panel names them, with one
 * label alone where the two read the same.
 */
export const formatPlaceLabel = (categoryLabel: string, trackLabel: string) =>
  [...new Set([categoryLabel, trackLabel])].join(" / ");
