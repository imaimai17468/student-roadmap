/**
 * Items folded into another, each mapped to the item that took it over, so a
 * status saved for the folded item carries over when progress is read.
 */
export const MERGED_ITEMS: ReadonlyMap<string, string> = new Map([
  ["nw-own-views", "nw-sns"],
  ["nw-show-expertise", "nw-tell-interests"],
]);
