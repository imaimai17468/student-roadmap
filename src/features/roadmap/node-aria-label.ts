/**
 * What a screen reader hears for a node on the map: its title, then its track
 * and its state in brackets, leaving out the track where the title already
 * names it, as the lesson that opens a track is titled after it.
 */
export const nodeAriaLabel = (
  title: string,
  trackLabel: string,
  stateLabel: string
): string => {
  const place = [trackLabel].filter((label) => label !== title);
  return `${title}（${[...place, stateLabel].join("・")}）`;
};
