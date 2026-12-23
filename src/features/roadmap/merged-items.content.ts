/**
 * Items folded into another, each mapped to the item that took it over, so a
 * status saved for the folded item carries over when progress is read.
 */
export const MERGED_ITEMS: ReadonlyMap<string, string> = new Map([
  ["nw-own-views", "nw-sns"],
  ["nw-show-expertise", "nw-tell-interests"],
  ["cw-receive", "cw-judge"],
  ["il-primary", "il-check-source"],
  ["lf-own-strength", "lf-strengths-weaknesses"],
  ["lf-absorbing", "lf-childhood-likes"],
  ["lf-past-choices", "lf-then-and-now"],
  ["lf-success-criteria", "lf-own-deadline"],
  ["tp-hackathon-time", "tp-hackathon-behind-demo"],
]);
