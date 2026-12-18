import { Option } from "effect";
import type { TrackId } from "./graph.ts";
import type { Lock } from "./lock.ts";
import { TRACK_INTRO_NAME } from "./track-lessons.content.ts";

/**
 * How the lock hint names a blocker: its title in brackets, and an item titled
 * after its own track as that track's 「はじめに」, so the track's name does
 * not read as the whole track.
 */
const BLOCKER_PHRASES = {
  false: (title: string) => `「${title}」`,
  true: (title: string) => `「${title}」の「${TRACK_INTRO_NAME}」`,
} satisfies Record<`${boolean}`, (title: string) => string>;

/** The names of a lock's blockers as the hint says them, skipping an id `nodes` does not hold. */
export const blockerPhrases = (
  lock: Lock,
  nodes: ReadonlyMap<
    string,
    { readonly title: string; readonly track: TrackId }
  >,
  trackLabels: ReadonlyMap<TrackId, string>
): readonly string[] => {
  if (lock.kind === "open") {
    return [];
  }
  return lock.blockers.flatMap((id) =>
    Option.toArray(
      Option.map(Option.fromNullishOr(nodes.get(id)), (node) => {
        const namesTrack = trackLabels.get(node.track) === node.title;
        return BLOCKER_PHRASES[`${namesTrack}`](node.title);
      })
    )
  );
};
