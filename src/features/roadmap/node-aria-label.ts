/**
 * What a screen reader hears for a box on the map: its title, then its track,
 * its state and any `notes` in brackets, leaving out the track where the
 * title already names it, as the lesson that opens a track is titled after
 * it.
 */
export const nodeAriaLabel = (
  title: string,
  trackLabel: string,
  stateLabel: string,
  notes: readonly string[]
): string => {
  const place = [trackLabel].filter((label) => label !== title);
  return `${title}（${[...place, stateLabel, ...notes].join("・")}）`;
};
